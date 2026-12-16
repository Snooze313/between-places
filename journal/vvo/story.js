const captions=[
 '救世主变容大教堂里的画','在海角尽头张开双臂的我','射击游戏','胜利广场','傍晚的街角','海边的叠石','和萨克斯手的合影','百年大食堂的晚餐',
 '珲春国际客运站','初到海参崴','第一晚的街景','教堂的金顶','苏联大食堂的红菜汤','公交车旁','金角湾和金角桥','和列宁导师合个影',
 '树荫里的拱门','从山上看海湾','暮色里的车流','食堂墙上的老照片里，居然还有胡志明！','托比津纳海角','和俄罗斯小哥的合影','在 hostel 里没找到吹风机，只好用烘手机吹头发！','食堂墙上的苏联地图',
 '从海参崴市区去机场的火车上，我和 Susan 的合影','在机场偶遇高中好友陈云梦，合个影！','海角的礁石上','试一顶毛茸茸的帽子','海浪拍着崖壁','街头的小提琴手','丢了钱，街拍倒是挺满意','弹吉他的女孩',
 '丢钱风波后，我们四个人的晚餐','我和巴士上分我饼干的奶奶'
]
const box=document.querySelector('dialog'),full=box.querySelector('img'),album=[]
let current=0,startX
function show(i){
 current=(i+album.length)%album.length
 const img=album[current]
 full.src=img.src
 full.alt=img.alt
 box.querySelector('span').textContent=img.alt+'　'+(current+1)+' / '+album.length
}
for(const row of document.querySelectorAll('[data-pics]')){
 const note=row.textContent
 row.replaceChildren()
 if(note){
  const caption=document.createElement('p')
  caption.className='photo-note'
  caption.textContent=note
  row.after(caption)
 }
 for(const id of row.dataset.pics.split(' ')){
  const button=document.createElement('button'),img=new Image()
  img.loading='lazy'
  img.alt=captions[id]
  img.src='vvo/'+id+(id==='32'?'.png':'.jpg')
  const ratio=id==='32'?2556/1179:id==='33'?3/4:[6,8,9,10,12,14,17,18,21,23,24,25,26].includes(+id)?4/3:+id>=28?2/3:3/4
  img.style.aspectRatio=ratio
  img.style.objectFit='contain'
  const figure=document.createElement('figure'),caption=document.createElement('figcaption')
  caption.textContent=img.alt
  figure.style.setProperty('--weight',ratio)
  const index=album.push(img)-1
  button.onclick=()=>{show(index);box.showModal()}
  button.append(img)
  figure.append(button,caption)
  row.append(figure)
 }
}
box.querySelector('#close').onclick=()=>box.close()
box.querySelector('#prev').onclick=()=>show(current-1)
box.querySelector('#next').onclick=()=>show(current+1)
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)}
full.ontouchstart=e=>{startX=e.touches.length===1?e.touches[0].clientX:null}
full.ontouchend=e=>{if(startX==null)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>60)show(current-Math.sign(dx))}
const links=[...document.querySelectorAll('nav a')]
function mark(){
 const active=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.45).pop()||links[0]
 links.forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',mark,{passive:true})
mark()
