(() => {
'use strict';
const id='G-SJ3QGQXCKM', key='fpc-metrics-consent', internal='fpc-metrics-excluded';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
let started=false;
function start(){
 if(get(key)!=='yes'||get(internal)==='yes'||!['www.drfabricioconsalter.com.br','drfabricioconsalter.com.br'].includes(location.hostname))return;
 window['ga-disable-'+id]=false;if(started)return;started=true;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 gtag('js',new Date());
 gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:'',page_title:'Site profissional'});
 gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:'',page_title:'Site profissional'});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script);
}
function clearCookies(){document.cookie.split(';').forEach(part=>{const name=part.trim().split('=')[0];if(!name.startsWith('_ga'))return;['','; domain='+location.hostname,'; domain=.drfabricioconsalter.com.br'].forEach(domain=>{document.cookie=name+'=; Max-Age=0; path=/'+domain})})}
function stop(){window['ga-disable-'+id]=true;clearCookies()}
const box=document.createElement('section');box.className='metrics-notice';box.setAttribute('aria-label','Preferências de privacidade');
box.innerHTML='<p>Podemos usar cookies para medir visitas e cliques em nossos contatos? A escolha é sua. <a href="/privacidade/">Saiba mais</a></p><div><button type="button" data-choice="yes">Aceitar medição</button><button type="button" data-choice="no">Recusar</button></div>';
box.hidden=!!get(key)||get(internal)==='yes';document.body.append(box);
box.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(!b)return;const value=b.dataset.choice;if(!put(key,value)){box.querySelector('p').textContent='Seu navegador bloqueou o armazenamento. A medição permanece desativada.';return}box.hidden=true;if(value==='yes')start();else stop()});
const settings=document.createElement('button');settings.type='button';settings.className='metrics-settings';settings.textContent='Privacidade e cookies';settings.addEventListener('click',()=>{box.hidden=false;box.querySelector('button').focus()});
(document.querySelector('footer')||document.body).append(settings);
const toggle=document.querySelector('[data-exclude-metrics]');
function label(){if(toggle)toggle.textContent=get(internal)==='yes'?'Voltar a permitir medição neste navegador':'Não contabilizar minhas visitas neste navegador'}
if(toggle){label();toggle.addEventListener('click',()=>{const excluded=get(internal)!=='yes';if(!put(internal,excluded?'yes':'no'))return;if(excluded){put(key,'no');stop();box.hidden=true}else{box.hidden=false}label();document.querySelector('[data-exclude-status]').textContent=excluded?'Suas visitas neste navegador estão excluídas. Repita esta escolha nos outros navegadores que você usa.':'A exclusão foi removida. A medição depende da sua escolha de cookies.'})}
document.addEventListener('click',e=>{if(!started||get(key)!=='yes'||get(internal)==='yes')return;const a=e.target.closest('a[href]');if(!a)return;let channel;try{const u=new URL(a.href);if(u.hostname==='wa.me')channel='whatsapp';else if(u.protocol==='tel:')channel='telefone';else if(u.protocol==='mailto:')channel='email'}catch{return}if(channel)gtag('event','contact_click',{contact_channel:channel,page_location:location.origin+location.pathname,page_referrer:'',page_title:'Site profissional'})});
window.addEventListener('storage',e=>{if(e.key===key||e.key===internal){if(get(key)!=='yes'||get(internal)==='yes')stop();else start();label()}});
start();
})();
