(()=>{
  const book=get("passport"),stage=book.querySelector(".pass-book"),map=book.querySelector(".pass-map");
  const profile=book.querySelector(".pass-profile"),cover=book.querySelector(".pass-cover");
  const flip=get("pass-switch"),fold=get("pass-fold"),card=get("pass-card");
  const narrow=matchMedia("(max-width:760px)");
  const name=p=>cityProfiles[p.city].name;
  const places=[...records].sort((a,b)=>name(a).localeCompare(name(b)));
  const regions={中国大陆:"Mainland China",香港:"Hong Kong",泰国:"Thailand",马来西亚:"Malaysia",新加坡:"Singapore",日本:"Japan",越南:"Vietnam",俄罗斯:"Russia",韩国:"South Korea",朝鲜:"North Korea",阿联酋:"UAE"};
  const countries=[...new Set(places.map(p=>["中国大陆","香港"].includes(p.region)?"China":regions[p.region]))];
  const years=places.flatMap(p=>p.dates.flatMap(d=>d.match(/20\d{2}(?=\.| 年)/g)||[])).map(Number);
  get("pass-log").querySelector("b").textContent=Math.min(...years)+"–"+Math.max(...years);
  const button=(el,label,fn)=>{const b=add(el,"button",label);b.onclick=fn;return b};
  function zh(el,text){
    const label=add(el,"span",text,"zh");
    label.lang="zh";
    return el;
  }
  const translations=Object.fromEntries(Object.entries(regions).map(([cn,en])=>[en,cn]));
  Object.assign(translations,{China:"中国",Cities:"城市",Countries:"国家",Continent:"大洲",Asia:"亚洲","Nearby places":"附近地点"});
  let prior;
  const stack=[];
  function dismiss(){
    card.hidden=true;
    stack.length=0;
    book.querySelector(".pass-stage").inert=false;
    book.querySelector(".pass-controls").inert=false;
    prior?.focus({preventScroll:true});
  }
  function popup(title){
    if(card.hidden)prior=document.activeElement;
    else stack.push({nodes:[...card.childNodes],scroll:card.scrollTop});
    card.replaceChildren();
    card.hidden=false;
    book.querySelector(".pass-stage").inert=true;
    book.querySelector(".pass-controls").inert=true;
    const x=button(card,"×",dismiss);
    x.setAttribute("aria-label","Close details");
    const heading=add(card,"h2",title);
    const cn=translations[title]||places.find(p=>name(p)===title)?.city;
    if(cn)zh(heading,cn);
    if(stack.length){
      const back=button(card,"← Back",()=>{
        const last=stack.pop();
        card.replaceChildren(...last.nodes);
        card.scrollTop=last.scroll;
        card.querySelector("button").focus({preventScroll:true});
      });
      zh(back,"返回");
      back.className="pass-back";
    }
    card.scrollTop=0;
    x.focus({preventScroll:true});
  }
  function leave(){if(!card.hidden)dismiss();book.close()}
  function locate(p){leave();selectPlace(p,true)}
  function city(p){
    popup(name(p));
    const image=cityProfiles[p.city].photo;
    const pic=add(card,"img","");
    pic.alt=name(p);
    pic.src=image.src;
    const credit=add(card,"small","");
    const source=add(credit,"a",/[^\x00-\x7F]/.test(image.author)?"Photo credit":image.author);
    source.href=image.source;source.target="_blank";source.rel="noopener";
    credit.append(" · ");
    const license=add(credit,"a",image.license);
    license.href=image.licenseUrl;license.target="_blank";license.rel="noopener";
    const regionLine=add(card,"p",regions[p.region]+" · "+p.position[0].toFixed(2)+"° N  "+p.position[1].toFixed(2)+"° E");
    zh(regionLine,p.region);
    for(const date of p.dates){
      const label=[["中转","Transit"],["经停","Stopover"],["返程","Return"],["返回","Return"],["出发","Departure"],["长住","Extended stay"],["住一晚","1 night"]].find(([key])=>date.includes(key));
      const row=add(card,"p",date.split(" ")[0].split("（")[0]+(label?" · "+label[1]:""));
      if(label)zh(row,label[0]);
    }
    zh(button(card,"View on globe ↗",()=>locate(p)),"地球定位");
  }
  function list(title,rows){
    popup(title);
    rows.forEach(p=>zh(button(card,name(p)+"  ›",()=>city(p)),p.city));
  }
  function bio(){
    popup("Albert Wei");
    const img=add(card,"img","");
    img.src="passport-portrait.png";img.alt="Albert Wei";img.style.cssText="max-height:34vh;object-fit:contain";
    zh(add(card,"p","Host & storyteller · Chengdu, China"),"主持人 · 成都");
    zh(add(card,"p","Sichuan Normal University"),"四川师范大学");
    if(!get("pass-log").disabled)zh(button(card,"Explore travel history →",()=>get("pass-log").click()),"查看行程");
  }
  get("pass-name").onclick=get("pass-portrait").onclick=bio;
  get("pass-home").onclick=()=>locate(places.find(p=>p.city==="成都"));
  function openMode(id){
    leave();
    if(get(id).getAttribute("aria-pressed")!=="true")get(id).click();
  }
  get("pass-log").onclick=()=>openMode("history");
  get("pass-air").onclick=()=>openMode("fly");
  function countryList(){
    popup("Countries");
    countries.sort().forEach(c=>{
      const rows=places.filter(p=>c==="China"?["香港","中国大陆"].includes(p.region):regions[p.region]===c);
      zh(button(card,c+" · "+rows.length+"  ›",()=>list(c,rows)),translations[c]);
    });
  }
  for(const [n,label,fn] of [[places.length,"Cities",()=>list("Cities",places)],[countries.length,"Countries",countryList],[1,"Continent",()=>{
    popup("Asia");add(card,"p",places.length+" places across "+countries.length+" countries");
    zh(button(card,"Explore countries →",countryList),"查看国家");
  }]]){
    const b=button(get("pass-stats"),"",fn);
    add(b,"b",n);b.append(label);zh(b,translations[label]);
  }
  for(const [dir,axis,sign] of [["N",0,1],["E",1,1],["S",0,-1],["W",1,-1]]){
    const p=places.reduce((a,b)=>sign*(a.position[axis]-b.position[axis])>0?a:b);
    const b=button(get("pass-bounds"),"Furthest "+dir+".",()=>city(p));
    zh(b,{N:"最北",S:"最南",E:"最东",W:"最西"}[dir]);
    zh(add(b,"b",name(p)),p.city);
  }
  const canvas=map.querySelector("canvas"),ctx=canvas.getContext("2d");
  canvas.width=1600;canvas.height=760;
  const flags=new Map();
  function renderArea(region){
    const rows=region ? places.filter(p=>p.region===region) : places;
    flags.forEach((b,r)=>b.setAttribute("aria-pressed",r===region));
    const xs=rows.map(p=>p.position[1]),ys=rows.map(p=>p.position[0]);
    const cx=region?(Math.min(...xs)+Math.max(...xs))/2:0;
    const cy=region?(Math.min(...ys)+Math.max(...ys))/2:13;
    const span=region?Math.max(9,(Math.max(...xs)-Math.min(...xs))*1.25,(Math.max(...ys)-Math.min(...ys))*2.7):368;
    const x=v=>800+(v-cx)*1600/span,y=v=>380-(v-cy)*(region?1600:1870)/span;
    ctx.clearRect(0,0,1600,760);
    ctx.save();ctx.beginPath();
    for(const {geometry:g,properties} of worldBoundaries.features){
      if(properties.name==="Antarctica")continue;
      for(const polygon of g.type==="Polygon"?[g.coordinates]:g.coordinates){
        for(const ring of polygon){
          ring.forEach(([lon,lat],i)=>i?ctx.lineTo(x(lon),y(lat)):ctx.moveTo(x(lon),y(lat)));
          ctx.closePath();
        }
      }
    }
    ctx.clip("evenodd");
    const gold=ctx.createLinearGradient(0,0,1600,540);
    gold.addColorStop(0,"#d9b164");gold.addColorStop(1,"#a4593d");
    ctx.strokeStyle=gold;ctx.lineWidth=7;
    for(let j=-120;j<1000;j+=13){
      ctx.beginPath();ctx.moveTo(0,j);ctx.quadraticCurveTo(780,j-155,1600,j+25);ctx.stroke();
    }
    ctx.restore();
    get("pass-area").textContent=(region?regions[region]:"All regions")+" · "+rows.length;
    zh(get("pass-area"),region||"全部地区");
    const pins=get("pass-pins"),names=get("pass-list");
    pins.replaceChildren();names.replaceChildren();names.scrollTop=0;
    const dots=rows.map(p=>({p,x:x(p.position[1]),y:y(p.position[0])}));
    for(const dot of dots){
      const p=dot.p;
      const nearby=dots.filter(o=>Math.hypot(o.x-dot.x,o.y-dot.y)<45).map(o=>o.p);
      const pin=button(pins,"",()=>nearby.length>1?list("Nearby places",nearby):city(p));
      pin.title=name(p);pin.setAttribute("aria-label",name(p));
      pin.style.left=dot.x/16+"%";pin.style.top=dot.y/7.6+"%";
      zh(button(names,name(p),()=>city(p)),p.city);
    }
  }
  for(const r of Object.keys(regions)){
    const b=button(get("pass-flags"),regionFlags[r],()=>renderArea(b.getAttribute("aria-pressed")==="true"?null:r));
    b.title=regions[r];b.setAttribute("aria-label",regions[r]);flags.set(r,b);
  }
  get("pass-reset").onclick=()=>renderArea(null);
  const stamps=get("pass-stamps");
  const collection=add(map,"section","","stamp-sheet");
  const print=add(profile,"section","","stamp-sheet stamp-detail");
  zh(add(collection,"h2","CITY STAMPS"),"城市印章");
  const grid=add(collection,"div","","stamp-grid");
  let album=false;
  function chooseStamp(stamp,p,active){
    for(const b of grid.children)b.setAttribute("aria-pressed",b===active);
    print.replaceChildren();
    zh(add(print,"h2",name(p)),p.city);
    const image=cityProfiles[p.city].photo;
    const photo=add(print,"img","");
    photo.src=image.src;photo.alt=name(p);
    const credit=add(print,"div","","stamp-credit");
    for(const [label,url] of [[image.author,image.source],[image.license,image.licenseUrl]]){
      const a=add(credit,"a",label);a.href=url;a.target="_blank";a.rel="noopener";
    }
    zh(add(print,"div","Stamp motif · "+stamp.caption),stamp.zh);
    const actions=add(print,"div","","stamp-actions");
    if(p.city==="丹东"){
      const link=journalLink(actions);
      link.textContent="Journal";
      zh(link,"手记");
    }
    zh(button(actions,"Travel log",()=>city(p)),"行程");
    zh(button(actions,"View on globe ↗",()=>locate(p)),"定位");
  }
  cityStamps.forEach((stamp,i)=>{
    const p=places.find(place=>place.city===stamp.city);
    const date=p.city==="成都"?"HOME BASE":p.dates.map(d=>d.split("–")[0].split(" ")[0]).sort()[0];
    const b=button(grid,"",()=>{
      chooseStamp(stamp,p,b);
      if(narrow.matches){ stage.classList.add("profile-side");sync();flip.focus({preventScroll:true}); }
      if(!reducedMotion.matches)b.animate([{scale:1.14,opacity:.5},{scale:.96},{scale:1}],{duration:300});
    });
    b.style.setProperty("--ink-color",stamp.color);
    b.style.rotate=stamp.angle+"deg";
    b.setAttribute("aria-label",name(p)+" "+p.city+" "+date);
    b.innerHTML=`<svg viewBox="0 0 180 180" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="90" cy="90" r="84" stroke-width="4"/><circle cx="90" cy="90" r="78" stroke-dasharray="1 4"/>
      <path id="arch${i}" d="M24 90a66 66 0 0 1 132 0" stroke="none"/>
      ${stamp.art}
      <g fill="currentColor" stroke="none" text-anchor="middle" font-weight="600">
        <text font-size="18" letter-spacing="3"><textPath href="#arch${i}" startOffset="50%">${name(p).toUpperCase()}</textPath></text>
        <text x="90" y="145" font-size="14" letter-spacing="2">· ${p.city} ·</text>
        <text x="90" y="159" font-size="11" font-family="monospace">${date}</text>
      </g></svg>`;
    if(!i)chooseStamp(stamp,p,b);
  });
  stamps.onclick=()=>{
    album=!album;
    stage.classList.remove("profile-side");
    sync();
    if(!reducedMotion.matches)for(const page of [map,profile])page.animate([{opacity:.4},{opacity:1}],{duration:320});
  };
  function sync(){
    const open=book.classList.contains("unfold"),right=stage.classList.contains("profile-side");
    if(!open)album=false;
    stage.classList.toggle("album",album);
    stamps.hidden=!open;
    stamps.textContent=album?"Passport":"Stamps";
    zh(stamps,album?"护照":"印章");
    cover.inert=open;
    profile.inert=!open || (narrow.matches&&!right);
    map.inert=!open || (narrow.matches&&right);
    flip.hidden=!open || !narrow.matches;
    flip.textContent=right?"← Map":"Profile →";
    if(album)flip.textContent=right?"← Stamps":"Details →";
    zh(flip,album?(right?"印章":"详情"):(right?"地图":"信息"));
    fold.textContent=open?"Close book":"Open passport →";
    if(open)zh(fold,"合上");
    get("pass-exit").textContent="Exit ×";
    if(open)zh(get("pass-exit"),"退出");
  }
  function toggle(){
    stage.classList.remove("profile-side");
    book.classList.toggle("unfold");sync();if(document.activeElement===cover)fold.focus({preventScroll:true});
  }
  cover.onclick=fold.onclick=toggle;
  flip.onclick=()=>{stage.classList.toggle("profile-side");sync()};
  narrow.addEventListener("change",sync);
  get("pass-exit").onclick=leave;
  book.oncancel=e=>{if(!card.hidden){e.preventDefault();dismiss()}};
  book.onclick=e=>{if(e.target===book)leave()};
  get("open-passport").onclick=()=>{
    timeline?.close();
    if(!get("log").hidden)get("exit-log").click();
    if(book.open)return;
    book.classList.remove("unfold");stage.classList.remove("profile-side");
    sync();renderArea(null);book.showModal();
  };
  function openFromHash(){if(location.hash==="#passport")get("open-passport").click()}
  window.addEventListener("hashchange",openFromHash);
  book.onclose=()=>{if(location.hash==="#passport")window.history.replaceState(null,"",location.pathname+location.search)};
  openFromHash();
})();
