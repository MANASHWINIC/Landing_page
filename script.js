// cursor spotlight
const hero=document.getElementById('hero');
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--x',(e.clientX-r.left)+'px');hero.style.setProperty('--y',(e.clientY-r.top)+'px')});
// embers
const cv=document.getElementById('em'),cx=cv.getContext('2d');let P=[],W,H;
const rs=()=>{W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight;P=Array.from({length:Math.min(70,W/14|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.5+.15,a:Math.random()}))};
rs();addEventListener('resize',rs);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){(function t(){cx.clearRect(0,0,W,H);for(const p of P){p.y-=p.v;p.x+=Math.sin(p.y/40)*.3;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}cx.globalAlpha=.25+.5*Math.abs(Math.sin(p.y/60+p.a*6));cx.fillStyle='#f0cf88';cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}requestAnimationFrame(t)})()}
// progress bar
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('pb').style.transform='scaleX('+scrollY/(h.scrollHeight-innerHeight)+')'},{passive:true});
// frame tilt
document.querySelectorAll('.f').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform='perspective(700px) rotateY('+((e.clientX-r.left)/r.width-.5)*6+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*6+'deg)'});el.addEventListener('pointerleave',()=>el.style.transform='')});
// portfolio filter
const cat=['film','ad','social','photo','ad','strategy'];
document.querySelectorAll('.f').forEach((el,i)=>el.dataset.c=cat[i]);
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.f').forEach(el=>el.classList.toggle('dim',b.dataset.c!=='all'&&el.dataset.c!==b.dataset.c))}));
// mobile menu
const bg=document.getElementById('bg'),ul=document.getElementById('mn');
const tg=o=>{ul.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.addEventListener('click',()=>tg(!ul.classList.contains('open')));
ul.addEventListener('click',e=>{if(e.target.closest('a'))tg(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')tg(false)});
addEventListener('resize',()=>{if(innerWidth>760)tg(false)});
// project viewer
const dl=document.getElementById('dl');
document.querySelectorAll('.f').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();
document.getElementById('dv').style.setProperty('--g',getComputedStyle(el).getPropertyValue('--g'));
document.getElementById('dc').textContent=el.querySelector('small').textContent;
document.getElementById('dt').textContent=el.querySelector('h3').textContent;
dl.showModal()}));
document.getElementById('dx').addEventListener('click',()=>dl.close());
dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});
document.getElementById('dg').addEventListener('click',()=>dl.close());
// active nav link
const links=[...document.querySelectorAll('nav ul a')];
const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle('act',a.hash==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>spy.observe(s));
// magnetic buttons, card spotlight
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.2+'px,'+(e.clientY-r.top-r.height/2)*.3+'px)'});b.addEventListener('pointerleave',()=>b.style.transform='')});
document.querySelectorAll('.svc article').forEach(a=>a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--mx',e.clientX-r.left+'px');a.style.setProperty('--my',e.clientY-r.top+'px')}));
}
// process runs stage by stage
const st=document.querySelector('.steps'),lis=[...st.children];
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
lis.forEach((li,i)=>setTimeout(()=>{lis.forEach(x=>x.classList.remove('now'));li.classList.add('on','now')},rm?0:i*1000))},{threshold:.35}).observe(st);
// mission / vision / values tabs
const tabs=[...document.querySelectorAll('.tabs [role=tab]')];
const pick=t=>tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];pick(n);n.focus()}})});
// goal picker prefills the enquiry
const msg=document.getElementById('m');
msg.addEventListener('input',()=>delete msg.dataset.auto);
document.querySelectorAll('#goals .chip').forEach(b=>b.addEventListener('click',()=>{
document.querySelectorAll('#goals .chip').forEach(x=>x.classList.toggle('on',x===b));
document.getElementById('s').value=b.dataset.s;
if(!msg.value.trim()||msg.dataset.auto){msg.value='Goal: '+b.dataset.t+'.\n';msg.dataset.auto=1}
document.getElementById('sug').textContent='We\u2019d suggest '+b.dataset.r+'. Add a few details below.'}));
// reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// form: sends enquiries to the studio inbox via FormSubmit
const ENQUIRY_EMAIL='manashwini04@gmail.com';
const f=document.getElementById('f'),ok=document.getElementById('ok');
const btn=f.querySelector('button[type=submit]');
f.addEventListener('submit',async e=>{
  e.preventDefault();let bad=false;
  const chk=(id,test,msg)=>{const i=document.getElementById(id),er=i.parentNode.querySelector('.err');
    const v=!test(i.value.trim());i.setAttribute('aria-invalid',v);if(er)er.textContent=v?msg:'';if(v)bad=true};
  chk('n',v=>v.length>1,'Enter your name.');
  chk('e',v=>/^\S+@\S+\.\S+$/.test(v),'Enter a valid email, like name@company.com.');
  chk('m',v=>v.length>9,'Add a few words about your project.');
  if(bad){f.querySelector('[aria-invalid=true]').focus();return}
  const d=Object.fromEntries(new FormData(f));
  if(d._honey)return;
  btn.disabled=true;const label=btn.textContent;btn.textContent='Sending...';
  try{
    const r=await fetch('https://formsubmit.co/ajax/'+ENQUIRY_EMAIL,{
      method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({name:d.name,email:d.email,company:d.company||'-',service:d.service,message:d.message,
        _subject:'New enquiry: '+d.service+' - '+d.name,_replyto:d.email,_template:'table',_captcha:'false'})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||j.success==='false'||j.success===false)throw new Error(j.message||'Request failed');
    ok.textContent='Thank you, '+d.name.split(' ')[0]+'. Your enquiry has been sent and we will reply soon.';
    f.reset();const s=document.getElementById('sug');if(s)s.textContent='';
    document.querySelectorAll('#goals .chip').forEach(x=>x.classList.remove('on'));
  }catch(_){
    const body='Name: '+d.name+'\nEmail: '+d.email+'\nCompany: '+(d.company||'-')+'\nService: '+d.service+'\n\n'+d.message;
    ok.textContent='We could not send that automatically. Your email app should open with the enquiry ready to send to '+ENQUIRY_EMAIL+'.';
    location.href='mailto:'+ENQUIRY_EMAIL+'?subject='+encodeURIComponent('Enquiry: '+d.service)+'&body='+encodeURIComponent(body);
  }
  ok.classList.add('show');ok.focus();
  btn.disabled=false;btn.textContent=label;
});
