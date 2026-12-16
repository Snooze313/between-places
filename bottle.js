(()=>{
  const endpoint="https://douhcsiqxeaipesrhomn.supabase.co/rest/v1/travel_bottles", publicKey="sb_publishable_L_apa_eXpSqI9A6P_sCLSw_4EhwRgK3";
  const panel=get("bottle"),form=get("bottle-form"),trip=get("bottle-trip"),stamp=get("postmark");
  const write=get("write-tab"),read=get("read-tab"),mail=get("mail"),list=get("bottle-list");
  const status=get("bottle-status"),more=get("bottle-more"),send=get("bottle-send");
  const headers={apikey:publicKey};
  const routes=new Map(trips.map(t=>[t.months.split(" ")[0],t]));
  const cityNames=records.map(p=>p.city);
  const keyCity={"2017.08":"丹东","2025.01":"大阪","2026.08":"海参崴","2026.10":"首尔"};
  const stops=id=>[...new Set(routes.get(id)?.stops||cityNames)];
  const anchor=id=>keyCity[id]||(id==="general"?"成都":stops(id).find(c=>c!=="成都"));
  trip.add(new Option("不指定旅程 · 写给之昊","general"));
  for(const [id,t] of [...routes].reverse())trip.add(new Option(t.title,id));
  let letters=[],cityFilter="",limit=10,loading=false,failed=false,version=0,busy=false;
  const isPublic=()=>form.elements.visibility.value==="public";
  // The postal line is part of the public letter. Older letters have no postmark.
  function unpack(row){
    const line=row.body.split("\n",1)[0];
    const city=line.startsWith("📍 ")?line.slice(3):"";
    const marked=city && stops(row.trip).includes(city) && row.body.includes("\n");
    return {...row,city:marked?city:anchor(row.trip),body:marked?row.body.slice(line.length+1):row.body};
  }
  function refreshStamp(){
    stamp.replaceChildren(...stops(trip.value).map(c=>new Option(c,c)));
    stamp.value=cityFilter && stops(trip.value).includes(cityFilter)?cityFilter:anchor(trip.value);
    updatePrivacy();
  }
  function updatePrivacy(){
    get("stamp-label").hidden=!isPublic();
    form.elements.body.maxLength=isPublic()?600-("📍 "+stamp.value+"\n").length:600;
  }
  function render(){
    if(mail.hidden)return;
    list.replaceChildren();
    const rows=letters.filter(row=>cityFilter?row.city===cityFilter:row.trip===trip.value);
    mail.querySelector("h3").textContent=cityFilter?cityFilter+" · 公开来信":"公开来信";
    for(const row of rows.slice(0,limit)){
      const note=add(list,"article","");
      add(note,"strong",row.nickname);
      add(note,"span","　"+row.city+" · "+new Date(row.created_at).toLocaleDateString("zh-CN"));
      add(note,"p",row.body);
      if(cityFilter)add(note,"span",routes.get(row.trip)?.title||"写给之昊");
    }
    if(!rows.length)list.textContent=loading?"正在打捞…":failed?"暂时无法加载来信。":"这里还没有公开留言。";
    more.hidden=!failed && rows.length<=limit;
    more.textContent=failed?"重新加载":"再捞几封";
  }
  function syncPins(){
    for(const place of records){
      const rows=letters.filter(row=>row.city===place.city);
      if(!rows.length){place.pin?.remove();delete place.pin;continue}
      if(!place.button)continue;
      if(!place.pin){
        const pin=place.pin=add(labels,"button","","sea-pin");
        pin.hidden=true;
        const icon=add(pin,"img","");
        icon.src="tide/bottle.svg";icon.alt="";
        add(pin,"span","");
        pin.onclick=()=>open(place.city);
      }
      place.pin.lastChild.textContent=rows.length>1?rows.length:"";
      place.pin.title=place.city+" · "+rows.length+" 封公开来信";
      place.pin.setAttribute("aria-label",place.pin.title);
    }
    repaint();
  }
  async function load(){
    const request=++version;
    loading=true;failed=false;render();
    try{
      const rows=[];
      for(;;){
        const query=new URLSearchParams({select:"trip,nickname,body,created_at",visibility:"eq.public",order:"created_at.desc,id.desc",limit:200,offset:rows.length});
        const response=await fetch(endpoint+"?"+query,{headers,cache:"no-store",signal:AbortSignal.timeout(8000)});
        if(!response.ok)throw Error();
        const batch=await response.json();
        if(request!==version)return;
        rows.push(...batch);
        if(batch.length<200)break;
      }
      letters=rows.map(unpack);
      syncPins();
    }catch{if(request===version)failed=true}
    finally{if(request===version){loading=false;render()}}
  }
  function mode(reading){
    form.hidden=reading;mail.hidden=!reading;
    read.setAttribute("aria-pressed",reading);
    write.setAttribute("aria-pressed",!reading);
    get("trip-label").hidden=reading&&!!cityFilter;
    get("all-trips").hidden=!cityFilter;
    if(reading)render();
    status.textContent="";
  }
  function open(city=""){
    if(busy)return;
    cityFilter=city;limit=10;
    if(!form.elements.body.value){
      const id=get("journeys").value;
      const first=letters.find(r=>r.city===city);
      trip.value=first?.trip||trips[id]?.months.split(" ")[0]||"general";
      refreshStamp();
    }
    mode(!!city);
    panel.showModal();
    panel.scrollTop=panel.querySelector(".station").scrollTop=0;
    load();
  }
  get("open-bottle").onclick=()=>open();
  get("bottle-close").onclick=()=>panel.close();
  write.onclick=()=>mode(false);
  read.onclick=()=>mode(true);
  get("all-trips").onclick=()=>{cityFilter="";limit=10;mode(true)};
  more.onclick=()=>{if(failed)load();else{limit+=10;render()}};
  trip.onchange=()=>{cityFilter="";limit=10;refreshStamp();render()};
  stamp.onchange=updatePrivacy;
  form.onchange=updatePrivacy;
  refreshStamp();
  load();
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!busy)load()});
  function toast(text){
    const message=add(document.body,"div",text,"sea-notice");
    message.setAttribute("role","status");
    setTimeout(()=>message.remove(),3500);
  }
  async function seal(){
    if(!panel.open||reducedMotion.matches)return;
    const start=send.getBoundingClientRect(),end=get("vessel").getBoundingClientRect();
    const letter=add(panel,"div","","sealing");
    const x=start.left+start.width/2,y=start.top;
    Object.assign(letter.style,{left:x-37+"px",top:y-24+"px"});
    const dx=end.left+end.width*.6-x,dy=end.top+end.height*.3-y;
    try{
      await letter.animate([
        {transform:"scale(.4)",opacity:0},
        {transform:"translateY(-40px) rotate(-8deg)",opacity:1,offset:.24},
        {transform:`translate(${dx}px,${dy}px) rotate(112deg) scale(.12)`,opacity:0}
      ],{duration:620,easing:"ease-in-out"}).finished;
    }finally{letter.remove()}
  }
  async function deliver(city){
    if(!panel.open)return;
    const vessel=get("vessel");
    const pin=city && records.find(p=>p.city===city)?.pin;
    if(!pin){
      if(!reducedMotion.matches){
        await vessel.animate([{translate:"0 0"},{translate:"0 -45px",opacity:0,scale:.62}],
          {duration:600,easing:"ease-in"}).finished;
      }
      panel.close();
      toast(city?"公开信已投出 · "+city:"信已封好，只有之昊能看到。");
      return;
    }
    if(timeline?.open)timeline.close();
    if(!get("log").hidden)get("exit-log").click();
    details.querySelector(".close-detail")?.click();
    const place=records.find(p=>p.city===city);
    bottleTarget=place;
    const rect=vessel.getBoundingClientRect();
    const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
    const h=vessel.offsetHeight;
    panel.close();
    focusGlobe(place);
    if(!reducedMotion.matches){
      const flying=add(document.body,"img","","flying-bottle");
      flying.src=vessel.src;flying.alt="";
      Object.assign(flying.style,{height:h+"px",top:y-h/2+"px",left:x-h/4+"px"});
      pin.style.opacity=0;
      await new Promise(resolve=>{
        const start=performance.now();
        function frame(now){
          const t=Math.min(1,(now-start)/1200), k=t*t*(3-2*t);
          const end=pin.getBoundingClientRect();
          const dx=(end.width?end.left+end.width/2:innerWidth/2)-x;
          const dy=(end.height?end.top+end.height/2:innerHeight/2)-y;
          flying.style.transform=`translate(${dx*k}px,${dy*k-Math.sin(t*Math.PI)*Math.min(110,innerHeight*.15)}px) rotate(${20+Math.sin(t*2*Math.PI)*25}deg) scale(${1-k+k*34/h})`;
          if(t<1)requestAnimationFrame(frame);else resolve();
        }
        requestAnimationFrame(frame);
      });
      flying.remove();
      pin.style.opacity="";
    }
    bottleTarget=undefined;
    toast("漂流瓶已抵达"+city+"，轻点瓶子读信。");
  }
  send.disabled=false;
  form.onsubmit=async e=>{
    e.preventDefault();
    if(busy)return;
    const body=form.elements.body.value.trim(),nickname=form.elements.nickname.value.trim();
    const city=isPublic()?stamp.value:"";
    if(!nickname||!body){status.textContent="请填好昵称和留言。";return}
    if(body.length>form.elements.body.maxLength){status.textContent="请为城市邮戳留出空间，再精简几字。";return}
    if(city&&!confirm("昵称和留言将公开显示在"+city+"旁边，确认投出吗？"))return;
    const data={trip:trip.value,nickname,body:city?"📍 "+city+"\n"+body:body,visibility:form.elements.visibility.value};
    busy=true;
    const controls=[trip,write,read,...form.elements];
    controls.forEach(el=>el.disabled=true);
    status.textContent="正在封装信件…";
    let saved=false;
    try{
      const response=await fetch(endpoint,{method:"POST",signal:AbortSignal.timeout(12000),headers:{...headers,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(data)});
      if(!response.ok)throw Error();
      saved=true;
      status.textContent="信已封好。";
      await Promise.all([seal(),city?load():null]);
      form.reset();refreshStamp();
      await deliver(city);
    }catch{
      status.textContent=saved?"信已投出。":"未能确认投递，文字已保留。请稍后再试。";
    }finally{
      busy=false;
      controls.forEach(el=>el.disabled=false);
    }
  };
})();
