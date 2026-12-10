(function(){
document.querySelectorAll('[data-logo]').forEach(function(i){i.src=LOGO});
var tr=document.querySelector('.track'),words='<span>Hope</span><b>•</b><span>Warriors</span><b>•</b><span>Healing</span><b>•</b>';
tr.innerHTML=words.repeat(12);

// reveal, stroke draw, count-up
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');
  var b=e.target.querySelector('[data-n]');if(b&&!b.done){b.done=1;var n=+b.dataset.n,s=b.dataset.s||'',t0=performance.now();
  (function tick(t){var p=Math.min(1,(t-t0)/1800),v=n*(1-Math.pow(1-p,3));b.textContent=(n%1?v.toFixed(1):Math.round(v))+s;if(p<1)requestAnimationFrame(tick)})(t0)}
  io.unobserve(e.target)})},{threshold:.25});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

// card tilt
document.querySelectorAll('.card').forEach(function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateY(-6px)'});
  c.addEventListener('pointerleave',function(){c.style.transform=''});
});
// click ripples
addEventListener('pointerdown',function(e){var r=document.createElement('div');r.className='rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},1300)});

// 3D scene
var cv=document.getElementById('gl'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.5:2));
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100);C.position.z=12;
var rig=new THREE.Group();S.add(rig);
var tex=new THREE.TextureLoader().load(LOGO);
var disc=new THREE.Mesh(new THREE.CircleGeometry(2.1,64),new THREE.MeshBasicMaterial({map:tex,transparent:true}));rig.add(disc);
var rim=new THREE.Mesh(new THREE.TorusGeometry(2.14,.035,12,100),new THREE.MeshBasicMaterial({color:0x2aa9ae}));rig.add(rim);
var r1=new THREE.Mesh(new THREE.TorusGeometry(2.9,.02,8,120),new THREE.MeshBasicMaterial({color:0xe9c571,transparent:true,opacity:.8}));r1.rotation.x=1.2;rig.add(r1);
var r2=new THREE.Mesh(new THREE.TorusGeometry(3.4,.015,8,120),new THREE.MeshBasicMaterial({color:0x8fe6e0,transparent:true,opacity:.6}));r2.rotation.y=1.1;rig.add(r2);
var orb=new THREE.Mesh(new THREE.SphereGeometry(.09,12,12),new THREE.MeshBasicMaterial({color:0xe9c571}));rig.add(orb);
// rain
var N=innerWidth<760?330:700,rp=new Float32Array(N*6),sp=[];
for(var i=0;i<N;i++){var x=(Math.random()-.5)*34,y=Math.random()*24-12,z=(Math.random()-.5)*14,l=.5+Math.random()*.9;rp.set([x,y,z,x,y-l,z],i*6);sp.push(.08+Math.random()*.14)}
var rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));
S.add(new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x8fe6e0,transparent:true,opacity:.32})));
// gold sparks rising
var M=90,gp=new Float32Array(M*3),gs=[];
for(var j=0;j<M;j++){gp.set([(Math.random()-.5)*26,Math.random()*20-10,(Math.random()-.5)*8],j*3);gs.push(.01+Math.random()*.02)}
var gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(gp,3));
S.add(new THREE.Points(gg,new THREE.PointsMaterial({color:0xe9c571,size:.09,transparent:true,opacity:.9})));

var narrow=false;
function rs(){var w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();narrow=w<760}
addEventListener('resize',rs);rs();
var mx=0,my=0,sy=0,gl=document.getElementById('glow'),bar=document.getElementById('bar');
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'});
(function loop(t){
  var max=document.documentElement.scrollHeight-innerHeight,p=max>0?scrollY/max:0;sy+=(p-sy)*.08;bar.style.transform='scaleX('+p+')';
  var tx=narrow?0:3.6,ty=narrow?2.2:.5,sc=narrow?.6:1;
  rig.position.x+=((tx-sy*(narrow?0:9))-rig.position.x)*.06;
  rig.position.y+=((ty+Math.sin(t*.0012)*.18+sy*6)-rig.position.y)*.06;
  rig.scale.setScalar(sc*(1-sy*.5));
  rig.rotation.y+=((mx*.7+Math.sin(t*.0007)*.12)-rig.rotation.y)*.06;rig.rotation.x+=((my*.5)-rig.rotation.x)*.06;
  r1.rotation.z=t*.0004;r2.rotation.x=t*.0003;rim.rotation.z=t*.0002;
  orb.position.set(Math.cos(t*.0009)*2.9,Math.sin(t*.0009)*2.9*Math.sin(1.2),Math.sin(t*.0009)*2.9*Math.cos(1.2));
  var a=rg.attributes.position.array;
  for(var i=0;i<N;i++){var d=sp[i];a[i*6+1]-=d;a[i*6+4]-=d;if(a[i*6+4]<-12){var o=24;a[i*6+1]+=o;a[i*6+4]+=o}}
  rg.attributes.position.needsUpdate=true;
  var g=gg.attributes.position.array;for(var k=0;k<M;k++){g[k*3+1]+=gs[k];g[k*3]+=Math.sin(t*.001+k)*.004;if(g[k*3+1]>10)g[k*3+1]=-10}
  gg.attributes.position.needsUpdate=true;
  C.position.x=mx*.8;C.position.y=-my*.5;C.lookAt(0,0,0);
  R.render(S,C);requestAnimationFrame(loop)
})(0);
})();

(function(){
var S=window.SITE||{},$=function(s){return document.querySelector(s)};
document.querySelectorAll('[data-tk]').forEach(function(a){a.href=S.tiktok||'#'});
var wa=(S.whatsapp||'').replace(/\D/g,'');
if(wa){var a=$('#cWa');a.href='https://wa.me/'+wa;a.hidden=false}
if(S.email){var m=$('#cMail');m.href='mailto:'+S.email;m.querySelector('b').textContent=S.email;m.hidden=false}
var B=S.bank||{},hasBank=B.name||B.number||B.bank;
if(S.donateUrl){var d=$('#donateBtn');d.href=S.donateUrl;d.hidden=false}
if(hasBank){$('#bank').hidden=false;document.querySelectorAll('#bank .row').forEach(function(r){var v=B[r.dataset.k];if(!v){r.hidden=true;return}r.querySelector('b').textContent=v;
  r.querySelector('button').onclick=function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).catch(function(){var t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}).then(function(){b.textContent='Copied';b.classList.add('ok');setTimeout(function(){b.textContent='Copy';b.classList.remove('ok')},1600)})}})}
if(!S.donateUrl&&!hasBank)$('#soon').hidden=false;
$('#yr').textContent=new Date().getFullYear();
$('#form').onsubmit=function(e){e.preventDefault();var n=$('#fn').value.trim(),t='Hello Petrichor Cancer Support'+(n?', my name is '+n:'')+'. '+$('#fm').value.trim();
  if(wa)window.open('https://wa.me/'+wa+'?text='+encodeURIComponent(t),'_blank');
  else if(S.email)location.href='mailto:'+S.email+'?subject='+encodeURIComponent('Message from the website')+'&body='+encodeURIComponent(t);
  else window.open(S.tiktok,'_blank')};
var bar=$('#bar2'),vis=0;
var io2=new IntersectionObserver(function(es){es.forEach(function(e){vis+=e.isIntersecting?1:-1});bar.classList.toggle('hide',vis>0)});
['#donate','#contact','#hero'].forEach(function(s){io2.observe($(s))});
})();

(function(){
var S=window.SITE||{},$=function(s){return document.querySelector(s)};
document.querySelectorAll('[data-ig]').forEach(function(a){a.href=S.instagram||'#'});
if(S.phone){var p=$('#cCall');p.href='tel:'+S.phone.replace(/[^\d+]/g,'');p.querySelector('b').textContent=S.phone;p.hidden=false}
if(S.facebook){var f=$('#cFb');f.href=S.facebook;f.hidden=false}
if(S.address){var m=$('#cMap');m.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.address);m.querySelector('b').textContent=S.address;m.hidden=false}
var ev=S.events||[],L=$('#evList');
if(ev.length){$('#evNone').hidden=true;ev.forEach(function(e){var a=document.createElement(e.link?'a':'div');a.className='row ev';if(e.link){a.href=e.link;a.target='_blank';a.rel='noopener'}
  var d=document.createElement('div');d.className='d';d.textContent=e.date||'';var b=document.createElement('div'),t=document.createElement('b'),s=document.createElement('small');t.textContent=e.title||'';s.textContent=e.place||'';b.append(t,s);a.append(d,b);L.append(a)})}
var map=[['hero','home'],['about','about'],['pillars','about'],['stats','about'],['events','events'],['donate','donate'],['contact','contact']],links=document.querySelectorAll('[data-nav]'),tick=0;
function spy(){tick=0;var cur='home',y=(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav'))||64)+80;
  map.forEach(function(m){var el=document.getElementById(m[0]);if(el&&el.getBoundingClientRect().top<=y)cur=m[1]});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur='contact';
  links.forEach(function(a){a.classList.toggle('on',a.dataset.nav===cur)})}
addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(spy)},{passive:true});spy();
})();
