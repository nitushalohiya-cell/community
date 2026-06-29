// ---------- Icon system ----------
var ICONS = {
  spark: '<path d="M12 3 L13.6 9.4 L20 11 L13.6 12.6 L12 19 L10.4 12.6 L4 11 L10.4 9.4 Z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/>',
  layers: '<polygon points="12,3 21,8 12,13 3,8"/><polyline points="3,13 12,18 21,13"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><line x1="12" y1="17" x2="16" y2="10"/><circle cx="12" cy="17" r="1"/>',
  send: '<path d="M3 11 L21 3 L13 21 L11 13 Z"/>',
  droplet: '<path d="M12 3 C12 3 6 11 6 15 a6 6 0 0 0 12 0 C18 11 12 3 12 3 Z"/>',
  mappin: '<path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/>',
  chatbubbles: '<path d="M4 5h12a2 2 0 0 1 2 2v6l-3-2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M20 11v4a2 2 0 0 1-2 2h-3l-3 2v-2H9" opacity="0.55"/>',
  heart: '<path d="M12 20 C4 14 2 9 6 6 C9 4 12 6 12 9 C12 6 15 4 18 6 C22 9 20 14 12 20 Z"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="16" y2="15"/>',
  cloudrain: '<path d="M7 16a4 4 0 1 1 1-7.9A5 5 0 0 1 18 11a3.5 3.5 0 0 1-.5 5H7Z"/><line x1="9" y1="19" x2="9" y2="22"/><line x1="14" y1="19" x2="14" y2="22"/>',
  exchange: '<path d="M4 8 H17"/><polyline points="13,4 17,8 13,12"/><path d="M20 16 H7"/><polyline points="11,12 7,16 11,20"/>',
  barchart: '<line x1="6" y1="21" x2="6" y2="14"/><line x1="12" y1="21" x2="12" y2="7"/><line x1="18" y1="21" x2="18" y2="11"/>',
  network: '<circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="18" r="2"/><line x1="7.5" y1="8.5" x2="11" y2="16"/><line x1="16.5" y1="8.5" x2="13" y2="16"/><line x1="8" y1="7" x2="16" y2="7"/>',
  sunrise: '<line x1="12" y1="2" x2="12" y2="6"/><path d="M5 14a7 7 0 0 1 14 0"/><line x1="3" y1="14" x2="21" y2="14"/><line x1="3" y1="18" x2="21" y2="18"/><line x1="4.5" y1="6.5" x2="7" y2="9"/><line x1="19.5" y1="6.5" x2="17" y2="9"/>',
  person: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/>',
  database: '<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.6 3.1 3 7 3s7-1.4 7-3V5"/><path d="M5 11v6c0 1.6 3.1 3 7 3s7-1.4 7-3v-6"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/>',
  commentdots: '<path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4V8a2 2 0 0 1 2-2Z"/><circle cx="9" cy="11" r="1"/><circle cx="12" cy="11" r="1"/><circle cx="15" cy="11" r="1"/>',
  school: '<path d="M12 4 L22 9 L12 14 L2 9 Z"/><path d="M7 11.5V16c0 1.4 2.5 2.5 5 2.5s5-1.1 5-2.5v-4.5"/><line x1="22" y1="9" x2="22" y2="15"/>',
  suncloud: '<circle cx="8" cy="8" r="3"/><path d="M13 17a4 4 0 1 1 1-7.9A5 5 0 0 1 21 12a3.5 3.5 0 0 1-.5 5H13Z"/>',
  bell: '<path d="M12 3a5 5 0 0 0-5 5v3c0 1.7-.7 3-2 4h14c-1.3-1-2-2.3-2-4V8a5 5 0 0 0-5-5Z"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0"/>'
};

document.querySelectorAll('[data-icon]').forEach(function(el){
  var key = el.getAttribute('data-icon');
  if(ICONS[key]){
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONS[key] + '</svg>';
  }
});

// ---------- Scroll progress bar ----------
(function(){
  var bar = document.getElementById('scroll-progress');
  if(!bar) return;
  function update(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = pct + '%';
  }
  window.addEventListener('scroll', update, { passive:true });
  window.addEventListener('resize', update);
  update();
})();

// ---------- Scroll reveal ----------
(function(){
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15 });
  els.forEach(function(el){ io.observe(el); });
})();

// ---------- Case card 3D tilt ----------
(function(){
  var card = document.getElementById('tilt-card');
  var wrap = card ? card.closest('.case-wrap') : null;
  if(!card || !wrap) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var max = 7;
  wrap.addEventListener('pointermove', function(e){
    var r = wrap.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5;
    var py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = 'rotateY(' + (px*max) + 'deg) rotateX(' + (-py*max) + 'deg)';
  });
  wrap.addEventListener('pointerleave', function(){
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
})();

// ---------- Funnel: many dots converge into one ----------
(function(){
  var funnel = document.getElementById('funnel');
  if(!funnel) return;
  var colors = ['#38bdf8','#38bdf8','#38bdf8','#fbbf24','#ff5a3c','#34d399','#38bdf8','#a78bfa','#fbbf24','#38bdf8'];
  var count = 20;
  var dots = [];
  for(var i=0;i<count;i++){
    var d = document.createElement('div');
    d.className = 'funnel__dot';
    var startX = 6 + Math.random()*88;
    var startY = 6 + Math.random()*82;
    d.style.left = startX + '%';
    d.style.top = startY + '%';
    d.style.background = colors[i % colors.length];
    funnel.appendChild(d);
    dots.push(d);
  }
  var label = document.createElement('div');
  label.className = 'funnel__label';
  label.textContent = '1 case — major water shortage, Ward 18';
  funnel.appendChild(label);
  var resultNode = document.createElement('div');
  resultNode.className = 'funnel__result';
  funnel.appendChild(resultNode);

  var triggered = false;
  function trigger(){
    if(triggered) return;
    triggered = true;
    dots.forEach(function(d){
      d.style.left = '50%';
      d.style.top = '46%';
      setTimeout(function(){ d.style.opacity = '0'; }, 900);
    });
    funnel.classList.add('is-active');
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){ if(entry.isIntersecting) trigger(); });
  }, { threshold:0.4 });
  io.observe(funnel);
})();

// ---------- 3D hero terrain scene (colour-mapped, heatmap-style) ----------
(function(){
  var canvas = document.getElementById('hero-canvas');
  if(!canvas || !window.THREE) return;

  var renderer;
  try{
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias:true, alpha:true });
  }catch(e){ return; }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0f17, 12, 28);
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 10, 15);
  camera.lookAt(0, -1, 0);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  function resize(){
    var w = canvas.clientWidth || canvas.parentElement.clientWidth;
    var h = canvas.clientHeight || canvas.parentElement.clientHeight;
    if(w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  var group = new THREE.Group();
  scene.add(group);

  var isMobile = window.innerWidth < 700;
  var segX = isMobile ? 18 : 30;
  var segZ = isMobile ? 14 : 22;
  var sizeX = 36, sizeZ = 26;

  var geo = new THREE.PlaneGeometry(sizeX, sizeZ, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  var posAttr = geo.attributes.position;

  function heightAt(x, z){
    return Math.sin(x * 0.26) * 0.85 + Math.cos(z * 0.3) * 0.65 + Math.sin((x + z) * 0.14) * 0.55;
  }
  for(var i = 0; i < posAttr.count; i++){
    var x = posAttr.getX(i), z = posAttr.getZ(i);
    posAttr.setY(i, heightAt(x, z));
  }
  geo.computeVertexNormals();

  // vertex colour gradient: low -> teal, mid -> violet, high -> coral (heatmap look)
  var cLow = new THREE.Color(0x38bdf8);
  var cMid = new THREE.Color(0xa78bfa);
  var cHigh = new THREE.Color(0xff5a3c);
  var colors = new Float32Array(posAttr.count * 3);
  var minH = -2.1, maxH = 2.1;
  for(var j = 0; j < posAttr.count; j++){
    var h = posAttr.getY(j);
    var t = (h - minH) / (maxH - minH);
    t = Math.max(0, Math.min(1, t));
    var col = new THREE.Color();
    if(t < 0.5){ col.copy(cLow).lerp(cMid, t * 2); }
    else { col.copy(cMid).lerp(cHigh, (t - 0.5) * 2); }
    colors[j*3] = col.r; colors[j*3+1] = col.g; colors[j*3+2] = col.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  var terrainMat = new THREE.MeshBasicMaterial({
    vertexColors: true, wireframe: true, transparent: true, opacity: 0.55, fog: true
  });
  var terrain = new THREE.Mesh(geo, terrainMat);
  group.add(terrain);

  var markerDefs = [
    { x: -7, z: -3, color: 0x38bdf8 },
    { x: -4.5, z: 3.5, color: 0x38bdf8 },
    { x: 4, z: -6, color: 0xfbbf24 },
    { x: 7, z: 1.5, color: 0xff5a3c },
    { x: 1.5, z: 5, color: 0x34d399 },
    { x: -1.5, z: -7, color: 0xff5a3c },
    { x: 6, z: 6, color: 0x38bdf8 },
    { x: -8, z: 1, color: 0xfbbf24 },
    { x: 2.5, z: 1.5, color: 0xa78bfa },
    { x: -3, z: -1, color: 0xa78bfa }
  ];
  var markers = markerDefs.map(function(m, idx){
    var g = new THREE.SphereGeometry(0.26, 14, 14);
    var mat = new THREE.MeshBasicMaterial({ color: m.color, fog: false });
    var sphere = new THREE.Mesh(g, mat);
    var y = heightAt(m.x, m.z);
    sphere.position.set(m.x, y + 0.32, m.z);
    sphere.userData = { baseY: y + 0.32, phase: idx * 0.8 };
    group.add(sphere);
    return sphere;
  });

  group.rotation.x = 0.06;

  var dragging = false, lastX = 0, autoRotate = 0.0018;
  canvas.addEventListener('pointerdown', function(e){ dragging = true; lastX = e.clientX; });
  window.addEventListener('pointerup', function(){ dragging = false; });
  window.addEventListener('pointermove', function(e){
    if(!dragging) return;
    var dx = e.clientX - lastX;
    lastX = e.clientX;
    group.rotation.y += dx * 0.006;
  });

  var t = 0;
  function animate(){
    requestAnimationFrame(animate);
    if(!reduced){
      t += 0.012;
      group.rotation.y += autoRotate;
      markers.forEach(function(s){
        var ph = s.userData.phase;
        s.position.y = s.userData.baseY + Math.sin(t * 1.6 + ph) * 0.16;
        var sc = 1 + Math.sin(t * 2 + ph) * 0.14;
        s.scale.set(sc, sc, sc);
      });
    }
    renderer.render(scene, camera);
  }

  resize();
  window.addEventListener('resize', resize);
  animate();
})();
