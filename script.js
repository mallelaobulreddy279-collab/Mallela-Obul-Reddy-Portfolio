(function(){
'use strict';
var D=window.PORTFOLIO,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var IC={
 github:'<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
 linkedin:'<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
 mail:'<svg viewBox="0 0 24 24"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2.5L12 12.2 19.8 6H4.2z"/></svg>',
 chip:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
 award:'<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5"/></svg>',
 rocket:'<svg viewBox="0 0 24 24"><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a22 22 0 0 1 2-4c2-3.5 6-5 10-5 0 4-1.5 8-5 10a22 22 0 0 1-4 2zM9 12H4s.5-3 2-4c1.5-.9 5 0 5 0M12 15v5s3-.5 4-2c.9-1.5 0-5 0-5"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M3 3v18h18M7 15l4-4 3 3 6-7"/></svg>'};
function ext(f){return(f||'').split('?')[0].split('.').pop().toLowerCase()}
function link(u){return u?'<a class="btn ghost sm" href="'+u+'" target="_blank" rel="noopener noreferrer">Verify</a>':''}
function disabled(t){return '<span class="btn ghost sm" aria-disabled="true">'+t+'</span>'}
function viewBtn(file,title,label){return file?'<button class="btn primary sm" data-view="'+file+'" data-title="'+title+'">'+label+'</button>':disabled('Proof will be added')}

/* ---------- build content from config ---------- */
var P=D.person,L=D.links;
$('#h1').innerHTML=(function(){var t="Hi, I'm ";var out='';(t).split('').forEach(function(c,i){out+='<span class="ch" style="animation-delay:'+(0.4+i*0.03)+'s">'+(c===' '?'&nbsp;':c)+'</span>'});
 var n=P.name,out2='<em>';n.split('').forEach(function(c,i){out2+='<span class="ch" style="animation-delay:'+(0.7+i*0.04)+'s">'+(c===' '?'&nbsp;':c)+'</span>'});return out+out2+'</em>'})();
$('#heroIntro').textContent=P.heroIntro;
['#heroImg','#aboutImg'].forEach(function(s){$(s).src=P.profileImage});
$('#aboutName').textContent=P.name;$('#aboutTitle').textContent=P.title;$('#aboutSum').textContent=P.summary;$('#objective').textContent=P.objective;$('#langs').textContent=P.languages;
$('#interests').innerHTML=P.interests.map(function(i){return'<span>'+i+'</span>'}).join('');
var soc='<a href="'+L.github+'" target="_blank" rel="noopener noreferrer" aria-label="GitHub">'+IC.github+'</a><a href="'+L.linkedin+'" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">'+IC.linkedin+'</a><a href="mailto:'+L.email+'" aria-label="Email">'+IC.mail+'</a>';
$('#heroSocial').innerHTML=soc;$('#footSocial').innerHTML=soc;
$('#cList').innerHTML='<a href="mailto:'+L.email+'">'+IC.mail+L.email+'</a><a href="'+L.linkedin+'" target="_blank" rel="noopener noreferrer">'+IC.linkedin+'LinkedIn Profile</a><a href="'+L.github+'" target="_blank" rel="noopener noreferrer">'+IC.github+'GitHub Profile</a>';
$('#yr').textContent=new Date().getFullYear();
/* resume */
['#dlResume','#resDl'].forEach(function(s){$(s).href=D.resume.file});$('#resView').href=D.resume.file;
$('#resFrame').src=D.resume.file+'#toolbar=0&navpanes=0';$('#resUpdated').textContent='Last updated: '+D.resume.lastUpdated;
/* stats (counted from real data, no invented numbers) */
var st=[[D.internships.length,'Internships'],[D.projects.length,'Projects'],[D.certificates.length,'Certifications'],[D.skills.reduce(function(a,g){return a+g.items.length},0),'Skills & Tools']];
$('#stats').innerHTML=st.map(function(s){return'<div class="stat"><b data-n="'+s[0]+'">0</b><span>'+s[1]+'</span></div>'}).join('');
/* education */
$('#eduList').innerHTML=D.education.map(function(e){return'<article class="tl glass reveal"><span class="when">'+e.period+'</span><h3>'+e.degree+'</h3><p class="mut">'+e.school+'</p><p>'+e.note+'</p></article>'}).join('');
/* skills */
$('#skillGrid').innerHTML=D.skills.map(function(g,i){return'<div class="glass skill reveal" style="transition-delay:'+i*70+'ms"><div class="ico">'+IC[['chip','chart','chip','chart','rocket','award'][i%6]]+'</div><h3>'+g.group+'</h3><ul>'+g.items.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div>'}).join('');
/* internships */
$('#internList').innerHTML=D.internships.map(function(n){
 var logo=n.logo?'<img src="'+n.logo+'" alt="'+n.company+' logo">':n.company.charAt(0);
 return'<article class="tl glass reveal"><div class="intern"><div class="logo-box">'+logo+'</div><div><span class="when">'+n.year+'</span><h3>'+n.role+'</h3><p class="mut">'+n.company+'</p><ul>'+n.points.map(function(p){return'<li>'+p+'</li>'}).join('')+'</ul>'+
 '<div class="proofs">'+viewBtn(n.offerLetter,n.company+' - Offer Letter','View Offer Letter')+viewBtn(n.certificate,n.company+' - Certificate','View Proof')+link(n.verifyUrl)+'</div></div></div></article>'}).join('');
/* projects */
var cats=[['all','All'],['web','Web Development'],['data','Data Analytics']];
$('#filters').innerHTML=cats.map(function(c,i){return'<button data-f="'+c[0]+'" class="'+(i?'':'on')+'" aria-pressed="'+(!i)+'">'+c[1]+'</button>'}).join('');
$('#projGrid').innerHTML=D.projects.map(function(p,i){
 var cover=p.cover?'<img src="'+p.cover+'" alt="'+p.title+' screenshot" loading="lazy">':p.title.split(' ').map(function(w){return w.charAt(0)}).join('').slice(0,3)+'<small>Screenshot coming soon</small>';
 return'<article class="glass proj reveal" data-c="'+p.category+'"><div class="cover">'+cover+'</div><div class="proj-b"><h3>'+p.title+'</h3><p class="mut">'+p.desc+'</p><div class="tech">'+p.tech.map(function(t){return'<span>'+t+'</span>'}).join('')+'</div><div class="btns">'+
 (p.github?'<a class="btn ghost sm" href="'+p.github+'" target="_blank" rel="noopener noreferrer">GitHub</a>':disabled('GitHub: Coming Soon'))+
 (p.live?'<a class="btn primary sm" href="'+p.live+'" target="_blank" rel="noopener noreferrer">Live Demo</a>':disabled('Live Demo: Coming Soon'))+
 '<button class="btn ghost sm" data-detail="'+i+'">View Details</button></div></div></article>'}).join('');
/* certificates */
$('#certGrid').innerHTML=D.certificates.map(function(c,i){
 var t=c.file?(ext(c.file)==='pdf'?'PDF Certificate':'<img src="'+c.file+'" alt="'+c.title+' certificate" loading="lazy">'):'Proof will be added';
 return'<article class="glass cert reveal" style="transition-delay:'+i*70+'ms"><div class="thumb">'+t+'</div><p class="mut">'+c.org+' &middot; '+c.year+'</p><h3>'+c.title+'</h3><div class="btns">'+
 viewBtn(c.file,c.org+' - '+c.title,'View Certificate')+(c.file?'<a class="btn ghost sm" href="'+c.file+'" download>Download</a>':'')+link(c.verifyUrl)+'</div></article>'}).join('');
/* LOR */
var R=D.recommendation;
$('#lor').innerHTML='<div><div class="ico">'+IC.award+'</div><h3>'+R.org+'</h3><p class="mut" style="margin:10px 0 20px">'+R.text+'</p><div class="btns">'+viewBtn(R.file,R.org+' - Letter of Recommendation','View Recommendation')+(R.file?'<a class="btn ghost sm" href="'+R.file+'" download>Download PDF</a>':'')+'</div></div><div class="thumb">'+(R.file?'Document available - click View Recommendation':'Letter will be added')+'</div>';
/* achievements */
$('#achGrid').innerHTML=D.achievements.map(function(a,i){return'<div class="glass ach reveal" style="transition-delay:'+i*70+'ms"><div class="ico">'+IC[a.icon]+'</div><p>'+a.text+'</p></div>'}).join('');

/* ---------- nav ---------- */
var secs=['home','about','education','skills','experience','projects','certificates','recommendation','achievements','resume','contact'];
var names={recommendation:'Recommendation',certificates:'Certificates',achievements:'Achievements',experience:'Experience'};
var show=['home','about','education','skills','experience','projects','certificates','resume','contact'];
$('#menu').innerHTML=show.map(function(s){return'<li><a href="#'+s+'">'+(names[s]||s.charAt(0).toUpperCase()+s.slice(1))+'</a></li>'}).join('');
var burger=$('#burger'),menu=$('#menu');
burger.onclick=function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(function(a){a.onclick=function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
/* theme */
var th=$('#theme');function setTheme(t){document.documentElement.setAttribute('data-theme',t);th.textContent=t==='dark'?'\u2600':'\u263E';try{localStorage.setItem('theme',t)}catch(e){}}
var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved||'dark');th.onclick=function(){setTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark')};
/* scroll */
var bar=$('#progress'),nav=$('#nav'),top=$('#top'),links=$$('#menu a');
function onScroll(){var h=document.documentElement,y=window.scrollY,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?y/m*100:0)+'%';nav.classList.toggle('stuck',y>30);top.classList.toggle('show',y>600);
 var cur='home';secs.forEach(function(s){var e=document.getElementById(s);if(e&&e.getBoundingClientRect().top<window.innerHeight*.4)cur=s});
 links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+cur||(cur==='recommendation'&&a.getAttribute('href')==='#certificates')||(cur==='achievements'&&a.getAttribute('href')==='#certificates'))})}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
top.onclick=function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');$$('[data-n]',e.target).forEach(count);io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(e){io.observe(e)});
function count(el){var n=+el.dataset.n,i=0;if(reduce){el.textContent=n;return}var t=setInterval(function(){i++;el.textContent=i;if(i>=n)clearInterval(t)},700/Math.max(n,1))}
/* typing */
(function(){var r=P.roles,i=0,j=0,del=false,el=$('#typed');if(reduce){el.textContent=r[0];return}
 (function tick(){var w=r[i];el.textContent=w.slice(0,j);if(!del&&j===w.length){del=true;return setTimeout(tick,1400)}if(del&&j===0){del=false;i=(i+1)%r.length}j+=del?-1:1;setTimeout(tick,del?35:70)})()})();
/* filter */
$('#filters').onclick=function(e){var b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
 $$('.proj').forEach(function(p){p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f)})};
/* modal */
var modal=$('#modal'),mBody=$('#mBody'),lastFocus=null;
function openModal(title,html,dl){lastFocus=document.activeElement;$('#mTitle').textContent=title;mBody.innerHTML=html;var d=$('#mDl');if(dl){d.href=dl;d.hidden=false}else d.hidden=true;modal.hidden=false;document.body.style.overflow='hidden';$('#mClose').focus()}
function closeModal(){modal.hidden=true;mBody.innerHTML='';document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
$('#mClose').onclick=closeModal;document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeModal()});
document.addEventListener('click',function(e){
 var v=e.target.closest('[data-view]');if(v){var f=v.dataset.view;openModal(v.dataset.title,ext(f)==='pdf'?'<iframe src="'+f+'" title="'+v.dataset.title+'"></iframe>':'<img src="'+f+'" alt="'+v.dataset.title+'">',f)}
 var d=e.target.closest('[data-detail]');if(d){var p=D.projects[+d.dataset.detail];openModal(p.title,'<div class="glass" style="max-width:640px;max-height:100%;overflow:auto"><p class="mut">'+p.desc+'</p><h4>Features</h4><ul style="margin-left:18px;list-style:disc">'+p.features.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><h4>Tech Stack</h4><div class="tech">'+p.tech.map(function(t){return'<span>'+t+'</span>'}).join('')+'</div></div>')}});
/* form */
var form=$('#form'),msg=$('#formMsg');
form.addEventListener('submit',function(e){e.preventDefault();var ok=true,d={};
 $$('label',form).forEach(function(l){var i=$('input,textarea',l),v=i.value.trim(),er='';d[i.name]=v;
  if(!v)er='Required';else if(i.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))er='Enter a valid email';else if(i.name==='message'&&v.length<10)er='Please write at least 10 characters';
  l.classList.toggle('bad',!!er);$('em',l).textContent=er;if(er)ok=false});
 msg.className='';if(!ok){msg.textContent='Please fix the highlighted fields.';msg.className='err';return}
 function mailto(){location.href='mailto:'+L.email+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.message+'\n\n- '+d.name+' ('+d.email+')');msg.textContent='Opening your email app to send the message...';msg.className='ok';form.reset()}
 if(!D.contactEndpoint){mailto();return}
 msg.textContent='Sending...';
 fetch(D.contactEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(function(r){if(!r.ok)throw 0;msg.textContent='Thank you! Your message was sent successfully.';msg.className='ok';form.reset()}).catch(function(){msg.textContent='Could not send directly. Opening your email app instead...';msg.className='err';setTimeout(mailto,900)})});
/* tilt */
var ph=$('#photo');if(!reduce&&window.matchMedia('(pointer:fine)').matches){var hr=$('.hero');hr.addEventListener('mousemove',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.transform='perspective(900px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg)'});hr.addEventListener('mouseleave',function(){ph.style.transform=''})}
/* particles */
(function(){if(reduce)return;var c=$('#bg'),x=c.getContext('2d'),w,h,pts=[];function size(){w=c.width=innerWidth;h=c.height=innerHeight;var n=Math.min(70,Math.floor(w*h/22000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3})}
 size();addEventListener('resize',size);
 (function draw(){x.clearRect(0,0,w,h);x.fillStyle='rgba(92,200,255,.7)';pts.forEach(function(p,i){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.beginPath();x.arc(p.x,p.y,1.4,0,6.3);x.fill();for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<14000){x.strokeStyle='rgba(47,129,255,'+(.22*(1-d/14000))+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});requestAnimationFrame(draw)})()})();
/* loader */
function hideLoader(){$('#loader').classList.add('done')}
window.addEventListener('load',function(){setTimeout(hideLoader,reduce?0:700)});setTimeout(hideLoader,3000);
})();
