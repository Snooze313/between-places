(()=>{
  const endpoint="https://douhcsiqxeaipesrhomn.supabase.co/rest/v1/travel_bottles", publicKey="sb_publishable_L_apa_eXpSqI9A6P_sCLSw_4EhwRgK3";
  const dialog=get("bottle"), form=get("bottle-form"), select=get("bottle-trip");
  const list=get("bottle-list"), more=get("bottle-more"), status=get("bottle-status"), send=get("bottle-send");
  const option=(id,label)=>select.add(new Option(label,id));
  option("general","不指定旅程 · 写给之昊");
  for(const trip of [...trips].reverse())option(trip.months.split(" ")[0],trip.title);
  const headers={apikey:publicKey};
  const notice=document.createElement("p");
  notice.setAttribute("role","status");
  list.after(notice);
  let generation=0,offset=0;
  async function load(append=false){
    const batch=++generation;
    more.hidden=true;
    notice.textContent="正在打捞…";
    if(!append){list.replaceChildren();offset=0}
    if(!endpoint){list.textContent="留言服务尚未连接。";return}
    const query=new URLSearchParams({select:"nickname,body,created_at",visibility:"eq.public",trip:"eq."+select.value,order:"created_at.desc",limit:"11",offset:String(offset)});
    try{
      const read=()=>fetch(endpoint+"?"+query,{headers,cache:"no-store"});
      const r=await read().catch(()=>read());
      if(!r.ok)throw Error();
      const rows=await r.json();
      if(batch!==generation)return;
      notice.textContent="";
      more.textContent="再捞几封";
      for(const row of rows.slice(0,10)){
        const note=add(list,"article","");
        add(note,"strong",row.nickname);
        add(note,"span","　"+new Date(row.created_at).toLocaleDateString("zh-CN"));
        add(note,"p",row.body);
        offset++;
      }
      if(!offset)list.textContent="这里还没有公开留言。";
      more.hidden=rows.length<=10;
    }catch{
      if(batch===generation){notice.textContent="公开留言暂时无法加载。";more.hidden=false;more.textContent="重新加载"}
    }
  }
  get("open-bottle").onclick=()=>{
    const id=get("journeys").value;
    if(!form.elements.body.value && id!=="" && trips[id])select.value=trips[id].months.split(" ")[0];
    dialog.showModal();
    if(!endpoint)status.textContent="漂流瓶尚未开放，暂时无法发送。";
    load();
  };
  get("bottle-close").onclick=()=>dialog.close();
  more.onclick=()=>load(true);
  select.onchange=()=>{if(endpoint)status.textContent="";load()};
  send.disabled=!endpoint;
  form.onsubmit=async e=>{
    e.preventDefault();
    if(send.disabled)return;
    const data={trip:select.value,nickname:form.elements.nickname.value.trim(),body:form.elements.body.value.trim(),visibility:form.elements.visibility.value};
    if(!data.nickname||!data.body){status.textContent="请填好昵称和留言。";return}
    if(data.visibility==="public"&&!confirm("昵称和留言将公开展示，确认投出吗？"))return;
    for(const field of [select,...form.elements])field.disabled=true;
    status.textContent="正在投递…";
    try{
      const response=await fetch(endpoint,{method:"POST",headers:{...headers,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(data)});
      if(!response.ok)throw Error();
      form.reset();
      status.textContent=data.visibility==="public"?"已投出，留言已公开。":"已投出，只有之昊能看到。";
      if(data.visibility==="public")load();
    }catch{status.textContent="未能确认投递，文字已保留。请稍后再试。"}
    finally{for(const field of [select,...form.elements])field.disabled=false}
  };
})();
