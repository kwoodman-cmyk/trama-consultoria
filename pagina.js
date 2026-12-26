{
const $=i=>document.getElementById(i),TEL='51933448692',MAIL='kwoodman@tramaconsultora.com';
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mez=(a,b,p)=>a+(b-a)*p,sua=p=>p*p*(3-2*p),tramo=(p,a,b)=>sua(cl((p-a)/(b-a)));
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
let pausado=quieto,t=0;
// Azar fijo: el enredo es siempre el mismo
let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
const lienzo=c=>{const o={c,x:c.getContext('2d'),w:0,h:0,ve:true};
  const m=()=>{const d=Math.min(devicePixelRatio||1,2);o.w=c.clientWidth;o.h=c.clientHeight;c.width=o.w*d;c.height=o.h*d;o.x.setTransform(d,0,0,d,0,0);sucio=true};
  const ro=new ResizeObserver(m);ro.observe(c);m();const io=new IntersectionObserver(e=>{o.ve=e[0].isIntersecting;sucio=true});io.observe(c);return o};
let sucio=true;

/* 1. Portada: los hilos de cada área forman una decisión */
const F=100,C=220,dat=new Uint8Array(F*C),visto=new Uint8Array(F*C);
{ // Esfera tejida con un visto bueno: el valor es el grosor del hilo en cada punto
  const seg=(x,y,a,b,c,d)=>{const u=c-a,v=d-b,h=cl(((x-a)*u+(y-b)*v)/(u*u+v*v));return Math.hypot(x-a-h*u,y-b-h*v)};
  for(let f=0;f<F;f++)for(let i=0;i<C;i++){const X=(i/(C-1)-.5)*380/300,Y=(f+.5)/F-.5,q=Math.hypot(X,Y)/.485;if(q>=1)continue;
    const nz=Math.sqrt(1-q*q),luz=cl(-X/.485*.5-Y/.485*.6+nz*.62),e=Math.min(seg(X,Y,-.23,.03,-.07,.18),seg(X,Y,-.07,.18,.24,-.17));
    if(e<.05)visto[f*C+i]=255;else if(e>.078)dat[f*C+i]=255*cl(.16+.84*Math.pow(1-luz,1.15))}
}
const H=lienzo($('hilos')),fil=Array.from({length:F},()=>[az(),az()*6.3,2+az()*5,az()*6.3,6+az()*9,az()*2-1,az()]);
let ini=null,mx=-999,my=-999,rx=0,ry=0;
const heroe=$('inicio');
heroe.addEventListener('pointermove',e=>{const r=heroe.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;sucio=true});
heroe.addEventListener('pointerleave',()=>{mx=my=-999;sucio=true});
const LLAMA=71;
// Cada área de la empresa es un haz de hilos que entra desde el borde
const haz=(f,px,x0,pw,w,h,yb)=>{
  if(w<901)return yb;const u=cl(1-(px>w/2?w-px:px)/(x0+pw*.12)),n=f<F/2?0:1;
  return mez(yb,h*[.46,.8][n]+(f-(n+.5)*F/2)*.5,sua(cl(u*1.12)))};
function esfera(orden){
  const{x,w,h}=H;x.clearRect(0,0,w,h);
  const movil=w<641,ph=movil?Math.min(h*.44,w*.78):Math.min(h*.56,w*.6),pw=ph*380/300,x0=(w-pw)/2,y0=h-ph-h*(movil?.13:.045),s=ph/F;
  const ex=Math.ceil(x0/(14)),paso=movil?2:1;
  for(let f=0;f<F;f++){
    const[a,b,c,d,e,g,k]=fil[f],p=tramo(orden,k*.35,.62+k*.38),rojo=f===LLAMA,yb=y0+(f+.5)*s;
    const amp=(1-p)*h*(.16+.2*a),yf=(px)=>{const u=px/w;let y=haz(f,px,x0,pw,w,h,yb)+(1-p)*g*h*.2+amp*(Math.sin(u*c+b+t*.5)*.8+Math.sin(u*e+d-t*.35)*.45);
      y+=p*Math.sin(u*9+t*.9+f*.13)*.7;
      const dx=px-mx,dy=yb-my,q=dx*dx+dy*dy;if(q<16000)y+=Math.sign(dy||1)*22*Math.exp(-q/3600);return y};
    x.beginPath();
    // hebra completa, muy fina
    for(let i=-1;i<=ex*2+40;i++){const px=i*w/(ex*2+39);i<0?x.moveTo(0,yf(0)):x.lineTo(px,yf(px))}
    x.strokeStyle=rojo?'#D95B26':'#111D29';x.globalAlpha=rojo?1:mez(.42,.15,p);x.lineWidth=rojo?2.4:.8;x.stroke();
    // cuerpo de la esfera: el grosor dibuja la luz
    if(p>.02){x.globalAlpha=1;x.fillStyle=rojo?'#D95B26':'#111D29';x.beginPath();const ar=[];
      for(let i=0;i<C;i+=paso){const px=x0+i*pw/(C-1),y=yf(px),g2=dat[f*C+i]/255*s*.54*p;ar.push(px,y+g2);i?x.lineTo(px,y-g2):x.moveTo(px,y-g2)}
      for(let i=ar.length-2;i>=0;i-=2)x.lineTo(ar[i],ar[i+1]);x.fill();
      x.fillStyle='#D95B26';x.beginPath();for(let i=0;i<C;i+=1){if(!visto[f*C+i])continue;const px=x0+i*pw/(C-1),y=yf(px),g2=s*.5*p;x.rect(px,y-g2,pw/(C-1)+.4,g2*2)}x.fill()}
  }
  x.globalAlpha=1;
}
const tj=[...document.querySelectorAll('.tj')];
function tarjetas(orden){
  rx+=((mx<0?0:mx/H.w-.5)-rx)*.07;ry+=((mx<0?0:my/H.h-.5)-ry)*.07;
  tj.forEach((e,i)=>{const z=+e.dataset.z,p=quieto?1:tramo(orden,.6+i*.05,.76+i*.05);e.style.opacity=p;
    e.style.transform=`perspective(900px) translate3d(${rx*z*-2}px,${ry*z*-2+Math.sin(t*.8+i*1.7)*6+(1-p)*50}px,0) rotateY(${rx*14}deg) rotateZ(${(e.classList.contains('nodo')?0:[-4,4,3,-3][i%4])}deg)`});
}

/* 2. Del enredo a la trama, con el scroll */
const T=lienzo($('tela')),tej=document.querySelector('.tejido'),sue=[...$('sueltas').children],cla=[...$('claves').children];
const N=26,hz=Array.from({length:N},()=>[az(),az()*6.3,2+az()*6,az()*6.3,5+az()*10,az()*2-1]);
const lug=[[.08,.16,-9],[.6,.13,6],[.05,.74,7],[.56,.82,-6],[.34,.9,3]];
function tela(){
  const r=tej.getBoundingClientRect(),q=quieto?1:cl(-r.top/(r.height-innerHeight)),{x,w,h}=T,p=tramo(q,.12,.62),v=tramo(q,.5,.88);
  x.clearRect(0,0,w,h);const n=w<641?16:N,s=h/n,nv=Math.ceil(w/s);
  for(let f=0;f<n;f++){const[a,b,c,d,e,g]=hz[f],yb=(f+.5)*s;x.beginPath();
    for(let i=0;i<=90;i++){const u=i/90,y=yb+(1-p)*(g*h*.25+h*(.12+a*.22)*(Math.sin(u*c+b+t*.3+q*3)+.6*Math.sin(u*e+d-t*.2)));i?x.lineTo(u*w,y):x.moveTo(0,y)}
    x.strokeStyle=f===Math.floor(n*.74)?'#D95B26':'#C9D1DB';x.globalAlpha=f===Math.floor(n*.74)?1:mez(.75,.26,p);x.lineWidth=f===Math.floor(n*.74)?4:mez(1.3,s*.3,v);x.stroke()}
  if(v>0){x.strokeStyle='#C9D1DB';x.lineWidth=s*.3;x.globalAlpha=.26;
    for(let k=0;k<nv;k++){const px=(k+.5)*s,fin=v*(h+s*8)-(k%8)*s,z=(k&1)*s;x.beginPath();
      for(let y=-s*.5+z;y<fin;y+=2*s){x.moveTo(px,y+s*.68-s*.36);x.lineTo(px,Math.min(fin,y+s*1.82))}x.stroke()}}
  x.globalAlpha=1;
  sue.forEach((e,i)=>{const[a,b,g]=lug[i],k=1-tramo(q,.3+i*.03,.46+i*.03);e.style.left=a*100+'%';e.style.top=b*100+'%';e.style.opacity=k;e.style.visibility=k?'':'hidden';e.style.transform=`rotate(${g}deg) translateY(${Math.sin(t*.5+i*2)*8-q*60}px)`});
  const s1=1-tramo(q,.3,.44),s2=tramo(q,.42,.58);
  $('f1').style.opacity=s1;$('f1').style.transform=`scale(${mez(1.14,1,s1)}) rotate(${(1-s1)*-3}deg)`;
  $('f2').style.opacity=s2;$('f2').style.transform=`translateY(${(1-s2)*60}px)`;
  cla.forEach((e,i)=>{const k=tramo(q,.7+i*.035,.8+i*.035);e.style.opacity=k;e.style.transform=`translateY(${(1-k)*40}px)`});
}

/* 4. Ilustraciones que se dibujan con el scroll */
const tr=[...document.querySelectorAll('.paso')].map(p=>[p,[...p.querySelectorAll('path,circle')].map(e=>{const l=e.getTotalLength();if(!quieto)e.style.strokeDasharray=l+' '+(l+20);return[e,l,e.classList.contains('f')]})]);
function scroll(){
  if(quieto)return;
  tr.forEach(([p,es])=>{const q=cl(1-p.getBoundingClientRect().top/innerHeight);es.forEach(([e,l,f])=>{e.style.strokeDashoffset=l*(1-(f?tramo(q,.6,1):tramo(q,.25,.9)))})});
}
function pantallas(){const r=$('pantallas').getBoundingClientRect(),u=quieto?.5:cl((innerHeight-r.top)/(innerHeight+r.height)),[a,b]=$('pantallas').children;
  a.style.transform=`translateY(${(.5-u)*26}%) rotate(2deg)`;b.style.transform=`translateY(${24+(u-.5)*-14}%) translateX(${(u-.5)*6}%) rotate(-2deg)`}

/* Bucle: solo trabaja si algo visible se mueve */
const orden=()=>quieto?1:ini===null?0:cl((performance.now()-ini)/3400);
let ult=0;
function cuadro(a){
  const dt=Math.min(.05,(a-ult)/1000);ult=a;
  ini??=a;const o=orden(),anim=!pausado;
  if(anim)t+=dt;
  if(H.ve&&(anim||o<1||sucio||listoAntes<1)){esfera(o);tarjetas(o)}
  listoAntes=o;
  if(T.ve&&(anim||sucio))tela();
  if(sucio){scroll();pantallas()}
  sucio=false;requestAnimationFrame(cuadro);
}
let listoAntes=0;
addEventListener('scroll',()=>sucio=true,{passive:true});addEventListener('resize',()=>sucio=true);
requestAnimationFrame(cuadro);
const bp=$('pausa');if(quieto)bp.hidden=true;
bp.addEventListener('click',()=>{pausado=!pausado;bp.setAttribute('aria-pressed',pausado);bp.textContent=pausado?'Reanudar animación':'Pausar animación'});

/* 3. Demostración */
const txt=['La regla lo cubre: se aprueba al instante y queda registrado.','Supera el límite. La IA resume el caso y gerencia decide.','No hay regla clara. La IA propone una respuesta y una persona la valida.'];
const bola=$('bola'),ra=$('ra'),rb=$('rb');let viaje=0;
document.querySelectorAll('[data-caso]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-caso]').forEach(z=>z.setAttribute('aria-pressed',z===b));
  const n=+b.dataset.caso,yo=++viaje,La=ra.getTotalLength(),Lb=rb.getTotalLength(),dur=quieto?1:n?3200:1500,i0=performance.now();
  $('res').textContent=n?'La regla no lo resuelve sola…':'Aplicando la regla…';
  const mv=a=>{if(yo!==viaje)return;const p=cl((a-i0)/dur);let q;
    if(!n)q=ra.getPointAtLength(La*sua(p));
    else if(p<.25)q=ra.getPointAtLength(110*sua(p/.25));
    else q=rb.getPointAtLength(Lb*sua((p-.25)/.75));
    bola.setAttribute('cx',q.x);bola.setAttribute('cy',q.y);bola.style.stroke=n&&p>.25?'#D95B26':'';
    if(p<1)requestAnimationFrame(mv);else $('res').textContent=txt[n]};
  requestAnimationFrame(mv);
}));

/* Menú: se contrae al bajar y vuelve al subir */
const barra=$('barra'),abre=$('abre');let ya=scrollY,fija=null;
const menu=c=>{barra.classList.toggle('corto',c);abre.setAttribute('aria-expanded',!c)};
addEventListener('scroll',()=>{const y=scrollY,d=y-ya;if(y<80){fija=null;menu(false);ya=y;return}
  if(Math.abs(d)<8)return;ya=y;if(fija!==null){if(Math.abs(y-fija)<160)return;fija=null}menu(d>0)},{passive:true});
abre.addEventListener('click',()=>{fija=scrollY;menu(false);barra.querySelector('nav a').focus({preventScroll:true})});

/* Cifras */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const d=e.target,n=+d.dataset.n,s=d.dataset.s||'',i=performance.now();
  const c=a=>{const p=cl((a-i)/1100);d.textContent=Math.round(n*(1-(1-p)**3))+s;if(p<1)requestAnimationFrame(c)};requestAnimationFrame(c)}),{threshold:.4});
if(!quieto)document.querySelectorAll('[data-n]').forEach(d=>io.observe(d));

/* Contacto */
$('hilo').addEventListener('input',()=>{$('listo').hidden=true;$('err').hidden=true});
$('hilo').addEventListener('submit',e=>{e.preventDefault();
  const f=['nombre','empresa'].map($).find(c=>!c.value.trim());$('err').hidden=!f;$('listo').hidden=!!f;
  if(f){f.focus();return}
  const m=`Hola, soy ${$('nombre').value.trim()}, de ${$('empresa').value.trim()}, y quiero ordenar ${$('tema').value}. ¿Agendamos un diagnóstico inicial de 20 a 30 minutos?`;
  $('porwa').href=wa(m);$('pormail').href=`mailto:${MAIL}?subject=${encodeURIComponent('Diagnóstico inicial')}&body=${encodeURIComponent(m)}`;$('porwa').focus()});
self.claude?.hot?.snapshot?.(()=>({n:$('nombre').value,e:$('empresa').value,t:$('tema').value}));
self.claude?.hot?.ready?.(d=>{if(d?.n)$('nombre').value=d.n;if(d?.e)$('empresa').value=d.e;if(d?.t)$('tema').value=d.t});
}
