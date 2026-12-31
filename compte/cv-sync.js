/* CodeVert : sauvegarde de la progression dans le compte (Supabase).
   Sans compte, ce script ne fait rien : la progression reste dans le navigateur. */
(function(){
'use strict';
var U='https://bbjunaqofthkfzllbhkn.supabase.co',K='sb_publishable_zbsFgPrU93l3niAAurt5dQ_tNkbnZ9w';
var SK='sb-bbjunaqofthkfzllbhkn-auth-token';
var KEYS=['read','results','wrong','last','settings','exams','pod','podrate'];
var UNION=['read','results','exams'];
var LS;try{LS=window.localStorage;LS.getItem('x');}catch(e){return;}
var rawSet=Storage.prototype.setItem,rawDel=Storage.prototype.removeItem;
function rget(k){try{return LS.getItem(k);}catch(e){return null;}}
function rset(k,v){try{rawSet.call(LS,k,v);}catch(e){}}
function rdel(k){try{rawDel.call(LS,k);}catch(e){}}
function jget(k){try{var v=LS.getItem('cdr.'+k);return v==null?undefined:JSON.parse(v);}catch(e){return undefined;}}
function snap(){var d={};KEYS.forEach(function(k){var v=jget(k);if(v!==undefined)d[k]=v;});return d;}
function isEmptyVal(v){return v==null||(Array.isArray(v)?!v.length:typeof v==='object'&&!Object.keys(v).length);}
function emptyData(d){return isEmptyVal(d.read)&&isEmptyVal(d.results)&&isEmptyVal(d.exams);}
function better(a,b){if(!a)return b;if(!b)return a;if(!!a.pass!==!!b.pass)return a.pass?a:b;return (a.pts||0)>=(b.pts||0)?a:b;}
function unionVal(k,a,b){ /* a = plus récent, b = autre */
 if(k==='read')return Object.assign({},b||{},a||{});
 if(k==='results'){var o={},ks={};Object.keys(a||{}).concat(Object.keys(b||{})).forEach(function(x){ks[x]=1;});Object.keys(ks).forEach(function(x){o[x]=better((a||{})[x],(b||{})[x]);});return o;}
 if(k==='exams'){var seen={},out=[];(b||[]).concat(a||[]).forEach(function(e){var s=JSON.stringify(e);if(!seen[s]){seen[s]=1;out.push(e);}});out.sort(function(x,y){return (x.d||'')<(y.d||'')?-1:(x.d||'')>(y.d||'')?1:0;});return out.slice(-60);}
 return a;}
/* Remise à zéro : seulement si l'apprenant l'a demandée (bouton « Tout effacer »), jamais déduite
   d'une progression vide, pour qu'un nouvel appareil n'efface pas la sauvegarde du compte. */
function merge(L,lt,R,rt,lr){
 var localNewer=lt>=rt,o={},W=localNewer?L:R,X=localNewer?R:L,rr=+R._reset||0;
 if(lr&&lr>rt&&emptyData(L))return clone(L);        // remise à zéro faite sur cet appareil
 if(rr&&rr>lt&&emptyData(R))return clone(R);        // remise à zéro faite sur un autre appareil
 KEYS.forEach(function(k){
  if(UNION.indexOf(k)>=0){if(k in W||k in X)o[k]=unionVal(k,W[k],X[k]);}
  else if(k in W)o[k]=W[k];else if(k in X)o[k]=X[k];});
 return o;}
function clone(d){var o={};KEYS.forEach(function(k){if(k in d)o[k]=d[k];});return o;}
function same(a,b){return JSON.stringify(clone(a||{}))===JSON.stringify(clone(b||{}));}

/* Chaque écriture de progression par le site : on garde l'heure, et pour les listes cumulées
   (chapitres lus, résultats, examens) on fusionne avec ce qui est déjà enregistré, pour ne rien perdre
   de ce qui est arrivé d'un autre appareil pendant que la page était ouverte. */
var busyWrite=false;
function hook(k,v){
 var key=k.slice(4);if(KEYS.indexOf(key)<0)return v;
 rset('cv.syncT',String(Date.now()));schedule();
 if(UNION.indexOf(key)<0||busyWrite)return v;
 try{var nv=JSON.parse(v);if(isEmptyVal(nv)){rset('cv.resetT',String(Date.now()));return v;}var ov=jget(key);if(ov===undefined)return v;return JSON.stringify(unionVal(key,nv,ov));}catch(e){return v;}}
Storage.prototype.setItem=function(k,v){
 if(this===LS&&typeof k==='string'&&k.lastIndexOf('cdr.',0)===0)v=hook(k,String(v));
 return rawSet.call(this,k,v);};
Storage.prototype.removeItem=function(k){
 var r=rawDel.call(this,k);
 if(this===LS&&typeof k==='string'&&k.lastIndexOf('cdr.',0)===0&&KEYS.indexOf(k.slice(4))>=0&&!busyWrite){rset('cv.syncT',String(Date.now()));if(UNION.indexOf(k.slice(4))>=0)rset('cv.resetT',String(Date.now()));schedule();}
 return r;};

/* Session : lue dans le stockage de Supabase. Sur la page Mon compte, la bibliothèque Supabase
   fournit elle-même la session (CVSync.useSession) pour éviter deux rafraîchissements en même temps. */
var external=null;
function stored(){try{return JSON.parse(rget(SK)||'null');}catch(e){return null;}}
function session(){
 if(external)return external();
 var s=stored();if(!s||!s.refresh_token||!s.user)return Promise.resolve(null);
 if(s.expires_at&&s.expires_at*1000-Date.now()>90000)return Promise.resolve(s);
 return fetch(U+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.refresh_token})})
  .then(function(r){
   if(r.status===400||r.status===401||r.status===403){rdel(SK);return null;}
   if(!r.ok)return null;
   return r.json().then(function(n){if(!n.expires_at)n.expires_at=Math.floor(Date.now()/1000)+(n.expires_in||3600);rset(SK,JSON.stringify(n));return n;});})
  .catch(function(){return null;});}
function H(s,extra){var h={apikey:K,Authorization:'Bearer '+s.access_token,'Content-Type':'application/json'};for(var x in extra)h[x]=extra[x];return h;}

function writeLocal(M){
 busyWrite=true;
 try{KEYS.forEach(function(k){var cur=rget('cdr.'+k);
  if(k in M){var v=JSON.stringify(M[k]);if(cur!==v)rset('cdr.'+k,v);}else if(cur!=null)rdel('cdr.'+k);});}
 finally{busyWrite=false;}}

function push(s,data,keep){
 var t=+rget('cv.syncT')||Date.now(),d=clone(data||snap()),lr=+rget('cv.resetT')||0;d._t=t;if(lr)d._reset=lr;
 return fetch(U+'/rest/v1/progress?on_conflict=user_id',{method:'POST',keepalive:!!keep,
   headers:H(s,{Prefer:'resolution=merge-duplicates,return=minimal'}),
   body:JSON.stringify({user_id:s.user.id,data:d,updated_at:new Date().toISOString()})})
  .then(function(r){if(r.ok){rset('cv.syncAt',String(Date.now()));rset('cv.pushT',String(t));}return r.ok;})
  .catch(function(){return false;});}

var running=null;
function sync(){
 if(running)return running;
 running=session().then(function(s){
  if(!s)return {ok:false,out:true};
  var uid=s.user.id;
  return fetch(U+'/rest/v1/progress?select=data&user_id=eq.'+uid,{headers:H(s)})
   .then(function(r){if(!r.ok)throw r.status;return r.json();})
   .then(function(rows){
    var R=(rows[0]&&rows[0].data)||{},rt=+R._t||0,L=snap(),lt=+rget('cv.syncT')||0,prev=rget('cv.syncUid'),M;
    if(prev&&prev!==uid)M=clone(R);          // autre compte sur cet appareil : on reprend celui-ci
    else M=merge(L,lt,R,rt,+rget('cv.resetT')||0);
    if(+R._reset>(+rget('cv.resetT')||0))rset('cv.resetT',String(R._reset));
    var changed=!same(M,L);
    if(changed)writeLocal(M);
    rset('cv.syncUid',uid);rset('cv.syncT',String(Math.max(lt,rt,1)));
    var p=same(M,R)?Promise.resolve(true).then(function(){rset('cv.syncAt',String(Date.now()));return true;}):push(s,M);
    var today=new Date().toISOString().slice(0,10);
    if(rget('cv.seenD')!==today){
     fetch(U+'/rest/v1/profiles?id=eq.'+uid,{method:'PATCH',headers:H(s,{Prefer:'return=minimal'}),body:JSON.stringify({last_seen:new Date().toISOString()})})
      .then(function(r){if(r.ok)rset('cv.seenD',today);}).catch(function(){});}
    return p.then(function(ok){return {ok:ok,changed:changed};});});
 }).catch(function(){return {ok:false};}).then(function(r){running=null;return r;});
 return running;}

var timer=null;
function schedule(){if(!stored()&&!external)return;clearTimeout(timer);timer=setTimeout(function(){
 session().then(function(s){if(s)push(s);});},4000);}
function flush(){
 if(!timer)return;clearTimeout(timer);timer=null;
 var s=stored();if(s&&s.expires_at*1000>Date.now()+5000)push(s,null,true);}
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')flush();});

/* Mode hors ligne : réservé aux apprenants connectés. Installé à la connexion, retiré à la déconnexion. */
var SWOK=('serviceWorker' in navigator)&&location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='cv.test';
function offOn(){if(!SWOK||!('serviceWorker' in navigator))return;try{navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(function(){});}catch(e){}}
function offOff(){if(!('serviceWorker' in navigator))return Promise.resolve();
 return navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister();}));})
  .then(function(){return window.caches?caches.keys():[];}).then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('cv-')===0;}).map(function(k){return caches.delete(k);}));}).catch(function(){});}
function offReg(){if(!('serviceWorker' in navigator))return Promise.resolve(null);return navigator.serviceWorker.getRegistration('/').catch(function(){return null;});}
function offStatus(){return offReg().then(function(r){var w=r&&(r.installing||r.waiting||r.active);if(!w)return {supported:SWOK&&('serviceWorker' in navigator),have:0,total:0};
 return new Promise(function(ok){var ch=new MessageChannel(),done=false;ch.port1.onmessage=function(e){done=true;var d=e.data||{};d.supported=true;d.active=!!r.active;ok(d);};w.postMessage({t:'status'},[ch.port2]);setTimeout(function(){if(!done)ok({supported:true,have:0,total:0,active:!!r.active});},2500);});});}
function offUpdate(){return offReg().then(function(r){if(r)return r.update();offOn();});}
window.CVSync={
 sync:sync,
 useSession:function(fn){external=fn;},
 lastSync:function(){return +rget('cv.syncAt')||0;},
 forget:function(){['cv.syncUid','cv.syncAt','cv.syncT','cv.pushT','cv.seenD','cv.resetT','cv.prenom'].forEach(rdel);offOff();},
 offline:{on:function(){offOn();},off:function(){return offOff();},status:function(){return offStatus();},update:function(){return offUpdate();}},
 _merge:merge
};

/* Connecté : « Ma progression » devient « Mon compte » dans les menus (la progression fait partie de l'espace personnel). */
function relabel(){
 var s=stored();if(!s||!s.refresh_token)return;
 var ICON='<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',here=/^\/compte\//.test(location.pathname);
 var links=document.querySelectorAll('.s-side a[href$="ma-progression/"],.s-tabs a[href$="ma-progression/"],.v-side a[href$="ma-progression/"],.v-tabs a[href$="ma-progression/"],a.client[href$="ma-progression/"]');
 for(var i=0;i<links.length;i++){var a=links[i];a.setAttribute('href','/compte/');
  var lb=a.querySelector('.lb,.cl-t');
  if(lb)lb.textContent='Mon compte';
  else{var t=a.lastChild;if(t&&t.nodeType===3)t.textContent=a.closest('.s-tabs,.v-tabs')?'Compte':'Mon compte';}
  if(a.title)a.title='Mon compte';if(a.getAttribute('aria-label'))a.setAttribute('aria-label','Mon compte');
  var sv=a.querySelector('svg');if(sv){sv.setAttribute('fill','none');sv.setAttribute('stroke','currentColor');sv.setAttribute('stroke-width','2');sv.setAttribute('stroke-linecap','round');sv.innerHTML=ICON;}
  if(here){a.classList.add('on');a.setAttribute('aria-current','page');}else if(a.classList.contains('on')&&!/ma-progression/.test(location.pathname)){}}
}
function accState(){
 var s=stored();if(!s||!s.refresh_token)return;
 var u=s.user||{},m=u.user_metadata||{},nm=(rget('cv.prenom')||m.prenom||m.given_name||String(m.full_name||'').split(' ')[0]||'').trim();
 var base=nm||u.email||'?',ini=base.charAt(0).toUpperCase(),C=['#127A47','#1F5AA6','#B5462B','#7A4FA0','#0E7C86','#A2631B','#B03A6B','#4A5A1E'],h=0;
 for(var i=0;i<base.length;i++)h=(h*31+base.charCodeAt(i))>>>0;var col=C[h%C.length];
 var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
 var t=document.querySelector('.acc-top');if(t){t.textContent=ini;t.classList.add('in');t.setAttribute('href','/compte/');t.setAttribute('aria-label','Mon compte');t.style.background=col;}
 var sa=document.querySelectorAll('.s-acc');for(var j=0;j<sa.length;j++)sa[j].innerHTML='<a class="me" href="/compte/"><i style="background:'+col+'">'+esc(ini)+'</i><span><b>'+esc(nm||'Mon compte')+'</b><small>Mon compte</small></span></a>';
 var ha=document.getElementById('home-acc');if(ha)ha.hidden=true;
}
function relabelAll(){relabel();accState();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',relabelAll);else relabelAll();

window.CVSync&&(window.CVSync.relabel=relabel);

/* Pages du site : synchronisation au chargement si l'apprenant est connecté.
   Si la progression a changé (autre appareil), on recharge une fois les pages qui l'affichent. */
if(stored())offOn();else offReg().then(function(r){if(r)offOff();});
if(!window.CV_ACCOUNT_PAGE&&stored()){
 var t0=Date.now();
 sync().then(function(r){
  if(!r||!r.changed)return;
  var p=location.pathname;
  if(!/\/(ma-progression|permis-b\/cours)\//.test(p))return;
  try{if(sessionStorage.getItem('cv.rl'))return;sessionStorage.setItem('cv.rl','1');}catch(e){return;}
  if(Date.now()-t0<6000)location.reload();});
}
})();
