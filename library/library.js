const main = document.querySelector("main");
const stories = {
  丹东: ["dandong", "又见鸭绿江"],
  海参崴: ["vladivostok", "去远东，看一看海"]
};
const volumes = [
  ["Japan","日本","にほん","东京",46],
  ["Thailand","泰国","ประเทศไทย","湄南河",25],
  ["Vietnam","越南","Việt Nam","河内",47],
  ["South Korea","韩国","대한민국","首尔",42],
  ["Malaysia","马来西亚","Malaysia","吉隆坡",55],
  ["Singapore","新加坡","Singapura","新加坡城",50],
  ["United Arab Emirates","阿联酋","الإمارات العربية المتحدة","迪拜",10],
  ["North Korea","朝鲜","조선","新义州",25],
  ["Russia","俄罗斯","Россия","海参崴",10],
  ["China","中国","中国","丹东",50]
].map(([en,cn,native,cover,pos])=>{
  const cities = records.filter(p=>cn==="中国" ? ["香港","中国大陆"].includes(p.region) : p.region===cn);
  cities.sort((a,b)=>Number(!!stories[b.city])-Number(!!stories[a.city]));
  const years = cities.flatMap(p=>p.dates.flatMap(date=>date.match(/20\d\d/g)||[])).sort();
  return {en,cn,native,cover,pos,cities,id:en.replaceAll(" ","-"),years:[...new Set([years[0],years.at(-1)])].join(" – ")};
});
function photo(key,large=false,pos=50){
  const info = libraryPhotos[key] || cityProfiles[key].photo;
  const src = libraryPhotos[key] ? 'library/'+key+'-800.webp' : info.src;
  const sizes = large && volumes.some(v=>v.cover===key) && libraryPhotos[key]
    ? `srcset="${src} 800w, library/${key}-1600.webp 1600w, library/${key}-full.webp ${({新义州:2592,湄南河:3227,河内:2048,首尔:3232})[key]||3600}w" sizes="(max-width: 960px) 1250px, 100vw"` : "";
  return `<img alt="${info.alt}" src="${src}" ${sizes} style="object-position:50% ${pos}%" ${large?'fetchpriority="high"':'loading="lazy"'}>`;
}
function credit(key,override){
  const f = override || libraryPhotos[key] || cityProfiles[key].photo;
  return `<a href="${f.source}" target="_blank" rel="noopener">${f.alt} · ${f.author} ↗</a>　<a href="${f.licenseUrl}" target="_blank" rel="noopener">${f.license}</a>`;
}
function title(v){
  return `<strong>${v.en}</strong><span>${v.cn}${v.native===v.cn?'':'　/　<bdi>'+v.native+'</bdi>'}</span>`;
}
function volume(v){
  const single=v.cities.length===1;
  const landmark=["中国","朝鲜"].includes(v.cn)?bookCovers.find(c=>c.cn===v.cn):null;
  return `<section class="hero">${landmark?`<img src="library/bindings/${v.id}-wide.webp" alt="${landmark.alt}" style="object-position:${v.cn==='朝鲜'?39:50}% 35%">`:photo(v.cover,true,v.pos)}
    <div><a href="./#library/${v.id}">‹　旅行藏书室</a><h1>${title(v)}</h1>
    <p>${v.years}　·　${v.cities.length} 座城市</p></div>
    <aside>${credit(v.cover,landmark)}</aside></section>
    <section class="cities"><h2>城市</h2><div class="grid">
    ${v.cities.map(({city,dates})=>`<a class="card ${single?'single':''}" href="${stories[city]?'journal/'+stories[city][0]+'.html':'#'+v.id+'/'+city}">
    ${single?'':photo(city)}<div><b>${city}</b><span>${cityProfiles[city].name}</span>
    ${single?'<span>'+dates.join(' · ')+'</span>':''}${stories[city]?'<em>读手记</em>':''}<i>↗</i></div></a>`).join('')}</div></section>`;
}
function cityPage(v,place){
  const {city,dates}=place, profile=cityProfiles[city];
  return `<section class="hero">${photo(city,true)}<div><a href="#${v.id}">‹　${v.cn}</a>
  <h1><strong>${city}</strong><span>${profile.name}</span></h1></div><aside>${credit(city)}</aside></section>
  <section class="notes"><p>${profile.intro}</p>
  ${city==='大阪'?'<h2>重新认识一座城市</h2><p>冬日的暖阳、梅田的街道、中之岛的夜晚。</p><a href="./#osaka">在地球上查看大阪 ↗</a>':''}
  <h2>到访记录</h2>${dates.map(date=>'<p>'+date+'</p>').join('')}</section>`;
}
function renderLibrary(){
  const [id,encoded]=location.hash.slice(1).split('/');
  const v=volumes.find(item=>item.id===id);
  if(!v)return location.replace("./#library");
  const place=v.cities.find(p=>encodeURIComponent(p.city)===encoded);
  document.title=(place?.city||v?.cn||'旅行藏书室')+' · Between Places';
  main.innerHTML=(place?cityPage(v,place):volume(v))+
    `<details><summary>摄影来源与许可</summary><p>照片按版面裁切、压缩，沿用原图许可。</p>${bookCovers.map(c=>'<p>封面 · '+credit(null,c)+'</p>').join('')}${[...new Set([...volumes.map(x=>x.cover),...records.map(x=>x.city)])].map(key=>'<p>'+credit(key)+'</p>').join('')}</details>`;
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}
window.addEventListener('hashchange',renderLibrary);
renderLibrary();
