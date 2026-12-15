// Match Web Mercator imagery to the same spherical coordinates as city pins.
function regionalImagery(earth, camera, draw, root) {
  const tiles = new Map();
  const loader = new THREE.TextureLoader();
  let timer;
  function refresh() {
    const level = Math.min(11,Math.floor(Math.log2(camera.zoom*root.clientHeight/230)));
    const n = 2 ** level;
    const center = new THREE.Vector3(0,0,1).applyQuaternion(earth.quaternion.clone().invert());
    const longitude = Math.atan2(-center.z,center.x);
    const latitude = Math.asin(center.y);
    const x0 = Math.floor(n*(.5+longitude/(2*Math.PI)));
    const y0 = Math.floor(n*(.5-Math.asinh(Math.tan(latitude))/(2*Math.PI)));
    const needed = new Set();
    if (level >= 5) {
      for(let i=-3;i<=3;i++) for(let j=-2;j<=2;j++){
        const x=(x0+i+n)%n, y=y0+j;
        if(y<0||y>=n)continue;
        const key=level+'/'+y+'/'+x;
        needed.add(key);
        if(tiles.has(key))continue;
        tiles.set(key,null);
        loader.load('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+key,texture=>{
          if(!tiles.has(key)){texture.dispose();return;}
          texture.colorSpace=THREE.SRGBColorSpace;
          const polar=row=>Math.PI/2-Math.atan(Math.sinh(Math.PI*(1-2*row/n)));
          const geometry=new THREE.SphereGeometry(1.0002,16,16,2*Math.PI*x/n,2*Math.PI/n,polar(y),polar(y+1)-polar(y));
          const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({map:texture}));
          earth.add(mesh);
          tiles.set(key,mesh);
          draw();
        },undefined,()=>tiles.set(key,null));
      }
    }
    for(const [key,mesh] of tiles){
      if(needed.has(key))continue;
      if(mesh){
        earth.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.map.dispose();
        mesh.material.dispose();
      }
      tiles.delete(key);
    }
  }
  return () => {
    clearTimeout(timer);
    timer=setTimeout(refresh,280);
  };
}
