(()=>{
  const stage=document.getElementById("collection");
  const find=selector=>stage.querySelector(selector);
  const rack=find(".rack"), dots=find(".pages");
  const count=bookCovers.length;
  let current=1, start, dragged=false;
  let opening = false;
  async function openVolume(book,cover){
    if (opening) return;
    const url="library.html#"+cover.id;
    if (reducedMotion.matches) return location.assign(url);
    opening=true;
    stage.classList.add("opening");
    // Finish the lift and any carousel movement before measuring the cover.
    const pending=[...rack.getAnimations(),...book.getAnimations(),...stage.getAnimations()]
      .filter(a=>a.playState==="running" && (a.animationName==="lift" || a.animationName==="appear" || a.transitionProperty==="transform"));
    if(pending.length)await Promise.allSettled(pending.map(a=>a.finished));
    if(!opening || !stage.open || books[current]!==book)return;
    const bounds=book.getBoundingClientRect();
    const inset=[bounds.top,innerWidth-bounds.right,innerHeight-bounds.bottom,bounds.left]
      .map(value=>Math.round(value)+"px").join(" ");
    try {
      sessionStorage.setItem("book-turn",JSON.stringify({id:cover.id,inset,time:Date.now()}));
    } catch {}
    if ("onpageswap" in window && "onpagereveal" in window && CSS.supports("view-transition-name: cover")){
      book.querySelector(".binding").style.viewTransitionName="book-front";
      location.assign(url);
    } else {
      const flip=book.querySelector(".binding").animate([
        {transform:"perspective(1400px) rotateY(0)"},
        {transform:"perspective(1400px) rotateY(-88deg)",opacity:0}
      ],{duration:440,easing:"ease-in",fill:"forwards"});
      flip.onfinish=()=>location.assign(url);
    }
  }
  function resetOpening(){
    if(!opening)return;
    opening=false;
    stage.classList.remove("opening");
    const front=find('[data-slot="0"] .binding');
    front.style.viewTransitionName="";
    front.getAnimations().forEach(a=>a.cancel());
  }
  window.addEventListener("pageshow",resetOpening);
  const books=bookCovers.map((cover,i)=>{
    const book=document.createElement("button");
    book.className="volume";
    book.dataset.country=cover.id;
    book.innerHTML=`<span class="binding"><span class="lettering"><strong>${cover.en}</strong>
      <span>${cover.cn}</span>${cover.native===cover.cn?"":'<bdi>'+cover.native+'</bdi>'}</span></span>`;
    book.onclick=()=>{
      if(dragged)return;
      if(i===current)openVolume(book,cover);
      else select(i);
    };
    const dot=document.createElement("button");
    dot.setAttribute("aria-label",cover.cn);
    dot.onclick=()=>select(i);
    dots.append(dot);
    rack.append(book);
    return book;
  });
  function select(i){
    if(opening)return;
    current=(i+count)%count;
    const cover=bookCovers[current];
    history.replaceState(null,"","#library/"+cover.id);
    books.forEach((book,j)=>{
      const delta=(j-current+count+count/2)%count-count/2;
      book.dataset.slot=Math.max(-2,Math.min(2,delta));
      book.inert=Math.abs(delta)>1;
      book.tabIndex=delta===0?0:-1;
      book.setAttribute("aria-label",(delta===0?"打开":"切换到")+bookCovers[j].cn);
      if(Math.abs(delta)<=1)book.style.setProperty("--photo",'url("'+new URL(bookCovers[j].src,document.baseURI).href+'")');
      dots.children[j].setAttribute("aria-pressed",String(!delta));
    });
    find(".announcement").textContent=cover.cn+"，第 "+(current+1)+" 册，共 "+count+" 册";
  }
  function sync(){
    const [route,id]=location.hash.split("/");
    if(route==="#library"){
      if(!stage.open){
        if(!get("timeline").hidden)get("time-close").click();
        if(!get("log").hidden)get("exit-log").click();
        stage.showModal();
        document.body.classList.add("reading");
        window.dispatchEvent(new CustomEvent("library-view",{detail:true}));
      }
      const index=bookCovers.findIndex(v=>v.id===id);
      select(index<0?1:index);
    }else if(stage.open){
      resetOpening();
      stage.close();
      document.body.classList.remove("reading");
      window.dispatchEvent(new CustomEvent("library-view",{detail:false}));
    }
  }
  function leave(){
    history.replaceState(null,"",location.pathname+location.search);
    sync();
  }
  find(".home").onclick=find(".exit").onclick=leave;
  stage.oncancel=e=>{e.preventDefault();leave()};
  stage.querySelectorAll("[data-go]").forEach(button=>button.onclick=()=>{
    leave();
    get(button.dataset.go).click();
  });
  find(".prev").onclick=()=>select(current-1);
  find(".next").onclick=()=>select(current+1);
  stage.onkeydown=e=>{
    if(["ArrowLeft","ArrowRight"].includes(e.key)){
      e.preventDefault();
      select(current+(e.key==="ArrowRight"?1:-1));
      books[current].focus({preventScroll:true});
    }
  };
  rack.onpointerdown=e=>{dragged=false;start=e.clientX};
  rack.onpointercancel=()=>{start=null};
  rack.onpointerup=e=>{
    if(start!=null&&Math.abs(e.clientX-start)>36){
      dragged=true;
      select(current+(start>e.clientX?1:-1));
      setTimeout(()=>{dragged=false},300);
    }
    start=null;
  };
  window.addEventListener("hashchange",sync);
  sync();
})();
