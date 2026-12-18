const get = id => document.getElementById(id);
const root = get("globe");
const labels = get("labels");
const details = get("details");
const dialog = get("places");
const regionSelect = get("region");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const regions = ["全部", ...new Set(records.map(place => place.region))];
let selected, timeline, bottleTarget;
let focusGlobe = () => {};
let repaint = () => {};

function add(parent, tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

function selectPlace(place, center = false, random = false) {
  if (!get("log").hidden) get("exit-log").click();
  timeline?.close();
  const previous = selected;
  selected = place;
  previous?.button?.setAttribute("aria-pressed", "false");
  place.button?.setAttribute("aria-pressed", "true");
  details.replaceChildren();
  details.hidden = false;
  const close = add(details, "button", "×", "close-detail");
  close.setAttribute("aria-label", "关闭到访详情");
  close.onclick = () => {
    details.hidden = true;
    selected?.button?.setAttribute("aria-pressed", "false");
    selected?.button?.focus();
    selected = undefined;
    repaint();
  };
  details.scrollTop = 0;
  add(details, "small", regionFlags[place.region] + "  " + place.region + (place.base ? "　✦ BASE" : ""));
  add(details, "h2", place.city);
  if(random){
    const weather=add(details,"div","正在读取当地天气…","city-weather");
    weather.setAttribute("role","status");
    showCityWeather(place,weather);
    const again=add(details,"button","再投一次","random-again");
    again.onclick=rollCity;
  }
  const profile = cityProfiles[place.city];
  if (profile) {
    const heading = add(details, "div", "", "city-profile");
    add(heading, "p", profile.name, "latin");
    const [lat, lng] = place.position;
    add(heading, "div", profile.location);
    add(heading, "div", lat.toFixed(2)+"° N  ·  "+lng.toFixed(2)+"° E", "coordinates");
  } else if (place.english) add(details, "p", place.english, "latin");
  if (!profile) add(details, "p", place.label);
  if (!profile && place.area) add(details, "p", place.area);
  const image = place.photo || profile?.photo;
  if (image) {
    const figure = add(details, "figure", "", "city-photo");
    const photo = add(figure, "img", "");
    photo.alt = image.alt;
    photo.onerror = () => figure.remove();
    photo.src = image.src;
    if (image.source) {
      const caption = add(figure, "figcaption", "");
      add(caption, "span", image.alt);
      const credit = add(caption, "span", "");
      for (const [label, href] of [[image.author, image.source], [image.license, image.licenseUrl]]) {
        const link = add(credit, "a", label);
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = href === image.source ? "查看维基共享资源原图与作者" : "查看使用许可";
      }
    }
  }
  if (profile) add(details, "p", profile.intro, "city-intro");
  if(place.city==="丹东") journalLink(details);
  if(["珲春","海参崴"].includes(place.city)) vladivostokLink(details);
  const visits = place.dates.filter(date => !/中转|出发|返回|机场返程|经停/.test(date));
  const title = place.city==="成都" ? "出行记录" : place.city==="沈阳" ?
    "到访与途经 · "+place.dates.length+" 条" :
    (visits.length?"到访 "+visits.length+" 次":"") +
    (visits.length<place.dates.length?(visits.length?" · ":"")+"其他行程 "+(place.dates.length-visits.length)+" 条":"");
  if (place.dates.length) add(details,"h3",title);
  if (place.city==="沈阳") add(details,"p","含机场返程，日期按行程记录。");
  if (place.city==="成都") add(details,"p","下方可查看 2023 年起的相关航班。");
  for (const date of place.dates) {
    const trip = trips.find(item => item.stops.includes(place.city) &&
      item.months.split(" ").some(month => date.startsWith(month)));
    if (!trip) {
      add(details, "div", date, "visit");
      continue;
    }
    const row = add(details, "details", "", "visit");
    add(row, "summary", date);
    add(row, "p", trip.title);
    const route = add(row, "p", "");
    trip.stops.forEach((city,index) => {
      if (index) route.append(" → ");
      add(route, city === place.city ? "strong" : "span", city);
    });
    if (place.city === "大阪" && date.startsWith("2025.01")) {
      const journal = add(row, "button", "读《重新认识一座城市》");
      journal.onclick = () => location.assign("library.html#Japan/大阪");
    }
  }
  if (place.segments.length) {
    const log=add(details,"details","","visit");
    add(log,"summary","相关航班 · "+place.segments.length+" 段");
    for(const f of [...place.segments].reverse()){
      const route=[f.origin,f.via,f.destination].filter(Boolean).map(code=>airports[code][0]).join(" → ");
      add(log,"p",f.month.replace("-",".")+"　"+route);
      add(log,"p",f.company+" · "+Math.floor(f.minutes/60)+"小时"+f.minutes%60+"分");
    }
  }
  if (!reducedMotion.matches) details.animate([
    {opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}
  ],{duration:320,delay:random?510:0,fill:"backwards",easing:"ease-out"});
  if (center) focusGlobe(place,random);
  repaint();
}

let lastRandomCity;
let rolling = false;
const dartButton = get("random-city");
dartButton.onclick = rollCity;

async function rollCity(){
  if(rolling)return;
  const candidates=records.filter(place=>place!==lastRandomCity && cityProfiles[place.city] &&
    place.dates.some(date=>!/中转|出发|返回|机场返程|经停/.test(date)));
  if(!candidates.length)return;
  rolling=true;
  const place=candidates[Math.floor(Math.random()*candidates.length)];
  lastRandomCity=place;
  try{
    if(!reducedMotion.matches && typeof worldBoundaries!=="undefined"){
      await throwDart(place);
    }else{
      selectPlace(place,true,true);
    }
    details.querySelector(".random-again")?.focus({preventScroll:true});
  }finally{rolling=false}
}

async function throwDart(place){
  const scene=add(document.body,"div","","dart-scene");
  scene.setAttribute("aria-hidden","true");
  const board=add(scene,"div","","dart-board");
  const map=add(board,"canvas","","dart-map");
  map.width=1600;
  map.height=800;
  const ctx=map.getContext("2d");
  const project=([lng,lat])=>[(lng+180)/360,(90-lat)/180];
  const point=coord=>{
    const [x,y]=project(coord);
    return [x*map.width,y*map.height];
  };
  ctx.strokeStyle="#98bccc28";
  for(let i=1;i<12;i++){
    ctx.beginPath();ctx.moveTo(i*map.width/12,0);ctx.lineTo(i*map.width/12,map.height);ctx.stroke();
  }
  for(let i=1;i<6;i++){
    ctx.beginPath();ctx.moveTo(0,i*map.height/6);ctx.lineTo(map.width,i*map.height/6);ctx.stroke();
  }
  ctx.fillStyle="#315962";ctx.strokeStyle="#86ada793";
  for(const {geometry} of worldBoundaries.features){
    const polygons=geometry.type==="Polygon"?[geometry.coordinates]:geometry.coordinates;
    for(const polygon of polygons){
      ctx.beginPath();
      for(const ring of polygon){
        ring.forEach((coord,i)=>i?ctx.lineTo(...point(coord)):ctx.moveTo(...point(coord)));
        ctx.closePath();
      }
      ctx.fill("evenodd");ctx.stroke();
    }
  }
  const [lat,lng]=place.position;
  const [x,y]=project([lng,lat]);
  const landing=add(board,"div","","dart-landing");
  Object.assign(landing.style,{left:x*100+"%",top:y*100+"%"});
  const dart=add(landing,"div","","dart-projectile");
  const title=add(landing,"span",place.city,"dart-label");
  title.hidden=true;
  board.style.transformOrigin=x*100+"% "+y*100+"%";
  const play=(node,frames,options)=>node.animate(frames,{fill:"both",...options}).finished;
  try{
    await play(board,[{opacity:0,transform:"scale(.91) rotateX(11deg)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.16,1,.3,1)"});
    await play(dart,[
      {opacity:0,transform:"translate(36vw,42vh) rotate(74deg) scale(5.8)",filter:"blur(6px)"},
      {opacity:1,transform:"translate(15vw,4vh) rotate(39deg) scale(2.4)",offset:.48},
      {opacity:1,transform:"rotate(22deg) scale(1)",filter:"blur(0)"}
    ],{duration:570,easing:"cubic-bezier(.22,.57,.63,1)"});
    landing.classList.add("struck");
    title.hidden=false;
    await play(dart,[{transform:"rotate(22deg)"},{transform:"rotate(13deg)"},{transform:"rotate(25deg)"},{transform:"rotate(22deg)"}],{duration:240});
    selectPlace(place,true,true);
    board.animate([{transform:"scale(1)"},{transform:"scale(2.1)"}],
      {duration:700,fill:"forwards",easing:"cubic-bezier(.4,0,.25,1)"});
    await play(scene,[{opacity:1},{opacity:0}],{duration:700,easing:"ease-in-out"});
  }finally{scene.remove()}
}

async function showCityWeather(place,node){
  const [latitude,longitude]=place.position;
  const query=new URLSearchParams({latitude,longitude,timezone:"auto",
    current:"temperature_2m,weather_code",daily:"temperature_2m_min,temperature_2m_max",forecast_days:1});
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),6500);
  try{
    const response=await fetch("https://api.open-meteo.com/v1/forecast?"+query,{signal:controller.signal});
    if(!response.ok)throw Error();
    const {current,daily}=await response.json();
    const {temperature_2m:temp,weather_code:code,time}=current;
    if(!Number.isFinite(temp))throw Error();
    const condition=code===0?"晴":code<=2?"少云":code===3?"阴":code<=48?"雾":
      code<=57?"毛毛雨":code<=67?"雨":code<=77?"雪":code<=82?"阵雨":code<=86?"阵雪":"雷雨";
    const low=daily?.temperature_2m_min?.[0],high=daily?.temperature_2m_max?.[0];
    node.textContent=condition+" · "+Math.round(temp)+"°C";
    if(Number.isFinite(low)&&Number.isFinite(high))
      add(node,"small","今日 "+Math.round(low)+"–"+Math.round(high)+"°C · 当地 "+time.slice(11,16));
    const link=add(node,"a","Open-Meteo");
    link.href="https://open-meteo.com/";link.target="_blank";link.rel="noopener noreferrer";
  }catch{node.textContent="当地天气暂时无法获取。"}
  finally{clearTimeout(timeout)}
}

function showPlaces() {
  dialog.showModal();
}

function renderPlaces() {
  const list = get("place-list");
  list.replaceChildren();
  for (const place of records) {
    if (regionSelect.value !== "全部" && place.region !== regionSelect.value) continue;
    const button = add(list, "button", (place.base ? "✦ BASE · " : "") + regionFlags[place.region] + " " + place.label);
    if (place.english) add(button, "small", place.english).style.display = "block";
    button.onclick = () => {
      dialog.close();
      selectPlace(place, true);
    };
  }
}

for (const region of regions) {
  const option = add(regionSelect, "option", (regionFlags[region] || "") + " " + region);
  option.value = region;
}
regionSelect.onchange = renderPlaces;
get("open-places").onclick = showPlaces;
get("explore").onclick = () => {
  const osaka = records.find(place => place.city === "大阪");
  selectPlace(osaka, true);
};
for (const trigger of document.querySelectorAll("[data-section]")) {
  trigger.onclick = () => {
    const section = trigger.dataset.section;
    if (section === "游记") return location.assign("#library");
    get("section-name").textContent = section;
    const entries = get("entries");
    entries.replaceChildren();
    add(entries, "p", "暂未收录飞机票和景区门票扫描件。");
    const browse = add(entries, "button", "按地点查看到访记录");
    browse.onclick = () => {
      get("archive").close();
      showPlaces();
    };
    get("archive").showModal();
  };
}
renderPlaces();

function startGlobe() {
  const T = window.THREE;
  const renderer = new T.WebGLRenderer({alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-hidden", "true");
  root.prepend(renderer.domElement);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(35, 1, .1, 20);
  const earth = new T.Group();
  scene.add(earth);
  const geometry = new T.SphereGeometry(1, 256, 160);
  const surface = new T.MeshStandardMaterial({color:0x5578a0, roughness:.94});
  earth.add(new T.Mesh(geometry, surface));
  new T.TextureLoader().load("vendor/earthTexture.jpg", texture => {
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    surface.color.set(0xffffff);
    surface.map = texture;
    surface.needsUpdate = true;
    draw();
  });
  scene.add(new T.HemisphereLight(0xe7f2ff, 0x25385b, 1.35));
  const sun = new T.DirectionalLight(0xffeacd, 2.2);
  sun.position.set(3, 3, 2);
  scene.add(sun);
  const atmosphere = new T.Mesh(new T.SphereGeometry(1.014, 72, 48), new T.ShaderMaterial({
    transparent:true, depthWrite:false, blending:T.AdditiveBlending,
    vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
    fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-max(dot(normalize(n),normalize(v)),0.),4.);gl_FragColor=vec4(.12,.41,1.,rim*.40);}"
  }));
  scene.add(atmosphere);
  const clouds = new T.Mesh(geometry, new T.MeshBasicMaterial({
    transparent:true, depthWrite:false, opacity:0, color:0xeaf5ff
  }));
  clouds.scale.setScalar(1.005);
  earth.add(clouds);
  new T.TextureLoader().load("vendor/cloudTexture.jpg", texture => {
    clouds.material.alphaMap = texture;
    clouds.material.needsUpdate = true;
    draw();
    if (!reducedMotion.matches) {
      setInterval(() => {
        if (document.hidden || libraryProgress > 0 || camera.zoom > 5) return;
        clouds.rotation.y += .00032;
        renderer.render(scene,camera);
      }, 80);
    }
  });

  


  const radians = T.MathUtils.degToRad;
  const orientation = ([lat,lng]) => new T.Euler(radians(lat), radians(270 - lng), 0, "XYZ");
  function point([lat,lng]) {
    const latitude = radians(lat), longitude = radians(lng);
    return new T.Vector3(Math.cos(latitude)*Math.cos(longitude), Math.sin(latitude), -Math.cos(latitude)*Math.sin(longitude));
  }
  // Keep local north aligned above the chosen point.
  function aim(position) {
    const [lat,lng] = position;
    return new T.Quaternion().setFromEuler(orientation([lat, lng]));
  }
  const home = [30, 96];
  earth.quaternion.copy(aim(home));
  let distance = 4.05;
  let frame;
  // The library uses a second projection of the same scene. Preserve the
  // visitor's zoom, orientation and selected city when returning to the atlas.
  const bookCamera = camera.clone();
  let libraryProgress = 0, projectionFrame;
  window.addEventListener("library-view", event => {
    cancelAnimationFrame(projectionFrame);
    const from = libraryProgress, to = event.detail ? 1 : 0;
    const start = performance.now();
    function step(now) {
      const t = reducedMotion.matches ? 1 : Math.min(1, Math.max(0,(now-start)/900));
      libraryProgress = from + (to-from)*t*t*(3-2*t);
      draw();
      if(t < 1) projectionFrame=requestAnimationFrame(step);
    }
    step(start);
  });
  const projected = new T.Vector3();
  for (const place of records) {
    place.vector = point(place.position);
    place.button = add(labels, "button", place.city, "city");
    if (place.base) place.button.classList.add("base-city");
    place.button.title = place.label + (place.base ? " · BASE" : "");
    place.button.setAttribute("aria-label", place.button.title);
    place.button.setAttribute("aria-pressed","false");
    place.button.onclick = () => selectPlace(place, true);
  }

  const scheduleTerrain = regionalImagery(earth,camera,draw,root);
  const intro = document.querySelector(".intro");
  function draw() {
    if (camera.view && root.clientWidth <= 800 && (root.clientHeight > 500 || root.clientHeight >= root.clientWidth)) {
      // Keep the selected marker in the open space above the mobile card.
      const {fullWidth:w, fullHeight:h, offsetY} = camera.view;
      const y = selected && !details.hidden ? Math.round(h * .26) : timeline?.open ? .12*h : -.095*h;
      if (offsetY !== y) camera.setViewOffset(w,h,0,y,w,h);
    }
    intro.inert = timeline?.open || camera.zoom >= 1.65;
    intro.style.opacity = T.MathUtils.clamp((1.65-camera.zoom)/.65,0,1);
    if (camera.zoom >= 4 || root.classList.contains("closeup")) scheduleTerrain();
    root.classList.toggle("closeup",camera.zoom >= 1.25);
    clouds.material.opacity = .48 * Math.max(0, 1 - camera.zoom / 6);
    camera.position.z = distance;
    camera.updateMatrixWorld();
    if (libraryProgress && camera.view) {
      const {fullWidth:w,fullHeight:h,offsetX,offsetY}=camera.view;
      const diameter = Math.min(h*1.65,Math.max(w*.79,h*.96));
      const target = diameter/h*Math.sqrt(distance*distance-1)*Math.tan(radians(camera.fov/2));
      const mix = (a,b)=>T.MathUtils.lerp(a,b,libraryProgress);
      bookCamera.copy(camera);
      bookCamera.zoom = Math.exp(mix(Math.log(camera.zoom),Math.log(target)));
      bookCamera.setViewOffset(w,h,mix(offsetX,0),mix(offsetY,.473*h-diameter/2),w,h);
      renderer.render(scene,bookCamera);
      return;
    }
    renderer.render(scene, camera);
    timeline?.project();
    const width = root.clientWidth, height = root.clientHeight;
    const bounds = root.getBoundingClientRect();
    const reserved = Array.from(document.querySelectorAll("header, #timeline:not([hidden]), #log:not([hidden]), .intro:not([inert]), .zoom, .credit, #details:not([hidden])"), node => {
      const rect = node.getBoundingClientRect();
      return {l:rect.left-bounds.left-5,r:rect.right-bounds.left+5,t:rect.top-bounds.top-5,b:rect.bottom-bounds.top+5};
    });
    const occupied = [];
    const flying = document.body.classList.contains("flying");
    const priority = timeline?.current || selected || bottleTarget;
    const pins = [];
    const packed = priority ? [priority, ...records.filter(place => place !== priority)] : records;
    for (const place of packed) {
      projected.copy(place.vector).applyQuaternion(earth.quaternion);
      const front = projected.z > 1/distance + .045;
      projected.project(camera);
      const x = (projected.x + 1)*width/2;
      const y = (1 - projected.y)*height/2;
      const box = {l:x-8,r:x+place.city.length*13+20,t:y-10,b:y+(place.base ? 23 : 10)};
      const visible = (!timeline?.open || timeline.shown.has(place)) && (!flying || place.base) && front && !reserved.some(area => box.l<area.r && box.r>area.l && box.t<area.b && box.b>area.t) && box.l >= 0 && box.r < width && box.t >= 0 && box.b < height;
      place.button.disabled = flying;
      place.button.hidden = !visible;
      place.button.style.display = visible ? "" : "none";
      if(place.pin){
        place.pin.hidden=true;
        if(visible && !flying && !timeline?.open) pins.push({place,x,y});
      }
      if (!visible) continue;
      const overlap = occupied.some(other=>box.l<other.r&&box.r>other.l&&box.t<other.b&&box.b>other.t);
      place.button.textContent = overlap && !place.base && place !== priority ? "" : place.city;
      if (!overlap || place === selected) occupied.push(box);
      place.button.style.left = x + "px";
      place.button.style.top = y + "px";
    }
    // Reserve city labels first, then try nearby berths in screen space.
    const blocked=reserved.concat(occupied);
    for(const {place,x,y} of pins){
      for(const [dx,dy] of [[0,-35],[-30,0],[0,46],[36,-32],[-36,-32],[-36,34],[38,40]]){
        const cx=x+dx, cy=y+dy;
        if(cx<20||cy<23||cx>width-20||cy>height-23)continue;
        const area={l:cx-20,r:cx+20,t:cy-23,b:cy+23};
        if(blocked.some(b=>area.l<b.r&&area.r>b.l&&area.t<b.b&&area.b>b.t))continue;
        Object.assign(place.pin.style,{left:cx+"px",top:cy+"px"});
        place.pin.hidden=false;
        blocked.push(area);
        break;
      }
    }
  }

  function resize() {
    const width = root.clientWidth, height = root.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    const narrow = width <= 800 && (height > 500 || height >= width);
    const scale = narrow ? Math.min(.59, width/height) : .95;
    camera.fov = T.MathUtils.radToDeg(2*Math.atan(Math.tan(radians(17.5))/scale));
    camera.setViewOffset(width,height,narrow ? 0 : -.065*width,
      narrow ? -.095*height : -.025*height,width,height);
    camera.updateProjectionMatrix();
    draw();
  }
  new ResizeObserver(resize).observe(root);
  repaint = draw;
  new ResizeObserver(draw).observe(details);
  function moveTo(position, endZoom = camera.zoom) {
    const initialZoom = camera.zoom;
    cancelAnimationFrame(frame);
    stopZoom();
    const target = aim(position);
    if (reducedMotion.matches) {
      camera.zoom = endZoom;
      camera.updateProjectionMatrix();
      earth.quaternion.copy(target);
      draw();
      return;
    }
    const start = earth.quaternion.clone();
    const begin = performance.now();
    const tick = now => {
      const t = T.MathUtils.clamp((now-begin)/760,0,1);
      camera.zoom = initialZoom + (endZoom-initialZoom)*t*t*(3-2*t);
      camera.updateProjectionMatrix();
      earth.quaternion.slerpQuaternions(start,target,1-(1-t)**3);
      draw();
      if(t<1)frame=requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  focusGlobe = (place, random) => moveTo(place.position,random?2.5:Math.max(camera.zoom,2.5));
  const canvas = renderer.domElement;
  const ray = new T.Raycaster();
  const sphere = new T.Sphere(new T.Vector3(), 1);
  function globePoint(x,y) {
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2(
      2*(x-bounds.left)/bounds.width-1,
      1-2*(y-bounds.top)/bounds.height
    ),camera);
    return ray.ray.intersectSphere(sphere,new T.Vector3());
  }
  function align(from,to) {
    if (from && to) earth.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(from,to)).normalize();
  }
  function zoom(factor, anchor) {
    cancelAnimationFrame(frame);
    const before = anchor && globePoint(anchor.clientX,anchor.clientY);
    camera.zoom = T.MathUtils.clamp(camera.zoom*factor,.72,96);
    camera.updateProjectionMatrix();
    if (before) align(before,globePoint(anchor.clientX,anchor.clientY));
    draw();
  }
  let zoomFrame = 0;
  let goal = camera.zoom;
  function stepZoom(factor) {
    cancelAnimationFrame(zoomFrame);
    goal = T.MathUtils.clamp((zoomFrame ? goal : camera.zoom)*factor,.72,96);
    const start = camera.zoom;
    const begin = performance.now();
    function tick(now) {
      const t = reducedMotion.matches ? 1 : Math.min(1,Math.max(0,(now-begin)/300));
      zoom(start*Math.pow(goal/start,t*t*(3-2*t))/camera.zoom);
      zoomFrame = t < 1 ? requestAnimationFrame(tick) : 0;
    }
    zoomFrame = requestAnimationFrame(tick);
  }
  function stopZoom() {
    cancelAnimationFrame(zoomFrame);
    zoomFrame = 0;
  }
  get("zoom-in").onclick = () => stepZoom(1.8);
  get("zoom-out").onclick = () => stepZoom(1/1.8);
  get("reset").onclick = () => {details.querySelector(".close-detail")?.click();moveTo(home,1);};
  root.addEventListener("wheel",event=>{
    stopZoom();
    event.preventDefault();
    zoom(Math.exp(-T.MathUtils.clamp(event.deltaY,-160,160)*.005),event);
  },{passive:false});
  const fingers = new Map();
  function span() {
    const [a,b] = fingers.values();
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  }
  canvas.addEventListener("pointerdown",event=>{
    if (event.button!==0 || fingers.size>=2) return;
    cancelAnimationFrame(frame);
    stopZoom();
    canvas.setPointerCapture(event.pointerId);
    fingers.set(event.pointerId,event);
  });
  canvas.addEventListener("pointermove",event=>{
    const last = fingers.get(event.pointerId);
    if (!last) return;
    const previous = fingers.size===2 && span();
    fingers.set(event.pointerId,event);
    if (previous) {
      const [a,b] = fingers.values();
      zoom(span()/previous,{clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});
    } else {
      align(globePoint(last.clientX,last.clientY),globePoint(event.clientX,event.clientY));
      draw();
    }
  });
  canvas.addEventListener("lostpointercapture",event=>fingers.delete(event.pointerId));
  function track(position,zoomLevel){
    cancelAnimationFrame(frame);
    camera.zoom=zoomLevel;
    camera.updateProjectionMatrix();
    earth.quaternion.copy(aim(position));
    draw();
  }
  timeline = initTimeline({earth,moveTo,home,draw,track,camera,point});
  initFlights({earth, point, camera, renderer, scene, moveTo, draw, home, canvas});
  resize();
}

try {
  startGlobe();
} catch (error) {
  console.warn("3D globe unavailable", error);
  get("map-message").hidden = false;
  get("zoom").hidden = true;
  get("journey-toggle").hidden=true;
  get("pass-air").hidden=true;
  get("pass-log").disabled=true;
}

function journalLink(parent){
  const link=add(parent,"a","丹东 · 又见鸭绿江　↗","journal-link");
  link.href="journal/dandong.html";
  return link;
}
if(location.hash==="#dandong")selectPlace(records.find(p=>p.city==="丹东"),true);

function vladivostokLink(parent){
  const link=add(parent,"a","海参崴 · 去远东，看一看海　↗","journal-link vvo-link");
  link.href="journal/vladivostok.html";
}
if(location.hash==="#vladivostok")selectPlace(records.find(p=>p.city==="海参崴"),true);

const journeyToggle=get("journey-toggle"), journeyMenu=get("journey-menu");
function setJourneyMenu(open){
  journeyMenu.hidden=!open;
  journeyToggle.setAttribute("aria-expanded",String(open));
}
journeyToggle.onclick=()=>setJourneyMenu(journeyMenu.hidden);
journeyMenu.onclick=()=>{setJourneyMenu(false);journeyToggle.focus()};
document.addEventListener("click",e=>{
  if(!journeyToggle.parentElement.contains(e.target))setJourneyMenu(false);
});
journeyToggle.parentElement.addEventListener("focusout",e=>{
  if(e.relatedTarget&&!journeyToggle.parentElement.contains(e.relatedTarget))setJourneyMenu(false);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!journeyMenu.hidden){setJourneyMenu(false);journeyToggle.focus()}
});

window.addEventListener("DOMContentLoaded", () => {
  const target = {"#places":"#open-places","#journeys":"#journey-toggle","#tickets":'[data-section="票根"]',"#bottle":"#open-bottle"}[location.hash];
  if (target) {
    window.history.replaceState(null,"",location.pathname+location.search);
    document.querySelector(target).click();
  }
});
if(location.hash==="#osaka")get("explore").click();
