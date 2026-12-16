function initTimeline({earth,moveTo,home,draw,track,camera,point}) {
  const panel=get("timeline"), toggle=get("history"), slider=get("years");
  const choices=get("journeys"), play=get("time-play");
  const places=new Map(records.map(p=>[p.city,p]));
  const events=trips.map((trip,id)=>({
    id, title:trip.title, date:trip.start || trip.months.split(" ")[0],
    stops:trip.stops.map(city=>places.get(city))
  }));
  // Keep the authored order within a trip. Other visits are independent stops.
  for(const place of records){
    const dates=place.dates;
    for(const date of dates){
      if(trips.some(t=>t.stops.includes(place.city)&&t.months.split(" ").some(m=>date.startsWith(m))))continue;
      events.push({title:"到访记录",date:date.split(" ")[0],stops:[place]});
    }
  }
  events.sort((a,b)=>a.date.localeCompare(b.date));
  const all=events.flatMap(event=>event.stops.map((place,step)=>({event,place,step,year:trips[event.id]?.years?.[step]??+event.date.slice(0,4)})));
  const state={open:false,shown:new Set(),current:null,close,project};
  const ticks=[];
  add(choices,"option","全部行程").value="";
  trips.forEach((trip,id)=>add(choices,"option",trip.title).value=id);
  const line=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xffd078}));
  line.visible=false;
  const trail=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({
    color:0xffd078,transparent:true,opacity:.36,depthWrite:false
  }));
  trail.visible=false;
  earth.add(line,trail);
  const marker=add(root,"span","","time-marker");
  marker.setAttribute("aria-hidden","true");
  marker.hidden=true;
  let sequence=all,index=-1,timer,raf,motion;
  function pause(){
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    timer=raf=null;
    play.textContent=motion?"继续":"播放";
  }
  function resetMotion(){
    motion=null;
    marker.hidden=true;
    pause();
  }
  function project(){
    if(!motion)return;
    const screen=v=>v.clone().applyQuaternion(earth.quaternion).project(camera);
    const a=screen(motion.tip),b=screen(motion.heading);
    const w=root.clientWidth,h=root.clientHeight;
    marker.hidden=motion.tip.clone().applyQuaternion(earth.quaternion).z<.26;
    marker.style.left=(1+a.x)*w/2+"px";
    marker.style.top=(1-a.y)*h/2+"px";
    marker.style.transform="translate(-50%,-50%) rotate("+Math.atan2((a.y-b.y)*h,(b.x-a.x)*w)+"rad)";
  }
  function mark(year){
    slider.value=year;
    get("time-year").textContent=year;
    slider.style.setProperty("--progress",100*(year-slider.min)/(slider.max-slider.min)+"%");
    for(const tick of ticks)tick.setAttribute("aria-pressed",+tick.textContent===year);
  }
  function highlight(place){
    state.current?.button.classList.remove("now");
    state.current=place;
    place?.button.classList.add("now");
  }
  function overview(year){
    resetMotion();
    choices.value="";
    sequence=all;
    index=-1;
    highlight(null);
    trail.visible=line.visible=false;
    mark(year);
    state.shown=new Set(all.filter(s=>s.year<=year).map(s=>s.place));
    const count=new Set(all.filter(s=>s.year===year).map(s=>s.place)).size;
    get("time-stop").textContent="累计 "+state.shown.size+" 个地点";
    get("time-note").textContent=count?"当年记录涉及 "+count+" 个地点":"当年暂无记录";
    get("time-prev").disabled=firstInYear()===0;
    get("time-next").disabled=false;
    const last=all.filter(s=>s.year<=year && s.place.city!=="成都").at(-1);
    moveTo(last?.place.position || home,1.18);
  }
  // Match only dated, directed legs, including stops such as Yichang.
  function leg(event,k){
    const from=event.stops[k-1],to=event.stops[k];
    const months=trips[event.id].months.split(" ").map(m=>m.slice(0,7).replace(".","-"));
    const flight=flights.find(f=>{
      if(!months.includes(f.month))return false;
      const a=cityOf(f.origin),b=cityOf(f.destination),via=f.via&&cityOf(f.via);
      return (a===from.city && (b===to.city || via===to.city)) ||
        (via===from.city && b===to.city);
    });
    let bends=flight?.trace || (flight?.via?[flight.via]:[]);
    if(flight?.via){
      const split=bends.indexOf(flight.via);
      if(to.city===cityOf(flight.via))bends=bends.slice(0,split);
      if(from.city===cityOf(flight.via))bends=bends.slice(split+1);
    }
    const anchors=[from.vector,...bends.map(b=>point(typeof b==="string"?airports[b].slice(1):b)),to.vector];
    const lengths=[0];
    for(let j=1;j<anchors.length;j++)lengths.push(lengths[j-1]+anchors[j-1].angleTo(anchors[j]));
    const distance=lengths.at(-1);
    let j=1;
    const path=Array.from({length:181},(_,n)=>{
      const d=distance*n/180;
      while(j<anchors.length-1 && lengths[j]<d)j++;
      const t=(d-lengths[j-1])/(lengths[j]-lengths[j-1]||1);
      return anchors[j-1].clone().lerp(anchors[j],t).normalize().multiplyScalar(1.003);
    });
    return {flight,path,distance,zoom:THREE.MathUtils.clamp((root.clientWidth<=800?1.1:.78)/distance,1.65,36)};
  }
  for(const event of events)event.legs=event.stops.map((_,k)=>k?leg(event,k):null);
  function connect(event,step){
    trail.visible=step>1;
    if(trail.visible){
      trail.geometry.dispose();
      trail.geometry=new THREE.BufferGeometry().setFromPoints(event.legs.slice(1,step).flatMap(l=>l.path));
    }
    line.visible=step>0;
    if(!step)return;
    line.geometry.dispose();
    line.geometry=new THREE.BufferGeometry().setFromPoints(event.legs[step].path);
  }
  function advance(){
    timer=null;
    const next=sequence[index+1];
    if(!next?.step || reducedMotion.matches)return show(index+1,true);
    const {event,step,place}=next;
    const {flight,path,distance,zoom}=event.legs[step];
    connect(event,step);
    marker.className="time-marker "+(flight?(flight.icon||"jet"):"waypoint");
    const start=event.stops[step-1];
    get("time-stop").textContent=start.city+" → "+place.city;
    get("time-note").textContent=flight?flight.company+(flight.trace?" · 截图近似航迹":" · 航线示意"):"行程示意";
    const duration=2400+Math.min(2400,distance*4400);
    const initial=camera.zoom;
    let elapsed=0,last;
    motion={tip:path[0],heading:path[1],resume(){
      last=performance.now();
      play.textContent="暂停";
      raf=requestAnimationFrame(tick);
    }};
    function tick(now){
      elapsed+=Math.max(0,now-last);
      last=now;
      const t=Math.min(1,elapsed/duration);
      const progress=t*t*(3-2*t);
      const n=progress*180,i=Math.min(179,Math.floor(n));
      const tip=path[i].clone().lerp(path[i+1],n-i);
      motion.tip=tip;
      motion.heading=tip.clone().add(path[Math.min(180,i+4)]).sub(path[Math.max(0,i-3)]);
      const end=i+1;
      const attr=line.geometry.attributes.position;
      // Restore the last partial edge before extending the moving line tip.
      for(let j=motion.previous??0;j<=i;j++)attr.setXYZ(j,path[j].x,path[j].y,path[j].z);
      motion.previous=i+1;
      attr.setXYZ(end,tip.x,tip.y,tip.z);
      attr.needsUpdate=true;
      line.geometry.setDrawRange(0,end+1);
      const center=tip.clone().lerp(path[90],.32*Math.sin(Math.PI*t)).normalize();
      const z=Math.min(1,t*2.4);
      track([THREE.MathUtils.radToDeg(Math.asin(center.y)),THREE.MathUtils.radToDeg(Math.atan2(-center.z,center.x))],
        initial+(zoom-initial)*z*z*(3-2*z));
      if(t<1)raf=requestAnimationFrame(tick);
      else show(index+1,true);
    }
    motion.resume();
  }
  function show(i,playing=false){
    resetMotion();
    index=i;
    const {event,place,step,year}=sequence[i];
    mark(year);
    highlight(place);
    state.shown=new Set(sequence.slice(0,i+1).map(s=>s.place));
    connect(event,step);
    get("time-stop").textContent=place.city+(event.stops.length>1?"　"+(step+1)+" / "+event.stops.length:"");
    get("time-note").textContent=event.id===undefined?event.date+" · "+event.title:(trips[event.id].stopNotes?.[step] ?? event.title);
    get("time-prev").disabled=i===0;
    get("time-next").disabled=i===sequence.length-1;
    moveTo(place.position,event.legs[step || 1]?.zoom || 2.1);
    if(i===sequence.length-1)play.textContent="重播";
    else if(playing){
      play.textContent="暂停";
      timer=setTimeout(advance,step && !reducedMotion.matches?950:1600);
    }
  }
  for(let year=+slider.min;year<=+slider.max;year++){
    const tick=add(get("ticks"),"button",String(year));
    tick.onclick=()=>overview(year);
    tick.classList.toggle("recorded",all.some(s=>s.year===year));
    ticks.push(tick);
  }
  slider.oninput=()=>overview(+slider.value);
  choices.onchange=()=>{
    if(choices.value==="")return overview(+slider.max);
    sequence=all.filter(s=>s.event.id===+choices.value);
    show(0,true);
  };
  get("time-all").onclick=()=>{choices.value="";sequence=all;show(0,true);};
  function firstInYear(){
    const start=all.findIndex(s=>s.year>=+slider.value);
    return start<0?0:start;
  }
  play.onclick=()=>{
    if(timer || raf)return pause();
    if(motion)return motion.resume();
    if(index<0)return show(firstInYear(),true);
    if(index===sequence.length-1)return show(0,true);
    advance();
  };
  get("time-prev").onclick=()=>show(Math.max(0,(index<0?firstInYear():index)-1));
  get("time-next").onclick=()=>show(index<0?firstInYear():Math.min(sequence.length-1,index+1));
  function close(){
    if(!state.open)return;
    resetMotion();
    highlight(null);
    trail.visible=line.visible=false;
    state.open=false;
    panel.hidden=true;
    document.body.classList.remove("replaying");
    toggle.setAttribute("aria-pressed","false");
    moveTo(home,1);
    draw();
  }
  toggle.hidden=false;
  toggle.onclick=()=>{
    if(state.open)return close();
    if(!get("log").hidden)get("exit-log").click();
    details.querySelector(".close-detail")?.click();
    state.open=true;
    document.body.classList.add("replaying");
    panel.hidden=false;
    toggle.setAttribute("aria-pressed","true");
    overview(+slider.max);
  };
  get("time-close").onclick=()=>{close();get("journey-toggle").focus();};
  for(const button of document.querySelectorAll("header button:not(#history):not(#journey-toggle),#reset"))button.addEventListener("click",close,true);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&state.open)close();});
  for(const type of ["pointerdown","wheel"])root.addEventListener(type,()=>{if(timer || raf)pause();});
  return state;
}
