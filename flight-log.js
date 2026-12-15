function initFlights({earth,point,camera,renderer,scene,moveTo,draw,home,canvas}) {
  const panel = get("log");
  const year = get("year");
  const list = get("routes");
  const layer = new THREE.Group();
  earth.add(layer);
  const routes = new Map();
  const lines = [];
  const buttons = new Map();
  let active, animation;
  const plane = add(root,"span","✈","flight-plane");
  plane.hidden = true;
  plane.setAttribute("aria-hidden","true");
  const airport = code => point(airports[code].slice(1));
  const duration = mins => Math.floor(mins/60)+"小时"+mins%60+"分";
  add(year,"option","2023 年起 · 全部").value="";
  for(const value of [...new Set(flights.map(f=>f.month.slice(0,4)))].sort().reverse()) add(year,"option",value);

  function stop() {
    cancelAnimationFrame(animation);
    plane.hidden=true;
    active=undefined;
  }
  function arc(a,b,count) {
    const angle=a.angleTo(b);
    return Array.from({length:count+1},(_,i)=>{
      const t=i/count;
      return a.clone().lerp(b,t).normalize().multiplyScalar(1.008+Math.sin(t*Math.PI)*angle*.13);
    });
  }
  // Anchor each screenshot bend and airport, sharing 120 animation intervals by distance.
  function tracedPath(f) {
    const pts=[f.origin,...f.trace,f.destination].map(v=>typeof v==="string"?airport(v):point(v));
    const lengths=pts.slice(1).map((v,i)=>v.angleTo(pts[i]));
    const total=lengths.reduce((a,b)=>a+b,0);
    const path=[];
    let distance=0;
    lengths.forEach((length,i)=>{
      distance+=length;
      const end=Math.round(distance/total*(120-lengths.length))+i+1;
      const count=end-path.length;
      for(let j=0;j<count;j++){
        path.push(pts[i].clone().lerp(pts[i+1],j/count).normalize().multiplyScalar(1.009));
      }
    });
    return path.concat(pts.at(-1).clone().multiplyScalar(1.009));
  }
  function choose(route,flightIndex=0) {
    stop();
    active=route;
    for(const item of routes.values()){
      if(item!==route){if(item.extra)item.extra.visible=true;item.line.geometry.setFromPoints(item.overview);item.line.geometry.computeBoundingSphere();}
      item.line.material.color.set(item===route?0xffcf77:0x90c9ff);
      item.line.material.opacity=item===route?1:.24;
      buttons.get(item).setAttribute("aria-pressed",item===route);
    }
    details.hidden=false;
    details.replaceChildren();
    const close=add(details,"button","×","close-detail");
    close.setAttribute("aria-label","收起航线");
    close.onclick=()=>{details.hidden=true;render();};
    const first=route.items[0];
    add(details,"small",first.origin+" ↔ "+first.destination);
    add(details,"h2",airports[first.origin][0]+" · "+airports[first.destination][0]);
    const current=route.items[flightIndex];
    const km=route.angle*6371.0088;
    add(details,"p","大圆距离约 "+Math.round(km).toLocaleString()+" km · "+Math.round(km/1.852)+" NM");
    if(current.reportedKm)add(details,"p","航旅纵横里程 "+current.reportedKm+" km");
    if(current.via){
      add(details,"p","经停"+airports[current.via][0]);
      add(details,"p","两段大圆合计约 "+Math.round(route.viaKm)+" km");
    }
    add(details,"p",current.trace?"按截图近似绘制 · 非 GPS 轨迹":"航路示意 · 非实飞轨迹");
    for(const [index,flight] of route.items.entries()){
      const replay=add(details,"button","▷ "+flight.month.replace("-",".")+"　"+[flight.origin,flight.via,flight.destination].filter(Boolean).join(" → "),"segment");
      replay.setAttribute("aria-pressed",flight===current);
      replay.onclick=()=>{
        const scroll=details.scrollTop;
        choose(route,index);
        details.scrollTop=scroll;
        details.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      };
      add(details,"p",flight.company+" · "+duration(flight.minutes));
      const model=add(details,"p","","aircraft-type");
      if(flight.icon) add(model,"span","",flight.icon).setAttribute("aria-hidden","true");
      model.append((flight.aircraft || "执飞机型待核实")+(flight.seats?" · "+flight.seats+" 座":""));
    }
    plane.textContent=current.aircraft?"":"✈";
    plane.className="flight-plane "+(current.icon||"");
    const path=current.trace ? tracedPath(current) : current.via ? route.viaPath : current.origin===first.origin?route.path:[...route.path].reverse();
    route.line.geometry.setFromPoints(path);
    route.line.geometry.computeBoundingSphere();
    if(route.extra) route.extra.visible=!current.via;
    details.scrollTop=0;
    const middle=route.path[60].clone().normalize();
    moveTo([THREE.MathUtils.radToDeg(Math.asin(middle.y)),THREE.MathUtils.radToDeg(Math.atan2(-middle.z,middle.x))],
      Math.min(4,1.2/route.angle));
    if(reducedMotion.matches)return;
    const start=performance.now()+800;
    function fly(now){
      if(active!==route)return;
      const t=Math.min(1,(now-start)/3600);
      if(t>=0){
        const index=Math.min(119,Math.floor(t*120));
        const project=v=>v.clone().applyQuaternion(earth.quaternion).project(camera);
        const a=project(path[index]), b=project(path[index+1]);
        const v=a.clone().lerp(b,t*120-index);
        plane.hidden=path[index].clone().applyQuaternion(earth.quaternion).z<.25;
        plane.style.left=(v.x+1)*50+"%";
        plane.style.top=(1-v.y)*50+"%";
        plane.style.transform="translate(-50%,-50%) rotate("+Math.atan2((a.y-b.y)*root.clientHeight,(b.x-a.x)*root.clientWidth)+"rad)";
      }
      if(t<1)animation=requestAnimationFrame(fly);
      else plane.hidden=true;
    }
    animation=requestAnimationFrame(fly);
  }
  function render(){
    stop();
    details.hidden=true;
    routes.clear();
    buttons.clear();
    lines.length=0;
    for(const child of [...layer.children]){
      child.geometry.dispose();
      child.material.dispose();
      layer.remove(child);
    }
    const rows=flights.filter(f=>f.month.startsWith(year.value)).reverse();
    const codes=new Set();
    for(const f of rows){
      if(f.via)codes.add(f.via);
      codes.add(f.origin);codes.add(f.destination);
      const key=[f.origin,f.destination].sort().join("/");
      if(!routes.has(key))routes.set(key,{items:[]});
      routes.get(key).items.push(f);
    }
    const total=rows.reduce((sum,f)=>sum+f.minutes,0);
    get("stats").textContent=rows.length+" 次飞行 · "+codes.size+" 座机场 · "+routes.size+" 条航线\n"+duration(total);
    list.replaceChildren();
    for(const route of [...routes.values()].sort((a,b)=>b.items.length-a.items.length)){
      const {origin,destination}=route.items[0];
      const a=airport(origin),b=airport(destination);
      route.angle=a.angleTo(b);
      route.path=arc(a,b,120);
      const stopover=route.items.find(f=>f.via);
      if(stopover){
        const start=airport(stopover.origin), stop=airport(stopover.via), end=airport(stopover.destination);
        const length=start.angleTo(stop)+stop.angleTo(end);
        route.viaKm=length*6371.0088;
        const split=Math.round(120*start.angleTo(stop)/length);
        route.viaPath=stopover.trace ? tracedPath(stopover) : arc(start,stop,split).concat(arc(stop,end,120-split).slice(1));
        if(route.items.length>1){
        route.extra=new THREE.Line(new THREE.BufferGeometry().setFromPoints(route.viaPath),
          new THREE.LineBasicMaterial({color:0x95e4ef,transparent:true,opacity:.8}));
        route.extra.userData={route,index:route.items.indexOf(stopover)};
        layer.add(route.extra);
        lines.push(route.extra);
        }
      }
      const direct=route.items.find(f=>!f.via);
      route.overview=direct?.trace ? tracedPath(direct) : direct ? route.path : route.viaPath;
      route.line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(route.overview),
        new THREE.LineBasicMaterial({color:0xffce84,transparent:true,opacity:.8}));
      route.line.userData.route=route;
      layer.add(route.line);
      lines.push(route.line);
      const button=add(list,"button",airports[origin][0]+" ↔ "+airports[destination][0]);
      add(button,"small","大圆 "+Math.round(route.angle*6371.0088)+" km · "+route.items.length+" 次");
      if(stopover){
        const viaButton=add(list,"button","↳ "+stopover.month+" 经停"+airports[stopover.via][0]+" · "+stopover.reportedKm+" km");
        viaButton.onclick=()=>choose(route,route.items.indexOf(stopover));
      }
      buttons.set(route,button);
      button.onclick=()=>choose(route);
    }
    const vertices=[...codes].map(code=>airport(code).multiplyScalar(1.009));
    layer.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(vertices),new THREE.PointsMaterial({color:0xffedbf,size:5,sizeAttenuation:false})));
    moveTo(home,1.12);
    draw();
  }
  let down;
  canvas.addEventListener("pointerdown",e=>{down=[e.clientX,e.clientY];});
  canvas.addEventListener("click",e=>{
    if(panel.hidden||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
    const rect=canvas.getBoundingClientRect();
    const ray=new THREE.Raycaster();
    ray.params.Line.threshold=.018/camera.zoom;
    ray.setFromCamera(new THREE.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),camera);
    const hit=ray.intersectObjects(lines,false).find(h=>h.point.z>.23);
    if(hit)choose(hit.object.userData.route,hit.object.userData.index);
  });
  year.onchange=render;
  function toggle(){
    const open=panel.hidden;
    if(open)details.querySelector(".close-detail")?.click();
    panel.hidden=!open;
    layer.visible=open;
    document.body.classList.toggle("flying",open);
    get("fly").setAttribute("aria-pressed",open);
    if(open)render();
    else{
      stop();
      details.hidden=true;
      details.replaceChildren();
      moveTo(home,1);
    }
  }
  get("fly").onclick=toggle;
  get("exit-log").onclick=toggle;
}
