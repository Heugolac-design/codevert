
(function(){
'use strict';
const U='https://bbjunaqofthkfzllbhkn.supabase.co',K='sb_publishable_zbsFgPrU93l3niAAurt5dQ_tNkbnZ9w';
const HOME=location.origin+'/compte/';
const $=s=>document.querySelector(s),card=$('#card');
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}},del(k){try{localStorage.removeItem(k);}catch(e){}}};
if(!window.supabase){card.innerHTML='<p class="err">Le compte n\'a pas pu se charger. Vérifiez votre connexion puis rechargez la page.</p>';return;}
const sb=supabase.createClient(U,K,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
window.CVSync&&CVSync.useSession(()=>sb.auth.getSession().then(r=>r.data.session).catch(()=>null));

const G='<svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const EYE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const PLUS='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const COPY='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
const SHARE='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
const SYNC='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18 2v4h-4M6 22v-4h4"/></svg>';
const brand='<a class="brand" href="/" aria-label="CodeVert, accueil"><span class="lt" aria-hidden="true"><i></i><i></i><i></i></span><span>Code<b>Vert</b></span></a>';
const COLORS=['#127A47','#1F5AA6','#B5462B','#7A4FA0','#0E7C86','#A2631B','#B03A6B','#4A5A1E'];

let mode='in',google=false,user=null,profile=null,refs=0,refCode='',pendingEmail='',delStep=0;
const qs=new URLSearchParams(location.search);
if(qs.get('ref')){refCode=qs.get('ref').trim().toUpperCase().slice(0,9);ls.set('cv.ref',refCode);mode='up';}
else refCode=ls.get('cv.ref')||'';
if(qs.get('m')==='up')mode='up';
const nx=qs.get('next');if(nx&&/^\/[^\/\\]/.test(nx))ls.set('cv.next',JSON.stringify({u:nx,t:Date.now()}));
if(location.search)history.replaceState(null,'',location.pathname+location.hash);
function takeNext(){try{const o=JSON.parse(ls.get('cv.next')||'null');ls.del('cv.next');if(o&&Date.now()-o.t<3600e3)return o.u;}catch(e){}return '';}

/* messages d'erreur Supabase → français */
function fr(e){const m=String((e&&(e.message||e.error_description||e.msg))||e||'').toLowerCase(),st=e&&e.status;
 if(e instanceof TypeError||m.includes('failed to fetch')||m.includes('network'))return 'Pas de connexion internet. Réessayez quand vous êtes connecté.';
 if(st===429||m.includes('rate limit')||m.includes('too many')||m.includes('security purposes'))return 'Trop de tentatives. Patientez quelques minutes avant de réessayer.';
 if(m.includes('invalid login'))return 'E-mail ou mot de passe incorrect.';
 if(m.includes('not confirmed'))return 'Confirmez d\'abord votre adresse : cliquez sur le lien reçu par e-mail.';
 if(m.includes('already registered')||m.includes('already been registered'))return 'Un compte existe déjà avec cette adresse. Connectez-vous.';
 if(m.includes('sending')&&m.includes('email'))return 'L\'e-mail n\'a pas pu partir. Réessayez plus tard ou écrivez à contact@codevert.be.';
 if(m.includes('password')&&(m.includes('at least')||m.includes('weak')||m.includes('short')))return 'Mot de passe trop faible : 8 caractères minimum, avec des chiffres ou des majuscules.';
 if(m.includes('same')&&m.includes('password'))return 'Choisissez un mot de passe différent de l\'ancien.';
 if(m.includes('invalid')&&m.includes('email'))return 'Cette adresse e-mail n\'est pas valide.';
 if(m.includes('provider')&&m.includes('not enabled'))return 'La connexion avec Google n\'est pas encore disponible. Utilisez votre e-mail.';
 if(m.includes('expired')||m.includes('otp'))return 'Ce lien a expiré. Demandez-en un nouveau.';
 return 'Une erreur est survenue. Réessayez dans un instant.';}

function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2400);}
function busy(b,on){if(!b)return;b.classList.toggle('busy',on);b.disabled=on;}
function slowBusy(b){const t=setTimeout(()=>busy(b,true),250);return()=>{clearTimeout(t);busy(b,false);};}
function bad(inp,msg){const er=$('#er');if(er)er.textContent=msg;if(!inp)return;inp.classList.add('bad');inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');try{navigator.vibrate&&navigator.vibrate([40,30,40]);}catch(_){}inp.focus();inp.addEventListener('input',()=>{inp.classList.remove('bad');if(er)er.textContent='';},{once:true});}
function errMsg(msg){const er=$('#er');if(er)er.textContent=msg;}
function initials(n){const w=String(n||'').trim().split(/\s+/).filter(x=>!/^(van|de|der|den|du|des|la|le|el|al|di|da)$/i.test(x));return ((w[0]||'?')[0]+(w[1]?w[1][0]:'')).toUpperCase();}
function color(n){let h=0;for(const c of String(n||''))h=(h*31+c.charCodeAt(0))>>>0;return COLORS[h%COLORS.length];}
const pwField=(id,lab,ac)=>`<label class="f"><span>${lab}</span><div class="inp"><input id="${id}" type="password" autocomplete="${ac}" style="padding-right:52px" required><button type="button" class="eye" data-eye="${id}" aria-label="Afficher le mot de passe">${EYE}</button></div></label>`;
const btn=(id,t,l,cls='')=>`<button class="btn ${cls}" id="${id}" type="submit"><span class="t">${t}</span><span class="l" aria-hidden="true"><i class="spin"></i>${l}</span></button>`;
function strength(v){let s=0;if(v.length>=8)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v)||v.length>=12)s++;return v?s:0;}
const HINTS=['8 caractères minimum.','Trop faible : ajoutez des chiffres ou des majuscules.','Moyen : encore un effort.','Bon mot de passe.','Excellent mot de passe.'];
function bindPw(){const p=$('#pw');if(!p)return;p.oninput=()=>{const s=strength(p.value);$('#mt').className='meter s'+s;$('#ht').textContent=HINTS[s];};}
function bindEyes(){document.querySelectorAll('[data-eye]').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.eye);const s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-label',s?'Masquer le mot de passe':'Afficher le mot de passe');i.focus();});}
function show(html,wide){const hold=document.getElementById('pg-holder');if(hold&&card.contains(hold)){hold.hidden=true;document.getElementById('acc').appendChild(hold);}card.classList.toggle('wide',!!wide);document.getElementById('acc').classList.toggle('in',mode==='account');card.innerHTML=brand+'<div class="view">'+html+'</div>';bindEyes();
 const first=card.querySelector('input:not([type=checkbox])');if(first&&matchMedia('(hover:hover)').matches)first.focus();}

/* ---------- écrans sans compte ---------- */
function render(){
 if(mode==='in'||mode==='up'){
  const up=mode==='up';
  show(`<h1>${up?'Créer votre compte':'Content de vous revoir'}</h1><p class="sub">${up?'Gratuit. Votre progression vous suit sur tous vos appareils.':'Retrouvez votre progression sur cet appareil.'}</p>
  <div class="tabs${up?' r':''}" role="tablist" aria-label="Connexion ou inscription"><span class="pill"></span><button type="button" role="tab" aria-selected="${!up}" data-m="in">Connexion</button><button type="button" role="tab" aria-selected="${up}" data-m="up">Inscription</button></div>
  ${google?`<button type="button" class="g" id="google">${G}<span>Continuer avec Google</span></button>${up?'<p class="note" style="margin-top:8px">En continuant avec Google, vous acceptez les <a href="/mentions-legales/#compte">règles du compte</a>.</p>':''}<div class="or">ou avec votre e-mail</div>`:''}
  <form id="f" novalidate>
   ${up?`<label class="f"><span>Prénom</span><input id="fn" autocomplete="given-name" maxlength="40" required></label>`:''}
   <label class="f"><span>Adresse e-mail</span><input id="em" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required></label>
   ${pwField('pw','Mot de passe',up?'new-password':'current-password')}
   ${up?`<div class="meter" id="mt"><i></i><i></i><i></i><i></i></div><div class="hint" id="ht">${HINTS[0]}</div>
    <button type="button" class="code-t" id="ct" aria-expanded="${refCode?'true':'false'}" aria-controls="cb">${PLUS}J'ai un code de parrainage</button>
    <div class="code-b${refCode?' open':''}" id="cb"><div><label class="f" style="margin-top:2px"><span style="position:absolute;left:-9999px">Code de parrainage</span><input id="cd" placeholder="Ex. SOFI-2WD8" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9" value="${esc(refCode)}"></label><div class="ok" id="ck"></div></div></div>
    <label class="chk"><input type="checkbox" id="ag"><span>J'accepte les <a href="/mentions-legales/#compte">règles du compte et de confidentialité</a>.</span></label>`
   :`<div class="row"><button type="button" class="link" id="forgot">Mot de passe oublié ?</button></div>`}
   ${btn('go',up?'Créer mon compte':'Se connecter',up?'Création…':'Connexion…')}
   <p class="err" id="er" role="alert"></p>
  </form>
  <p class="note">Le compte est facultatif. Tout le site reste gratuit et accessible sans inscription.</p>`);
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(mode!==b.dataset.m){mode=b.dataset.m;render();}});
  if(google)$('#google').onclick=googleIn;
  if(!up)$('#forgot').onclick=()=>{mode='forgot';render();};
  if(up){bindPw();
   $('#ct').onclick=()=>{const o=$('#cb').classList.toggle('open');$('#ct').setAttribute('aria-expanded',o);if(o)setTimeout(()=>$('#cd').focus(),200);};
   $('#cd').oninput=checkCode;if(refCode)checkCode();}
  $('#f').addEventListener('submit',e=>{e.preventDefault();up?signUp():signIn();});
 }
 else if(mode==='forgot'){
  show(`<h1>Mot de passe oublié</h1><p class="sub">Indiquez votre adresse e-mail. Nous vous envoyons un lien pour choisir un nouveau mot de passe.</p>
  <form id="f" novalidate><label class="f"><span>Adresse e-mail</span><input id="em" type="email" autocomplete="email" inputmode="email" autocapitalize="off" required></label>
  ${btn('go','Envoyer le lien','Envoi…')}<p class="err" id="er" role="alert"></p></form>
  <div style="text-align:center"><button type="button" class="link" id="back">← Retour à la connexion</button></div>`);
  $('#back').onclick=()=>{mode='in';render();};
  $('#f').addEventListener('submit',async e=>{e.preventDefault();const em=$('#em');
   if(!em.value.trim()||!em.checkValidity())return bad(em,'Indiquez une adresse e-mail valide.');
   const stop=slowBusy($('#go'));
   const {error}=await sb.auth.resetPasswordForEmail(em.value.trim(),{redirectTo:HOME});stop();
   if(error&&!/not found/i.test(error.message))return errMsg(fr(error));
   mode='sent';render();});
 }
 else if(mode==='sent'){
  show(`<div class="welcome"><div class="big" aria-hidden="true">✉️</div><h1 style="margin-top:10px">Vérifiez vos e-mails</h1><p class="sub">Si un compte existe avec cette adresse, un lien vient de partir. Pensez à regarder dans les courriers indésirables.</p><button type="button" class="btn" id="back"><span class="t">Retour à la connexion</span></button></div>`);
  $('#back').onclick=()=>{mode='in';render();};
 }
 else if(mode==='confirm'){
  show(`<div class="welcome"><div class="big" aria-hidden="true">✉️</div><h1 style="margin-top:10px">Confirmez votre adresse</h1><p class="sub">Un lien vient de partir vers <b>${esc(pendingEmail)}</b>. Cliquez dessus pour activer votre compte. Pensez à regarder dans les courriers indésirables.</p>
  <button type="button" class="btn" id="resend"><span class="t">Renvoyer l'e-mail</span><span class="l" aria-hidden="true"><i class="spin"></i>Envoi…</span></button><p class="err" id="er" role="alert"></p>
  <button type="button" class="link" id="back">← Retour à la connexion</button></div>`);
  $('#back').onclick=()=>{mode='in';render();};
  $('#resend').onclick=async()=>{const b=$('#resend'),stop=slowBusy(b);const {error}=await sb.auth.resend({type:'signup',email:pendingEmail,options:{emailRedirectTo:HOME}});stop();
   if(error)return errMsg(fr(error));toast('E-mail renvoyé');b.disabled=true;setTimeout(()=>b.disabled=false,30000);};
 }
 else if(mode==='newpw'){
  show(`<h1>Nouveau mot de passe</h1><p class="sub">Choisissez le mot de passe que vous utiliserez désormais.</p>
  <form id="f" novalidate>${pwField('pw','Nouveau mot de passe','new-password')}<div class="meter" id="mt"><i></i><i></i><i></i><i></i></div><div class="hint" id="ht">${HINTS[0]}</div>
  ${btn('go','Enregistrer','Enregistrement…')}<p class="err" id="er" role="alert"></p></form>`);
  bindPw();
  $('#f').addEventListener('submit',async e=>{e.preventDefault();const pw=$('#pw');
   if(pw.value.length<8)return bad(pw,'8 caractères minimum.');
   const stop=slowBusy($('#go'));const {error}=await sb.auth.updateUser({password:pw.value});stop();
   if(error)return bad(pw,fr(error));
   toast('Mot de passe modifié');loadAccount();});
 }
 else if(mode==='hello'){
  const n=(profile&&profile.prenom)||'';
  show(`<div class="welcome"><h1>Bienvenue${n?', '+esc(n):''} !</h1><div class="plate"><span class="eu">B</span><span class="p">PERMIS-B</span></div>
  <p class="sub" style="margin-bottom:12px">Votre compte est prêt. Votre progression est maintenant sauvegardée.</p>
  <ul class="steps"><li><b>1</b>Lisez le premier cours : Les bases</li><li><b>2</b>Faites le test de la catégorie</li><li><b>3</b>Passez un examen blanc pour voir où vous en êtes</li></ul>
  <a class="btn" href="/permis-b/cours/"><span class="t">Commencer le premier cours →</span></a>
  <button type="button" class="link" id="acc" style="display:block;margin:8px auto 0">Voir mon compte</button></div>`);
  $('#acc').onclick=()=>{mode='account';account();};
 }
}

async function checkCode(){const el=$('#ck'),v=$('#cd').value.trim().toUpperCase();el.className='ok';
 if(!v){el.textContent='';return;}
 if(!/^[A-Z]{4}-[A-Z0-9]{4}$/.test(v)){el.className='ok no';el.textContent=v.length>=9?'Ce code n\'a pas le bon format (4 lettres, un tiret, 4 caractères).':'';return;}
 const {data,error}=await sb.rpc('ref_code_exists',{code:v});
 if($('#cd').value.trim().toUpperCase()!==v)return;
 if(error){el.textContent='';return;}
 if(data){el.textContent='Code reconnu. Votre parrain sera compté.';}else{el.className='ok no';el.textContent='Ce code n\'existe pas. Vérifiez-le, ou laissez la case vide.';}}

async function googleIn(){errMsg('');busy($('#google'),true);
 const c=$('#cd');if(c&&c.value.trim())ls.set('cv.ref',c.value.trim().toUpperCase());
 const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:HOME}});
 if(error){busy($('#google'),false);errMsg(fr(error));}}

async function signIn(){const em=$('#em'),pw=$('#pw');
 if(!em.value.trim()||!em.checkValidity())return bad(em,'Indiquez une adresse e-mail valide.');
 if(!pw.value)return bad(pw,'Indiquez votre mot de passe.');
 const stop=slowBusy($('#go'));const {error}=await sb.auth.signInWithPassword({email:em.value.trim(),password:pw.value});stop();
 if(error){if(/not confirmed/i.test(error.message)){pendingEmail=em.value.trim();mode='confirm';return render();}
  bad(pw,fr(error));pw.select();return;}
 win();}

async function signUp(){const fn=$('#fn'),em=$('#em'),pw=$('#pw'),cd=$('#cd');
 if(!fn.value.trim())return bad(fn,'Indiquez votre prénom.');
 if(!em.value.trim()||!em.checkValidity())return bad(em,'Indiquez une adresse e-mail valide.');
 if(pw.value.length<8)return bad(pw,'Le mot de passe doit faire au moins 8 caractères.');
 if(strength(pw.value)<2)return bad(pw,'Mot de passe trop faible : ajoutez des chiffres ou des majuscules.');
 if(!$('#ag').checked){errMsg('Acceptez les règles du compte pour continuer.');const c=$('.chk');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');return;}
 const ref=(cd&&cd.value.trim().toUpperCase())||'';
 const stop=slowBusy($('#go'));
 const {data,error}=await sb.auth.signUp({email:em.value.trim(),password:pw.value,options:{emailRedirectTo:HOME,data:{prenom:fn.value.trim().slice(0,40),ref}}});stop();
 if(error)return bad(/password/i.test(error.message)?pw:em,fr(error));
 if(data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length)return bad(em,'Un compte existe déjà avec cette adresse. Connectez-vous.');
 ls.del('cv.ref');
 if(!data.session){pendingEmail=em.value.trim();mode='confirm';return render();}
 win();}

function win(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return loadAccount();
 document.body.classList.add('go');setTimeout(()=>{document.body.classList.remove('go');loadAccount().then(()=>{card.style.animation='none';void card.offsetWidth;card.style.animation='';});},1050);}

/* ---------- Mon compte ---------- */
async function loadAccount(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session){user=null;mode='in';return render();}
 user=session.user;
 const [p,r]=await Promise.all([
  sb.from('profiles').select('*').eq('id',user.id).maybeSingle(),
  sb.rpc('my_referrals')]);
 profile=p.data||null;if(profile&&profile.prenom)ls.set('cv.prenom',profile.prenom);refs=(r&&typeof r.data==='number')?r.data:0;
 // parrain choisi avant une inscription avec Google
 const pend=ls.get('cv.ref');
 if(profile&&pend&&!profile.referred_by&&pend!==profile.ref_code){const {data}=await sb.rpc('set_my_referrer',{code:pend});if(data)profile.referred_by='ok';}
 ls.del('cv.ref');
 const go=takeNext();if(go){location.href=go;return;}
 const fresh=profile&&Date.now()-new Date(profile.created_at).getTime()<15*60*1000;
 const k='cv.hello.'+user.id;
 if(fresh&&!ls.get(k)){ls.set(k,'1');mode='hello';render();}
 else{mode='account';account();}
 if(window.CVSync)CVSync.sync().then(r=>{if(r&&r.changed){try{if(!sessionStorage.getItem('cv.rl')){sessionStorage.setItem('cv.rl','1');location.reload();return;}}catch(e){}}if(mode==='account')syncLine(r);});
}

function ago(t){if(!t)return 'jamais';const s=Math.round((Date.now()-t)/1000);
 if(s<45)return 'à l\'instant';if(s<3600)return 'il y a '+Math.round(s/60)+' min';if(s<86400)return 'il y a '+Math.round(s/3600)+' h';
 return 'le '+new Date(t).toLocaleDateString('fr-BE',{day:'numeric',month:'long'});}
function counts(){const g=k=>{try{return JSON.parse(localStorage.getItem('cdr.'+k)||'null');}catch(e){return null;}};
 const read=g('read')||{},res=g('results')||{},ex=g('exams')||[];
 return {ch:Object.keys(read).length,ts:Object.values(res).filter(v=>v&&v.pass).length,ex:ex.length};}
function syncLine(r){const el=$('#sy');if(!el)return;const d=$('#sd');
 if(r&&r.ok===false&&!r.out){el.textContent='Pas de connexion : la sauvegarde se fera plus tard.';d.className='dot off';return;}
 el.textContent='Sauvegardée dans votre compte '+ago(window.CVSync?CVSync.lastSync():0)+'.';d.className='dot';}

const TABS=[
 {id:'progression',t:'Ma progression',d:'Chapitres lus, résultats, erreurs',ico:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'},
 {id:'abonnement',t:'Abonnement et parrainage',d:'Dates, jours restants, code de parrainage',ico:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'},
 {id:'horsligne',t:'Hors ligne',d:'Utiliser CodeVert sans connexion',ico:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>'},
 {id:'profil',t:'Mon profil',d:'Prénom, données, suppression du compte',ico:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'}];
const fmtD=d=>new Date(d).toLocaleDateString('fr-BE',{day:'numeric',month:'long',year:'numeric'});
function subBox(){
 const pr=profile||{},prem=pr.plan&&pr.plan!=='gratuit';
 const st=pr.plan_start||pr.premium_start||null,en=pr.plan_end||pr.premium_until||null;
 if(prem&&en){
  const left=Math.max(0,Math.ceil((new Date(en)-Date.now())/864e5)),tot=st?Math.max(1,Math.round((new Date(en)-new Date(st))/864e5)):30,pc=Math.min(100,Math.max(0,100-left/tot*100));
  return `<section class="sec sub-box" aria-labelledby="h-ab"><h2 id="h-ab">Mon abonnement <span class="badge prem">Premium</span></h2>
  <div class="days"><b>${left}</b><span>${left>1?'jours restants':'jour restant'}</span></div>
  <div class="sbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc)}" aria-label="Période écoulée"><span class="fill" style="width:${pc}%"></span></div>
  <dl class="dates"><div><dt>Début</dt><dd>${st?fmtD(st):'—'}</dd></div><div><dt>Fin</dt><dd>${fmtD(en)}</dd></div></dl>
  <button type="button" class="btn go" disabled>Renouveler mon abonnement</button><p class="hint">Le paiement en ligne arrive bientôt.</p></section>`;}
 return `<section class="sec sub-box" aria-labelledby="h-ab"><h2 id="h-ab">Mon abonnement <span class="badge">Gratuit</span></h2>
  <dl class="dates"><div><dt>Compte créé le</dt><dd>${pr.created_at?fmtD(pr.created_at):'—'}</dd></div><div><dt>Fin</dt><dd>Pas de date de fin</dd></div></dl>
  <p>Votre compte gratuit reste actif tant que vous vous connectez au moins une fois par an.</p>
  <p class="hint">Une formule Premium, au mois ou à l'année, arrive bientôt. Ses dates de début et de fin et les jours restants s'afficheront ici.</p></section>`;}
function offline(){const O=window.CVSync&&CVSync.offline;if(!O)return;O.on();
 const b=$('#off-b'),t=$('#off-t'),bar=$('#off-bar');let n=0;
 const tick=()=>O.status().then(st=>{if(!$('#off-t'))return;
  if(!st.supported){b.textContent='Indisponible';t.textContent="Ce navigateur ne permet pas le mode hors ligne. Essayez Safari (iPhone) ou Chrome (Android).";bar.hidden=true;return;}
  const pc=st.total?Math.round(st.have/st.total*100):0;
  if(st.total&&st.have>=st.total*0.98){b.textContent='Prêt';b.classList.add('prem');t.textContent='Prêt : CodeVert fonctionne sur cet appareil même sans connexion ('+st.total+' fichiers enregistrés).';bar.hidden=true;return;}
  b.textContent='En cours';b.classList.remove('prem');t.textContent=st.total?'Téléchargement en cours : '+st.have+' fichiers sur '+st.total+'. Gardez cette page ouverte quelques instants.':'Préparation du téléchargement…';
  bar.hidden=!st.total;bar.setAttribute('aria-valuenow',pc);bar.querySelector('.fill').style.width=pc+'%';
  if(n++<400)setTimeout(tick,1200);});
 tick();
 const up=$('#off-up');if(up)up.onclick=()=>{up.disabled=true;O.update().then(()=>{toast('Le mode hors ligne est à jour');n=0;setTimeout(tick,800);}).catch(()=>toast('Vérification impossible pour l\u2019instant')).finally(()=>up.disabled=false);};}

function tabs(){
 const menu=$('#tmenu'),bg=$('#burger');
 const open=o=>{menu.hidden=!o;bg.setAttribute('aria-expanded',o);bg.classList.toggle('on',o);};
 const go=(id,push)=>{if(!TABS.some(t=>t.id===id))id='progression';
  document.querySelectorAll('.tpane').forEach(p=>p.hidden=p.dataset.pane!==id);
  menu.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.dataset.tab===id?'page':'false'));
  $('#tcur').textContent=TABS.find(t=>t.id===id).t;
  if(push&&location.hash!=='#'+id)history.replaceState(null,'','#'+id);};
 bg.onclick=()=>open(menu.hidden);
 menu.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.dataset.tab,true);open(false);window.scrollTo({top:0,behavior:'smooth'});});
 document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('.ttab'))open(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){open(false);bg.focus();}});
 window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
 go(location.hash.slice(1));offline();}

function account(){
 const n=(profile&&profile.prenom)||user.user_metadata&&(user.user_metadata.given_name||user.user_metadata.prenom)||'';
 const prov=(user.app_metadata&&user.app_metadata.provider)==='google'?'Connecté avec Google':'Connecté avec votre e-mail';
 const code=profile&&profile.ref_code||'';
 const link='https://codevert.be/compte/?ref='+encodeURIComponent(code);
 show(`<div class="who"><span class="av" style="background:${color(n||user.email)}" aria-hidden="true">${esc(initials(n||user.email))}</span><div><h1>Bonjour${n?', '+esc(n):''}</h1><p>${esc(user.email)}<span class="prov"> · ${prov}</span></p></div><button type="button" class="sbtn out-d" data-out>Se déconnecter</button></div>
<nav class="ttab" aria-label="Rubriques du compte"><button type="button" class="burger" id="burger" aria-expanded="false" aria-controls="tmenu" aria-label="Ouvrir le menu du compte"><i></i><i></i><i></i></button><span class="tcur" id="tcur"></span>
 <div class="tmenu" id="tmenu" hidden>${TABS.map(t=>`<a href="#${t.id}" data-tab="${t.id}">${t.ico}<span><b>${t.t}</b><small>${t.d}</small></span></a>`).join('')}</div></nav>
<div class="tpane" data-pane="progression">
 <section class="sec" aria-labelledby="h-pg"><h2 id="h-pg"><span class="dot" id="sd"></span>Ma progression</h2>
  <div class="sync-row"><p id="sy">Sauvegarde en cours…</p><button type="button" class="sbtn" id="sync">${SYNC}Synchroniser</button></div>
  <p style="margin-top:8px;font-size:14px">Connectez-vous avec la même adresse sur un autre téléphone ou ordinateur : vous y retrouverez vos chapitres lus et vos résultats.</p>
 </section>
 <div id="pg-slot"></div>
</div>
<div class="tpane" data-pane="abonnement" hidden>
 ${subBox()}
 ${code?`<section class="sec" aria-labelledby="h-rf"><h2 id="h-rf">Parrainage <span class="soon">Récompenses avec Premium</span></h2>
  <p>Partagez votre code. Chaque personne qui crée son compte avec lui est comptée ici.</p>
  <div class="code"><strong id="rc">${esc(code)}</strong><button type="button" class="sbtn" id="cp-code">${COPY}Copier</button></div>
  <div class="acts"><button type="button" class="sbtn" id="cp-link">${COPY}Copier le lien</button>${navigator.share?`<button type="button" class="sbtn" id="share">${SHARE}Partager</button>`:''}</div>
  <p style="margin-top:10px"><b style="color:var(--ink)">${refs}</b> ${refs>1?'personnes inscrites':'personne inscrite'} grâce à vous.</p>
 </section>`:''}
</div>
<div class="tpane" data-pane="horsligne" hidden>
 <section class="sec off-box" aria-labelledby="h-off"><h2 id="h-off">Mode hors ligne <span class="badge" id="off-b">…</span></h2>
  <p id="off-t">Vérification…</p>
  <div class="sbar" id="off-bar" hidden role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Téléchargement"><span class="fill" style="width:0%"></span></div>
  <p class="hint">Le cours, les tests, les examens blancs et les panneaux sont enregistrés sur cet appareil. Votre progression est envoyée à votre compte dès que la connexion revient. L'écoute du cours demande une connexion.</p>
  <h3>Sur iPhone, comme une application</h3><ol class="steps"><li>Ouvrez codevert.be dans Safari.</li><li>Touchez le bouton Partager (le carré avec une flèche), puis « Sur l'écran d'accueil ».</li><li>Ouvrez CodeVert depuis la nouvelle icône et connectez-vous une fois : le mode hors ligne s'y installe aussi.</li></ol>
  <h3>Sur Android</h3><ol class="steps"><li>Ouvrez codevert.be dans Chrome.</li><li>Touchez les trois points en haut à droite, puis « Ajouter à l'écran d'accueil » ou « Installer l'application ».</li></ol>
  <button type="button" class="btn ghost" id="off-up">Vérifier les mises à jour</button>
 </section>
</div>
<div class="tpane" data-pane="profil" hidden>
 <section class="sec" aria-labelledby="h-me"><h2 id="h-me">Mon prénom</h2>
  <form class="edit" id="fe" novalidate><label class="f"><span style="position:absolute;left:-9999px">Prénom</span><input id="fn" value="${esc(n)}" maxlength="40" autocomplete="given-name"></label><button class="sbtn" id="sv" type="submit">Enregistrer</button></form>
  <p class="err" id="er" role="alert" style="text-align:left;margin-top:6px;min-height:0"></p>
 </section>

 <section class="sec" aria-labelledby="h-cf"><h2 id="h-cf">Vos données</h2>
  <p>Votre compte garde votre prénom, votre adresse e-mail et votre progression, et rien d'autre. Sans connexion pendant 12 mois, il est supprimé. Nous vous prévenons par e-mail 30 jours avant.</p>
  <div class="acts"><a class="sbtn" href="/mentions-legales/#compte">Règles de confidentialité</a></div>
 </section>

 <section class="sec danger-z" aria-labelledby="h-dl"><h2 id="h-dl">Supprimer mon compte</h2>
  <p>Le compte et sa sauvegarde sont effacés tout de suite, sans retour possible. La progression enregistrée sur cet appareil reste disponible.</p>
  <div id="dz"><button type="button" class="dl-link" id="del1">Supprimer définitivement mon compte…</button></div>
 </section>
</div>`,true);
 tabs();

 {const hold=document.getElementById('pg-holder'),slot=document.getElementById('pg-slot');if(hold&&slot){slot.appendChild(hold);hold.hidden=false;}}
 $('#sync').onclick=async()=>{const b=$('#sync');b.disabled=true;$('#sy').textContent='Synchronisation…';const r=await CVSync.sync();b.disabled=false;syncLine(r);if(r&&r.ok)toast('Progression à jour');};
 if(code){
  $('#cp-code').onclick=e=>copy(code,e.currentTarget);
  $('#cp-link').onclick=e=>copy(link,e.currentTarget);
  if($('#share'))$('#share').onclick=()=>navigator.share({title:'CodeVert',text:'J\'apprends le code de la route belge avec CodeVert, c\'est gratuit. Mon code : '+code,url:link}).catch(()=>{});
 }
 $('#fe').addEventListener('submit',async e=>{e.preventDefault();const f=$('#fn'),v=f.value.trim().slice(0,40);
  if(!v)return bad(f,'Le prénom ne peut pas être vide.');
  const b=$('#sv');b.disabled=true;const {error}=await sb.from('profiles').update({prenom:v}).eq('id',user.id);b.disabled=false;
  if(error)return bad(f,fr(error));profile.prenom=v;ls.set('cv.prenom',v);toast('Prénom enregistré');
  const h=card.querySelector('.who h1');h.textContent='Bonjour, '+v;const av=card.querySelector('.av');av.textContent=initials(v);av.style.background=color(v);});
 document.querySelectorAll('[data-out]').forEach(b=>b.onclick=async()=>{await sb.auth.signOut().catch(()=>{});CVSync&&CVSync.forget();user=null;profile=null;mode='in';render();toast('Vous êtes déconnecté');});
 $('#del1').onclick=delStart;
}

function delStart(){
 const dz=$('#dz');
 dz.innerHTML=`<div class="conf"><p style="color:var(--ink);font-weight:700">Pour confirmer, tapez SUPPRIMER ci-dessous.</p>
  <label class="f"><span style="position:absolute;left:-9999px">Confirmation</span><input id="dc" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="SUPPRIMER"></label>
  <div class="acts"><button type="button" class="sbtn" id="dno">Annuler</button><button type="button" class="btn danger" id="dyes" disabled style="width:auto;flex:1;min-height:44px;font-size:15px"><span class="t">Supprimer définitivement</span><span class="l" aria-hidden="true"><i class="spin"></i>Suppression…</span></button></div>
  <p class="err" id="der" role="alert" style="text-align:left"></p></div>`;
 const i=$('#dc'),y=$('#dyes');i.focus();
 i.oninput=()=>{y.disabled=i.value.trim().toUpperCase()!=='SUPPRIMER';};
 $('#dno').onclick=()=>{dz.innerHTML='<button type="button" class="dl-link" id="del1">Supprimer définitivement mon compte…</button>';$('#del1').onclick=delStart;};
 y.onclick=async()=>{if(i.value.trim().toUpperCase()!=='SUPPRIMER')return;const stop=slowBusy(y);
  const {error}=await sb.rpc('delete_my_account');stop();
  if(error){$('#der').textContent=fr(error);return;}
  await sb.auth.signOut({scope:'local'}).catch(()=>{});CVSync&&CVSync.forget();
  user=null;profile=null;
  show(`<div class="welcome"><div class="big" aria-hidden="true">👋</div><h1 style="margin-top:10px">Compte supprimé</h1><p class="sub">Votre compte et sa sauvegarde ont été effacés. Vous pouvez continuer à utiliser CodeVert sans compte.</p><a class="btn" href="/"><span class="t">Retour au site</span></a></div>`);};
}

async function copy(t,b){let ok=false;try{await navigator.clipboard.writeText(t);ok=true;}catch(e){
  const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{ok=document.execCommand('copy');}catch(_){}ta.remove();}
 if(!b)return;const old=b.innerHTML;b.classList.add('ok2');b.textContent=ok?'Copié ✓':'Sélectionnez et copiez';setTimeout(()=>{b.classList.remove('ok2');b.innerHTML=old;},1800);}

/* ---------- démarrage ---------- */
sb.auth.onAuthStateChange((ev)=>{
 if(ev==='PASSWORD_RECOVERY'){mode='newpw';render();}
 else if(ev==='SIGNED_OUT'&&mode==='account'){mode='in';render();}
});
const hashErr=new URLSearchParams(location.hash.slice(1)).get('error_description')||qs.get('error_description');
fetch(U+'/auth/v1/settings',{headers:{apikey:K}}).then(r=>r.json()).then(s=>{google=!!(s.external&&s.external.google);const typed=[...card.querySelectorAll('input')].some(i=>i.value&&i.id!=='cd');if(google&&!typed&&(mode==='in'||mode==='up'))render();}).catch(()=>{});
sb.auth.getSession().then(({data})=>{
 if(mode==='newpw')return;
 if(data.session)return loadAccount();
 render();
 if(hashErr){errMsg(fr({message:hashErr}));history.replaceState(null,'',location.pathname);}
}).catch(()=>render());
})();
