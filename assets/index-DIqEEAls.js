(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[],t=()=>{};function n(t,n){let r=[],i=t.replace(/:(\w+)/g,(e,t)=>(r.push(t),`([^/]+)`));e.push({regex:RegExp(`^${i}$`),keys:r,screen:n})}function r(){let[e,t=``]=(location.hash.slice(1)||`/`).split(`?`);return{path:e,query:Object.fromEntries(new URLSearchParams(t))}}function i(t){for(let n of e){let e=n.regex.exec(t);if(e){let t=Object.fromEntries(n.keys.map((t,n)=>[t,decodeURIComponent(e[n+1])]));return{screen:n.screen,params:t}}}return null}function a(e,{replace:n=!1}={}){let r=history.state?.index??0;n?history.replaceState({index:r},``,`#${e}`):history.pushState({index:r+1},``,`#${e}`),t()}function o(e){history.replaceState(history.state,``,`#${e}`)}function s(e){(history.state?.index??0)>0?history.back():a(e,{replace:!0})}function c(e){t=e,window.addEventListener(`popstate`,()=>e()),e()}var l=new TextEncoder,u=new TextDecoder,d=6e5;function f(e){let t=new Uint8Array(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}var p=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0)),m=e=>crypto.getRandomValues(new Uint8Array(e)),h=()=>f(m(16));async function g(e,t,n=d){let r=await crypto.subtle.importKey(`raw`,l.encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:p(t),iterations:n,hash:`SHA-256`},r,{name:`AES-GCM`,length:256},!1,[`wrapKey`,`unwrapKey`])}var _=()=>crypto.subtle.generateKey({name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`]);async function v(e,t){let n=m(12),r=await crypto.subtle.wrapKey(`raw`,e,t,{name:`AES-GCM`,iv:n});return{iv:f(n),key:f(r)}}function y(e,t){return crypto.subtle.unwrapKey(`raw`,p(e.key),t,{name:`AES-GCM`,iv:p(e.iv)},{name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`])}async function b(e,t){let n=m(12),r=await crypto.subtle.encrypt({name:`AES-GCM`,iv:n},t,l.encode(JSON.stringify(e)));return{enc:1,iv:f(n),data:f(r)}}async function x(e,t){let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:p(e.iv)},t,p(e.data));return JSON.parse(u.decode(n))}var S=`vm:data`,C=`vm:lock`,w=5,T=3e4,E=9e5,D=null,O=Promise.resolve();function k(e){try{let t=localStorage.getItem(e);return t?JSON.parse(t):null}catch(e){return console.error(`[storage] Dáta sa nepodarilo načítať`,e),null}}function A(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(e){console.error(`[storage] Dáta sa nepodarilo uložiť`,e)}}var j=()=>!!k(C),ee=()=>!j()||!!D,te=()=>k(C)?.language??null,ne=()=>k(C)?.theme??null;function re({language:e,theme:t}){let n=k(C);n&&A(C,{...n,...e?{language:e}:{},...t?{theme:t}:{}})}var ie=()=>k(C)?.blockedUntil??0;function ae(e){let t=(e.failed??0)+1,n=t-w,r=n>=0?Date.now()+Math.min(T*2**n,E):0;return A(C,{...e,failed:t,blockedUntil:r}),{failed:t,blockedUntil:r,remaining:Math.max(w-t,0)}}var oe=class extends Error{constructor(e,t={}){super(e),this.code=e,Object.assign(this,t)}};async function se(e){let t=k(C);if(!t)throw new oe(`wrong`);if(t.blockedUntil&&t.blockedUntil>Date.now())throw new oe(`blocked`,{blockedUntil:t.blockedUntil});try{let n=await g(e,t.salt,t.iterations),r=await y(t.wrapped,n);return A(C,{...t,failed:0,blockedUntil:0}),r}catch{throw new oe(`wrong`,ae(k(C)))}}function ce(){if(j())return null;let e=k(S);return e?.enc?null:e}function le(e){if(!j()){A(S,e);return}if(!D)return;let t=b(e,D);O=O.then(()=>t).then(e=>A(S,e)).catch(e=>console.error(`[storage] Dáta sa nepodarilo zašifrovať`,e))}async function ue(e){let t=await se(e),n=k(S),r=n?.enc?await x(n,t):n;return D=t,r}async function de(e){return await se(e),!0}async function fe(e,t,{language:n,theme:r}={}){let i=h(),a=await g(e,i),o=await _(),s=await v(o,a),c=await b(t,o);await O,A(C,{v:1,salt:i,iterations:d,wrapped:s,language:n,theme:r,failed:0,blockedUntil:0}),A(S,c),D=o}async function pe(e){let t=k(C);if(!t||!D)return;let n=h(),r=await g(e,n),i=await v(D,r);A(C,{...t,salt:n,iterations:d,wrapped:i,failed:0,blockedUntil:0})}async function me(e){await O,localStorage.removeItem(C),D=null,A(S,e)}function he(){D=null}function ge(){D=null;try{localStorage.removeItem(S),localStorage.removeItem(C)}catch(e){console.error(`[storage] Dáta sa nepodarilo vymazať`,e)}}var _e=e=>String(e).padStart(2,`0`);function M(e=new Date){let t=new Date(e);return`${t.getFullYear()}-${_e(t.getMonth()+1)}-${_e(t.getDate())}`}function ve(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function ye(e=new Date){let t=new Date(e);return`${_e(t.getHours())}:${_e(t.getMinutes())}`}function be(e,t=`12:00`){let n=ve(e),[r,i]=t.split(`:`).map(Number);return n.setHours(r||0,i||0,0,0),n.toISOString()}function xe(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}var Se=(e,t)=>M(e)===M(t),Ce=e=>Se(e,new Date),we=(e=new Date)=>M(e).slice(0,7);function Te(e){let[t,n]=e.split(`-`).map(Number);return new Date(t,n-1,1)}function Ee(e,t){let n=Te(e);return n.setMonth(n.getMonth()+t),we(n)}var De=1;function Oe(){return{schemaVersion:De,settings:{language:null,onboardingCompletedAt:null,name:``,nameSetAt:null,goals:[],condition:null,cycleTracking:null,reminder:{enabled:!1,time:`20:00`},theme:`system`,reduceMotion:!1,consent:null,autoLockMinutes:1},medications:[],medicationIntakes:[],episodes:[],symptomLogs:[],sleepLogs:[],cycleEntries:[],customSymptoms:[],customTriggers:[]}}function ke(e){let t=Oe();if(!e)return t;let n={...t,...e,schemaVersion:De,settings:{...t.settings,...e.settings}};return Ae(n),It(n),n}function Ae(e){for(let t of e.episodes){if(!t.triggers?.includes(`other`)&&!(`triggerOther`in t))continue;let n=String(t.triggerOther??``).trim().slice(0,ut),r=(t.triggers??[]).filter(e=>e!==`other`);if(t.triggers?.includes(`other`)&&n){let t=e.customTriggers.find(e=>e.label.toLocaleLowerCase()===n.toLocaleLowerCase());t||(t={key:`custom:${Ne()}`,label:n,createdAt:Pe()},e.customTriggers.push(t)),r=[...new Set([...r,t.key])]}t.triggers=r,delete t.triggerOther}}var N=Oe();function je(e){N=ke(e),e&&Ft(e)&&P()}function Me(){N=Oe()}function P(){le(N)}var Ne=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,Pe=()=>new Date().toISOString();function Fe(e){let t=Pe();return{id:Ne(),createdAt:t,updatedAt:t,...e}}var Ie=e=>(t,n)=>n[e].localeCompare(t[e]),F=()=>N.settings;function Le(e){N.settings={...N.settings,...e},P()}var Re=()=>!!N.settings.onboardingCompletedAt;function ze(){Le({onboardingCompletedAt:Pe()})}var Be=()=>N.medications,Ve=e=>N.medications.find(t=>t.id===e)??null;function He({name:e=``,type:t,dose:n=``,frequency:r=``,note:i=``,startDate:a=null,endDate:o=null}){return{name:String(e).trim(),type:t===`acute`?`acute`:`preventive`,dose:String(n).trim(),frequency:String(r).trim(),note:String(i).trim(),startDate:a||null,endDate:o||null}}function Ue(e){let t=Fe(He(e));return N.medications.push(t),P(),t}function We(e,t){let n=Ve(e);return n?(Object.assign(n,He({...n,...t}),{updatedAt:Pe()}),P(),n):null}function Ge(e){let t={medication:Ve(e),intakes:N.medicationIntakes.filter(t=>t.medicationId===e)};return N.medications=N.medications.filter(t=>t.id!==e),N.medicationIntakes=N.medicationIntakes.filter(t=>t.medicationId!==e),P(),t}function Ke(e){e?.medication&&!Ve(e.medication.id)&&(N.medications.push(e.medication),N.medicationIntakes.push(...e.intakes),P())}function qe(e){return N.medicationIntakes.filter(t=>!e||t.medicationId===e).sort(Ie(`takenAt`))}var Je=e=>N.medicationIntakes.find(t=>t.id===e)??null;function Ye(e){return N.episodes.find(t=>t.startedAt<=e&&(!t.endedAt||t.endedAt>=e))??null}function Xe({medicationId:e,takenAt:t,dose:n=``,effect:r=null,note:i=``}){return{medicationId:e,takenAt:t,dose:String(n).trim(),effect:r||null,note:String(i).trim(),episodeId:Ye(t)?.id??null}}function Ze(e){let t=Fe(Xe(e));return N.medicationIntakes.push(t),P(),t}function Qe(e,t){let n=Je(e);return n?(Object.assign(n,Xe({...n,...t}),{updatedAt:Pe()}),P(),n):null}function $e(e){let t=Je(e);return N.medicationIntakes=N.medicationIntakes.filter(t=>t.id!==e),P(),t}function et(e){e&&!Je(e.id)&&(N.medicationIntakes.push(e),P())}var tt=e=>N.symptomLogs.find(t=>t.id===e)??null,nt=e=>N.symptomLogs.filter(t=>t.episodeId===e).sort(Ie(`occurredAt`));function rt({id:e,occurredAt:t,symptoms:n,vertigoType:r=null,duration:i=null,note:a=``,episodeId:o=null}){let s={occurredAt:t,symptoms:n.map(({key:e,intensity:t})=>({key:e,intensity:t??null})),vertigoType:r,duration:i,note:String(a).trim(),episodeId:o},c=e?tt(e):null;if(c)return Object.assign(c,s,{updatedAt:Pe()}),P(),c;let l=Fe(s);return N.symptomLogs.push(l),P(),l}function it(e){let t=tt(e);return N.symptomLogs=N.symptomLogs.filter(t=>t.id!==e),P(),t}function at(e){e&&!tt(e.id)&&(N.symptomLogs.push(e),P())}function ot(e){let t=e.symptoms.map(e=>e.intensity).filter(e=>e!=null);return t.length?Math.max(...t):null}var st=()=>N.customSymptoms,ct=e=>N.customSymptoms.find(t=>t.key===e)??null;function lt(e){let t=String(e).trim().slice(0,40);if(!t)return null;let n=N.customSymptoms.find(e=>e.label.toLocaleLowerCase()===t.toLocaleLowerCase());if(n)return n;let r={key:`custom:${Ne()}`,label:t,createdAt:Pe()};return N.customSymptoms.push(r),P(),r}var ut=60,dt=()=>N.customTriggers,ft=e=>N.customTriggers.find(t=>t.key===e)??null;function pt(e){let t=String(e).trim().slice(0,ut);if(!t)return null;let n=N.customTriggers.find(e=>e.label.toLocaleLowerCase()===t.toLocaleLowerCase());if(n)return n;let r={key:`custom:${Ne()}`,label:t,createdAt:Pe()};return N.customTriggers.push(r),P(),r}var mt=e=>N.episodes.find(t=>t.id===e)??null;function ht(){return N.episodes.filter(e=>!e.endedAt).sort(Ie(`startedAt`))[0]??null}function gt(){let e=Fe({startedAt:Pe(),endedAt:null,type:null,intensity:null,symptoms:[],vertigoTypes:[],triggers:[],medicationIntakeIds:[],helped:null,relief:[],reliefOther:``,impact:[],impactOther:``,note:``});return N.episodes.push(e),P(),e}function _t(e,t){let n=mt(e);return n?(Object.assign(n,t,{updatedAt:Pe()}),P(),n):null}var vt=e=>_t(e,{endedAt:Pe()}),yt=(e,t)=>_t(e,t),bt=e=>qe().filter(t=>t.episodeId===e),xt=e=>_t(e,{endedAt:null});function St(e){let t=mt(e);return N.episodes=N.episodes.filter(t=>t.id!==e),P(),t}function Ct(e){e&&!mt(e.id)&&(N.episodes.push(e),P())}var wt=e=>N.cycleEntries.some(t=>t.date===e&&t.type===`period`);function Tt(e){return wt(e)?N.cycleEntries=N.cycleEntries.filter(t=>t.date!==e||t.type!==`period`):N.cycleEntries.push({id:Ne(),date:e,type:`period`,createdAt:Pe()}),P(),wt(e)}var Et=e=>N.sleepLogs.find(t=>t.date===e)??null;function Dt({date:e,minutes:t,quality:n=null,note:r=``}){let i={date:e,minutes:Math.max(0,Math.round(t)),quality:n||null,note:String(r).trim(),source:`manual`},a=Et(e);if(a)return Object.assign(a,i,{updatedAt:Pe()}),P(),a;let o=Fe({...i,bedtime:null,wakeTime:null,externalId:null});return N.sleepLogs.push(o),P(),o}function Ot(e){let t=Et(e);return N.sleepLogs=N.sleepLogs.filter(t=>t.date!==e),P(),t}function kt(e){e&&!Et(e.date)&&(N.sleepLogs.push(e),P())}var At=()=>N;function jt(e){return{episodes:N.episodes.filter(t=>M(t.startedAt)===e).sort(Ie(`startedAt`)),symptomLogs:N.symptomLogs.filter(t=>M(t.occurredAt)===e).sort(Ie(`occurredAt`)),intakes:N.medicationIntakes.filter(t=>M(t.takenAt)===e).sort(Ie(`takenAt`)),sleep:Et(e),period:wt(e)}}function Mt(e=new Date){let t=jt(M(e)),n=ht();return n&&!t.episodes.includes(n)&&t.episodes.unshift(n),t}var Nt=[`medications`,`episodes`,`symptomLogs`,`medicationIntakes`,`sleepLogs`,`cycleEntries`,`customTriggers`],Pt=e=>/^(custom:)?demo-/.test(String(e??``)),Ft=e=>Nt.some(t=>e[t]?.some(e=>Pt(e.id)))||`demoEnabled`in(e.settings??{});function It(e){for(let t of Nt)e[t]=e[t].filter(e=>!Pt(e.id));e.medicationIntakes=e.medicationIntakes.filter(e=>!Pt(e.medicationId));for(let t of[...e.symptomLogs,...e.medicationIntakes])Pt(t.episodeId)&&(t.episodeId=null);for(let t of e.episodes)t.triggers?.some(Pt)&&(t.triggers=t.triggers.filter(e=>!Pt(e)));let{demoSeededAt:t,demoEnabled:n,...r}=e.settings;r.name===`Simona`&&!r.nameSetAt&&(r.name=``),e.settings=r}function Lt(){ge(),N=Oe()}var Rt=class{constructor(e){this.value=e}toString(){return this.value}},zt={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},Bt=e=>String(e).replace(/[&<>"']/g,e=>zt[e]),Vt=e=>new Rt(String(e??``));function Ht(e){return e==null||e===!1||e===!0?``:e instanceof Rt?e.value:Array.isArray(e)?e.map(Ht).join(``):Bt(e)}function I(e,...t){let n=e[0];for(let r=0;r<t.length;r++)n+=Ht(t[r])+e[r+1];return new Rt(n)}var Ut={activity:`
<svg
  class="lucide lucide-activity"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
</svg>
`,airVent:`
<svg
  class="lucide lucide-air-vent"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 17.5a2.5 2.5 0 1 1-4 2.03V12" />
  <path d="M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 8h12" />
  <path d="M6.6 15.572A2 2 0 1 0 10 17v-5" />
</svg>
`,audioWave:`
<svg
  class="lucide lucide-audio-waveform"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
</svg>
`,battery:`
<svg
  class="lucide lucide-battery-low"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 14v-4" />
  <path d="M6 14v-4" />
  <rect x="2" y="6" width="16" height="12" rx="2" />
</svg>
`,bed:`
<svg
  class="lucide lucide-bed-double"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
  <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
  <path d="M12 4v6" />
  <path d="M2 18h20" />
</svg>
`,bone:`
<svg
  class="lucide lucide-bone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
</svg>
`,brain:`
<svg
  class="lucide lucide-brain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 18V5" />
  <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
  <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" />
  <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
  <path d="M18 18a4 4 0 0 0 2-7.464" />
  <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" />
  <path d="M6 18a4 4 0 0 1-2-7.464" />
  <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />
</svg>
`,briefcase:`
<svg
  class="lucide lucide-briefcase"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  <rect width="20" height="14" x="2" y="6" rx="2" />
</svg>
`,bus:`
<svg
  class="lucide lucide-bus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 6v6" />
  <path d="M15 6v6" />
  <path d="M2 12h19.6" />
  <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
  <circle cx="7" cy="18" r="2" />
  <path d="M9 18h5" />
  <circle cx="16" cy="18" r="2" />
</svg>
`,bell:`
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,calendar:`
<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,camera:`
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,car:`
<svg
  class="lucide lucide-car"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
  <circle cx="7" cy="17" r="2" />
  <path d="M9 17h6" />
  <circle cx="17" cy="17" r="2" />
</svg>
`,calendarPlus:`
<svg
  class="lucide lucide-calendar-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 18h6" />
  <path d="M16 2v3" />
  <path d="M19 15v6" />
  <path d="M21 11.5V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h8.3" />
  <path d="M3 9h18" />
  <path d="M8 2v3" />
</svg>
`,chart:`
<svg
  class="lucide lucide-chart-column"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />
</svg>
`,check:`
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,chevronLeft:`
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,chevronRight:`
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,cigarette:`
<svg
  class="lucide lucide-cigarette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14" />
  <path d="M18 8c0-2.5-2-2.5-2-5" />
  <path d="M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
  <path d="M22 8c0-2.5-2-2.5-2-5" />
  <path d="M7 12v4" />
</svg>
`,clock:`
<svg
  class="lucide lucide-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`,coffee:`
<svg
  class="lucide lucide-coffee"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2v2" />
  <path d="M14 2v2" />
  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
  <path d="M6 2v2" />
</svg>
`,cloud:`
<svg
  class="lucide lucide-cloud"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
</svg>
`,cloudFog:`
<svg
  class="lucide lucide-cloud-fog"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M16 17H7" />
  <path d="M17 21H9" />
</svg>
`,delete:`
<svg
  class="lucide lucide-delete"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
  <path d="m12 9 6 6" />
  <path d="m18 9-6 6" />
</svg>
`,download:`
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,droplet:`
<svg
  class="lucide lucide-droplet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
</svg>
`,droplets:`
<svg
  class="lucide lucide-droplets"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
  <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
</svg>
`,dumbbell:`
<svg
  class="lucide lucide-dumbbell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />
  <path d="m2.5 21.5 1.4-1.4" />
  <path d="m20.1 3.9 1.4-1.4" />
  <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" />
  <path d="m9.6 14.4 4.8-4.8" />
</svg>
`,ear:`
<svg
  class="lucide lucide-ear"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
  <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
</svg>
`,ellipsis:`
<svg
  class="lucide lucide-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>
`,externalLink:`
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`,eye:`
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,fileText:`
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,flower:`
<svg
  class="lucide lucide-flower-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
  <circle cx="12" cy="8" r="2" />
  <path d="M12 10v12" />
  <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z" />
  <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z" />
</svg>
`,footprints:`
<svg
  class="lucide lucide-footprints"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
  <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
  <path d="M16 17h4" />
  <path d="M4 13h4" />
</svg>
`,gauge:`
<svg
  class="lucide lucide-gauge"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 14 4-4" />
  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
</svg>
`,glassWater:`
<svg
  class="lucide lucide-glass-water"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
  <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
</svg>
`,globe:`
<svg
  class="lucide lucide-globe"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>
`,home:`
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,hourglass:`
<svg
  class="lucide lucide-hourglass"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 22h14" />
  <path d="M5 2h14" />
  <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
  <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
</svg>
`,info:`
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,keyRound:`
<svg
  class="lucide lucide-key-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,languages:`
<svg
  class="lucide lucide-languages"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 8 6 6" />
  <path d="m4 14 6-6 2-3" />
  <path d="M2 5h12" />
  <path d="M7 2h1" />
  <path d="m22 22-5-10-5 10" />
  <path d="M14 18h6" />
</svg>
`,lock:`
<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,lockKeyhole:`
<svg
  class="lucide lucide-lock-keyhole"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
</svg>
`,logOut:`
<svg
  class="lucide lucide-log-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 17 5-5-5-5" />
  <path d="M21 12H9" />
  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
</svg>
`,messages:`
<svg
  class="lucide lucide-messages-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
</svg>
`,monitor:`
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`,moon:`
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,music:`
<svg
  class="lucide lucide-eighth-notes"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
  <circle cx="18" cy="16" r="3" />
  <circle cx="6" cy="19" r="3" />
</svg>
`,note:`
<svg
  class="lucide lucide-notebook-pen"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
  <path d="M2 6h4" />
  <path d="M2 10h4" />
  <path d="M2 14h4" />
  <path d="M2 18h4" />
  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
</svg>
`,orbit:`
<svg
  class="lucide lucide-orbit"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
  <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
  <circle cx="12" cy="12" r="3" />
  <circle cx="19" cy="5" r="2" />
  <circle cx="5" cy="19" r="2" />
</svg>
`,pencil:`
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,pill:`
<svg
  class="lucide lucide-pill"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
  <path d="m8.5 8.5 7 7" />
</svg>
`,plane:`
<svg
  class="lucide lucide-plane"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
</svg>
`,play:`
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,plus:`
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,printer:`
<svg
  class="lucide lucide-printer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  <rect x="6" y="14" width="12" height="8" rx="1" />
</svg>
`,rotate3d:`
<svg
  class="lucide lucide-rotate-3d"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15.194 13.707 3.814 1.86-1.86 3.814" />
  <path d="M16.47214 7.52786 A 5 10 0 1 0 13 21.79796" />
  <path d="M21.79796 11 A 10 5 0 1 0 19 15.57071" />
</svg>
`,sailboat:`
<svg
  class="lucide lucide-sailboat"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2v15" />
  <path d="M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z" />
  <path d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
</svg>
`,scanFace:`
<svg
  class="lucide lucide-scan-face"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
  <path d="M9 9h.01" />
  <path d="M15 9h.01" />
</svg>
`,search:`
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,shield:`
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,shoppingBag:`
<svg
  class="lucide lucide-shopping-bag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a4 4 0 0 1-8 0" />
  <path d="M3.103 6.034h17.794" />
  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
</svg>
`,smartphone:`
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`,sparkles:`
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,stop:`
<svg
  class="lucide lucide-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>
`,stethoscope:`
<svg
  class="lucide lucide-stethoscope"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 2v2" />
  <path d="M5 2v2" />
  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
  <path d="M8 15a6 6 0 0 0 12 0v-3" />
  <circle cx="20" cy="10" r="2" />
</svg>
`,sun:`
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,thermometer:`
<svg
  class="lucide lucide-thermometer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
</svg>
`,thermometerSun:`
<svg
  class="lucide lucide-thermometer-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2" />
  <path d="M12 8a4 4 0 0 0-1.645 7.647" />
  <path d="M2 12h2" />
  <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m6.34 17.66-1.41 1.41" />
</svg>
`,timer:`
<svg
  class="lucide lucide-timer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="10" x2="14" y1="2" y2="2" />
  <line x1="12" x2="15" y1="14" y2="11" />
  <circle cx="12" cy="14" r="8" />
</svg>
`,trash:`
<svg
  class="lucide lucide-trash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,user:`
<svg
  class="lucide lucide-circle-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
  <circle cx="12" cy="11" r="4" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,users:`
<svg
  class="lucide lucide-users"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <circle cx="9" cy="7" r="4" />
</svg>
`,utensils:`
<svg
  class="lucide lucide-utensils"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
  <path d="M7 2v20" />
  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
</svg>
`,volume:`
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,watch:`
<svg
  class="lucide lucide-watch"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10v2.2l1.6 1" />
  <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
  <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
  <circle cx="12" cy="12" r="6" />
</svg>
`,wine:`
<svg
  class="lucide lucide-wine"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 22h8" />
  <path d="M7 10h10" />
  <path d="M12 15v7" />
  <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" />
</svg>
`,waves:`
<svg
  class="lucide lucide-waves-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
  <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
  <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
</svg>
`,wind:`
<svg
  class="lucide lucide-wind"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
</svg>
`,x:`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,zap:`
<svg
  class="lucide lucide-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />
</svg>
`};Object.keys(Ut);function L(e,{size:t=24,label:n,strokeWidth:r=1.75}={}){let i=Ut[e];if(!i)return console.warn(`[icons] Neznáma ikona: ${e}`),Vt(``);let a=n?`role="img" aria-label="${Bt(n)}"`:`aria-hidden="true" focusable="false"`;return Vt(i.trim().replace(`<svg`,`<svg ${a}`).replace(`class="lucide`,`class="icon lucide`).replace(`width="24"`,`width="${t}"`).replace(`height="24"`,`height="${t}"`).replace(`stroke-width="2"`,`stroke-width="${r}"`))}var Wt={sk:{app:{name:`Vestie`,logo:`Vestie – Vestibulárna migréna`},common:{continue:`Pokračovať`,skip:`Preskočiť`,back:`Späť`,save:`Uložiť`,cancel:`Zrušiť`,close:`Zavrieť`,yes:`Áno`,undo:`Vrátiť`,optional:`nepovinné`,on:`Zapnuté`,off:`Vypnuté`,stepOf:`Krok {step} z {total}`,edit:`Upraviť`,delete:`Vymazať`},language:{title:`Vyber si jazyk`,sk:`Slovenčina`,en:`English`},welcome:{title:`Tvoj denník príznakov`,text:`Zapisuj príznaky, epizódy, lieky a spánok. Appka ich zoradí do kalendára a prehľadov a pripraví report, ktorý môžeš ukázať lekárovi.`,cta:`Začať`},goals:{title:`S čím ti môže aplikácia pomôcť?`,lead:`Vyber, čo je pre teba dôležité. Môžeš zvoliť viac možností alebo pokračovať bez výberu.`,options:{symptoms:`Zaznamenávať príznaky`,triggers:`Zaznamenávať možné spúšťače`,patterns:`Porozumieť svojim ťažkostiam`,doctor:`Pripraviť prehľad pre lekára`}},condition:{title:`Čo chceš sledovať?`,lead:`Výber slúži len na prispôsobenie obsahu, nejde o diagnózu. Môžeš ho kedykoľvek zmeniť.`,options:{vestibular_migraine:`Vestibulárna migréna`,migraine:`Migréna`,other_vestibular:`Iné vestibulárne ochorenie`,unsure:`Nie som si istý/istá`}},cycle:{title:`Chceš sledovať menštruačný cyklus?`,lead:`Táto funkcia je voliteľná. Neskôr ju môžeš zapnúť alebo vypnúť v nastaveniach.`,yes:`Áno`,no:`Nie`},medications:{title:`Chceš pridať svoje lieky?`,lead:`Môžeš pridať lieky, ktoré užívaš preventívne alebo pri akútnych ťažkostiach. Tento krok môžeš vynechať a lieky pridať neskôr.`,add:`Pridať lieky`,addAnother:`Pridať ďalší liek`,added:`Pridané lieky`,remove:`Odstrániť liek {name}`,disclaimer:`Aplikácia neodporúča dávkovanie ani nemení tvoju liečbu.`,types:{preventive:`Preventívny`,acute:`Akútny`}},medForm:{title:`Nový liek`,name:`Názov lieku`,namePlaceholder:`napr. Betahistín`,nameRequired:`Zadaj názov lieku.`,type:`Typ lieku`,dose:`Dávka`,dosePlaceholder:`napr. 24 mg`,frequency:`Frekvencia`,frequencyPlaceholder:`napr. 2× denne`,note:`Poznámka`,submit:`Uložiť liek`,saved:`Liek {name} bol pridaný`},reminders:{title:`Chceš si nastaviť pripomienku?`,lead:`Každý deň ti v čase, ktorý si zvolíš, pripomenieme, aby si si zaznamenal/a svoje príznaky a to, ako sa cítiš.`,yes:`Áno`,no:`Nie, zatiaľ nie`,time:`Kedy ti ju máme pripomenúť?`,permission:`Telefón ťa potom požiada o povolenie posielať upozornenia. Pripomienku môžeš kedykoľvek vypnúť v profile.`},today:{greeting:`Ahoj`,greetingName:`Ahoj, {name}`,howAreYou:`Ako sa dnes cítiš?`,noEntries:`Dnes zatiaľ nemáš zaznamenané žiadne príznaky.`,loggedToday:`Dnes zaznamenané`,addSymptom:`Pridať príznak`,startEpisode:`Spustiť epizódu`,overview:`Dnes`,sleep:`Spánok`,meds:`Lieky`,nothingYet:`Zatiaľ nič`,entriesEmpty:`Zatiaľ tu nič nie je. Príznak pridáš tlačidlom vyššie, epizódu spustíš v strede spodného menu.`,symptomsToday:`Dnes zaznamenané príznaky`,intakeTitle:`Liek`,logIntake:`Zaznamenať liek`},episode:{title:`Epizóda`,statusOngoing:`Prebieha`,statusEnded:`Ukončená`,started:`Epizóda bola spustená`,startedAt:`Začiatok`,endedAt:`Koniec`,duration:`Trvanie`,since:`od {time}`,lasting:`trvá {duration}`,detailsLater:`Podrobnosti môžeš doplniť teraz alebo kedykoľvek neskôr. Epizóda zostane uložená, aj keď aplikáciu zavrieš.`,addDetails:`Pridať podrobnosti`,finishLater:`Dokončiť neskôr`,end:`Ukončiť epizódu`,endedToast:`Epizóda bola ukončená`,mistake:`Spustená omylom?`,cancel:`Zrušiť epizódu`,cancelledToast:`Epizóda bola zrušená`,delete:`Vymazať epizódu`,deleteTitle:`Vymazať epizódu?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Epizóda bola vymazaná`,notFound:`Táto epizóda už neexistuje.`,linkedSymptoms:`Príznaky zaznamenané počas epizódy`,linkedIntakes:`Lieky užité počas epizódy`,editDetails:`Upraviť podrobnosti`,saveLater:`Uložiť a doplniť neskôr`,savedLater:`Epizóda je uložená. Podrobnosti doplníš kedykoľvek v jej detaile.`,details:`Podrobnosti`},duration:{underMinute:`menej ako minúta`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Hlavná navigácia`,today:`Domov`,calendar:`Kalendár`,insights:`Prehľady`,treatment:`Liečba`,profile:`Profil`,startEpisode:`Spustiť epizódu`,stopEpisode:`Zastaviť epizódu`},profile:{title:`Profil`,me:`Môj profil`,name:`Meno`,namePlaceholder:`Nepovinné`,nameHint:`Použijeme ho iba na pozdrav na domovskej obrazovke.`,language:`Jazyk`,tracking:`Sledovanie`,cycle:`Menštruačný cyklus`,reminders:`Denná pripomienka`,reminderTime:`Čas pripomienky`,display:`Zobrazenie`,reduceMotion:`Obmedziť animácie`,reduceMotionHint:`Vhodné pri citlivosti na pohyb. Ak máš obmedzenie pohybu zapnuté v telefóne, animácie sú vypnuté automaticky.`,privacy:`Súkromie`,deleteAll:`Vymazať všetky dáta`,deleteAllTitle:`Vymazať všetky dáta?`,deleteAllText:`Odstránia sa všetky záznamy, lieky a nastavenia v tomto zariadení. Túto akciu nie je možné vrátiť.`,deleteAllConfirm:`Áno, vymazať`,saved:`Uložené`,disclaimer:`Aplikácia slúži na osobné zaznamenávanie. Neposkytuje diagnózu ani liečbu a nenahrádza konzultáciu s lekárom.`,integrations:`Prepojenia`,health:`Smart hodinky a zdravotné údaje`,healthHint:`Synchronizácia spánku a ďalších údajov cez Apple Health (iPhone) a Health Connect (Android) pribudne v mobilnej aplikácii.`,comingSoon:`Pripravujeme`,logout:`Odhlásiť sa`,logoutNoPinTitle:`Najprv si nastav PIN`,logoutNoPinText:`Bez PIN-u by sa do appky po odhlásení dostal ktokoľvek s tvojím telefónom. Po nastavení PIN-u ťa hneď odhlásime.`,logoutNoPinConfirm:`Nastaviť PIN`,appearance:`Vzhľad`,themes:{light:`Svetlý`,dark:`Tmavý`,system:`Podľa telefónu`}},symptoms:{dizziness:`Závrat`,vertigo:`Vertigo`,rocking:`Hojdanie / kolísanie`,floating:`Pocit vznášania`,unsteadiness:`Nestabilita / neistota pri chôdzi`,nausea:`Nevoľnosť`,vomiting:`Vracanie`,light_sensitivity:`Citlivosť na svetlo`,sound_sensitivity:`Citlivosť na zvuk`,visual_sensitivity:`Vizuálna citlivosť`,tinnitus:`Tinnitus / pískanie v ušiach`,ear_pressure:`Tlak v ušiach`,headache:`Bolesť hlavy`,brain_fog:`Mozgová hmla`,fatigue:`Únava`,unknown:`Neznámy príznak`},durations:{just_started:`Práve začali`,under_1h:`Menej ako 1 hodinu`,"1_3h":`1–3 hodiny`,"3_6h":`3–6 hodín`,"6_12h":`6–12 hodín`,over_12h:`Viac ako 12 hodín`,ongoing:`Stále pretrvávajú`,moment:`Chvíľu (sekundy až minúty)`},triggers:{poor_sleep:`Nekvalitný / krátky spánok`,stress:`Stres`,skipped_meal:`Vynechané jedlo`,dehydration:`Dehydratácia`,caffeine:`Kofeín`,alcohol:`Alkohol`,exertion:`Fyzická námaha`,illness:`Choroba / infekcia`,visual_stimulation:`Vizuálna stimulácia`,screen_time:`Dlhý čas pred obrazovkou`,weather_change:`Zmena počasia`,menstrual_cycle:`Menštruačný cyklus`,travel:`Cestovanie / pohyb`,unknown:`Vlastný spúšťač`,long_sleep:`Príliš dlhý spánok`,bright_light:`Ostré svetlo / slnečné žiarenie`,strong_smells:`Silné pachy`,neck_pain:`Bolesť alebo napätie krku`,allergy:`Alergia`},effects:{helped:`Pomohlo`,partly:`Čiastočne`,not_helped:`Nepomohlo`,unknown:`Neviem`},intensity:{none:`žiadna`,mild:`mierna`,moderate:`stredná`,severe:`silná`,notSet:`Nezadané`,value:`{value} – {level}`,highest:`najvyššia intenzita {value}`},log:{symptomsTitle:`Aké príznaky zaznamenávaš?`,symptomsLead:`Vyber jeden alebo viac príznakov.`,search:`Hľadať príznak`,noMatch:`Žiadny príznak nezodpovedá hľadaniu. Môžeš pridať vlastný.`,custom:`Vlastný príznak`,customPlaceholder:`Napíš názov príznaku`,customAdd:`Pridať`,continueCount:`Pokračovať ({n})`,intensityTitle:`Aká silná je intenzita?`,intensityLead:`0 = žiadna, 10 = najhoršia. Posuvník začína na 5 – posuň ho podľa toho, ako sa cítiš. Ktorýkoľvek príznak môžeš vynechať.`,clear:`Vynechať`,detailsTitle:`Ako dlho tieto príznaky trvajú?`,detailsLead:`Všetko na tejto obrazovke je nepovinné.`,when:`Kedy začali`,date:`Dátum`,time:`Čas`,note:`Poznámka`,linkEpisode:`Priradiť k prebiehajúcej epizóde`,save:`Uložiť záznam`,saved:`Záznam bol uložený`,whenToday:`Dnes o {time}`,whenOn:`{date} o {time}`,changeTime:`Zmeniť čas`,clearLabel:`Vynechať intenzitu: {name}`,restore:`Zadať intenzitu`},symptomLog:{title:`Príznaky`,duration:`Trvanie`,note:`Poznámka`,episode:`Súčasť epizódy`,openEpisode:`Otvoriť epizódu`,edit:`Upraviť záznam`,delete:`Vymazať záznam`,deleteTitle:`Vymazať záznam?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Záznam bol vymazaný`,notFound:`Tento záznam už neexistuje.`},treatment:{title:`Liečba`,lead:`Tvoje lieky, ich užívanie a ako ti podľa teba pomáhajú.`,preventive:`Preventívne`,acute:`Akútne`,add:`Pridať liek`,empty:`Zatiaľ nemáš pridané žiadne lieky.`,noneOfType:`Žiadne lieky v tejto skupine.`,lastTaken:`Naposledy {when}`,neverTaken:`Zatiaľ bez záznamu užitia`,disclaimer:`Aplikácia nepredpisuje lieky ani nenavrhuje zmenu dávkovania. O liečbe sa rozhoduj so svojím lekárom.`,type:`Typ`,dose:`Dávka`,frequency:`Frekvencia`,note:`Poznámka`,logIntake:`Zaznamenať užitie`,history:`História užitia`,historyEmpty:`Zatiaľ tu nie je žiadne užitie.`,taken:`Užité`,effectSummary:`Účinok podľa teba`,edit:`Upraviť liek`,delete:`Odstrániť liek`,deleteTitle:`Odstrániť liek?`,deleteText:`Odstráni sa liek aj celá história jeho užitia.`,deletedToast:`Liek bol odstránený`,notFound:`Tento liek už neexistuje.`,inEpisode:`počas epizódy`,effectMissing:`účinok nezadaný`,showAll:`Zobraziť celú históriu ({n})`,hint:`Kliknutím na liek môžeš zaznamenať jeho užitie a sledovať, ako ti pomáha.`},intake:{title:`Užitie lieku`,editTitle:`Upraviť užitie`,date:`Dátum`,time:`Čas`,dose:`Dávka`,effect:`Pomohlo to?`,effectHint:`Ak ešte nevieš, doplň to neskôr.`,note:`Poznámka`,save:`Uložiť užitie`,saved:`Užitie bolo uložené`,delete:`Vymazať užitie`,deleteTitle:`Vymazať užitie?`,deleteText:`Záznam o užití sa natrvalo odstráni.`,deletedToast:`Užitie bolo vymazané`,notFound:`Tento záznam už neexistuje.`},calendar:{title:`Kalendár`,prev:`Predchádzajúci mesiac`,next:`Nasledujúci mesiac`,backToday:`Dnes`,legend:`Vysvetlivky`,legendPeriod:`Menštruácia`,dayEmpty:`V tento deň nemáš žiadne záznamy.`,addSymptom:`Pridať príznak`,period:`Menštruácia`,periodMark:`Zaznamenať menštruáciu v tento deň`,summaryEntries:`počet záznamov {n}`,summaryPeriod:`menštruácia`,summaryNone:`bez záznamov`,selected:`vybraný deň`,today:`dnes`,legendEpisode:`Deň s epizódou`,legendSymptoms:`Zaznamenané príznaky`,summaryEpisode:`epizóda`},insights:{title:`Prehľady`,periodLabel:`Obdobie`,empty:`Prehľad sa skladá z tvojich záznamov. Keď budeš mať zapísané príznaky z viacerých dní, uvidíš tu, čo sa opakuje.`,overview:`Súhrn`,symptomDays:`Dni s príznakmi`,episodes:`Epizódy`,avgIntensity:`Priemerná intenzita`,avgDuration:`Priemerné trvanie epizódy`,noValue:`nezadané`,topSymptoms:`Najčastejšie príznaky`,topSymptomsLead:`Počet záznamov, v ktorých sa príznak objavil.`,topTriggers:`Najčastejšie možné spúšťače`,triggersEmpty:`Zatiaľ tu nie sú žiadne možné spúšťače. Pribudnú s podrobnosťami epizódy.`,meds:`Lieky`,medsEmpty:`V tomto období nie je zaznamenané žiadne užitie lieku.`,interpretation:`Zaznamenaná súvislosť nie je dôkazom príčiny. Prehľad počíta iba so zadanými údajmi.`,report:`Vytvoriť report pre lekára`},report:{title:`Report pre lekára`,lead:`Vyber obdobie. Report zhrnie tvoje záznamy do prehľadu, ktorý môžeš ukázať lekárovi.`,custom:`Vlastné obdobie`,from:`Od`,to:`Do`,create:`Vytvoriť report`,invalidRange:`Dátum „Od“ musí byť skôr alebo v ten istý deň ako „Do“.`,docTitle:`Zaznamenané príznaky a liečba`,period:`Obdobie`,created:`Vytvorené`,disclaimer:`Údaje zaznamenal používateľ v aplikácii Vestie. Nejde o diagnózu ani lekársky záznam.`,fewData:`V tomto období je zaznamenaných málo údajov, prehľad nemusí byť reprezentatívny.`,summary:`Súhrn`,symptoms:`Najčastejšie príznaky`,triggers:`Zaznamenané možné spúšťače`,meds:`Lieky a účinok podľa používateľa`,sleep:`Spánok`,sleepNone:`V tomto období nebol zaznamenaný spánok.`,cycle:`Menštruačný cyklus`,cycleDays:`Zaznamenané dni menštruácie`,notes:`Poznámky`,timeline:`Časová os`,colDate:`Dátum a čas`,colEntry:`Záznam`,colDetail:`Podrobnosti`,none:`Bez záznamov.`,print:`Uložiť ako PDF`,printHint:`V okne tlače zvoľ „Uložiť ako PDF“.`,sleepQuality:`Kvalita spánku`},sleep:{title:`Spánok`,formTitle:`Ako sa ti spalo?`,lead:`Zaznamenaj dĺžku spánku. Kvalitu a poznámku môžeš vynechať.`,date:`Deň prebudenia`,duration:`Dĺžka spánku`,hours:`Hodiny`,minutes:`Minúty`,durationRequired:`Zadaj dĺžku spánku.`,quality:`Kvalita spánku`,qualities:{good:`Dobrá`,fair:`Priemerná`,poor:`Zlá`},note:`Poznámka`,save:`Uložiť spánok`,saved:`Spánok bol uložený`,add:`Zaznamenať spánok`,entry:`Spánok {duration}`,delete:`Vymazať záznam spánku`,deleteTitle:`Vymazať záznam spánku?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Záznam spánku bol vymazaný`,avg:`Priemerný spánok`,nights:`Zaznamenané noci`},consent:{title:`Tvoje údaje zostávajú v tvojom telefóne`,lead:`Skôr než začneš, pozri sa, ako s tvojimi údajmi zaobchádzame.`,factDevice:`Záznamy o zdraví sa ukladajú iba v tomto telefóne.`,factNoServer:`Appka nemá účet na internete, nič neodosiela a nepoužíva reklamy ani analytické nástroje.`,factPin:`Prihlasovať sa budeš PIN kódom a tvoje údaje budú zašifrované.`,factControl:`Údaje môžeš kedykoľvek exportovať do súboru alebo natrvalo vymazať.`,health:`Súhlasím so spracovaním mojich údajov o zdraví v tomto telefóne na účely osobného sledovania.`,age:`Mám aspoň 16 rokov.`,policyLink:`Prečítať zásady ochrany súkromia`,submit:`Súhlasím a pokračujem`},privacyPolicy:{title:`Zásady ochrany súkromia`,draft:`Návrh`,version:`Verzia {version}`,draftNote:`Pracovný návrh na pripomienkovanie. Pred vydaním ho skontroluje právnik a doplnia sa údaje prevádzkovateľa.`,controllerTitle:`Kto je prevádzkovateľ`,controllerText:`[Názov prevádzkovateľa, sídlo, IČO – doplniť]. Kontakt pre otázky o osobných údajoch: [e-mail – doplniť].`,dataTitle:`Aké údaje appka spracúva`,dataText:`Iba to, čo do nej zadáš: príznaky a ich intenzitu, epizódy, lieky a ich účinok, spánok, voliteľne menštruačný cyklus a meno na pozdrav. Ide o údaje o zdraví, preto ich chránime osobitne.`,storageTitle:`Kde sú tvoje údaje`,storageText:`Iba v tomto telefóne. Appka nemá server ani účet na internete, údaje nikam neodosiela a nepoužíva reklamné ani analytické nástroje. Prevádzkovateľ k tvojim údajom nemá prístup.`,purposeTitle:`Na čo slúžia`,purposeText:`Na tvoje osobné sledovanie ťažkostí a na prehľad alebo report, ktorý môžeš ukázať lekárovi. Report sa vytvorí v telefóne a ty rozhodneš, komu ho dáš.`,legalTitle:`Na akom základe`,legalText:`Na základe tvojho výslovného súhlasu so spracovaním údajov o zdraví (čl. 9 ods. 2 písm. a) GDPR). Súhlas môžeš kedykoľvek odvolať v Profile – údaje sa tým vymažú.`,rightsTitle:`Tvoje práva`,rightsText:`Údaje si môžeš kedykoľvek pozrieť, upraviť, exportovať do súboru alebo natrvalo vymazať priamo v appke (Profil → Súkromie). Máš aj právo podať sťažnosť na Úrad na ochranu osobných údajov SR.`,securityTitle:`Zabezpečenie`,securityText:`Do appky sa prihlasuješ 6-miestnym PIN-om. Kým je PIN zapnutý, všetky údaje v telefóne sú zašifrované (AES-256) a bez neho sa k nim nedá dostať. Ak PIN zabudneš, údaje nie je možné obnoviť.`,backupTitle:`Zálohovanie`,backupText:`Keďže údaje sú iba v telefóne, pri strate alebo výmene telefónu sa stratia, ak si ich predtým neexportuješ.`,ageTitle:`Vek`,ageText:`Appka je určená pre ľudí od 16 rokov.`,changesTitle:`Zmeny zásad`,changesText:`O zmenách týchto zásad ťa upozorníme priamo v appke.`},profileSetup:{title:`Vytvor si profil`,lead:`Profil existuje iba v tomto telefóne – bez e-mailu a hesla na internete. Prihlasovať sa budeš PIN kódom.`,pinTitle:`Prihlasovací PIN`,pinText:`V ďalšom kroku si nastavíš 6-miestny PIN. Budeš sa ním prihlasovať a zároveň zašifruje tvoje údaje v telefóne.`,nameLabel:`Ako ťa máme oslovovať?`,namePlaceholder:`Tvoje meno`,nameHint:`Nepovinné. Uvidíš ho v pozdrave na domovskej obrazovke.`,pinAlready:`PIN už máš nastavený. Zmeniť ho môžeš v Profile → Zabezpečenie.`},pin:{progress:`Zadané {n} z {total} číslic`,keypad:`Klávesnica na PIN`,delete:`Zmazať číslicu`,prompt:{current:`Zadaj svoj súčasný PIN`,new:`Zvoľ si 6-miestny PIN`,confirm:`Zopakuj PIN pre kontrolu`},title:{set:`Nastav si prihlasovací PIN`,change:`Zmena PIN-u`,disable:`Vypnutie PIN-u`},setLead:`Budeš sa ním prihlasovať a zároveň zašifruje tvoje údaje v telefóne. Ak ho zabudneš, údaje nie je možné obnoviť – nikto iný k nim nemá prístup.`,checking:`Overujem…`,wrong:`Nesprávny PIN. Skús to znova.`,blocked:`Príliš veľa nesprávnych pokusov. Skús to znova o {time}.`,weak:`Tento PIN sa dá ľahko uhádnuť. Zvoľ iný.`,mismatch:`PIN-y sa nezhodujú. Zvoľ si PIN znova.`,saving:`Šifrujem údaje…`,enabled:`PIN je nastavený, údaje sú zašifrované`,changed:`PIN bol zmenený`,disabled:`PIN je vypnutý`,blockedSeconds:`Príliš veľa nesprávnych pokusov. Skús to znova o {n} s.`},lock:{title:`Prihlás sa`,lead:`Zadaj svoj PIN`,forgot:`Zabudnutý PIN?`,forgotTitle:`Zabudnutý PIN`,forgotText:`PIN nie je možné obnoviť – tvoje údaje sú zašifrované iba v tomto telefóne a nikto iný k nim nemá kľúč. Môžeš ich iba vymazať a začať odznova.`,forgotConfirm:`Vymazať všetko a začať odznova`},security:{title:`Zabezpečenie`,pin:`Prihlasovanie PIN-om`,pinOnHint:`Údaje sú v telefóne zašifrované. Bez PIN-u sa k nim nedá dostať.`,pinOffHint:`Bez PIN-u sa do appky dostane ktokoľvek s tvojím telefónom a údaje nie sú zašifrované.`,changePin:`Zmeniť PIN`,autoLock:`Automaticky odhlásiť`,autoLockOptions:{m0:`Hneď po odchode z appky`,m1:`Po 1 minúte`,m5:`Po 5 minútach`,m15:`Po 15 minútach`},biometrics:`Odomykanie tvárou alebo odtlačkom`,biometricsHint:`Dostupné v mobilnej aplikácii.`},privacy:{deviceOnly:`Údaje sú iba v tomto telefóne`,deviceOnlyHint:`Appka nič neodosiela na internet a nemá k nim prístup nikto iný.`,export:`Exportovať moje údaje`,exportHint:`Stiahne všetky záznamy do súboru (JSON).`,exportDone:`Súbor s údajmi je pripravený`,consent:`Súhlas so spracovaním údajov`,consentGiven:`Udelený {date}`,withdraw:`Odvolať súhlas`,withdrawTitle:`Odvolať súhlas?`,withdrawText:`Bez súhlasu appka nemôže uchovávať tvoje údaje o zdraví. Odvolaním sa natrvalo vymažú všetky údaje v tomto telefóne.`,withdrawConfirm:`Odvolať a vymazať údaje`},plural:{entries:{one:`{n} záznam`,few:`{n} záznamy`,other:`{n} záznamov`},times:{other:`{n}×`},days:{one:`{n} deň`,few:`{n} dni`,other:`{n} dní`},episodes:{one:`{n} epizóda`,few:`{n} epizódy`,other:`{n} epizód`}},community:{title:`Komunita a podpora`,lead:`Nemusíš na to byť osamote. V našej komunite zdieľame vlastné skúsenosti, podržíme sa a odporúčame si špecialistov.`,facebook:`Facebook skupina`,facebookHint:`Skúsenosti, otázky a vzájomná podpora`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Rozhovory s komunitou v reálnom čase`,webTitle:`Články na našom webe`,webText:`O diagnóze, liečbe a živote s vestibulárnou migrénou.`,webUrl:`www.vestibularnamigrena.sk`,external:`(otvorí sa mimo aplikácie)`,note:`Skúsenosti a odporúčania z komunity nenahrádzajú vyšetrenie a radu lekára.`,soon:`Čoskoro`},episodeTypes:{vestibular:`Vestibulárna epizóda`,migraine_headache:`Migréna s bolesťou hlavy`,migraine_no_headache:`Migréna bez bolesti hlavy`,other:`Iné`,unsure:`Neviem`},relief:{rest:`Oddych`,sleep:`Spánok`,dark_room:`Oddych v tmavej miestnosti`,hydration:`Pitie vody`,relaxation:`Relaxácia alebo meditácia`,cold_compress:`Studený obklad`,warm_compress:`Teplý obklad`,shower:`Sprcha`,food:`Jedlo`,other:`Iné`},impact:{work_study:`Práca alebo štúdium`,sleep:`Spánok`,daily_activities:`Bežné denné činnosti`,social:`Kontakt s rodinou a priateľmi`,movement:`Pohyb a fyzické aktivity`,rest:`Oddych a relaxácia`,other:`Iné`,none:`Epizóda ma výrazne neobmedzila`},episodeFlow:{typeTitle:`Aká to bola epizóda?`,typeLead:`Všetko v podrobnostiach je nepovinné. Čo nevieš, preskoč a doplň neskôr.`,intensity:`Celková intenzita`,symptomsTitle:`Aké príznaky sa objavili?`,symptomsLead:`Vyber jeden alebo viac. Silu každého zadáš v ďalšom kroku.`,date:`Dátum`,time:`Čas`,triggersTitle:`Čo ju mohlo spustiť?`,triggersLead:`Vyber všetko, čo sa ťa týka. Ide o možné súvislosti, nie potvrdené príčiny. Môžeš vybrať viac možností.`,customTrigger:`Vlastný spúšťač`,customTriggerPlaceholder:`Napíš, čo to bolo`,medsTitle:`Užil/a si počas epizódy liek?`,medsLead:`Označ lieky a kedy si ich užil/a. Užitie sa uloží aj do Liečby.`,medsLogged:`Už zaznamenané počas epizódy`,medsNone:`Zatiaľ nemáš pridané žiadne lieky.`,addMed:`Pridať liek`,medsWhen:`Kedy si ich užil/a`,medsOutside:`Čas musí byť počas epizódy.`,helped:`Pomohlo to?`,reliefTitle:`Čo ti prinieslo úľavu?`,summaryTitle:`Zhrnutie epizódy`,summaryLead:`Skontroluj, čo si vyplnil/a. Každú časť môžeš upraviť.`,summaryMissing:`Ešte môžeš doplniť`,save:`Uložiť epizódu`,saved:`Epizóda bola uložená`,edit:`Upraviť`,sections:{type:`Typ`,intensity:`Intenzita`,time:`Čas`,symptoms:`Príznaky`,triggers:`Možné spúšťače`,meds:`Lieky`,helped:`Pomohlo to?`,relief:`Úľava`,impact:`Obmedzenia`},reliefLead:`Môžeš vybrať viac možností.`,reliefOther:`Čo ešte ti pomohlo?`,reliefOtherPlaceholder:`Napíš, čo to bolo`,impactTitle:`Ako ťa epizóda obmedzila?`,impactLead:`V ktorých oblastiach každodenného života si pocítil/a jej vplyv?`,impactOther:`Čo ešte epizóda ovplyvnila?`,impactOtherPlaceholder:`Napíš, čo to bolo`},symptomInfo:{open:`Čo znamená {name}?`,close:`Rozumiem`,dizziness:`Pocit omámenia, neistoty alebo straty rovnováhy. Môžeš mať pocit, že sa ti zatočila hlava, cítiš sa na odpadnutie alebo nemáš istotu pri státí či chôdzi.`,vertigo:`Falošný pocit pohybu, hoci sa v skutočnosti nehýbeš. Môžeš mať pocit, že sa točíš ty, že sa otáča miestnosť alebo že sa okolité prostredie pohybuje.`,brain_fog:`Stav, pri ktorom máš problém sústrediť sa, jasne premýšľať alebo spracovávať informácie. Môžeš mať pocit, že ti to myslí pomalšie, ťažšie hľadáš slová alebo sa horšie orientuješ v myšlienkach.`,visual_sensitivity:`Zvýšená citlivosť na vizuálne podnety. Pohybujúce sa obrazy, rušné prostredie, vzory, davy ľudí alebo obrazovky môžu vyvolávať závrat, nevoľnosť alebo dezorientáciu.`,tinnitus:`Vnímanie zvuku v jednom alebo oboch ušiach, hoci v okolí nie je žiadny skutočný zdroj zvuku. Môže ísť o pískanie, hučanie, bzučanie alebo šumenie.`,rocking:`Pocit, akoby sa tvoje telo alebo okolie jemne hojdalo, kolísalo zo strany na stranu alebo pohybovalo dopredu a dozadu, podobne ako na lodi.`,floating:`Pocit, akoby si sa nadnášal/a, nemal/a pevný kontakt so zemou.`,unsteadiness:`Pocit neistoty pri státí alebo chôdzi, akoby si strácal/a rovnováhu, vychyľoval/a sa do strán alebo potreboval/a oporu pri pohybe.`},quickIntake:{title:`Ktorý liek si užil/a?`,lead:`Vyber liek. V ďalšom kroku zadáš čas a či ti pomohol.`,add:`Pridať nový liek`,empty:`Zatiaľ nemáš pridané žiadne lieky. Pridaj liek a potom zaznamenáš jeho užitie.`}},en:{app:{name:`Vestie`,logo:`Vestie – Vestibular Migraine`},common:{continue:`Continue`,skip:`Skip`,back:`Back`,save:`Save`,cancel:`Cancel`,close:`Close`,yes:`Yes`,undo:`Undo`,optional:`optional`,on:`On`,off:`Off`,stepOf:`Step {step} of {total}`,edit:`Edit`,delete:`Delete`},language:{title:`Choose your language`,sk:`Slovenčina`,en:`English`},welcome:{title:`Your symptom diary`,text:`Log symptoms, episodes, medication and sleep. The app arranges them into a calendar and insights and prepares a report you can show your doctor.`,cta:`Get started`},goals:{title:`What can the app help you with?`,lead:`Choose what matters to you. You can pick several options or continue without choosing.`,options:{symptoms:`Log symptoms`,triggers:`Log possible triggers`,patterns:`Understand my difficulties`,doctor:`Prepare an overview for my doctor`}},condition:{title:`What would you like to track?`,lead:`This only tailors the content – it is not a diagnosis. You can change it at any time.`,options:{vestibular_migraine:`Vestibular migraine`,migraine:`Migraine`,other_vestibular:`Other vestibular condition`,unsure:`I'm not sure`}},cycle:{title:`Would you like to track your menstrual cycle?`,lead:`This feature is optional. You can turn it on or off later in settings.`,yes:`Yes`,no:`No`},medications:{title:`Would you like to add your medications?`,lead:`You can add medications you take preventively or for acute symptoms. You can skip this and add them later.`,add:`Add medications`,addAnother:`Add another medication`,added:`Added medications`,remove:`Remove medication {name}`,disclaimer:`The app does not recommend doses or change your treatment.`,types:{preventive:`Preventive`,acute:`Acute`}},medForm:{title:`New medication`,name:`Medication name`,namePlaceholder:`e.g. Betahistine`,nameRequired:`Please enter the medication name.`,type:`Type`,dose:`Dose`,dosePlaceholder:`e.g. 24 mg`,frequency:`Frequency`,frequencyPlaceholder:`e.g. twice a day`,note:`Note`,submit:`Save medication`,saved:`{name} was added`},reminders:{title:`Would you like to set a reminder?`,lead:`Every day, at a time you choose, we'll remind you to log your symptoms and how you feel.`,yes:`Yes`,no:`No, not now`,time:`When should we remind you?`,permission:`Your phone will then ask for permission to send notifications. You can turn the reminder off in your profile at any time.`},today:{greeting:`Hello`,greetingName:`Hello, {name}`,howAreYou:`How are you feeling today?`,noEntries:`You haven't logged any symptoms today yet.`,loggedToday:`Logged today`,addSymptom:`Add symptom`,startEpisode:`Start episode`,overview:`Today`,sleep:`Sleep`,meds:`Medications`,nothingYet:`Nothing yet`,entriesEmpty:`Nothing here yet. Add a symptom with the button above, start an episode in the middle of the bottom menu.`,symptomsToday:`Symptoms logged today`,intakeTitle:`Medication`,logIntake:`Log medication`},episode:{title:`Episode`,statusOngoing:`In progress`,statusEnded:`Ended`,started:`Episode started`,startedAt:`Started`,endedAt:`Ended`,duration:`Duration`,since:`since {time}`,lasting:`lasting {duration}`,detailsLater:`You can add details now or at any time later. The episode stays saved even if you close the app.`,addDetails:`Add details`,finishLater:`Finish later`,end:`End episode`,endedToast:`Episode ended`,mistake:`Started it by mistake?`,cancel:`Cancel episode`,cancelledToast:`Episode cancelled`,delete:`Delete episode`,deleteTitle:`Delete this episode?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Episode deleted`,notFound:`This episode no longer exists.`,linkedSymptoms:`Symptoms logged during the episode`,linkedIntakes:`Medications taken during the episode`,editDetails:`Edit details`,saveLater:`Save and finish later`,savedLater:`The episode is saved. You can add details any time in its detail view.`,details:`Details`},duration:{underMinute:`less than a minute`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Main navigation`,today:`Today`,calendar:`Calendar`,insights:`Insights`,treatment:`Treatment`,profile:`Profile`,startEpisode:`Start episode`,stopEpisode:`Stop episode`},profile:{title:`Profile`,me:`My profile`,name:`Name`,namePlaceholder:`Optional`,nameHint:`Used only to greet you on the home screen.`,language:`Language`,tracking:`Tracking`,cycle:`Menstrual cycle`,reminders:`Daily reminder`,reminderTime:`Reminder time`,display:`Display`,reduceMotion:`Reduce animations`,reduceMotionHint:`Helpful if motion bothers you. If reduced motion is turned on in your phone settings, animations are already off.`,privacy:`Privacy`,deleteAll:`Delete all data`,deleteAllTitle:`Delete all data?`,deleteAllText:`All entries, medications and settings on this device will be removed. This cannot be undone.`,deleteAllConfirm:`Yes, delete`,saved:`Saved`,disclaimer:`This app is for personal tracking. It does not provide a diagnosis or treatment and does not replace consulting a doctor.`,integrations:`Connections`,health:`Smartwatch and health data`,healthHint:`Syncing sleep and other data via Apple Health (iPhone) and Health Connect (Android) will come with the mobile app.`,comingSoon:`Coming soon`,logout:`Sign out`,logoutNoPinTitle:`Set a PIN first`,logoutNoPinText:`Without a PIN, anyone with your phone could open the app after you sign out. Once you set a PIN, we will sign you out right away.`,logoutNoPinConfirm:`Set a PIN`,appearance:`Appearance`,themes:{light:`Light`,dark:`Dark`,system:`Automatic`}},symptoms:{dizziness:`Dizziness`,vertigo:`Vertigo`,rocking:`Rocking / swaying`,floating:`Floating sensation`,unsteadiness:`Unsteadiness when walking`,nausea:`Nausea`,vomiting:`Vomiting`,light_sensitivity:`Sensitivity to light`,sound_sensitivity:`Sensitivity to sound`,visual_sensitivity:`Visual sensitivity`,tinnitus:`Tinnitus / ringing in the ears`,ear_pressure:`Ear pressure`,headache:`Headache`,brain_fog:`Brain fog`,fatigue:`Fatigue`,unknown:`Unknown symptom`},durations:{just_started:`Just started`,under_1h:`Less than 1 hour`,"1_3h":`1–3 hours`,"3_6h":`3–6 hours`,"6_12h":`6–12 hours`,over_12h:`More than 12 hours`,ongoing:`Still ongoing`,moment:`A moment (seconds to minutes)`},triggers:{poor_sleep:`Poor / insufficient sleep`,stress:`Stress`,skipped_meal:`Skipped meal`,dehydration:`Dehydration`,caffeine:`Caffeine`,alcohol:`Alcohol`,exertion:`Physical exertion`,illness:`Illness / infection`,visual_stimulation:`Visual stimulation`,screen_time:`Extended screen time`,weather_change:`Weather change`,menstrual_cycle:`Menstrual cycle`,travel:`Travel / motion`,unknown:`Custom trigger`,long_sleep:`Too much sleep`,bright_light:`Bright light / sunlight`,strong_smells:`Strong smells`,neck_pain:`Neck pain or tension`,allergy:`Allergy`},effects:{helped:`Helped`,partly:`Partly`,not_helped:`Didn't help`,unknown:`Not sure`},intensity:{none:`none`,mild:`mild`,moderate:`moderate`,severe:`severe`,notSet:`Not set`,value:`{value} – {level}`,highest:`highest intensity {value}`},log:{symptomsTitle:`Which symptoms are you logging?`,symptomsLead:`Choose one or more symptoms.`,search:`Search symptoms`,noMatch:`No symptom matches your search. You can add your own.`,custom:`Custom symptom`,customPlaceholder:`Type the symptom name`,customAdd:`Add`,continueCount:`Continue ({n})`,intensityTitle:`How intense is it?`,intensityLead:`0 = none, 10 = worst. The slider starts at 5 – move it to match how you feel. You can skip any symptom.`,clear:`Skip`,detailsTitle:`How long have these symptoms lasted?`,detailsLead:`Everything on this screen is optional.`,when:`When they started`,date:`Date`,time:`Time`,note:`Note`,linkEpisode:`Add to the ongoing episode`,save:`Save entry`,saved:`Entry saved`,whenToday:`Today at {time}`,whenOn:`{date} at {time}`,changeTime:`Change time`,clearLabel:`Skip intensity: {name}`,restore:`Rate intensity`},symptomLog:{title:`Symptoms`,duration:`Duration`,note:`Note`,episode:`Part of an episode`,openEpisode:`Open episode`,edit:`Edit entry`,delete:`Delete entry`,deleteTitle:`Delete this entry?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Entry deleted`,notFound:`This entry no longer exists.`},treatment:{title:`Treatment`,lead:`Your medications, when you take them and how they seem to help.`,preventive:`Preventive`,acute:`Acute`,add:`Add medication`,empty:`You haven't added any medications yet.`,noneOfType:`No medications in this group.`,lastTaken:`Last taken {when}`,neverTaken:`No intake logged yet`,disclaimer:`The app does not prescribe medications or suggest dose changes. Decide on treatment with your doctor.`,type:`Type`,dose:`Dose`,frequency:`Frequency`,note:`Note`,logIntake:`Log intake`,history:`Intake history`,historyEmpty:`You haven't logged any intake yet.`,taken:`Taken`,effectSummary:`Effect as you rated it`,edit:`Edit medication`,delete:`Remove medication`,deleteTitle:`Remove this medication?`,deleteText:`The medication and its whole intake history will be removed.`,deletedToast:`Medication removed`,notFound:`This medication no longer exists.`,inEpisode:`during an episode`,effectMissing:`effect not rated`,showAll:`Show full history ({n})`,hint:`Tap a medication to log when you take it and see how it helps you.`},intake:{title:`Medication intake`,editTitle:`Edit intake`,date:`Date`,time:`Time`,dose:`Dose`,effect:`Did it help?`,effectHint:`If you don't know yet, add it later.`,note:`Note`,save:`Save intake`,saved:`Intake saved`,delete:`Delete intake`,deleteTitle:`Delete this intake?`,deleteText:`The intake record will be permanently removed.`,deletedToast:`Intake deleted`,notFound:`This entry no longer exists.`},calendar:{title:`Calendar`,prev:`Previous month`,next:`Next month`,backToday:`Today`,legend:`Legend`,legendPeriod:`Period`,dayEmpty:`You have no entries on this day.`,addSymptom:`Add symptom`,period:`Period`,periodMark:`Log period on this day`,summaryEntries:`{n} entries`,summaryPeriod:`period`,summaryNone:`no entries`,selected:`selected day`,today:`today`,legendEpisode:`Day with an episode`,legendSymptoms:`Symptoms logged`,summaryEpisode:`episode`},insights:{title:`Insights`,periodLabel:`Period`,empty:`Insights are built from your entries. Once you've logged symptoms on several days, you'll see here what keeps coming back.`,overview:`Summary`,symptomDays:`Days with symptoms`,episodes:`Episodes`,avgIntensity:`Average intensity`,avgDuration:`Average episode duration`,noValue:`not entered`,topSymptoms:`Most frequent symptoms`,topSymptomsLead:`Number of entries in which the symptom appeared.`,topTriggers:`Most frequent possible triggers`,triggersEmpty:`You haven't logged any possible triggers yet. They will come with episode details.`,meds:`Medications`,medsEmpty:`You didn't log any medication intake in this period.`,interpretation:`A recorded connection is not proof of a cause. The overview only uses data you entered.`,report:`Create a report for your doctor`},report:{title:`Report for your doctor`,lead:`Choose a period. The report summarises your entries so you can show them to your doctor.`,custom:`Custom period`,from:`From`,to:`To`,create:`Create report`,invalidRange:`The “From” date must be on or before the “To” date.`,docTitle:`Recorded symptoms and treatment`,period:`Period`,created:`Created`,disclaimer:`Data recorded by the user in the Vestie app. This is not a diagnosis or a medical record.`,fewData:`Few entries were recorded in this period, so the overview may not be representative.`,summary:`Summary`,symptoms:`Most frequent symptoms`,triggers:`Recorded possible triggers`,meds:`Medications and effect as rated by the user`,sleep:`Sleep`,sleepNone:`No sleep was recorded in this period.`,cycle:`Menstrual cycle`,cycleDays:`Recorded period days`,notes:`Notes`,timeline:`Timeline`,colDate:`Date and time`,colEntry:`Entry`,colDetail:`Details`,none:`No entries.`,print:`Save as PDF`,printHint:`In the print window, choose “Save as PDF”.`,sleepQuality:`Sleep quality`},sleep:{title:`Sleep`,formTitle:`How did you sleep?`,lead:`Log how long you slept. Quality and a note are optional.`,date:`Day you woke up`,duration:`Sleep duration`,hours:`Hours`,minutes:`Minutes`,durationRequired:`Please enter how long you slept.`,quality:`Sleep quality`,qualities:{good:`Good`,fair:`Fair`,poor:`Poor`},note:`Note`,save:`Save sleep`,saved:`Sleep saved`,add:`Log sleep`,entry:`Sleep {duration}`,delete:`Delete sleep entry`,deleteTitle:`Delete this sleep entry?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Sleep entry deleted`,avg:`Average sleep`,nights:`Nights recorded`},consent:{title:`Your data stays on your phone`,lead:`Before you start, here is how we handle your data.`,factDevice:`Health entries are stored only on this phone.`,factNoServer:`The app has no online account, sends nothing anywhere and uses no ads or analytics.`,factPin:`You will sign in with a PIN and your data will be encrypted.`,factControl:`You can export your data to a file or delete it permanently at any time.`,health:`I agree to the processing of my health data on this phone for personal tracking.`,age:`I am at least 16 years old.`,policyLink:`Read the privacy policy`,submit:`Agree and continue`},privacyPolicy:{title:`Privacy policy`,draft:`Draft`,version:`Version {version}`,draftNote:`Working draft for review. Before release it will be checked by a lawyer and the controller details will be added.`,controllerTitle:`Who is the controller`,controllerText:`[Controller name, address, company ID – to be added]. Contact for personal data questions: [e-mail – to be added].`,dataTitle:`What data the app processes`,dataText:`Only what you enter yourself: symptoms and their intensity, episodes, medications and their effect, sleep, optionally your menstrual cycle and a name for the greeting. This is health data, so we protect it specially.`,storageTitle:`Where your data is`,storageText:`Only on this phone. The app has no server or online account, sends no data anywhere and uses no advertising or analytics tools. The controller has no access to your data.`,purposeTitle:`What it is for`,purposeText:`For your personal tracking and for an overview or report you can show your doctor. The report is created on the phone and you decide who gets it.`,legalTitle:`Legal basis`,legalText:`Your explicit consent to the processing of health data (Art. 9(2)(a) GDPR). You can withdraw it at any time in your Profile – your data will then be deleted.`,rightsTitle:`Your rights`,rightsText:`You can view, edit, export or permanently delete your data at any time in the app (Profile → Privacy). You also have the right to lodge a complaint with the data protection authority.`,securityTitle:`Security`,securityText:`You sign in to the app with a 6-digit PIN. While the PIN is on, all data on the phone is encrypted (AES-256) and cannot be accessed without it. If you forget the PIN, the data cannot be recovered.`,backupTitle:`Backup`,backupText:`Because your data is only on this phone, it will be lost if you lose or replace the phone without exporting it first.`,ageTitle:`Age`,ageText:`The app is intended for people aged 16 and over.`,changesTitle:`Changes to this policy`,changesText:`We will let you know about changes directly in the app.`},profileSetup:{title:`Create your profile`,lead:`Your profile exists only on this phone – no online e-mail or password. You will sign in with a PIN.`,pinTitle:`Sign-in PIN`,pinText:`In the next step you will set a 6-digit PIN. You will use it to sign in and it also encrypts your data on the phone.`,nameLabel:`What should we call you?`,namePlaceholder:`Your name`,nameHint:`Optional. You will see it in the greeting on the home screen.`,pinAlready:`You already have a PIN. You can change it in Profile → Security.`},pin:{progress:`{n} of {total} digits entered`,keypad:`PIN keypad`,delete:`Delete digit`,prompt:{current:`Enter your current PIN`,new:`Choose a 6-digit PIN`,confirm:`Enter the PIN again to confirm`},title:{set:`Set your sign-in PIN`,change:`Change PIN`,disable:`Turn off PIN`},setLead:`You will use it to sign in and it also encrypts your data on the phone. If you forget it, the data cannot be recovered – nobody else has access to it.`,checking:`Checking…`,wrong:`Wrong PIN. Please try again.`,blocked:`Too many wrong attempts. Try again at {time}.`,weak:`This PIN is easy to guess. Please choose another one.`,mismatch:`The PINs don't match. Please choose your PIN again.`,saving:`Encrypting your data…`,enabled:`PIN set, your data is encrypted`,changed:`PIN changed`,disabled:`PIN turned off`,blockedSeconds:`Too many wrong attempts. Try again in {n} s.`},lock:{title:`Sign in`,lead:`Enter your PIN`,forgot:`Forgot your PIN?`,forgotTitle:`Forgotten PIN`,forgotText:`The PIN cannot be recovered – your data is encrypted only on this phone and nobody else has the key. You can only delete it and start over.`,forgotConfirm:`Delete everything and start over`},security:{title:`Security`,pin:`Sign in with PIN`,pinOnHint:`Your data is encrypted on the phone and cannot be accessed without the PIN.`,pinOffHint:`Without a PIN, anyone with your phone can open the app and your data is not encrypted.`,changePin:`Change PIN`,autoLock:`Sign out automatically`,autoLockOptions:{m0:`Right after leaving the app`,m1:`After 1 minute`,m5:`After 5 minutes`,m15:`After 15 minutes`},biometrics:`Unlock with face or fingerprint`,biometricsHint:`Available in the mobile app.`},privacy:{deviceOnly:`Your data is only on this phone`,deviceOnlyHint:`The app sends nothing to the internet and nobody else can access it.`,export:`Export my data`,exportHint:`Downloads all entries to a file (JSON).`,exportDone:`Your data file is ready`,consent:`Consent to data processing`,consentGiven:`Given on {date}`,withdraw:`Withdraw consent`,withdrawTitle:`Withdraw consent?`,withdrawText:`Without consent the app cannot keep your health data. Withdrawing will permanently delete all data on this phone.`,withdrawConfirm:`Withdraw and delete data`},plural:{entries:{one:`{n} entry`,other:`{n} entries`},times:{other:`{n}×`},days:{one:`{n} day`,other:`{n} days`},episodes:{one:`{n} episode`,other:`{n} episodes`}},community:{title:`Community & support`,lead:`You don't have to face it alone. In our community we share our own experiences, support each other and recommend specialists.`,facebook:`Facebook group`,facebookHint:`Experiences, questions and mutual support`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Real-time conversations with the community`,webTitle:`Articles on our website`,webText:`About the diagnosis, treatment and living with vestibular migraine (in Slovak).`,webUrl:`www.vestibularnamigrena.sk`,external:`(opens outside the app)`,note:`Experiences and recommendations from the community don't replace a doctor's examination and advice.`,soon:`Coming soon`},episodeTypes:{vestibular:`Vestibular episode`,migraine_headache:`Migraine with headache`,migraine_no_headache:`Migraine without headache`,other:`Other`,unsure:`I don't know`},relief:{rest:`Rest`,sleep:`Sleep`,dark_room:`Resting in a dark room`,hydration:`Drinking water`,relaxation:`Relaxation or meditation`,cold_compress:`Cold compress`,warm_compress:`Warm compress`,shower:`Shower`,food:`Food`,other:`Other`},impact:{work_study:`Work or study`,sleep:`Sleep`,daily_activities:`Everyday activities`,social:`Contact with family and friends`,movement:`Movement and physical activity`,rest:`Rest and relaxation`,other:`Other`,none:`The episode didn't limit me much`},episodeFlow:{typeTitle:`What kind of episode was it?`,typeLead:`Every detail is optional. Skip what you don't know and add it later.`,intensity:`Overall intensity`,symptomsTitle:`Which symptoms appeared?`,symptomsLead:`Choose one or more. You'll rate each one in the next step.`,date:`Date`,time:`Time`,triggersTitle:`What might have triggered it?`,triggersLead:`Choose everything that applies. These are possible links, not confirmed causes. You can choose more than one.`,customTrigger:`Custom trigger`,customTriggerPlaceholder:`What was it?`,medsTitle:`Did you take any medication during the episode?`,medsLead:`Tick the medication and when you took it. It will also be saved in Treatment.`,medsLogged:`Already logged during the episode`,medsNone:`You haven't added any medication yet.`,addMed:`Add medication`,medsWhen:`When you took it`,medsOutside:`The time must be during the episode.`,helped:`Did it help?`,reliefTitle:`What brought you relief?`,summaryTitle:`Episode summary`,summaryLead:`Check what you filled in. You can edit any part.`,summaryMissing:`You can still add`,save:`Save episode`,saved:`The episode was saved`,edit:`Edit`,sections:{type:`Type`,intensity:`Intensity`,time:`Time`,symptoms:`Symptoms`,triggers:`Possible triggers`,meds:`Medication`,helped:`Did it help?`,relief:`Relief`,impact:`Limitations`},reliefLead:`You can choose more than one.`,reliefOther:`What else helped?`,reliefOtherPlaceholder:`Describe what it was`,impactTitle:`How did the episode limit you?`,impactLead:`Which areas of everyday life did it affect?`,impactOther:`What else did the episode affect?`,impactOtherPlaceholder:`Describe what it was`},symptomInfo:{open:`What does {name} mean?`,close:`Got it`,dizziness:`A feeling of lightheadedness, unsteadiness or loss of balance. You may feel your head is spinning, feel faint or feel unsure when standing or walking.`,vertigo:`A false sense of movement even though you aren't moving. You may feel that you are spinning, that the room is turning or that your surroundings are moving.`,brain_fog:`A state in which it is hard to concentrate, think clearly or process information. Your thinking may feel slower, words may be harder to find or your thoughts harder to follow.`,visual_sensitivity:`Increased sensitivity to visual stimuli. Moving images, busy environments, patterns, crowds or screens can trigger dizziness, nausea or disorientation.`,tinnitus:`Hearing a sound in one or both ears even though there is no real source of sound around you. It may be ringing, humming, buzzing or hissing.`,rocking:`A feeling as if your body or surroundings are gently rocking, swaying from side to side or moving back and forth, like on a boat.`,floating:`A feeling as if you are floating, without firm contact with the ground.`,unsteadiness:`A feeling of unsteadiness when standing or walking, as if you are losing your balance, drifting to the sides or need support to move.`},quickIntake:{title:`Which medication did you take?`,lead:`Choose a medication. Next you'll enter the time and whether it helped.`,add:`Add a new medication`,empty:`You haven't added any medication yet. Add one and then log taking it.`}}},Gt=[`sk`,`en`],Kt={sk:`sk-SK`,en:`en-GB`},qt=`sk`;function Jt(e){qt=Wt[e]?e:`sk`,document.documentElement.lang=qt}var Yt=()=>Kt[qt];function Xt(e,t){return t.split(`.`).reduce((e,t)=>e?.[t],e)}function Zt(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]??``):e}function Qt(e,t,n){let r=Xt(Wt[e],t)??Xt(Wt.sk,t);return typeof r==`string`?Zt(r,n):(console.warn(`[i18n] Chýba preklad: ${t}`),t)}var R=(e,t)=>Qt(qt,e,t);function $t(e,t){let n=new Intl.PluralRules(Yt()).select(t),r=Xt(Wt[qt],e)??{};return Zt(r[n]??r.other??e,{n:t})}var en=(e,t)=>t==null||t===!1?``:I` ${Vt(e)}="${t}"`,tn=(e,t)=>t?Vt(` ${e}`):``;function nn(e={}){return Vt(Object.entries(e).map(([e,t])=>` data-${e}="${Bt(t)}"`).join(``))}function z({header:e=``,body:t,footer:n=``,nav:r=``,variant:i=``,form:a=!1}){let o=I`
    ${e}
    <div class="screen__body">${t}</div>
    ${n?I`<div class="screen__footer">${n}</div>`:``}
    ${r}`;return a?I`<form class="screen ${i}" novalidate>${o}</form>`:I`<div class="screen ${i}">${o}</div>`}var rn=(e,t,{header:n}={})=>z({variant:n?``:`screen--tab`,header:n,body:t,nav:cn(e)});function B({back:e,backAction:t,step:n,total:r}={}){return I`
    <header class="screen__header">
      ${e||t?I`<button type="button" class="icon-btn" data-action="${t??`back`}"${en(`data-fallback`,e)} aria-label="${R(`common.back`)}">
            ${L(`chevronLeft`)}
          </button>`:I`<span class="topbar__spacer"></span>`}
      ${n?I`<div class="progress">
            <span class="visually-hidden">${R(`common.stepOf`,{step:n,total:r})}</span>
            ${Array.from({length:r},(e,t)=>I`<span class="progress__seg ${t<n?`is-done`:``}" aria-hidden="true"></span>`)}
          </div>`:I`<span class="progress"></span>`}
      <span class="topbar__spacer"></span>
    </header>`}var an=[{key:`today`,path:`/today`,icon:`home`},{key:`calendar`,path:`/calendar`,icon:`calendar`},{key:`insights`,path:`/insights`,icon:`chart`},{key:`treatment`,path:`/treatment`,icon:`pill`}],on=(e,t)=>I`
  <a class="tabbar__item" href="#${e.path}" data-replace${e.key===t?Vt(` aria-current="page"`):``}>
    <span class="tabbar__icon">${L(e.icon)}</span>
    ${R(`nav.${e.key}`)}
  </a>`;function sn(){let e=ht();return e?I`
      <button type="button" class="tabbar__fab tabbar__fab--live" data-action="stopEpisode" data-id="${e.id}">
        <span class="tabbar__fab-circle" aria-hidden="true">${L(`stop`,{size:24,strokeWidth:2.5})}</span>
        <span class="tabbar__fab-label">${R(`nav.stopEpisode`)}</span>
      </button>`:I`
    <button type="button" class="tabbar__fab" data-action="startEpisode">
      <span class="tabbar__fab-circle" aria-hidden="true">${L(`play`,{size:28,strokeWidth:2.5})}</span>
      <span class="tabbar__fab-label">${R(`nav.startEpisode`)}</span>
    </button>`}function cn(e){let[t,n,r,i]=an;return I`
    <nav class="tabbar" aria-label="${R(`nav.label`)}">
      ${on(t,e)}${on(n,e)}${sn()}${on(r,e)}${on(i,e)}
    </nav>`}var ln=()=>I`<a href="#/profile" class="icon-btn" aria-label="${R(`nav.profile`)}">${L(`user`)}</a>`,un=e=>I`
  <header class="tab-title">
    <h1 class="screen-title" tabindex="-1">${e}</h1>
    ${ln()}
  </header>`;function V({label:e,variant:t=`primary`,action:n,type:r=`button`,iconName:i,block:a=!1,compact:o=!1,disabled:s=!1,data:c,id:l}){return I`<button type="${r}" class="${[`btn`,`btn--${t}`,a&&`btn--block`,o&&`btn--compact`].filter(Boolean).join(` `)}"${en(`id`,l)}${en(`data-action`,n)}${nn(c)}${tn(`disabled`,s)}>
    ${i?L(i,{size:20}):``}<span>${e}</span>
  </button>`}function dn({name:e,type:t=`radio`,options:n,selected:r,legend:i}){let a=new Set([].concat(r??[]));return I`
    <fieldset class="options">
      ${i?I`<legend class="visually-hidden">${i}</legend>`:``}
      ${n.map(n=>I`
          <label class="option option--${t}">
            <input type="${t}" name="${e}" value="${n.value}" id="${e}-${n.value}"${tn(`checked`,a.has(n.value))} />
            <span class="option__control">${L(`check`,{size:16,strokeWidth:3})}</span>
            <span class="option__label">${n.label}</span>
          </label>`)}
    </fieldset>`}function fn({name:e,options:t,selected:n,legend:r}){return I`
    <fieldset class="segmented">
      ${r?I`<legend class="visually-hidden">${r}</legend>`:``}
      ${t.map(t=>I`
          <label class="segmented__item">
            <input type="radio" name="${e}" value="${t.value}" id="${e}-${t.value}"${tn(`checked`,t.value===n)} />
            <span>${t.label}</span>
          </label>`)}
    </fieldset>`}function H({label:e,name:t,type:n=`text`,value:r=``,placeholder:i,hint:a,optional:o=!1,required:s=!1,multiline:c=!1,autocomplete:l=`off`,maxlength:u=120}){let d=`f-${t}`,f=[a&&`${d}-hint`,`${d}-error`].filter(Boolean).join(` `),p=c?I`<textarea class="field__input" id="${d}" name="${t}"${en(`placeholder`,i)} maxlength="1000" aria-describedby="${f}">${r}</textarea>`:I`<input class="field__input" id="${d}" name="${t}" type="${n}" value="${r}"${en(`placeholder`,i)}${en(`autocomplete`,l)}${n===`text`?en(`maxlength`,u):``}${tn(`required`,s)} aria-describedby="${f}" />`;return I`
    <div class="field">
      <label class="field__label" for="${d}">
        ${e}${o?I` <span class="field__optional">(${R(`common.optional`)})</span>`:``}
      </label>
      ${p}
      ${a?I`<p class="field__hint" id="${d}-hint">${a}</p>`:``}
      <p class="field__error" id="${d}-error" hidden></p>
    </div>`}function pn(e,t,n){let r=e.querySelector(`#f-${t}`),i=e.querySelector(`#f-${t}-error`);i&&(i.textContent=n,i.hidden=!1),r?.setAttribute(`aria-invalid`,`true`),r?.focus()}function mn(e){if(e?.getAttribute?.(`aria-invalid`)!==`true`)return;e.removeAttribute(`aria-invalid`);let t=document.getElementById(`${e.id}-error`);t&&(t.hidden=!0)}function hn({name:e,label:t,hint:n,checked:r,iconName:i}){return I`
    <label class="list__row list__row--switch" for="f-${e}">
      ${i?L(i):``}
      <span class="list__text">
        <span class="list__label">${t}</span>
        ${n?I`<span class="list__hint" id="f-${e}-hint">${n}</span>`:``}
      </span>
      <input class="switch" type="checkbox" role="switch" id="f-${e}" name="${e}"${tn(`checked`,r)}${n?I` aria-describedby="f-${e}-hint"`:``} />
    </label>`}var gn=(e,{live:t=!1,neutral:n=!1}={})=>I`<span class="chip ${t?`chip--live`:``} ${n?`chip--neutral`:``}">${e}</span>`,_n=(e,{large:t=!1}={})=>I`<span class="icon-badge ${t?`icon-badge--lg`:``}">${L(e,{size:t?34:22})}</span>`;function vn(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function yn(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var bn={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},xn={duration:.5,overwrite:!1,delay:0},Sn,Cn,U,wn=1e8,W=1/wn,Tn=Math.PI*2,En=Tn/4,Dn=0,On=Math.sqrt,kn=Math.cos,An=Math.sin,jn=function(e){return typeof e==`string`},G=function(e){return typeof e==`function`},Mn=function(e){return typeof e==`number`},Nn=function(e){return e===void 0},Pn=function(e){return typeof e==`object`},Fn=function(e){return e!==!1},In=function(){return typeof window<`u`},Ln=function(e){return G(e)||jn(e)},Rn=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},zn=Array.isArray,Bn=/random\([^)]+\)/g,Vn=/,\s*/g,Hn=/(?:-?\.?\d|\.)+/gi,Un=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wn=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gn=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Kn=/[+-]=-?[.\d]+/,qn=/[^,'"\[\]\s]+/gi,Jn=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,K,Yn,Xn,Zn,Qn={},$n={},er,tr=function(e){return($n=jr(e,Qn))&&Ja},nr=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},rr=function(e,t){return!t&&console.warn(e)},ir=function(e,t){return e&&(Qn[e]=t)&&$n&&($n[e]=t)||Qn},ar=function(){return 0},or={suppressEvents:!0,isStart:!0,kill:!1},sr={suppressEvents:!0,kill:!1},cr={suppressEvents:!0},lr={},ur=[],dr={},fr,pr={},mr={},hr=30,gr=[],_r=``,vr=function(e){var t=e[0],n,r;if(Pn(t)||G(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=gr.length;r--&&!gr[r].targetTest(t););n=gr[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ia(e[r],n)))||e.splice(r,1);return e},yr=function(e){return e._gsap||vr(mi(e))[0]._gsap},br=function(e,t,n){return(n=e[t])&&G(n)?e[t]():Nn(n)&&e.getAttribute&&e.getAttribute(t)||n},xr=function(e,t){return(e=e.split(`,`)).forEach(t)||e},q=function(e){return Math.round(e*1e5)/1e5||0},J=function(e){return Math.round(e*1e7)/1e7||0},Sr=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Cr=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},wr=function(){var e=ur.length,t=ur.slice(0),n,r;for(dr={},ur.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Tr=function(e){return!!(e._initted||e._startAt||e.add)},Er=function(e,t,n,r){ur.length&&!Cn&&wr(),e.render(t,n,r||!!(Cn&&t<0&&Tr(e))),ur.length&&!Cn&&wr()},Dr=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(qn).length<2?t:jn(e)?e.trim():e},Or=function(e){return e},kr=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ar=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},jr=function(e,t){for(var n in t)e[n]=t[n];return e},Mr=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Pn(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Nr=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Pr=function(e){var t=e.parent||K,n=e.keyframes?Ar(zn(e.keyframes)):kr;if(Fn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Fr=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Ir=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Lr=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Rr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},zr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Br=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Vr=function(e,t,n,r){return e._startAt&&(Cn?e._startAt.revert(sr):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Hr=function e(t){return!t||t._ts&&e(t.parent)},Ur=function(e){return e._repeat?Wr(e._tTime,e=e.duration()+e._rDelay)*e:0},Wr=function(e,t){var n=Math.floor(e=J(e/t));return e&&n===e?n-1:n},Gr=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Kr=function(e){return e._end=J(e._start+(e._tDur/Math.abs(e._ts||e._rts||W)||0))},qr=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=J(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Kr(e),n._dirty||zr(n,e)),e},Jr=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Gr(e.rawTime(),t),(!t._dur||ci(0,t.totalDuration(),n)-t._tTime>W)&&t.render(n,!0)),zr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-W}},Yr=function(e,t,n,r){return t.parent&&Rr(t),t._start=J((Mn(n)?n:n||e!==K?ai(e,n,t):e._time)+t._delay),t._end=J(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ir(e,t,`_first`,`_last`,e._sort?`_start`:0),$r(t)||(e._recent=t),r||Jr(e,t),e._ts<0&&qr(e,e._tTime),e},Xr=function(e,t){return(Qn.ScrollTrigger||nr(`scrollTrigger`,t))&&Qn.ScrollTrigger.create(t,e)},Zr=function(e,t,n,r,i){if(pa(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!Cn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&fr!==Gi.frame)return ur.push(e),e._lazy=[i,r],1},Qr=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},$r=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},ei=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Qr(e)&&(e._initted||!$r(e))||(e._ts<0||e._dp._ts<0)&&!$r(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=ci(0,e._tDur,t),l=Wr(s,o),e._yoyo&&l&1&&(a=1-a),l!==Wr(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||Cn||r||e._zTime===W||!t&&e._zTime){if(!e._initted&&Zr(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?W:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Vr(e,t,n,!0),e._onUpdate&&!n&&ji(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&ji(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Rr(e,1),!n&&!Cn&&(ji(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},ti=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},ni=function(e,t,n,r){var i=e._repeat,a=J(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:J(a*(i+1)+e._rDelay*i):a,o>0&&!r&&qr(e,e._tTime=e._tDur*o),e.parent&&Kr(e),n||zr(e.parent,e),e},ri=function(e){return e instanceof oa?zr(e):ni(e,e._dur)},ii={_start:0,endTime:ar,totalDuration:ar},ai=function e(t,n,r){var i=t.labels,a=t._recent||ii,o=t.duration()>=wn?a.endTime(!1):t._dur,s,c,l;return jn(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(zn(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},oi=function(e,t,n){var r=Mn(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Fn(s.vars.inherit)&&s.parent;a.immediateRender=Fn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new ba(t[0],a,t[i+1])},si=function(e,t){return e||e===0?t(e):t},ci=function(e,t,n){return n<e?e:n>t?t:n},li=function(e,t){return!jn(e)||!(t=Jn.exec(e))?``:t[1]},ui=function(e,t,n){return si(n,function(n){return ci(e,t,n)})},di=[].slice,fi=function(e,t){return e&&Pn(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Pn(e[0]))&&!e.nodeType&&e!==Yn},pi=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return jn(e)&&!t||fi(e,1)?(r=n).push.apply(r,mi(e)):n.push(e)})||n},mi=function(e,t,n){return U&&!t&&U.selector?U.selector(e):jn(e)&&!n&&(Xn||!Ki())?di.call((t||Zn).querySelectorAll(e),0):zn(e)?pi(e,n):fi(e)?di.call(e,0):e?[e]:[]},hi=function(e){return e=mi(e)[0]||rr(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return mi(t,n.querySelectorAll?n:n===e?rr(`Invalid scope`)||Zn.createElement(`div`):e)}},gi=function(e){return e.sort(function(){return .5-Math.random()})},_i=function(e){if(G(e))return e;var t=Pn(e)?e:{each:e},n=$i(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return jn(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,wn])[1],!S){for(b=-wn;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===wn?0:s?f*u/S-.5:r/S|0,b=0,x=wn,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):On(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&gi(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=li(t.amount||t.each)||0,n=n&&f<0?Qi(n):n}return f=(p[e]-p.min)/p.max||0,J(p.b+(n?n(f):f)*p.v)+p.u}},vi=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=J(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Mn(n)?0:li(n))}},yi=function(e,t){var n=zn(e),r,i;return!n&&Pn(e)&&(r=n=e.radius||wn,e.values?(e=mi(e.values),(i=!Mn(e[0]))&&(r*=r)):e=vi(e.increment)),si(t,n?G(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=wn,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Mn(t)?s:s+li(t)}:vi(e))},bi=function(e,t,n,r){return si(zn(e)?!t:n===!0?!!(n=0):!r,function(){return zn(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},xi=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Si=function(e,t){return function(n){return e(parseFloat(n))+(t||li(n))}},Ci=function(e,t,n){return Oi(e,t,0,1,n)},wi=function(e,t,n){return si(n,function(n){return e[~~t(n)]})},Ti=function e(t,n,r){var i=n-t;return zn(t)?wi(t,e(0,t.length),n):si(r,function(e){return(i+(e-t)%i)%i+t})},Ei=function e(t,n,r){var i=n-t,a=i*2;return zn(t)?wi(t,e(0,t.length-1),n):si(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Di=function(e){return e.replace(Bn,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Vn);return bi(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Oi=function(e,t,n,r,i){var a=t-e,o=r-n;return si(i,function(t){return n+((t-e)/a*o||0)})},ki=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=jn(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(zn(t)&&!zn(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=jr(zn(t)?[]:{},t));if(!u){for(c in n)ca.call(s,t,c,`get`,n[c]);a=function(e){return ka(e,s)||(o?t.p:t)}}}return si(r,a)},Ai=function(e,t,n){var r=e.labels,i=wn,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},ji=function(e,t,n){var r=e.vars,i=r[t],a=U,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&ur.length&&wr(),o&&(U=o),l=s?i.apply(c,s):i.call(c),U=a,l},Mi=function(e){return Rr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Cn),e.progress()<1&&ji(e,`onInterrupt`),e},Ni,Pi=[],Fi=function(e){if(e){if(e=!e.name&&e.default||e,In()||e.headless){var t=e.name,n=G(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ar,render:ka,add:ca,kill:ja,modifier:Aa,rawVars:0},a={targetTest:0,get:0,getSetter:Ta,aliases:{},register:0};if(Ki(),e!==r){if(pr[t])return;kr(r,kr(Nr(e,i),a)),jr(r.prototype,jr(i,Nr(e,a))),pr[r.prop=t]=r,e.targetTest&&(gr.push(r),lr[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}ir(t,r),e.register&&e.register(Ja,r,Pa)}else Pi.push(e)}},Y=255,Ii={aqua:[0,Y,Y],lime:[0,Y,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Y],navy:[0,0,128],white:[Y,Y,Y],olive:[128,128,0],yellow:[Y,Y,0],orange:[Y,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Y,0,0],pink:[Y,192,203],cyan:[0,Y,Y],transparent:[Y,Y,Y,0]},Li=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Y+.5|0},Ri=function(e,t,n){var r=e?Mn(e)?[e>>16,e>>8&Y,e&Y]:0:Ii.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Ii[e])r=Ii[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Y,r&Y,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Y,e&Y]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Hn),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Li(s+1/3,i,a),r[1]=Li(s,i,a),r[2]=Li(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Un),n&&r.length<4&&(r[3]=1),r}else r=e.match(Hn)||Ii.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Y,a=r[1]/Y,o=r[2]/Y,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},zi=function(e){var t=[],n=[],r=-1;return e.split(Vi).forEach(function(e){var i=e.match(Wn)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Bi=function(e,t,n){var r=``,i=(e+r).match(Vi),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Ri(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=zi(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Vi,`1`).split(Wn),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Vi),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Vi=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Ii)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Hi=/hsl[a]?\(/,Ui=function(e){var t=e.join(` `),n;if(Vi.lastIndex=0,Vi.test(t))return n=Hi.test(t),e[1]=Bi(e[1],n),e[0]=Bi(e[0],n,zi(e[1])),!0},Wi,Gi=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?4:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){er&&(!Xn&&In()&&(Yn=Xn=window,Zn=Yn.document||{},Qn.gsap=Ja,(Yn.gsapVersions||(Yn.gsapVersions=[])).push(Ja.version),tr($n||Yn.GreenSockGlobals||!Yn.gsap&&Yn||{}),Pi.forEach(Fi)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Wi=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Wi=0,l=ar},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Ki(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Ki=function(){return!Wi&&Gi.wake()},X={},qi=/^[\d.\-M][\d.\-,\s]/,Ji=/["']/g,Yi=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Ji,``).trim():+c,r=s.substr(o+1).trim();return t},Xi=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Zi=function(e){var t=(e+``).split(`(`),n=X[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Yi(t[1])]:Xi(e).split(`,`).map(Dr)):X._CE&&qi.test(e)?X._CE(``,e):n},Qi=function(e){return function(t){return 1-e(1-t)}},$i=function(e,t){return e&&(G(e)?e:X[e]||Zi(e))||t},ea=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return xr(e,function(e){for(var t in X[e]=Qn[e]=i,X[a=e.toLowerCase()]=n,i)X[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=X[e+`.`+t]=i[t]}),i},ta=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},na=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Tn*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*An((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:ta(s);return a=Tn/a,c.config=function(n,r){return e(t,n,r)},c},ra=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:ta(r);return i.config=function(n){return e(t,n)},i};xr(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;ea(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),X.Linear.easeNone=X.none=X.Linear.easeIn,ea(`Elastic`,na(`in`),na(`out`),na()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};ea(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),ea(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),ea(`Circ`,function(e){return-(On(1-e*e)-1)}),ea(`Sine`,function(e){return e===1?1:-kn(e*En)+1}),ea(`Back`,ra(`in`),ra(`out`),ra()),X.SteppedEase=X.steps=Qn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-W;return function(e){return((r*ci(0,a,e)|0)+i)*n}}},xn.ease=X[`quad.out`],xr(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return _r+=e+`,`+e+`Params,`});var ia=function(e,t){this.id=Dn++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:br,this.set=t?t.getSetter:Ta},aa=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ni(this,+e.duration,1,1),this.data=e.data,U&&(this._ctx=U,U.data.push(this)),Wi||Gi.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,ni(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Ki(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(qr(this,e),!n._dp||n.parent||Jr(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Yr(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===W||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Er(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Ur(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Ur(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Wr(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-W?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Gr(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-W?0:this._rts,this.totalTime(ci(-Math.abs(this._delay),this.totalDuration(),n),t!==!1),Kr(this),Br(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ki(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==W&&(this._tTime-=W)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=J(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Yr(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Fn(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Gr(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=cr);var t=Cn;return Cn=e,Tr(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),Cn=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,ri(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,ri(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(ai(this,e),Fn(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Fn(t)),this._dur||(this._zTime=-W),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-W:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-W,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-W)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=G(e)?e:Or,a=function(){var e=t.then;t.then=null,n&&n(),G(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Mi(this)},e}();kr(aa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-W,_prom:0,_ps:!1,_rts:1});var oa=function(e){yn(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Fn(t.sortChildren),K&&Yr(t.parent||K,vn(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Xr(vn(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return oi(0,arguments,this),this},n.from=function(e,t,n){return oi(1,arguments,this),this},n.fromTo=function(e,t,n,r){return oi(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Pr(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new ba(e,t,ai(this,n),1),this},n.call=function(e,t,n){return Yr(this,ba.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new ba(e,n,ai(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Pr(n).immediateRender=Fn(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Pr(r).immediateRender=Fn(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:J(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==K&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=J(o%f),o===i?(d=this._repeat,c=a):(_=J(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Wr(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:J(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&ji(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=ti(this,J(r),J(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(ji(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-W);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||Cn&&Tr(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-W:W);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-W)._zTime=c>=r?1:-1,this._ts))return this._start=g,Kr(this),this.render(e,t,n);this._onUpdate&&!t&&ji(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Rr(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(ji(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Mn(t)||(t=ai(this,t,e)),!(e instanceof aa)){if(zn(e))return e.forEach(function(e){return n.add(e,t)}),this;if(jn(e))return this.addLabel(e,t);if(G(e))e=ba.delayedCall(0,e);else return this}return this===e?this:Yr(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-wn);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof ba?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return jn(e)?this.removeLabel(e):G(e)?this.killTweensOf(e):(e.parent===this&&Lr(this,e),e===this._recent&&(this._recent=this._last),zr(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=J(Gi.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=ai(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=ba.delayedCall(0,t||ar,n);return r.data=`isPause`,this._hasPause=1,Yr(this,r,ai(this,e))},n.removePause=function(e){var t=this._first;for(e=ai(this,e);t;)t._start===e&&t.data===`isPause`&&Rr(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)da!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=mi(e),i=this._first,a=Mn(t),o;i;)i instanceof ba?Cr(i._targets,r)&&(a?(!da||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=ai(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=ba.to(n,kr({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||W,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&ni(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,kr({startAt:{time:ai(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Ai(this,ai(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Ai(this,ai(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+W)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=J(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return zr(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),zr(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=wn,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Yr(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=J(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;ni(n,n===K&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(K._ts&&(Er(K,Gr(e,K)),fr=Gi.frame),Gi.frame>=hr){hr+=bn.autoSleep||120;var t=K._first;if((!t||!t._ts)&&bn.autoSleep&&Gi._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Gi.sleep()}}},t}(aa);kr(oa.prototype,{_lock:0,_hasPause:0,_forcing:0});var sa=function(e,t,n,r,i,a,o){var s=new Pa(this._pt,e,t,0,1,Oa,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Di(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(Gn)||[];u=Gn.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Sr(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=Gn.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Kn.test(r)||g)&&(s.e=0),this._pt=s,s},ca=function(e,t,n,r,i,a,o,s,c,l){G(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?G(u)?c?e[t.indexOf(`set`)||!G(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=G(u)?c?Ca:Sa:xa,p;if(jn(r)&&(~r.indexOf(`random(`)&&(r=Di(r)),r.charAt(1)===`=`&&(p=Sr(d,r)+(li(d)||0),(p||p===0)&&(r=p))),!l||d!==r||fa)return!isNaN(d*r)&&r!==``?(p=new Pa(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Da:Ea,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&nr(t,r),sa.call(this,e,t,d,r,f,s||bn.stringFilter,c))},la=function(e,t,n,r,i){if(G(e)&&(e=_a(e,i,t,n,r)),!Pn(e)||e.style&&e.nodeType||zn(e)||Rn(e))return jn(e)?_a(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=_a(e[o],i,t,n,r);return a},ua=function(e,t,n,r,i,a){var o,s,c,l;if(pr[e]&&(o=new pr[e]).init(i,o.rawVars?t[e]:la(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Pa(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Ni))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},da,fa,pa=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!Sn,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,ee,te,ne;if(b&&(!f||!a)&&(a=`none`),t._ease=$i(a,xn.ease),t._rEase=x&&($i(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?yr(g[0]).harness:0,te=k&&i[k.prop],S=Nr(i,lr),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?sr:or),h._lazy=0),o){if(Rr(t._startAt=ba.set(g,kr({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Fn(c),startAt:null,delay:0,onUpdate:l&&function(){return ji(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Cn||!s&&!p)&&t._startAt.revert(sr),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=kr({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Fn(c),immediateRender:s,stagger:0,parent:_},S),te&&(w[k.prop]=te),Rr(t._startAt=ba.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Cn?t._startAt.revert(sr):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,W,W);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Fn(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||vr(g)[C]._gsap,t._ptLookup[C]=j={},dr[O.id]&&ur.length&&wr(),ee=v===g?C:v.indexOf(E),k&&(A=new k).init(E,te||S,t,ee,v)!==!1&&(t._pt=T=new Pa(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||te)for(w in S)pr[w]&&(A=ua(w,S,t,ee,E,v))?A.priority&&(D=1):j[w]=T=ca.call(t,E,w,`get`,S[w],ee,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(da=t,K.killTweensOf(E,j,t.globalTime(n)),ne=!t.parent,da=0),t._pt&&c&&(dr[O.id]=1)}D&&Na(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ne,f&&n<=0&&b.render(wn,!0,!0)},ma=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return fa=1,e.vars[t]=`+=0`,pa(e,o),fa=0,s?rr(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=q(n)+li(u.e)),u.b&&(u.b=l.s+li(u.b))},ha=function(e,t){var n=e[0]?yr(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=jr({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},ga=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(zn(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},_a=function(e,t,n,r,i){return G(e)?e.call(t,n,r,i):jn(e)&&~e.indexOf(`random(`)?Di(e):e},va=_r+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,ya={};xr(va+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return ya[e]=1});var ba=function(e){yn(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Pr(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||K,g=(zn(t)||Rn(t)?Mn(t[0]):`length`in n)?[t]:mi(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?vr(g):rr(`GSAP target `+t+` not found. https://gsap.com`,!bn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Ln(s)||Ln(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new oa({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=vn(a),_._start=0,u||Ln(s)||Ln(c)){if(b=g.length,C=u&&_i(u),Pn(u))for(x in u)~va.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Nr(n,ya),y.stagger=0,T&&(y.easeReverse=T),w&&jr(y,w),S=g[v],y.duration=+_a(s,vn(a),v,S,g),y.delay=(+_a(c,vn(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=X.none;_.duration()?s=c=0:a.timeline=0}else if(f){Pr(kr(_.vars.defaults,{ease:`none`})),_._ease=$i(f.ease||n.ease||`none`);var E=0,D,O,k;if(zn(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||ga(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!Sn&&(da=vn(a),K.killTweensOf(g),da=0),Yr(h,vn(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===J(h._time)&&Fn(l)&&Hr(vn(a))&&h.data!==`nested`)&&(a._tTime=-W,a.render(Math.max(0,-c)||0)),m&&Xr(vn(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-W&&!o?i:e<W?0:e,c,l,u,d,f,p,m,h;if(!a)ei(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=J(s%d),s===i?(u=this._repeat,c=a):(f=J(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Wr(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(J(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Zr(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(ji(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Vr(this,e,t,n),ji(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&ji(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&Vr(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Rr(this,1),!t&&(!o||r)&&(s||r||p)&&(ji(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Wi||Gi.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||pa(this,a),o=this._ease(a/this._dur),ma(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(qr(this,0),this.parent||Ir(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Mi(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Cn),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,da&&da.vars.overwrite!==!0)._first||Mi(this),this.parent&&n!==this.timeline.totalDuration()&&ni(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?mi(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Fr(r,i))return t===`all`&&(this._pt=0),Mi(this);for(s=this._op=this._op||[],t!==`all`&&(jn(t)&&(d={},xr(t,function(e){return d[e]=1}),t=d),t=ha(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&Lr(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Mi(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return oi(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return oi(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return K.killTweensOf(e,t,n)},t}(aa);kr(ba.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),xr(`staggerTo,staggerFrom,staggerFromTo`,function(e){ba[e]=function(){var t=new oa,n=di.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var xa=function(e,t,n){return e[t]=n},Sa=function(e,t,n){return e[t](n)},Ca=function(e,t,n,r){return e[t](r.fp,n)},wa=function(e,t,n){return e.setAttribute(t,n)},Ta=function(e,t){return G(e[t])?Sa:Nn(e[t])&&e.setAttribute?wa:xa},Ea=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Da=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Oa=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},ka=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Aa=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},ja=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Lr(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Ma=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Na=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Pa=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Ea,this.d=o||this,this.set=s||xa,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Ma,this.m=e,this.mt=n,this.tween=t},e}();xr(_r+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return lr[e]=1}),Qn.TweenMax=Qn.TweenLite=ba,Qn.TimelineLite=Qn.TimelineMax=oa,K=new oa({sortChildren:!1,defaults:xn,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),bn.stringFilter=Ui;var Fa=[],Ia={},La=[],Ra=0,za=0,Ba=function(e){return(Ia[e]||La).map(function(e){return e()})},Va=function(){var e=Date.now(),t=[];e-Ra>2&&(Ba(`matchMediaInit`),Fa.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Yn.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Ba(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ra=e,Ba(`matchMedia`))},Ha=function(){function e(e,t){this.selector=t&&hi(t),this.data=[],this._r=[],this.isReverted=!1,this.id=za++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){G(e)&&(n=t,t=e,e=G);var r=this,i=function(){var e=U,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=hi(n)),U=r,a=t.apply(r,arguments),G(a)&&r._r.push(a),U=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===G?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=U;U=null,e(this),U=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof ba&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof oa?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof ba)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t)for(var r=Fa.length;r--;)Fa[r].id===this.id&&Fa.splice(r,1)},t.revert=function(e){this.kill(e||{})},e}(),Ua=function(){function e(e){this.contexts=[],this.scope=e,U&&U.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Pn(e)||(e={matches:e});var r=new Ha(0,n||this.scope),i=r.conditions={},a,o,s;for(o in U&&!r.selector&&(r.selector=U.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Yn.matchMedia(e[o]),a&&(Fa.indexOf(r)<0&&Fa.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Va):a.addEventListener(`change`,Va)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Wa={registerPlugin:function(){[...arguments].forEach(function(e){return Fi(e)})},timeline:function(e){return new oa(e)},getTweensOf:function(e,t){return K.getTweensOf(e,t)},getProperty:function(e,t,n,r){jn(e)&&(e=mi(e)[0]);var i=yr(e||{}).get,a=n?Or:Dr;return n===`native`&&(n=``),e&&(t?a((pr[t]&&pr[t].get||i)(e,t,n,r)):function(t,n,r){return a((pr[t]&&pr[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=mi(e),e.length>1){var r=e.map(function(e){return Ja.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=pr[t],o=yr(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Ni._pt=0,r.init(e,n?t+n:t,Ni,0,[e]),r.render(1,r),Ni._pt&&ka(1,Ni)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Ja.to(e,kr((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return K.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=$i(e.ease,xn.ease)),Mr(xn,e||{})},config:function(e){return Mr(bn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!pr[e]&&!Qn[e]&&rr(t+` effect requires `+e+` plugin.`)}),mr[t]=function(e,t,r){return n(mi(e),kr(t||{},i),r)},a&&(oa.prototype[t]=function(e,n,r){return this.add(mr[t](e,Pn(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){X[e]=$i(t)},parseEase:function(e,t){return arguments.length?$i(e,t):X},getById:function(e){return K.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new oa(e),r,i;for(n.smoothChildTiming=Fn(e.smoothChildTiming),K.remove(n),n._dp=0,n._time=n._tTime=K._time,r=K._first;r;)i=r._next,(t||!(!r._dur&&r instanceof ba&&r.vars.onComplete===r._targets[0]))&&Yr(n,r,r._start-r._delay),r=i;return Yr(K,n,0),n},context:function(e,t){return e?new Ha(e,t):U},matchMedia:function(e){return new Ua(e)},matchMediaRefresh:function(){return Fa.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Va()},addEventListener:function(e,t){var n=Ia[e]||(Ia[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ia[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Ti,wrapYoyo:Ei,distribute:_i,random:bi,snap:yi,normalize:Ci,getUnit:li,clamp:ui,splitColor:Ri,toArray:mi,selector:hi,mapRange:Oi,pipe:xi,unitize:Si,interpolate:ki,shuffle:gi},install:tr,effects:mr,ticker:Gi,updateRoot:oa.updateRoot,plugins:pr,globalTimeline:K,core:{PropTween:Pa,globals:ir,Tween:ba,Timeline:oa,Animation:aa,getCache:yr,_removeLinkedListItem:Lr,reverting:function(){return Cn},context:function(e){return e&&U&&(U.data.push(e),e._ctx=U),U},suppressOverwrites:function(e){return Sn=e}}};xr(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Wa[e]=ba[e]}),Gi.add(oa.updateRoot),Ni=Wa.to({},{duration:0});var Ga=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Ka=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Ga(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},qa=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(jn(n)&&(r={},xr(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Ka(e,n)}}}},Ja=Wa.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Cn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},qa(`roundProps`,vi),qa(`modifiers`),qa(`snap`,yi))||Wa;ba.version=oa.version=Ja.version=`3.15.0`,er=1,In()&&Ki(),X.Power0,X.Power1,X.Power2,X.Power3,X.Power4,X.Linear,X.Quad,X.Cubic,X.Quart,X.Quint,X.Strong,X.Elastic,X.Back,X.SteppedEase,X.Bounce,X.Sine,X.Expo,X.Circ;var Ya,Xa,Za,Qa,$a,eo,to,no=function(){return typeof window<`u`},ro={},io=180/Math.PI,ao=Math.PI/180,oo=Math.atan2,so=1e8,co=/([A-Z])/g,lo=/(left|right|width|margin|padding|x)/i,uo=/[\s,\(]\S/,fo={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},po=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mo=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ho=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},go=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_o=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},vo=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},yo=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},bo=function(e,t,n){return e.style[t]=n},xo=function(e,t,n){return e.style.setProperty(t,n)},So=function(e,t,n){return e._gsap[t]=n},Co=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},wo=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},To=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Z=`transform`,Eo=Z+`Origin`,Do=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in ro&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=fo[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Ko(i,e)}):this.tfm[t]=o.x?o[t]:Ko(i,t),t===Eo&&(this.tfm.zOrigin=o.zOrigin);else return fo.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Z)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Eo,n,``)),t=Z}(a||n)&&this.props.push(t,n,a[t])},Oo=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},ko=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(co,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=to(),(!i||!i.isStart)&&!n[Z]&&(Oo(n),r.zOrigin&&n[Eo]&&(n[Eo]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Ao=function(e,t){var n={target:e,props:[],revert:ko,save:Do};return e._gsap||Ja.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},jo,Mo=function(e,t){var n=Xa.createElementNS?Xa.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Xa.createElement(e);return n&&n.style?n:Xa.createElement(e)},No=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(co,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Fo(n)||n,1)||``},Po=`O,Moz,ms,Ms,Webkit`.split(`,`),Fo=function(e,t,n){var r=(t||$a).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Po[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Po[i]:``)+e},Io=function(){no()&&window.document&&(Ya=window,Xa=Ya.document,Za=Xa.documentElement,$a=Mo(`div`)||{style:{}},Mo(`div`),Z=Fo(Z),Eo=Z+`Origin`,$a.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,jo=!!Fo(`perspective`),to=Ja.core.reverting,Qa=1)},Lo=function(e){var t=e.ownerSVGElement,n=Mo(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Za.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Za.removeChild(n),i},Ro=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},zo=function(e){var t,n;try{t=e.getBBox()}catch{t=Lo(e),n=1}return t&&(t.width||t.height)||n||(t=Lo(e)),t&&!t.width&&!t.x&&!t.y?{x:+Ro(e,[`x`,`cx`,`x1`])||0,y:+Ro(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Bo=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!zo(e))},Vo=function(e,t){if(t){var n=e.style,r;t in ro&&t!==Eo&&(t=Z),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(co,`-$1`).toLowerCase())):n.removeAttribute(t)}},Ho=function(e,t,n,r,i,a){var o=new Pa(e._pt,t,n,0,1,a?yo:vo);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Uo={deg:1,rad:1,turn:1},Wo={grid:1,flex:1},Go=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=$a.style,c=lo.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Uo[i]||Uo[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Bo(t),(p||o===`%`)&&(ro[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],q(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Xa||!h.appendChild)&&(h=Xa.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Gi.time&&!g.uncache)return q(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Vo(t,n)}else(p||o===`%`)&&!Wo[No(h,`display`)]&&(s.position=No(t,`position`)),h===t&&(s.position=`static`),h.appendChild($a),m=$a[u],h.removeChild($a),s.position=`absolute`;return c&&p&&(g=yr(h),g.time=Gi.time,g.width=h[u]),q(f?m*a/d:m&&a?d/m*a:0)},Ko=function(e,t,n,r){var i;return Qa||Io(),t in fo&&t!==`transform`&&(t=fo[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),ro[t]&&t!==`transform`?(i=is(e,r),i=t===`transformOrigin`?i.svg?i.origin:as(No(e,Eo))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Zo[t]&&Zo[t](e,t,n)||No(e,t)||br(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Go(e,t,i,n)+n:i},qo=function(e,t,n,r){if(!n||n===`none`){var i=Fo(t,e,1),a=i&&No(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=No(e,`borderTopColor`))}var o=new Pa(this._pt,e.style,t,0,1,Oa),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=No(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=No(e,t)||r,m?e.style[t]=m:Vo(e,t)),l=[n,r],Ui(l),n=l[0],r=l[1],d=n.match(Wn)||[],b=r.match(Wn)||[],b.length){for(;u=Wn.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Sr(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Wn.lastIndex-v.length,v||(v=v||bn.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Go(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?yo:vo;return Kn.test(r)&&(o.e=0),this._pt=o,o},Jo={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Yo=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Jo[n]||n,t[1]=Jo[r]||r,t.join(` `)},Xo=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],ro[o]&&(s=1,o=o===`transformOrigin`?Eo:Z),Vo(n,o);s&&(Vo(n,Z),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,is(n,1),a.uncache=1,Oo(r)))}},Zo={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Pa(e._pt,t,n,0,0,Xo);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Qo=[1,0,0,1,0,0],$o={},es=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},ts=function(e){var t=No(e,Z);return es(t)?Qo:t.substr(7).match(Un).map(q)},ns=function(e,t){var n=e._gsap||yr(e),r=e.style,i=ts(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Qo:i):(i===Qo&&!e.offsetParent&&e!==Za&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Za.appendChild(e)),i=ts(e),s?r.display=s:Vo(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Za.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},rs=function(e,t,n,r,i,a){var o=e._gsap,s=i||ns(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Qo&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=zo(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Eo]=`0px 0px`,a&&(Ho(a,o,`xOrigin`,c,y),Ho(a,o,`yOrigin`,l,b),Ho(a,o,`xOffset`,u,o.xOffset),Ho(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},is=function(e,t){var n=e._gsap||new ia(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=No(e,Eo)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,ee,te,ne,re,ie,ae,oe,se,ce;return n.svg=!!(e.getCTM&&Bo(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Z]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Z]===`none`?``:s[Z])),r.scale=r.rotate=r.translate=`none`),S=ns(e,n.svg),n.svg&&(n.uncache?(te=e.getBBox(),c=n.xOrigin-te.x+`px `+(n.yOrigin-te.y)+`px`,ee=``):ee=!t&&e.getAttribute(`data-svg-origin`),rs(e,ee||c,!!ee||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Qo&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?oo(D,E)*io:0,_=O||k?oo(O,k)*io+m:0,_&&(p*=Math.abs(Math.cos(_*ao))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(ce=S[6],oe=S[7],re=S[8],ie=S[9],ae=S[10],se=S[11],l=S[12],u=S[13],d=S[14],C=oo(ce,ae),h=C*io,C&&(w=Math.cos(-C),T=Math.sin(-C),ee=A*w+re*T,te=j*w+ie*T,ne=ce*w+ae*T,re=A*-T+re*w,ie=j*-T+ie*w,ae=ce*-T+ae*w,se=oe*-T+se*w,A=ee,j=te,ce=ne),C=oo(-O,ae),g=C*io,C&&(w=Math.cos(-C),T=Math.sin(-C),ee=E*w-re*T,te=D*w-ie*T,ne=O*w-ae*T,se=k*T+se*w,E=ee,D=te,O=ne),C=oo(D,E),m=C*io,C&&(w=Math.cos(C),T=Math.sin(C),ee=E*w+D*T,te=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=ee,A=te),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=q(Math.sqrt(E*E+D*D+O*O)),p=q(Math.sqrt(j*j+ce*ce)),C=oo(A,j),_=Math.abs(C)>2e-4?C*io:0,y=se?1/(se<0?-se:se):0),n.svg&&(ee=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!es(No(e,Z)),ee&&e.setAttribute(`transform`,ee))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=q(f),n.scaleY=q(p),n.rotation=q(m)+o,n.rotationX=q(h)+o,n.rotationY=q(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Eo]=as(c)),n.xOffset=n.yOffset=0,n.force3D=bn.force3D,n.renderTransform=n.svg?fs:jo?ds:ss,n.uncache=0,n},as=function(e){return(e=e.split(` `))[0]+` `+e[1]},os=function(e,t,n){var r=li(t);return q(parseFloat(t)+parseFloat(Go(e,`x`,n+`px`,r)))+r},ss=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,ds(e,t)},cs=`0deg`,ls=`0px`,us=`) `,ds=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==cs||l!==cs)){var x=parseFloat(l)*ao,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*ao,w=Math.cos(x),a=os(_,a,S*w*-v),o=os(_,o,-Math.sin(x)*-v),s=os(_,s,C*w*-v+v)}h!==ls&&(y+=`perspective(`+h+us),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==ls||o!==ls||s!==ls)&&(y+=s!==ls||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+us),c!==cs&&(y+=`rotate(`+c+us),l!==cs&&(y+=`rotateY(`+l+us),u!==cs&&(y+=`rotateX(`+u+us),(d!==cs||f!==cs)&&(y+=`skew(`+d+`, `+f+us),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+us),_.style[Z]=y||`translate(0, 0)`},fs=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=ao,c*=ao,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=ao,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=q(b),x=q(x),S=q(S),C=q(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Go(f,`x`,a,`px`),y=Go(f,`y`,o,`px`)),(p||m||h||g)&&(v=q(v+p-(p*b+m*S)+h),y=q(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=q(v+r/100*w.width),y=q(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Z]=w)},ps=function(e,t,n,r,i){var a=360,o=jn(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?io:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*so)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*so)%a-~~(s/a)*a)),e._pt=u=new Pa(e._pt,t,n,r,s,mo),u.e=c,u.u=`deg`,e._props.push(n),u},ms=function(e,t){for(var n in t)e[n]=t[n];return e},hs=function(e,t,n){var r=ms({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Z]=t,o=is(n,1),Vo(n,Z),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Z],a[Z]=t,o=is(n,1),a[Z]=c),ro)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=li(c),p=li(l),u=f===p?parseFloat(c):Go(n,s,c,p),d=parseFloat(l),e._pt=new Pa(e._pt,o,s,u,d-u,po),e._pt.u=p||0,e._props.push(s));ms(o,r)};xr(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Zo[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Ko(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var gs={name:`css`,register:Io,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Qa||Io(),this.styles=this.styles||Ao(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(pr[m]&&ua(m,t,n,r,e,i)))){if(f=typeof l,p=Zo[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Di(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Vi.lastIndex=0,Vi.test(c)||(h=li(c),g=li(l),g?h!==g&&(c=Go(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],jn(c)&&~c.indexOf(`random(`)&&(c=Di(c)),li(c+``)||c===`auto`||(c+=bn.units[m]||li(Ko(e,m))||``),(c+``).charAt(1)===`=`&&(c=Ko(e,m))):c=Ko(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in fo&&(m===`autoAlpha`&&(d===1&&Ko(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Ho(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=fo[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in ro,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=No(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=No(e,`perspective`),T?e.style.perspective=T:Vo(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||is(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Pa(this._pt,o,Z,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Pa(this._pt,b,`scaleY`,b.scaleY,(_?Sr(b.scaleY,_+u):u)-b.scaleY||0,po),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Eo,0,o[Eo]),l=Yo(l),b.svg?rs(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Ho(this,b,`zOrigin`,b.zOrigin,g),Ho(this,o,m,as(c),as(l)));continue}else if(m===`svgOrigin`){rs(e,l,1,x,0,this);continue}else if(m in $o){ps(this,b,m,d,_?Sr(d,_+l):l);continue}else if(m===`smoothOrigin`){Ho(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){hs(this,l,e);continue}}else m in o||(m=Fo(m)||m);if(v||(u||u===0)&&(d||d===0)&&!uo.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=li(l)||(m in bn.units?bn.units[m]:h),h!==g&&(d=Go(e,m,c,g)),this._pt=new Pa(this._pt,v?b:o,m,d,(_?Sr(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?_o:po),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=go):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=ho);else if(m in o)qo.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){nr(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Na(this)},render:function(e,t){if(t.tween._time||!to())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ko,aliases:fo,getSetter:function(e,t,n){var r=fo[t];return r&&r.indexOf(`,`)<0&&(t=r),t in ro&&t!==Eo&&(e._gsap.x||Ko(e,`x`))?n&&eo===n?t===`scale`?Co:So:(eo=n||{})&&(t===`scale`?wo:To):e.style&&!Nn(e.style[t])?bo:~t.indexOf(`-`)?xo:Ta(e,t)},core:{_removeProperty:Vo,_getMatrix:ns}};Ja.utils.checkPrefix=Fo,Ja.core.getStyleSaver=Ao,(function(e,t,n,r){var i=xr(e+`,`+t+`,`+n,function(e){ro[e]=1});xr(t,function(e){bn.units[e]=`deg`,$o[e]=1}),fo[i[13]]=e+`,`+t,xr(r,function(e){var t=e.split(`:`);fo[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),xr(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){bn.units[e]=`px`}),Ja.registerPlugin(gs);var _s=Ja.registerPlugin(gs)||Ja;_s.core.Tween,_s.defaults({duration:.32,ease:`power2.out`});var vs=window.matchMedia(`(prefers-reduced-motion: reduce)`),ys=()=>!vs.matches&&!F().reduceMotion;function bs(){document.documentElement.classList.toggle(`reduce-motion`,!ys())}vs.addEventListener(`change`,bs);var xs=[`.language`,`.welcome`,`.step-options`,`.options`,`.med-list`,`.section`,`.tiles`,`.entries`,`.coming`,`.episode-started`,`.profile-section`,`.form-stack`,`.stack`,`.intensity-list`,`.sym-rows`].join(`,`);function Ss(e){let t=[];for(let n of e.children)n.matches(`legend, .visually-hidden`)||(n.matches(xs)?t.push(...Ss(n)):t.push(n));return t}var Cs=0,ws=null;function Ts(e){let t=e.querySelector(`.screen`);if(!t)return;let n=t.querySelectorAll(`.progress__seg.is-done`),r=t.querySelector(`.tabbar__item[aria-current]`),i=Cs,a=ws;if(Cs=n.length,ws=r?.getAttribute(`href`)??null,!ys())return;let o=t.querySelector(`.screen__body`),s=o?Ss(o):[];_s.from(s,{opacity:0,y:10,duration:.4,stagger:Math.min(.05,.4/Math.max(s.length,1)),clearProps:`transform,opacity`});let c=t.querySelectorAll(`.screen__footer > *`);c.length&&_s.from(c,{opacity:0,delay:.12,stagger:.05,clearProps:`opacity`}),n.length>i&&_s.from([...n].slice(i),{scaleX:0,transformOrigin:`left center`,duration:.45,ease:`power2.inOut`,clearProps:`transform`}),r&&a!==ws&&_s.from(r.querySelector(`.tabbar__icon`),{scaleX:.5,autoAlpha:0,duration:.28,clearProps:`all`});let l=t.querySelector(`.episode-started .icon-badge`);l&&_s.from(l,{scale:.7,duration:.5,ease:`back.out(1.4)`,clearProps:`transform`})}function Es(e){if(!ys()||!e.checked)return;let t=e.closest(`.option`)?.querySelector(`.option__control`);t&&_s.fromTo(t,{scale:.75},{scale:1,duration:.3,ease:`back.out(2)`,clearProps:`transform`})}function Ds(e){ys()&&e&&_s.from(e,{autoAlpha:0,y:-6,duration:.3,clearProps:`transform,opacity,visibility`})}function Os(e){return!ys()||!e?Promise.resolve():new Promise(t=>{_s.to(e,{autoAlpha:0,scale:.98,duration:.22,ease:`power1.in`,onComplete:t})})}function ks(e){ys()&&_s.from(e,{autoAlpha:0,y:12,duration:.28,clearProps:`transform,opacity,visibility`})}function As(e,t){if(!ys())return t();_s.to(e,{autoAlpha:0,y:8,duration:.2,ease:`power1.in`,onComplete:t})}function js(e){ys()&&_s.fromTo(e,{opacity:0,y:8,scale:.97},{opacity:1,y:0,scale:1,duration:.25,clearProps:`transform,opacity`})}function Q(e,{actionLabel:t,onAction:n,duration:r}={}){let i=document.getElementById(`toast-region`),a=document.createElement(`div`);a.className=`toast`;let o=document.createElement(`span`);o.textContent=e,a.append(o);let s=setTimeout(c,r??(t?6e3:3500));function c(){clearTimeout(s),As(a,()=>a.remove())}if(t){let e=document.createElement(`button`);e.type=`button`,e.className=`toast__action`,e.textContent=t,e.addEventListener(`click`,()=>{c(),n?.()}),a.append(e)}i.replaceChildren(a),ks(a)}function Ms({title:e,text:t,closeLabel:n=R(`common.close`)}){let r=document.getElementById(`dialog`);return r.setAttribute(`aria-labelledby`,`dialog-title`),r.innerHTML=String(I`
    <h2 class="dialog__title" id="dialog-title">${e}</h2>
    ${t?I`<p class="dialog__text">${t}</p>`:``}
    <form method="dialog" class="dialog__actions">
      <button class="btn btn--primary btn--block" value="close" autofocus>${n}</button>
    </form>`),new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};r.querySelector(`form`).addEventListener(`submit`,n),r.addEventListener(`close`,n,{once:!0}),r.showModal(),js(r)})}function Ns({title:e,text:t,confirmLabel:n,cancelLabel:r=R(`common.cancel`)}){let i=document.getElementById(`dialog`);return i.setAttribute(`aria-labelledby`,`dialog-title`),i.innerHTML=String(I`
    <h2 class="dialog__title" id="dialog-title">${e}</h2>
    ${t?I`<p class="dialog__text">${t}</p>`:``}
    <form method="dialog" class="dialog__actions">
      <button class="btn btn--primary btn--block" value="confirm">${n}</button>
      <button class="btn btn--ghost btn--block" value="cancel" autofocus>${r}</button>
    </form>`),new Promise(e=>{let t=!1,n=n=>{t||(t=!0,e(n))};i.returnValue=``,i.querySelector(`form`).addEventListener(`submit`,e=>n(e.submitter?.value===`confirm`)),i.addEventListener(`close`,()=>n(i.returnValue===`confirm`),{once:!0}),i.showModal(),js(i)})}var Ps=[`light`,`dark`,`system`],Fs=window.matchMedia(`(prefers-color-scheme: dark)`),Is=`system`;function Ls(e=Is){Is=Ps.includes(e)?e:`system`;let t=Is===`system`?Fs.matches?`dark`:`light`:Is;document.documentElement.dataset.theme=t;let n=getComputedStyle(document.documentElement).getPropertyValue(`--color-bg`).trim();document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n)}Fs.addEventListener(`change`,()=>{Is===`system`&&Ls()});var Rs=null;function zs(e){je(e),Jt(F().language??te()??`sk`),Ls(F().theme),bs()}function Bs(){j()?(Jt(te()??`sk`),Ls(ne()??`system`),bs()):zs(ce())}var Vs=()=>ee();function Hs(e){j()&&(Rs=e&&e!==`/lock`?e:Rs,he(),Me())}function Us(){Hs(`/today`),a(`/lock`,{replace:!0})}function Ws(e){e&&e!==`/lock`&&(Rs=e)}function Gs(){let e=Rs??`/today`;return Rs=null,e}function Ks(){ze(),a(`/today`,{replace:!0})}var qs=`<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 573.28 138.03">
  <defs>
    <style>
      .cls-1 {
        fill: #f97c5f;
      }

      .cls-2 {
        fill: #1d262d;
      }
    </style>
  </defs>
  <g>
    <path class="cls-1" d="M101.68,39.33l-3.1-.16c-1.11-.05-2.12.73-2.32,1.84-.79,4.33-2.04,11.15-3.29,17.99-1.14,6.21-2.28,12.43-3.07,16.78l-5.28-26.34c-.24-1.19-1.36-1.97-2.56-1.77l-3.05.49c-.6.1-1.14.44-1.49.94-.35.5-.48,1.13-.35,1.72l8.95,44.59c.21,1.05,1.13,1.8,2.2,1.8h.02l3.49-.04c1.07-.01,1.99-.79,2.18-1.84,1.32-7.23,3.1-16.98,4.88-26.73,1.78-9.71,3.55-19.41,4.86-26.62.12-.64-.05-1.29-.45-1.79-.4-.51-1-.82-1.64-.85Z"/>
    <path class="cls-1" d="M135.04,54.1h0c-.43-.42-.98-.65-1.61-.65l-4.89.06c-.73.01-1.4.37-1.82.97-1.87,2.7-3.71,5.43-5.55,8.16l-.65.96-6.25-9.14c-.43-.63-1.13-.99-1.91-.98l-4.74.12c-1.22.03-2.2,1.04-2.19,2.26l.41,55.61c0,.59.25,1.17.68,1.59.42.41.98.64,1.57.64h.03l3.1-.05c1.23-.02,2.22-1.04,2.21-2.26l-.32-45.14c.59.89,1.22,1.86,1.86,2.84,1.11,1.7,2.22,3.41,3.09,4.69.42.62,1.11.99,1.85.99h1.52c.75,0,1.45-.38,1.87-1.01.89-1.36,2.01-3.18,3.09-4.95.56-.92,1.12-1.84,1.65-2.69-.04,5.51-.07,11.76-.11,18-.04,6.48-.08,12.94-.12,18.5,0,.6.23,1.18.66,1.61.42.42,1,.69,1.61.66l3.1-.03c1.22-.01,2.21-1.01,2.22-2.23l.3-46.92c0-.6-.24-1.18-.66-1.6Z"/>
  </g>
  <g>
    <g>
      <path class="cls-2" d="M297.99,21.49c-.33.33-.77.51-1.23.51h-23.63c-.84,0-1.55.6-1.7,1.42-2.88,15.82-5.76,31.65-8.64,47.47-.15.82-.86,1.41-1.68,1.42l-4.35.05c-.83,0-1.55-.57-1.72-1.39l-10.82-53.66c-.09-.46,0-.94.27-1.33s.68-.65,1.15-.72l3.8-.62c.92-.15,1.79.46,1.97,1.37l6.55,32.51c.07.35.38.61.74.6.36,0,.67-.26.73-.62,1.97-10.83,3.94-21.66,5.92-32.49.16-.86.92-1.46,1.79-1.42,0,0,19.14.07,29.57.08.95,0,1.72.76,1.73,1.71l.04,3.87c0,.46-.17.91-.5,1.24ZM299.82,69.71c.02.47-.16.92-.48,1.26-.32.34-.77.53-1.24.53l-20.83.07c-.95,0-1.73-.77-1.74-1.72l-.3-38.77c0-.46.18-.9.5-1.23.32-.33.76-.51,1.22-.51l19.64-.07c.95,0,1.73.76,1.74,1.71l.04,3.86c0,.46-.17.91-.5,1.23-.32.33-.77.51-1.23.52l-13.49.05c-.23,0-.45.09-.61.26-.16.16-.25.38-.25.61,0,.17,0,1.22.01,2.9,0,.46.36.83.81.86l10.58.66c.47.03.9.25,1.2.6s.45.82.41,1.28l-.3,3.35c-.08.93-.89,1.63-1.83,1.57l-9.92-.62c-.24-.02-.47.07-.65.23s-.27.39-.27.63c.04,9.97.1,8.44.12,14.38,0,.23.09.45.26.61.16.16.38.25.61.25l14.62-.05c.94,0,1.7.74,1.74,1.67l.13,3.87Z"/>
      <path class="cls-2" d="M328.83,57.97c1.09,9.78-7.72,17.53-17.23,14.48-8.23-2.64-9.3-11.64-8.68-19.66.07-.92.85-1.62,1.77-1.59l3.7.1c.48.01.93.22,1.25.58.32.36.47.83.42,1.31-.39,3.67-.32,7.54,1.39,10.41,2.24,3.77,7.98,2.49,9.54-1.13,2.05-4.75-1.75-9.51-4.58-13.03-6.19-7.71-15.01-16.87-11.16-27.53,1.62-4.48,5.97-7.99,10.84-8.03,4.81-.05,8.66,3.35,10.37,7.65,1.36,3.43,1.19,7.01.45,10.52-.19.87-1,1.45-1.88,1.36l-3.79-.4c-.5-.05-.94-.32-1.23-.73-.29-.41-.38-.92-.27-1.4,3.46-14.51-12.39-11.38-6.99,1.12,4,9.24,14.88,15.42,16.05,25.98Z"/>
      <path class="cls-2" d="M361.39,15.17c.33.33.51.77.5,1.24l-.04,3.85c0,.95-.78,1.71-1.73,1.72h-12.55c-.23.01-.45.11-.61.27s-.25.39-.25.62l.6,47.53c.01.94-.73,1.72-1.68,1.75l-3.86.12c-.46.01-.92-.16-1.25-.48s-.53-.76-.53-1.23c-.2-15.9-.4-31.79-.6-47.69,0-.48-.39-.86-.87-.85l-6.69.02c-.95,0-1.73-.76-1.74-1.72l-.03-3.87c0-.46.17-.9.5-1.23s.76-.51,1.22-.51c6.15-.02,18.18-.04,28.38-.05.46,0,.91.18,1.23.51ZM361.07,31.42v39.23c0,.94-.76,1.71-1.7,1.73l-3.86.07c-.46,0-.91-.17-1.24-.5s-.52-.77-.52-1.23V31.4c0-.46.18-.9.51-1.23.33-.32.77-.51,1.23-.5l3.87.02c.95,0,1.72.78,1.72,1.73Z"/>
      <path class="cls-2" d="M390.33,64.75c-2.53,8.69-12.24,9.11-20.69,8.14-.86-.1-1.52-.82-1.54-1.69l-.83-55.13c-.02-.93.7-1.71,1.63-1.76,10.74-.58,21.88,5.45,22.38,17.3.16,7.11-2.2,14.04-6.68,19.57-.17.21-.22.49-.15.75.07.26.26.48.51.58.38.16.75.35,1.11.55,3.96,2.24,5.48,7.48,4.25,11.7ZM374.88,48.87c0,.33.2.64.51.78.31.14.66.09.92-.12,4.77-4,7.54-11.07,7.66-16.91.23-5.17-3.65-8.95-8.31-10.33-.26-.08-.55-.02-.76.15-.22.17-.34.43-.34.7.11,8.58.22,17.16.33,25.74ZM382.99,63.42c2.56-4.45-3.47-5.14-7.19-4.84-.45.04-.8.42-.79.87.02,1.85.05,3.7.07,5.56,0,.47.38.84.84.85,2.51.05,5.77-.16,7.06-2.44h0Z"/>
      <path class="cls-2" d="M420.14,14.95c.47-.02.93.15,1.28.48.34.33.53.78.53,1.25-.03,11.53-.05,23.06-.11,34.58-.05,8.44-2.07,22.17-13.46,21.79-11.57-.39-12.41-14.78-12.42-23.29-.04-11,.08-22,.36-33,.02-.94.79-1.69,1.73-1.69h3.86c.47-.02.92.17,1.24.5.33.33.5.79.49,1.25-.21,8.71-.33,17.43-.35,26.14-.01,4.55-.27,9.21.16,13.74.27,2.86,1.25,8.75,5.02,9,3.79.25,5.36-5.11,5.76-7.96.63-4.41.29-9.06.3-13.5.03-9.14.06-18.27.08-27.41,0-.92.73-1.68,1.65-1.72l3.87-.18Z"/>
      <path class="cls-2" d="M435.67,64.97c.16.16.39.25.62.25l12.29-.16c.95-.01,1.73.74,1.75,1.68l.1,3.64c.01.46-.16.92-.48,1.25-.32.33-.77.53-1.23.53l-18.89.17c-.46,0-.91-.18-1.23-.5-.33-.33-.51-.77-.51-1.23V16.75c0-.93.74-1.7,1.67-1.73l3.87-.14c.47-.02.92.16,1.26.48s.53.78.53,1.24v47.74c0,.23.09.45.26.62Z"/>
      <path class="cls-2" d="M478.04,70.91c-.04.92-.79,1.64-1.71,1.65l-3.86.05c-.48,0-.93-.19-1.26-.53-.33-.34-.5-.81-.48-1.28.47-10.7.15-21.42-.2-32.12-.03-.92-.77-1.66-1.69-1.68-2.3-.04-4.61,0-6.92.13-.91.06-1.61.8-1.62,1.71-.1,10.62-.35,21.24-.4,31.87,0,.46-.19.9-.51,1.22-.33.32-.77.5-1.23.5l-3.87-.02c-.96,0-1.73-.78-1.72-1.74.06-12.63.4-25.25.45-37.88.02-4.26-.07-8.67,1.83-12.6,3.8-7.88,13.96-9.19,19.26-2.08,2.73,3.66,3.1,8.28,3.33,12.69.25,4.67.44,9.35.59,14.02.28,8.69.38,17.4,0,26.09ZM460.34,7.53l4.46-6.75c.25-.38.65-.65,1.1-.74.45-.09.92,0,1.3.25l2.21,1.46c.8.53,1.02,1.6.49,2.4l-4.5,6.83c-.26.39-.66.66-1.12.75-.46.09-.94-.02-1.32-.29l-2.16-1.53c-.76-.54-.96-1.59-.45-2.37ZM469.48,29.07c.34-.39.48-.9.4-1.41-.65-3.93-2.88-9.44-7.05-6.09-1.8,1.53-2.36,3.93-2.51,6.42-.02.49.16.97.51,1.32s.83.53,1.32.49c1.99-.11,3.98-.15,5.98-.13.51.01,1.01-.21,1.34-.6Z"/>
      <path class="cls-2" d="M509.94,70.13c0,.93-.75,1.69-1.68,1.72l-3.82.11c-.47.02-.93-.16-1.27-.5-.34-.33-.52-.79-.51-1.26.15-7.99.12-21.82-5.19-26.73-1.46-1.17-3.19-1.97-5.03-2.33-.26-.05-.53.01-.73.18-.2.17-.32.42-.32.68.12,9.51.24,19.01.36,28.52.01.95-.74,1.73-1.68,1.75l-3.58.1c-.46.01-.91-.16-1.25-.48s-.53-.76-.53-1.22l-.75-54.4c-.01-.94.73-1.72,1.67-1.76,5.17-.19,10.41.08,15.17,2.18,9.62,4.35,10.28,14.78,1.59,20.13-.23.14-.38.37-.41.64-.03.26.07.53.26.71,7.29,7.06,7.77,20.75,7.7,31.95ZM492.11,21.95c-.25-.03-.49.05-.68.22s-.29.41-.28.65l.12,9.3c0,.25.12.5.31.66.2.16.45.23.7.19,3.09-.57,6.96-1.79,8.52-4.57,2.04-4.25-5.08-6.01-8.69-6.44Z"/>
      <path class="cls-2" d="M540.74,16.49c.39,17.97.78,35.94,1.17,53.91.01.47-.17.92-.49,1.25s-.77.52-1.24.52h-3.87c-.94,0-1.71-.75-1.73-1.69l-.75-34.53c0-.23-.1-.45-.27-.61l-9.67-9.25c-.25-.24-.62-.31-.94-.17-.32.14-.53.45-.53.8v43.64c0,.94-.75,1.71-1.69,1.73l-3.87.08c-.47,0-.92-.17-1.25-.49-.33-.33-.52-.77-.52-1.24V16.68c0-.94.76-1.71,1.7-1.73l5.23-.08c.46,0,.9.16,1.22.48l8.83,8.45c.25.24.63.31.95.17s.52-.46.52-.81c-.05-2.19-.09-4.37-.14-6.56-.01-.46.16-.91.49-1.25.32-.33.77-.52,1.23-.52l3.86-.02c.95,0,1.72.75,1.74,1.69Z"/>
      <path class="cls-2" d="M573.03,70.91c-.04.92-.79,1.64-1.71,1.65l-3.86.05c-.48,0-.93-.19-1.26-.53-.33-.34-.5-.81-.48-1.28.47-10.7.15-21.42-.2-32.12-.03-.92-.77-1.66-1.69-1.68-2.31-.04-4.61,0-6.92.13-.91.06-1.61.8-1.62,1.71-.1,10.62-.35,21.24-.4,31.87,0,.46-.19.9-.51,1.22-.33.32-.77.5-1.23.5l-3.87-.02c-.96,0-1.73-.79-1.72-1.74.06-12.63.4-25.25.45-37.88.02-4.26-.07-8.67,1.83-12.6,3.8-7.88,13.96-9.19,19.26-2.08,2.73,3.66,3.1,8.27,3.33,12.69.25,4.67.44,9.35.59,14.02.28,8.69.38,17.4,0,26.09ZM557.15,29.79c1.99-.11,3.98-.15,5.97-.13.51.01,1.01-.21,1.34-.6.34-.39.49-.91.4-1.41-.65-3.93-2.88-9.44-7.05-6.09-1.8,1.53-2.37,3.93-2.51,6.42-.02.49.16.97.51,1.32s.83.52,1.33.49h0Z"/>
    </g>
    <g>
      <path class="cls-2" d="M281.93,78.99c.33.33.51.77.51,1.24l-.38,53.86c0,.95-.77,1.71-1.71,1.72l-3.87.04c-.46,0-.91-.18-1.24-.51s-.51-.77-.51-1.24c.1-14.27.2-28.53.3-42.8,0-.23-.15-.44-.37-.5-.22-.07-.46.02-.59.22-2.09,3.28-4.95,8.13-6.93,11.15-.32.48-.86.78-1.44.77h-1.89c-.57,0-1.11-.28-1.43-.76-1.99-2.97-5.05-7.72-7.18-10.93-.13-.19-.37-.28-.58-.21-.22.07-.37.27-.37.5l.41,42.23c0,.95-.75,1.73-1.7,1.75l-3.87.06c-.46,0-.91-.17-1.24-.49-.33-.32-.52-.76-.52-1.22l-.52-53.45c0-.95.74-1.72,1.69-1.75l5.91-.14c.59-.02,1.14.27,1.47.75l8.26,12.07c.1.14.26.23.43.23s.33-.08.43-.23c2.71-4.03,5.41-8.06,8.17-12.05.32-.46.84-.74,1.4-.75l6.1-.07c.46,0,.91.17,1.24.5Z"/>
      <path class="cls-2" d="M296.21,80.75v53.37c0,.94-.75,1.71-1.69,1.73l-3.87.09c-.47.01-.92-.17-1.25-.49s-.52-.77-.52-1.24v-53.48c0-.46.18-.9.51-1.23.33-.33.77-.51,1.23-.5l3.87.03c.95,0,1.72.78,1.72,1.73Z"/>
      <path class="cls-2" d="M323.66,77.29c.48.01.93.23,1.24.59.31.36.47.83.42,1.31l-.36,3.81c-.09.9-.86,1.59-1.77,1.57-12.56-.09-15.16,12.94-14.62,23.62.41,8.17,1.9,18.93,11.05,20.93.26.06.52,0,.73-.17.2-.16.32-.41.33-.67.06-9.61.37-19.22.52-28.84,0-.23-.09-.46-.25-.62-.16-.17-.39-.26-.62-.26h-3.66c-.46,0-.91-.19-1.23-.51-.32-.33-.5-.77-.5-1.24l.04-3.87c.01-.95.78-1.71,1.73-1.71h9.81c.46,0,.91.19,1.23.52.33.33.5.78.5,1.24l-.65,41.92c-.02.88-.69,1.61-1.57,1.7-17.91,1.74-24.25-12.07-24.78-28.42-.27-8.34.73-17.44,6.21-24.11,3.77-4.59,10.22-6.89,16.2-6.78Z"/>
      <path class="cls-2" d="M359.81,133.79c0,.93-.75,1.69-1.68,1.72l-3.82.11c-.47.02-.93-.16-1.27-.5-.34-.33-.52-.79-.51-1.26.15-7.99.12-21.82-5.19-26.73-1.46-1.17-3.19-1.97-5.03-2.33-.26-.05-.53.01-.73.18-.2.17-.32.42-.32.68.12,9.51.24,19.01.36,28.52.01.95-.74,1.73-1.68,1.75l-3.58.1c-.46.01-.91-.16-1.25-.48s-.53-.76-.53-1.22l-.75-54.4c-.01-.94.73-1.72,1.67-1.76,5.17-.19,10.41.08,15.17,2.18,9.62,4.35,10.28,14.78,1.59,20.13-.23.14-.38.37-.41.64s.07.53.26.71c7.29,7.06,7.77,20.75,7.7,31.95ZM341.99,85.61c-.25-.03-.5.05-.68.22-.19.17-.29.41-.28.66l.12,9.3c0,.25.12.49.31.66s.45.23.7.19c3.09-.57,6.96-1.79,8.52-4.57,2.04-4.26-5.08-6.01-8.69-6.44Z"/>
      <path class="cls-2" d="M389.4,134.23c.02.47-.16.92-.48,1.26-.33.34-.77.53-1.24.53l-20.83.07c-.95,0-1.73-.77-1.74-1.72l-.3-41.6c0-.46.18-.9.5-1.23.32-.33.76-.51,1.22-.51l19.64-.07c.95,0,1.73.76,1.74,1.71l.04,3.87c0,.46-.17.91-.5,1.23s-.77.51-1.23.52l-13.48.05c-.23,0-.45.09-.61.26-.16.16-.25.38-.25.61,0,.17,0,1.22.01,2.9,0,.46.36.83.81.86l10.58.67c.47.03.9.25,1.2.6s.45.82.41,1.28l-.3,3.35c-.08.94-.89,1.63-1.83,1.57l-9.92-.62c-.24-.02-.47.07-.65.23-.17.16-.27.39-.27.63.04,9.97.1,11.27.12,17.21,0,.23.09.45.26.61.16.16.38.25.61.25l14.62-.05c.94,0,1.71.74,1.74,1.67l.13,3.87ZM372.67,84.81l4.46-6.75c.53-.8,1.6-1.02,2.4-.49l2.21,1.46c.8.53,1.02,1.6.49,2.4l-4.5,6.83c-.26.39-.66.66-1.12.75-.46.09-.94-.02-1.32-.29l-2.16-1.53c-.76-.54-.96-1.59-.44-2.37Z"/>
      <path class="cls-2" d="M418.8,80.15c.39,17.97.78,35.94,1.17,53.91.01.47-.17.92-.49,1.25s-.77.52-1.24.52h-3.87c-.94,0-1.71-.75-1.73-1.69l-.75-34.53c0-.23-.1-.45-.27-.61l-9.67-9.25c-.25-.24-.62-.31-.94-.17-.32.14-.53.45-.53.8v43.64c0,.94-.75,1.71-1.69,1.73l-3.87.08c-.47,0-.92-.17-1.25-.49s-.52-.77-.52-1.24v-53.76c0-.95.76-1.72,1.7-1.73l5.23-.08c.46,0,.9.16,1.22.48l8.83,8.45c.25.24.63.31.95.17.32-.14.52-.46.52-.81-.05-2.19-.09-4.37-.14-6.56-.01-.46.16-.91.49-1.25.32-.33.77-.52,1.23-.52l3.86-.02c.95,0,1.72.75,1.74,1.69Z"/>
      <path class="cls-2" d="M451.09,134.57c-.04.92-.79,1.64-1.71,1.66l-3.86.05c-.48,0-.93-.19-1.26-.53-.33-.34-.5-.81-.48-1.28.47-10.71.15-21.42-.2-32.12-.03-.92-.77-1.66-1.69-1.68-2.31-.04-4.61,0-6.92.13-.91.06-1.61.8-1.62,1.71-.1,10.62-.35,21.24-.4,31.86,0,.46-.19.9-.51,1.22-.33.32-.77.5-1.23.5l-3.87-.02c-.96,0-1.73-.78-1.72-1.74.06-12.63.4-25.25.45-37.88.02-4.26-.07-8.67,1.83-12.6,3.8-7.88,13.96-9.19,19.26-2.08,2.73,3.66,3.1,8.28,3.33,12.69.25,4.67.44,9.35.59,14.03.28,8.69.38,17.4,0,26.09ZM435.21,93.45c1.99-.11,3.98-.15,5.97-.13.51.01,1.01-.21,1.34-.6.34-.39.49-.91.4-1.41-.65-3.93-2.88-9.44-7.05-6.09-1.8,1.53-2.36,3.94-2.51,6.42-.02.49.16.97.51,1.32s.83.52,1.33.49h0Z"/>
    </g>
  </g>
  <path class="cls-1" d="M191.32,85.63c-1.91-1.72-3.9-3.45-6-5.18-1.29-1.06-2.62-2.12-3.98-3.18-2.12-1.65-4.31-3.31-6.6-4.95-1.36-.98-2.74-1.96-4.15-2.92-13.73-9.52-29.9-18.71-47.34-26.87-.13-.06-.26-.13-.39-.18-1.94-.9-3.89-1.79-5.87-2.66,2.18-.83,4.35-1.63,6.48-2.4,24.4-8.73,45.37-12.82,59.94-12.82,11.33,0,18.81,2.48,21,7.18,3.5,7.52-6.03,21.73-25.71,37.56,2.26,1.64,4.43,3.3,6.53,4.95,20.32-16.61,32.22-33.47,26.42-45.89-9.03-19.37-53.95-12.73-98.59,4.41-2.17.83-4.34,1.69-6.51,2.57-3.49,1.42-6.97,2.9-10.42,4.44-1.97.87-3.93,1.76-5.87,2.66-.13.06-.26.13-.39.18-17.44,8.16-33.61,17.36-47.34,26.85-1.42.97-2.8,1.95-4.15,2.93-1.37-1.04-2.69-2.08-3.97-3.12C14.73,53.38,5.21,39.17,8.71,31.65c2.19-4.7,9.66-7.18,21-7.18,14.57,0,35.54,4.09,59.94,12.82,3.47-1.6,6.95-3.14,10.41-4.61C55.42,15.54,10.49,8.9,1.46,28.27c-5.79,12.42,6.11,29.29,26.43,45.89,1.27,1.04,2.57,2.08,3.89,3.1,2.13,1.67,4.35,3.32,6.64,4.96,1.36.98,2.75,1.95,4.17,2.92,14.14,9.76,30.56,19.05,47.28,26.87.13.06.26.13.39.18,1.95.91,3.9,1.8,5.85,2.67-2.17.82-4.34,1.62-6.48,2.4-16.2,5.79-31.6,9.79-45.06,11.65-19.46,2.68-32.87.43-35.87-6.01-3.01-6.45,3.89-18.17,18.45-31.35,2.26-2.04,4.66-4.09,7.2-6.14-2.26-1.64-4.45-3.3-6.56-4.96-2.1,1.73-4.1,3.46-6,5.18C3.73,102-3.31,116.05,1.46,126.28c3.63,7.77,13.33,11.74,28.36,11.74,4.76,0,10.05-.4,15.85-1.2,16.12-2.23,34.89-7.41,54.42-14.94,2.15-.82,4.3-1.68,6.47-2.57,3.46-1.42,6.94-2.9,10.43-4.45,1.95-.87,3.9-1.76,5.85-2.67.13-.06.26-.13.39-.18,16.72-7.82,33.14-17.11,47.28-26.87,1.42-.97,2.8-1.94,4.15-2.92,1.39,1.05,2.74,2.11,4.06,3.18,2.55,2.04,4.95,4.1,7.21,6.14,14.56,13.18,21.46,24.9,18.45,31.35-3,6.45-16.42,8.7-35.88,6.01-13.44-1.86-28.86-5.87-45.06-11.65-3.49,1.61-6.97,3.15-10.44,4.62,19.53,7.53,38.3,12.71,54.42,14.94,5.8.8,11.09,1.2,15.84,1.2,15.04,0,24.74-3.97,28.36-11.74,4.77-10.24-2.26-24.29-20.33-40.65ZM163.7,80.22c-12.38,8.35-27.25,16.82-44.23,24.74-2.23,1.04-4.46,2.05-6.69,3.04-2.08.91-4.15,1.81-6.22,2.68-2.07-.87-4.14-1.76-6.23-2.68-2.23-.98-4.45-2-6.69-3.04-16.97-7.92-31.84-16.39-44.23-24.74-1.45-.98-2.88-1.96-4.26-2.94,1.39-.97,2.81-1.95,4.25-2.92,12.94-8.74,28.02-17.2,44.24-24.77,2.24-1.05,4.47-2.05,6.68-3.04,2.1-.92,4.18-1.83,6.24-2.68,2.05.86,4.13,1.76,6.23,2.68,2.2.98,4.44,1.99,6.68,3.04,16.22,7.57,31.28,16.02,44.23,24.77,1.44.97,2.85,1.94,4.25,2.93-1.38.97-2.8,1.95-4.25,2.93Z"/>
</svg>`,Js=(e,t)=>[...qs.matchAll(RegExp(`<path class="${e}" d="([^"]+)"`,`g`))].map(e=>`<path class="logo__${t}" d="${e[1]}"/>`).join(``),Ys=Js(`cls-1`,`mark`),Xs=Js(`cls-2`,`word`),Zs=qs.match(/viewBox="([^"]+)"/)[1];function Qs({large:e=!1}={}){return I`
    <div class="logo ${e?`logo--large`:``}" role="img" aria-label="${R(`app.logo`)}">
      <span class="logo__name">${R(`app.name`)}</span>
      ${Vt(`<svg class="logo__svg" viewBox="${Zs}" aria-hidden="true" focusable="false">${Ys}${Xs}</svg>`)}
    </div>`}function $s({symbol:e,size:t=280}={}){return I`
    <svg class="illustration" viewBox="0 0 280 240" style="max-width:${t}px;color:var(--color-coral)" aria-hidden="true" focusable="false">
      <path fill="var(--color-blob)"
        d="M57 63c30-38 95-49 141-29 47 20 72 70 60 116-12 47-60 80-112 79-52-1-101-37-112-82-8-32 2-58 23-84z" />
      <path fill="var(--color-surface-tint)" opacity="0.9"
        d="M92 82c22-22 66-26 92-6 27 20 31 60 11 86-20 27-63 33-93 18-30-16-41-50-29-73 4-9 11-17 19-25z" />
      <g fill="none" stroke="var(--color-coral)" stroke-width="1.5" opacity="0.55">
        <ellipse cx="140" cy="120" rx="128" ry="44" transform="rotate(-12 140 120)" />
        <ellipse cx="140" cy="120" rx="112" ry="70" transform="rotate(18 140 120)" opacity="0.6" />
      </g>
      <circle cx="31" cy="104" r="5" fill="var(--color-coral)" opacity="0.7" />
      <circle cx="246" cy="148" r="4" fill="var(--color-coral)" opacity="0.5" />
      ${Vt(e?String(L(e,{size:64,strokeWidth:1.4})).replace(`<svg`,`<svg x="108" y="86"`):`
      <circle cx="140" cy="118" r="34" fill="var(--color-coral-soft)" opacity="0.55" />
      <circle cx="140" cy="118" r="18" fill="var(--color-coral)" opacity="0.5" />`)}
    </svg>`}var ec={render(){return z({variant:`screen--language`,body:I`
        <div class="language">
          ${Qs({large:!0})}
          ${$s({size:220})}
          <h1 class="screen-title language__title" tabindex="-1">
            <span lang="sk">${Qt(`sk`,`language.title`)}</span>
            <span class="language__alt" lang="en">${Qt(`en`,`language.title`)}</span>
          </h1>
          <div class="stack">
            ${Gt.map(e=>I`
                <button type="button" class="choice" data-action="choose" data-lang="${e}" lang="${e}">
                  <span class="choice__badge" aria-hidden="true">${e.toUpperCase()}</span>
                  <span>${Qt(e,`language.${e}`)}</span>
                  <span class="choice__end">${L(`chevronRight`)}</span>
                </button>`)}
          </div>
        </div>`})},actions:{choose(e){let{lang:t}=e.dataset;Jt(t),Le({language:t}),a(`/start/welcome`)}}},tc={render(){return z({variant:`screen--welcome`,header:B({back:`/start/language`}),body:I`
        <div class="welcome">
          ${Qs()}
          <h1 class="screen-title welcome__title" tabindex="-1">${R(`welcome.title`)}</h1>
          <p class="screen-lead">${R(`welcome.text`)}</p>
          ${$s()}
        </div>`,footer:V({label:R(`welcome.cta`),action:`start`,block:!0})})},actions:{start(){a(`/start/privacy`)}}},nc=[`/start/privacy`,`/start/profile`,`/start/goals`,`/start/condition`,`/start/cycle`,`/start/medications`,`/start/reminders`];function rc(e){let t=nc.indexOf(e);return{step:t+1,total:nc.length,prev:nc[t-1]??`/start/welcome`,next:nc[t+1]??`/today`}}var ic=`/start/goals`,ac=[`symptoms`,`triggers`,`patterns`,`doctor`],oc={render(){let{step:e,total:t,prev:n}=rc(ic);return z({form:!0,header:B({back:n,step:e,total:t}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`goals.title`)}</h1>
        <p class="screen-lead">${R(`goals.lead`)}</p>
        <div class="step-options">
          ${dn({name:`goals`,type:`checkbox`,legend:R(`goals.title`),options:ac.map(e=>({value:e,label:R(`goals.options.${e}`)})),selected:F().goals})}
        </div>`,footer:I`
        ${V({label:R(`common.continue`),type:`submit`,block:!0})}
        ${V({label:R(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onSubmit(e){Le({goals:new FormData(e).getAll(`goals`)}),a(rc(ic).next)},actions:{skip(){a(rc(ic).next)}}},sc=`/start/condition`,cc=[`vestibular_migraine`,`migraine`,`other_vestibular`,`unsure`],lc={render(){let{step:e,total:t,prev:n}=rc(sc);return z({form:!0,header:B({back:n,step:e,total:t}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`condition.title`)}</h1>
        <p class="screen-lead">${R(`condition.lead`)}</p>
        <div class="step-options">
          ${dn({name:`condition`,legend:R(`condition.title`),options:cc.map(e=>({value:e,label:R(`condition.options.${e}`)})),selected:F().condition??`vestibular_migraine`})}
        </div>`,footer:I`
        ${V({label:R(`common.continue`),type:`submit`,block:!0})}
        ${V({label:R(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onSubmit(e){Le({condition:new FormData(e).get(`condition`)}),a(rc(sc).next)},actions:{skip(){a(rc(sc).next)}}},uc=`/start/cycle`;function dc(){let{cycleTracking:e}=F();return e===!0?`yes`:e===!1?`no`:null}var fc={render(){let{step:e,total:t,prev:n}=rc(uc),r=dc();return z({form:!0,header:B({back:n,step:e,total:t}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`cycle.title`)}</h1>
        <p class="screen-lead">${R(`cycle.lead`)}</p>
        <div class="step-options">
          ${dn({name:`cycle`,legend:R(`cycle.title`),options:[{value:`yes`,label:R(`cycle.yes`)},{value:`no`,label:R(`cycle.no`)}],selected:r})}
        </div>`,footer:I`
        ${V({label:R(`common.continue`),type:`submit`,block:!0,id:`cycle-continue`,disabled:!r})}
        ${V({label:R(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onChange(e){e.name===`cycle`&&(document.getElementById(`cycle-continue`).disabled=!1)},onSubmit(e){let t=new FormData(e).get(`cycle`);t&&(Le({cycleTracking:t===`yes`}),a(rc(uc).next))},actions:{skip(){a(rc(uc).next)}}},pc=`/start/medications`;function mc(e){return[R(`medications.types.${e.type}`),e.dose,e.frequency].filter(Boolean).join(` · `)}var hc={render(){let{step:e,total:t,prev:n}=rc(pc),r=Be(),i=r.length>0;return z({header:B({back:n,step:e,total:t}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`medications.title`)}</h1>
        <p class="screen-lead">${R(`medications.lead`)}</p>
        ${i?I`
              <h2 class="visually-hidden">${R(`medications.added`)}</h2>
              <ul class="med-list">
                ${r.map(e=>I`
                    <li class="med">
                      <span class="med__main">
                        <span class="med__name">${e.name}</span>
                        <span class="med__meta">${mc(e)}</span>
                      </span>
                      <button type="button" class="icon-btn" data-action="remove" data-id="${e.id}"
                        aria-label="${R(`medications.remove`,{name:e.name})}">
                        ${L(`x`,{size:20})}
                      </button>
                    </li>`)}
              </ul>`:$s({symbol:`pill`,size:240})}
        <p class="disclaimer">${L(`info`,{size:20})}<span>${R(`medications.disclaimer`)}</span></p>`,footer:i?I`
            ${V({label:R(`common.continue`),action:`next`,block:!0})}
            ${V({label:R(`medications.addAnother`),variant:`secondary`,action:`add`,iconName:`plus`,block:!0})}`:I`
            ${V({label:R(`medications.add`),action:`add`,iconName:`plus`,block:!0})}
            ${V({label:R(`common.skip`),variant:`ghost`,action:`next`,block:!0})}`})},actions:{add(){a(`/start/medications/new`)},async remove(e,t){e.disabled=!0,await Os(e.closest(`.med`)),Ge(e.dataset.id),t.rerender()},next(){a(rc(pc).next)}}},gc=`/start/reminders`,_c={render(){let{step:e,total:t,prev:n}=rc(gc),{reminder:r}=F();return z({form:!0,header:B({back:n,step:e,total:t}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`reminders.title`)}</h1>
        <p class="screen-lead">${R(`reminders.lead`)}</p>
        ${$s({symbol:`bell`,size:180})}
        <div class="step-options">
          ${dn({name:`reminder`,legend:R(`reminders.title`),options:[{value:`yes`,label:R(`reminders.yes`)},{value:`no`,label:R(`reminders.no`)}],selected:r.enabled?`yes`:null})}
        </div>
        <!-- Zobrazí sa iba pri „Áno“ (CSS :has), bez prekresľovania obrazovky -->
        <div class="reminder-extra">
          ${H({label:R(`reminders.time`),name:`time`,type:`time`,value:r.time})}
          <p class="field__hint">${R(`reminders.permission`)}</p>
        </div>`,footer:V({label:R(`common.continue`),type:`submit`,block:!0})})},onChange(e){e.name===`reminder`&&e.value===`yes`&&Ds(document.querySelector(`.reminder-extra`))},onSubmit(e){let t=new FormData(e);Le({reminder:{enabled:t.get(`reminder`)===`yes`,time:String(t.get(`time`)||F().reminder.time)}}),Ks()}},vc={name:``,type:`preventive`,dose:``,frequency:``,note:``};function yc({returnTo:e}){let t=t=>typeof e==`function`?e(t):e;return{render(e){let n=e.params.id?Ve(e.params.id):null,r={...vc,...n??{}};return z({form:!0,header:B({back:t(e)}),body:I`
          <h1 class="screen-title" tabindex="-1">${R(n?`treatment.edit`:`medForm.title`)}</h1>
          <div class="form-stack">
            ${H({label:R(`medForm.name`),name:`name`,value:r.name,placeholder:R(`medForm.namePlaceholder`),required:!0})}
            <div class="field">
              <span class="field__label" aria-hidden="true">${R(`medForm.type`)}</span>
              ${fn({name:`type`,legend:R(`medForm.type`),selected:r.type,options:[{value:`preventive`,label:R(`medications.types.preventive`)},{value:`acute`,label:R(`medications.types.acute`)}]})}
            </div>
            ${H({label:R(`medForm.dose`),name:`dose`,value:r.dose,placeholder:R(`medForm.dosePlaceholder`),optional:!0})}
            ${H({label:R(`medForm.frequency`),name:`frequency`,value:r.frequency,placeholder:R(`medForm.frequencyPlaceholder`),optional:!0})}
            ${H({label:R(`medForm.note`),name:`note`,value:r.note,multiline:!0,optional:!0})}
            <p class="disclaimer">${R(`medications.disclaimer`)}</p>
          </div>`,footer:V({label:R(`medForm.submit`),type:`submit`,block:!0})})},onSubmit(e,n){let r=new FormData(e),i=String(r.get(`name`)??``).trim();if(!i){pn(e,`name`,R(`medForm.nameRequired`));return}let a={name:i,type:r.get(`type`),dose:String(r.get(`dose`)??``),frequency:String(r.get(`frequency`)??``),note:String(r.get(`note`)??``)};n.params.id&&Ve(n.params.id)?(We(n.params.id,a),Q(R(`profile.saved`))):Q(R(`medForm.saved`,{name:Ue(a).name})),s(t(n))}}}var bc=e=>e.charAt(0).toLocaleUpperCase(Yt())+e.slice(1);function xc(e=new Date){return bc(new Intl.DateTimeFormat(Yt(),{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}).format(e))}function Sc(e){return new Intl.DateTimeFormat(Yt(),{hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}function Cc(e){let t=new Date(e),n=new Date;return t.toDateString()===n.toDateString()?Sc(t):new Intl.DateTimeFormat(Yt(),{day:`numeric`,month:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(t)}function wc(e){return new Intl.DateTimeFormat(Yt(),{day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}function Tc(e){return new Intl.DateTimeFormat(Yt(),{day:`numeric`,month:`numeric`,year:`numeric`}).format(new Date(e))}function Ec(e){return bc(new Intl.DateTimeFormat(Yt(),{month:`long`,year:`numeric`}).format(e))}function Dc(e){return new Intl.NumberFormat(Yt(),{minimumFractionDigits:1,maximumFractionDigits:1}).format(e)}function Oc(e){return kc(0,Math.round(e)*6e4)}function kc(e,t=new Date){let n=Math.max(0,Math.floor((new Date(t)-new Date(e))/6e4));if(n<1)return R(`duration.underMinute`);if(n<60)return R(`duration.minutes`,{m:n});let r=Math.floor(n/60),i=n%60;return i?R(`duration.hoursMinutes`,{h:r,m:i}):R(`duration.hours`,{h:r})}var Ac=[{key:`dizziness`,icon:`orbit`,info:!0},{key:`vertigo`,icon:`rotate3d`,info:!0},{key:`rocking`,icon:`sailboat`,info:!0},{key:`floating`,icon:`cloud`,info:!0},{key:`unsteadiness`,icon:`footprints`,info:!0},{key:`nausea`,icon:`waves`},{key:`vomiting`,icon:`droplets`},{key:`light_sensitivity`,icon:`sun`},{key:`sound_sensitivity`,icon:`volume`},{key:`visual_sensitivity`,icon:`eye`,info:!0},{key:`tinnitus`,icon:`audioWave`,info:!0},{key:`ear_pressure`,icon:`ear`},{key:`headache`,icon:`zap`},{key:`brain_fog`,icon:`cloudFog`,info:!0},{key:`fatigue`,icon:`battery`}],jc=[`moment`,`under_1h`,`1_3h`,`3_6h`,`6_12h`,`over_12h`],Mc=[`vestibular`,`migraine_headache`,`migraine_no_headache`,`other`,`unsure`],Nc=[`poor_sleep`,`long_sleep`,`stress`,`skipped_meal`,`dehydration`,`caffeine`,`alcohol`,`exertion`,`illness`,`visual_stimulation`,`bright_light`,`strong_smells`,`screen_time`,`neck_pain`,`weather_change`,`menstrual_cycle`,`allergy`,`travel`],Pc={poor_sleep:`bed`,long_sleep:`moon`,stress:`brain`,skipped_meal:`utensils`,dehydration:`glassWater`,caffeine:`coffee`,alcohol:`wine`,exertion:`dumbbell`,illness:`thermometer`,visual_stimulation:`eye`,bright_light:`sun`,strong_smells:`wind`,screen_time:`monitor`,neck_pain:`bone`,weather_change:`cloud`,menstrual_cycle:`droplet`,allergy:`flower`,travel:`car`},Fc=[[`volume`,[`hluk`,`hluc`,`hlasn`,`krik`,`kric`,`zvuk`,`rachot`,`noise`,`noisy`,`loud`,`sound`]],[`music`,[`hudb`,`koncert`,`disko`,`festival`,`music`,`concert`]],[`shoppingBag`,[`nakup`,`obchod`,`supermarket`,`hypermarket`,`regal`,`trh`,`shop`,`mall`,`store`,`market`]],[`airVent`,[`klima`,`ventil`,`prievan`,`pruvan`,`vetrak`,`aircon`,`draft`,`draught`,`fan`]],[`users`,[`porad`,`stretnut`,`schodz`,`schuz`,`meeting`,`dav`,`davy`,`davu`,`ludi`,`lidi`,`navstev`,`oslav`,`party`,`crowd`,`people`,`visit`]],[`briefcase`,[`prac`,`kancel`,`zamestn`,`skusk`,`zkousk`,`skol`,`work`,`office`,`job`,`exam`,`school`,`deadline`]],[`bus`,[`autobus`,`bus`,`elektrick`,`tramvaj`,`vlak`,`metro`,`mhd`,`train`,`tram`,`subway`]],[`car`,[`auto`,`jazd`,`jizd`,`sofer`,`riaden`,`rizen`,`car`,`drive`,`driving`]],[`plane`,[`let`,`lety`,`letu`,`lietad`,`letadl`,`letisk`,`letist`,`plane`,`flight`,`flying`,`airport`]],[`sailboat`,[`lod`,`plavb`,`trajekt`,`boat`,`ship`,`ferry`,`cruise`]],[`thermometerSun`,[`horuc`,`horko`,`teplo`,`sauna`,`heat`,`hot`]],[`thermometer`,[`zima`,`chlad`,`mraz`,`cold`,`freez`]],[`sun`,[`slnk`,`slnec`,`slunc`,`svetl`,`svetel`,`sun`,`sunl`,`light`]],[`cloud`,[`pocas`,`dazd`,`dest`,`burk`,`bour`,`vietor`,`vetr`,`vitr`,`front`,`rain`,`storm`,`wind`,`weather`]],[`smartphone`,[`mobil`,`telefon`,`phone`,`mobile`]],[`monitor`,[`pocitac`,`notebook`,`laptop`,`obrazov`,`monitor`,`televiz`,`kino`,`film`,`serial`,`hra`,`hry`,`hier`,`her`,`hranie`,`tv`,`computer`,`screen`,`cinema`,`movie`,`game`]],[`coffee`,[`kava`,`kavu`,`caj`,`coffee`,`tea`,`espresso`]],[`wine`,[`alkohol`,`vino`,`pivo`,`alcohol`,`wine`,`beer`,`drink`]],[`glassWater`,[`voda`,`vody`,`vodu`,`pitn`,`pitie`,`smad`,`zizen`,`water`,`thirst`]],[`utensils`,[`jedl`,`jidl`,`obed`,`hlad`,`cokolad`,`syr`,`cukor`,`cukr`,`sladk`,`food`,`meal`,`hunger`,`chocolate`,`cheese`,`sugar`]],[`dumbbell`,[`cvic`,`posil`,`fitk`,`fitness`,`beh`,`behan`,`sport`,`trening`,`gym`,`run`,`running`,`workout`,`exercise`]],[`cigarette`,[`cigaret`,`dym`,`fajc`,`kour`,`smoke`,`smoking`]],[`wind`,[`vona`,`vone`,`parfum`,`zapach`,`smrad`,`pach`,`chemi`,`farb`,`smell`,`perfume`,`odour`,`odor`,`paint`]],[`flower`,[`pel`,`pyl`,`alerg`,`kvet`,`pollen`]],[`brain`,[`hadk`,`konflikt`,`nerv`,`uzkost`,`panik`,`strach`,`argument`,`fight`,`anxiety`,`panic`,`worry`]],[`moon`,[`noc`,`nocn`,`nespav`,`budeni`,`zobud`,`night`,`insomnia`]],[`bed`,[`spanok`,`spank`,`spanek`,`spat`,`sleep`,`nap`]],[`pill`,[`liek`,`lek`,`leky`,`tablet`,`pill`,`medication`,`medicine`]],[`droplet`,[`hormon`,`ovulac`,`menstru`,`period`]]],Ic=(e,t)=>e.length<=3?t===e:t.startsWith(e);function Lc(e){let t=String(e).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);for(let e of t){let t=Fc.find(([,t])=>t.some(t=>Ic(t,e)));if(t)return t[0]}return null}var Rc=[`rest`,`sleep`,`dark_room`,`hydration`,`relaxation`,`cold_compress`,`warm_compress`,`shower`,`food`,`other`],zc=[`work_study`,`sleep`,`daily_activities`,`social`,`movement`,`rest`,`other`,`none`],Bc=[`helped`,`partly`,`not_helped`,`unknown`];function Vc(e){return e==null?null:e===0?`none`:e<=3?`mild`:e<=6?`moderate`:`severe`}var Hc=`custom:`,Uc=e=>e.startsWith(Hc),Wc=e=>e.startsWith(Hc);function Gc(e){return Uc(e)?ct(e)?.label??R(`symptoms.unknown`):R(`symptoms.${e}`)}var Kc=e=>Ac.find(t=>t.key===e)?.icon??`sparkles`;function qc(e){return e==null?R(`intensity.notSet`):R(`intensity.value`,{value:e,level:R(`intensity.${Vc(e)}`)})}function Jc(e){return e.symptoms.map(e=>e.intensity==null?Gc(e.key):`${Gc(e.key)} ${e.intensity}`).join(`, `)}var Yc=e=>R(`durations.${e}`),Xc=e=>R(`effects.${e}`);function Zc(e){return Wc(e)?ft(e)?.label??R(`triggers.unknown`):R(`triggers.${e}`)}function Qc(e){return Wc(e)?Lc(ft(e)?.label??``)??`sparkles`:Pc[e]??`sparkles`}var $c=e=>R(`episodeTypes.${e}`),el=e=>R(`relief.${e}`),tl=e=>R(`impact.${e}`),nl=e=>R(`sleep.qualities.${e}`);function rl({href:e,iconName:t,title:n,meta:r,badge:i}){return I`
    <li>
      <a class="entry" href="${e}">
        ${L(t)}
        <span class="entry__main">
          <span class="entry__title">${n}${i??``}</span>
          <span class="entry__meta">${r}</span>
        </span>
        ${L(`chevronRight`,{size:20})}
      </a>
    </li>`}function il(e){return rl({href:`#/episode/${e.id}`,iconName:`timer`,title:R(`episode.title`),badge:e.endedAt?``:gn(R(`episode.statusOngoing`),{live:!0}),meta:e.endedAt?`${Cc(e.startedAt)} – ${Sc(e.endedAt)} · ${kc(e.startedAt,e.endedAt)}`:R(`episode.since`,{time:Cc(e.startedAt)})})}function al(e){let t=ot(e);return rl({href:`#/symptom/${e.id}`,iconName:`activity`,title:Jc(e),meta:[Sc(e.occurredAt),t==null?``:R(`intensity.highest`,{value:qc(t)})].filter(Boolean).join(` · `)})}function ol(e){let t=Ve(e.medicationId);return rl({href:`#/intake/${e.id}`,iconName:`pill`,title:[t?.name??R(`today.intakeTitle`),e.dose].filter(Boolean).join(` `),meta:[Sc(e.takenAt),e.effect?Xc(e.effect):``].filter(Boolean).join(` · `)})}function sl(e){return rl({href:`#/sleep?date=${e.date}`,iconName:`bed`,title:R(`sleep.entry`,{duration:Oc(e.minutes)}),meta:e.quality?nl(e.quality):R(`sleep.title`)})}function cl({episodes:e=[],symptomLogs:t=[],intakes:n=[],sleep:r=null}){return I`<ul class="entries">${[...e.map(e=>({at:e.startedAt,render:()=>il(e)})),...t.map(e=>({at:e.occurredAt,render:()=>al(e)})),...n.map(e=>({at:e.takenAt,render:()=>ol(e)})),...r?[{at:r.wakeTime??be(r.date,`06:00`),render:()=>sl(r)}]:[]].sort((e,t)=>t.at.localeCompare(e.at)).map(e=>e.render())}</ul>`}var ll={facebook:`https://www.facebook.com/groups/3261623930593764`,instagram:`https://www.instagram.com/vestibularnamigrena/`,discord:`https://discord.gg/AMz5vd5HRr`,web:`https://www.vestibularnamigrena.sk/`},ul=null;function dl({logId:e=null,date:t=null}={}){let n=e?tt(e):null,r=n?new Date(n.occurredAt):new Date;return ul={id:n?.id??null,symptoms:n?n.symptoms.map(e=>({...e,pending:!1})):[],vertigoType:n?.vertigoType??null,duration:n?.duration??null,note:n?.note??``,date:n?M(r):t??M(r),time:ye(r),episodeId:n?.episodeId??null,linkEpisode:!n||!!n.episodeId},ul}var fl=()=>ul;function pl(){ul=null}function ml(){return[`/log/symptoms`,`/log/intensity`,`/log/details`]}function hl(e){let t=ml(),n=t.indexOf(e);return{step:n+1,total:t.length,prev:t[n-1]??null,next:t[n+1]??null}}var gl=e=>e.intensity??(e.pending?5:null);function _l(e,t){e.intensity=t,e.pending=!1}function vl(e){e.pending&&_l(e,5)}function yl({index:e,label:t,value:n,iconName:r}){let i=`int-${e}`;return I`
    <div class="intensity ${n==null?`is-unset`:``}" data-index="${e}">
      <div class="intensity__head">
        ${r?I`<span class="intensity__icon">${L(r,{size:22})}</span>`:``}
        <label class="intensity__label" for="${i}">${t}</label>
      </div>
      <output class="intensity__value" for="${i}">${qc(n)}</output>
      <input class="range" type="range" id="${i}" data-index="${e}" min="0" max="10" step="1"
        value="${n??5}" aria-valuetext="${qc(n)}" />
      <div class="intensity__scale" aria-hidden="true"><span>0</span><span>5</span><span>10</span></div>
      <!-- Vynechať a späť zadať: jedno z dvoch tlačidiel je vždy viditeľné -->
      <div class="intensity__actions">
        <button type="button" class="pill-btn" data-action="clear" data-index="${e}" aria-label="${R(`log.clearLabel`,{name:t})}"${n==null?I` hidden`:``}>
          ${L(`x`,{size:16,strokeWidth:2.25})}${R(`log.clear`)}
        </button>
        <button type="button" class="pill-btn pill-btn--accent" data-action="restore" data-index="${e}"${n==null?``:I` hidden`}>
          ${L(`plus`,{size:16,strokeWidth:2.25})}${R(`log.restore`)}
        </button>
      </div>
    </div>`}function bl(e,t){let n=document.querySelector(`.intensity[data-index="${e}"]`),r=t==null;n.classList.toggle(`is-unset`,r),n.querySelector(`.intensity__value`).textContent=qc(t),n.querySelector(`[data-action="clear"]`).hidden=r,n.querySelector(`[data-action="restore"]`).hidden=!r;let i=n.querySelector(`input[type="range"]`);i.setAttribute(`aria-valuetext`,qc(t)),r&&(i.value=5)}var xl=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase();function Sl(){return[...Ac.map(e=>({key:e.key,icon:e.icon,label:Gc(e.key),info:!!e.info})),...st().map(e=>({key:e.key,icon:`sparkles`,label:e.label}))]}function Cl(){return[...Nc.map(e=>({key:e,icon:Qc(e),label:Zc(e)})),...dt().map(e=>({key:e.key,icon:Qc(e.key),label:e.label}))]}function wl({name:e,legend:t,items:n,selected:r,search:i=!1}){return I`
    <fieldset class="sym-grid">
      <legend class="visually-hidden">${t}</legend>
      ${n.map(t=>I`
          <div class="sym-cell ${t.info?`sym-cell--info`:``}"${i?I` data-search="${xl(t.label)}"`:``}>
            <label class="sym-tile">
              <input type="checkbox" name="${e}" value="${t.key}" id="${e}-${t.key}"${r.includes(t.key)?I` checked`:``} />
              <span class="sym-tile__icon">${L(t.icon,{size:22})}</span>
              <span class="sym-tile__label">${t.label}</span>
              <span class="sym-tile__check">${L(`check`,{size:14,strokeWidth:3})}</span>
            </label>
            ${t.info?I`<button type="button" class="sym-tile__info" data-action="symptomInfo" data-key="${t.key}"
                  aria-label="${R(`symptomInfo.open`,{name:t.label})}">${L(`info`,{size:20})}</button>`:``}
          </div>`)}
    </fieldset>`}var Tl={symptomInfo(e){let{key:t}=e.dataset;Ms({title:Gc(t),text:R(`symptomInfo.${t}`),closeLabel:R(`symptomInfo.close`)}).then(()=>e.focus())}};function El(e){let{startedAt:t,endedAt:n}=e,r=n?Se(t,n)?Sc(n):Cc(n):R(`episode.statusOngoing`);return`${Cc(t)} – ${r} · ${kc(t,n??new Date)}`}function Dl(e=[],t,n){let r=e.filter(e=>e!==`other`).map(t);return e.includes(`other`)&&r.push(n?.trim()||t(`other`)),r.length?r.join(`, `):null}function Ol(e){let t=bt(e.id);return t.length?t.map(e=>[Ve(e.medicationId)?.name,e.dose,Sc(e.takenAt)].filter(Boolean).join(` · `)).join(`, `):null}function kl(e,{withTime:t=!0}={}){return[{key:`type`,step:`type`,value:e.type?$c(e.type):null},{key:`intensity`,step:`type`,value:e.intensity==null?null:qc(e.intensity)},t&&{key:`time`,value:El(e)},{key:`symptoms`,step:`symptoms`,value:e.symptoms?.length?Jc(e):null},{key:`triggers`,step:`triggers`,value:(e.triggers??[]).map(Zc).join(`, `)||null},{key:`meds`,step:`meds`,value:Ol(e)},{key:`helped`,step:`meds`,value:e.helped?Xc(e.helped):null},{key:`relief`,step:`relief`,value:Dl(e.relief,el,e.reliefOther)},{key:`impact`,step:`impact`,value:Dl(e.impact,tl,e.impactOther)}].filter(Boolean)}var Al=e=>kl(e,{withTime:!1}).some(e=>e.value);function jl(e,{editable:t=!1}={}){return t?I`
      <ul class="summary-list">
        ${e.map(e=>{let t=R(`episodeFlow.sections.${e.key}`);return e.step?I`
            <li>
              <button type="button" class="summary-row summary-row--edit" data-action="edit" data-step="${e.step}">
                <span class="summary-row__text">
                  <span class="summary-row__label">${t}</span>
                  <span class="summary-row__value">${e.value}</span>
                </span>
                <span class="summary-row__edit" aria-hidden="true">${L(`pencil`,{size:18})}</span>
                <span class="visually-hidden">${R(`episodeFlow.edit`)}</span>
              </button>
            </li>`:I`
              <li class="summary-row">
                <span class="summary-row__label">${t}</span>
                <span class="summary-row__value">${e.value}</span>
              </li>`})}
      </ul>`:I`
    <dl class="summary-list">
      ${e.map(e=>I`
          <div class="summary-row">
            <dt class="summary-row__label">${R(`episodeFlow.sections.${e.key}`)}</dt>
            <dd class="summary-row__value">${e.value}</dd>
          </div>`)}
    </dl>`}var $=null;function Ml(e){let t=new Date(e.startedAt),n=e.endedAt&&new Date(e.endedAt)?t:new Date;return{episodeId:e.id,type:e.type??null,overall:{intensity:e.intensity??null,pending:e.intensity==null&&!Al(e)},symptoms:(e.symptoms??[]).map(e=>({...e,pending:!1})),triggers:[...e.triggers??[]],medIds:[],medDate:M(n),medTime:ye(n),helped:e.helped??null,relief:[...e.relief??[]],reliefOther:e.reliefOther??``,impact:[...e.impact??[]],impactOther:e.impactOther??``}}function Nl(e){return $=Ml(e),`/episode/${e.id}/details/${Al(e)?`summary`:`type`}`}function Pl(){return[`type`,`symptoms`,...$.symptoms.length?[`intensity`]:[],`triggers`,`meds`,`relief`,`impact`,`summary`]}var Fl=(e,t,n)=>n?[...new Set([...e,t])]:e.filter(e=>e!==t);function Il(e,t){return pn(document.querySelector(`.screen`),e,t),!1}function Ll(e){let t=new Date(e);return t.setSeconds(0,0),t}function Rl(){let e=$.episodeId;yt(e,{type:$.type,intensity:$.overall.intensity,symptoms:$.symptoms.map(({key:e,intensity:t})=>({key:e,intensity:t})),triggers:[...$.triggers],helped:$.helped,relief:[...$.relief],reliefOther:$.relief.includes(`other`)?$.reliefOther.trim():``,impact:[...$.impact],impactOther:$.impact.includes(`other`)?$.impactOther.trim():``})}function zl(){let e=mt($.episodeId),t=new Date(e.startedAt).getTime(),n=e.endedAt?new Date(e.endedAt).getTime():Date.now(),r=new Date(Math.min(Math.max(new Date(be($.medDate,$.medTime)).getTime(),t),n)).toISOString();for(let e of Be().filter(e=>$.medIds.includes(e.id)))Ze({medicationId:e.id,takenAt:r,dose:e.dose,effect:$.helped});$.medIds=[];let i=bt($.episodeId);if($.helped)for(let e of i.filter(e=>!e.effect))Qe(e.id,{effect:$.helped});yt($.episodeId,{medicationIntakeIds:i.map(e=>e.id)})}var Bl=(e,t,n)=>I`
  <div class="field-row">
    ${H({label:R(`episodeFlow.date`),name:`${e}Date`,type:`date`,value:t})}
    ${H({label:R(`episodeFlow.time`),name:`${e}Time`,type:`time`,value:n})}
  </div>`;function Vl(e){let t=pt(e);return t&&($.triggers=Fl($.triggers,t.key,!0)),t}var Hl=(e,t,n)=>I`
  <div class="form-section" id="${e}-wrap"${t.includes(`other`)?``:I` hidden`}>
    ${H({label:R(`episodeFlow.${e}`),name:e,value:n,placeholder:R(`episodeFlow.${e}Placeholder`),maxlength:80})}
  </div>`,Ul={type:{title:()=>R(`episodeFlow.typeTitle`),lead:()=>R(`episodeFlow.typeLead`),body:()=>I`
      <div class="step-options">
        ${dn({name:`episodeType`,legend:R(`episodeFlow.sections.type`),options:Mc.map(e=>({value:e,label:$c(e)})),selected:$.type})}
      </div>
      <div class="intensity-list form-section">
        ${yl({index:`overall`,label:R(`episodeFlow.intensity`),value:gl($.overall)})}
      </div>`,onChange(e){e.name===`episodeType`&&($.type=e.value)},confirm:()=>vl($.overall)},symptoms:{title:()=>R(`episodeFlow.symptomsTitle`),lead:()=>R(`episodeFlow.symptomsLead`),body:()=>I`
      ${wl({name:`symptom`,legend:R(`episodeFlow.symptomsTitle`),items:Sl(),selected:$.symptoms.map(e=>e.key)})}
      <form class="custom-add" data-form="custom">
        <label class="field__label" for="custom-symptom">${R(`log.custom`)}</label>
        <div class="custom-add__row">
          <input class="field__input" id="custom-symptom" name="custom" maxlength="40" autocomplete="off"
            placeholder="${R(`log.customPlaceholder`)}" />
          <button type="submit" class="btn btn--secondary btn--compact">${L(`plus`,{size:20})}<span>${R(`log.customAdd`)}</span></button>
        </div>
      </form>`,onChange(e){e.name===`symptom`&&(e.checked?$.symptoms.push({key:e.value,intensity:null,pending:!0}):$.symptoms=$.symptoms.filter(t=>t.key!==e.value))}},intensity:{title:()=>R(`log.intensityTitle`),lead:()=>R(`log.intensityLead`),body:()=>I`
      <div class="intensity-list">
        ${$.symptoms.map((e,t)=>yl({index:t,label:Gc(e.key),value:gl(e),iconName:Kc(e.key)}))}
      </div>`,confirm:()=>$.symptoms.forEach(vl)},triggers:{title:()=>R(`episodeFlow.triggersTitle`),lead:()=>R(`episodeFlow.triggersLead`),body:()=>I`
      ${wl({name:`trigger`,legend:R(`episodeFlow.triggersTitle`),items:Cl(),selected:$.triggers})}
      <form class="custom-add" data-form="customTrigger">
        <label class="field__label" for="custom-trigger">${R(`episodeFlow.customTrigger`)}</label>
        <div class="custom-add__row">
          <input class="field__input" id="custom-trigger" name="custom" maxlength="60" autocomplete="off"
            placeholder="${R(`episodeFlow.customTriggerPlaceholder`)}" />
          <button type="submit" class="btn btn--secondary btn--compact">${L(`plus`,{size:20})}<span>${R(`log.customAdd`)}</span></button>
        </div>
      </form>`,onChange(e){e.name===`trigger`&&($.triggers=Fl($.triggers,e.value,e.checked))},beforeLeave(){let e=document.getElementById(`custom-trigger`);e?.value.trim()&&Vl(e.value)}},meds:{title:()=>R(`episodeFlow.medsTitle`),lead:()=>R(`episodeFlow.medsLead`),body:()=>{let e=Be(),t=bt($.episodeId);return I`
        ${t.length?I`<section class="form-section" aria-labelledby="meds-logged">
              <h2 class="section-title" id="meds-logged">${R(`episodeFlow.medsLogged`)}</h2>
              ${cl({intakes:t})}
            </section>`:``}
        ${e.length?I`
              <div class="step-options">
                ${dn({name:`med`,type:`checkbox`,legend:R(`episodeFlow.medsTitle`),options:e.map(e=>({value:e.id,label:[e.name,e.dose].filter(Boolean).join(` · `)})),selected:$.medIds})}
              </div>
              <fieldset class="form-section" id="med-when"${$.medIds.length?``:I` hidden`}>
                <legend class="section-title">${R(`episodeFlow.medsWhen`)}</legend>
                ${Bl(`med`,$.medDate,$.medTime)}
              </fieldset>`:I`<p class="empty form-section">${R(`episodeFlow.medsNone`)}</p>`}
        <div class="form-section">
          ${V({label:R(`episodeFlow.addMed`),iconName:`plus`,variant:`secondary`,action:`addMed`,block:!0})}
        </div>
        ${e.length||t.length?I`<fieldset class="form-section">
              <legend class="section-title">${R(`episodeFlow.helped`)}</legend>
              ${dn({name:`helped`,legend:R(`episodeFlow.helped`),options:Bc.map(e=>({value:e,label:Xc(e)})),selected:$.helped})}
            </fieldset>`:``}`},onChange(e){e.name===`med`&&($.medIds=Fl($.medIds,e.value,e.checked),document.getElementById(`med-when`).hidden=!$.medIds.length),e.name===`helped`&&($.helped=e.value),[`medDate`,`medTime`].includes(e.name)&&e.value&&($[e.name]=e.value)},validate(){if(!$.medIds.length)return!0;let e=mt($.episodeId),t=new Date(be($.medDate,$.medTime));return t>=Ll(e.startedAt)&&t<=Ll(e.endedAt??new Date)||Il(`medTime`,R(`episodeFlow.medsOutside`))},afterCommit:zl},relief:{title:()=>R(`episodeFlow.reliefTitle`),lead:()=>R(`episodeFlow.reliefLead`),body:()=>I`
      <div class="step-options">
        ${dn({name:`relief`,type:`checkbox`,legend:R(`episodeFlow.reliefTitle`),options:Rc.map(e=>({value:e,label:el(e)})),selected:$.relief})}
      </div>
      ${Hl(`reliefOther`,$.relief,$.reliefOther)}`,onChange(e){e.name===`relief`&&($.relief=Fl($.relief,e.value,e.checked),e.value===`other`&&(document.getElementById(`reliefOther-wrap`).hidden=!e.checked))},onInput(e){e.name===`reliefOther`&&($.reliefOther=e.value)}},impact:{title:()=>R(`episodeFlow.impactTitle`),lead:()=>R(`episodeFlow.impactLead`),body:()=>I`
      <div class="step-options">
        ${dn({name:`impact`,type:`checkbox`,legend:R(`episodeFlow.impactTitle`),options:zc.map(e=>({value:e,label:tl(e)})),selected:$.impact})}
      </div>
      ${Hl(`impactOther`,$.impact,$.impactOther)}`,onChange(e){if(e.name!==`impact`)return;$.impact=Fl($.impact,e.value,e.checked);let t=$.impact.filter(e=>e!==`none`);if(e.checked&&(e.value===`none`?t.length:$.impact.includes(`none`))){$.impact=e.value===`none`?[`none`]:t;for(let e of document.querySelectorAll(`input[name="impact"]`))e.checked=$.impact.includes(e.value)}document.getElementById(`impactOther-wrap`).hidden=!$.impact.includes(`other`)},onInput(e){e.name===`impactOther`&&($.impactOther=e.value)}},summary:{title:()=>R(`episodeFlow.summaryTitle`),lead:()=>R(`episodeFlow.summaryLead`),body:e=>{let t=kl(e),n=t.filter(e=>!e.value);return I`
        <div class="summary-status">
          ${e.endedAt?gn(R(`episode.statusEnded`),{neutral:!0}):gn(R(`episode.statusOngoing`),{live:!0})}
        </div>
        ${jl(t.filter(e=>e.value),{editable:!0})}
        ${n.length?I`<section class="summary-missing" aria-labelledby="missing-title">
              <h2 class="section-title" id="missing-title">${R(`episodeFlow.summaryMissing`)}</h2>
              <div class="summary-missing__list">
                ${n.map(e=>I`<button type="button" class="chip-btn" data-action="edit" data-step="${e.step}">
                    ${L(`plus`,{size:16})}${R(`episodeFlow.sections.${e.key}`)}
                  </button>`)}
              </div>
            </section>`:``}`}}};function Wl(){return z({header:B({back:`/today`}),body:I`<h1 class="screen-title" tabindex="-1">${R(`episode.title`)}</h1>
      <p class="screen-lead">${R(`episode.notFound`)}</p>`})}var Gl=e=>Ul[e.params.step]&&Pl().includes(e.params.step)?e.params.step:`type`;function Kl(e){let t=Ul[Gl(e)];return t.beforeLeave?.(),t.validate&&!t.validate()?!1:(Rl(),t.afterCommit?.(),!0)}var ql=(e,t)=>`/episode/${e.params.id}/details/${t}`,Jl=e=>e===`overall`?$.overall:$.symptoms[Number(e)],Yl={render(e){let t=mt(e.params.id);if(!t)return Wl();(!$||$.episodeId!==t.id)&&($=Ml(t));let n=Gl(e),r=Ul[n],i=Pl();return z({header:B({backAction:`prevStep`,step:i.indexOf(n)+1,total:i.length}),body:I`
        <h1 class="screen-title" tabindex="-1">${r.title(t)}</h1>
        ${r.lead?I`<p class="screen-lead">${r.lead(t)}</p>`:``}
        ${r.body(t)}`,footer:n===`summary`?V({label:R(`episodeFlow.save`),iconName:`check`,action:`save`,block:!0}):I`
              ${V({label:R(`common.continue`),action:`next`,block:!0})}
              ${V({label:R(`episode.saveLater`),variant:`ghost`,action:`later`,block:!0})}`})},onChange(e,t){if(e.type===`range`)return this.onInput(e,t);Ul[Gl(t)].onChange?.(e)},onInput(e,t){if(e.type===`range`){let t=Number(e.value);_l(Jl(e.dataset.index),t),bl(e.dataset.index,t)}else Ul[Gl(t)].onInput?.(e)},onSubmit(e,t){if(e.dataset.form===`customTrigger`){Vl(e.elements.custom.value)&&t.rerender();return}if(e.dataset.form!==`custom`)return;let n=lt(e.elements.custom.value);n&&($.symptoms.some(e=>e.key===n.key)||$.symptoms.push({key:n.key,intensity:null,pending:!0}),t.rerender())},actions:{...Tl,clear(e){let{index:t}=e.dataset;_l(Jl(t),null),bl(t,null),document.querySelector(`[data-action="restore"][data-index="${t}"]`).focus()},restore(e){let{index:t}=e.dataset;_l(Jl(t),5),bl(t,5),document.getElementById(`int-${t}`).focus()},next(e,t){if(Ul[Gl(t)].confirm?.(),!Kl(t))return;let n=Pl(),r=n[n.indexOf(Gl(t))+1],i=t.query.from===`summary`,o=i&&r!==`intensity`?`summary`:r;a(`${ql(t,o)}${i&&o!==`summary`?`?from=summary`:``}`,{replace:!0})},prevStep(e,t){if(!Kl(t))return;let n=Pl(),r=n.indexOf(Gl(t));t.query.from===`summary`?a(ql(t,`summary`),{replace:!0}):a(r>0?ql(t,n[r-1]):`/episode/${t.params.id}`,{replace:!0})},later(e,t){Kl(t)&&($=null,a(`/today`,{replace:!0}),Q(R(`episode.savedLater`)))},save(){Rl(),$=null,a(`/today`,{replace:!0}),Q(R(`episodeFlow.saved`))},edit(e,t){a(`${ql(t,e.dataset.step)}?from=summary`,{replace:!0})},addMed(e,t){Kl(t)&&a(`/treatment/new`)}}};function Xl(e){return I`
    <section class="card card--accent episode-live" aria-labelledby="live-title">
      <div class="episode-live__head">
        ${gn(R(`episode.statusOngoing`),{live:!0})}
        <span class="muted small">${R(`episode.since`,{time:Cc(e.startedAt)})}</span>
      </div>
      <div>
        <h2 class="card__title" id="live-title">${R(`episode.title`)}</h2>
        <p class="muted">${R(`episode.lasting`,{duration:kc(e.startedAt)})}</p>
      </div>
      <div class="btn-row">
        ${V({label:R(`episode.addDetails`),variant:`secondary`,action:`details`,compact:!0})}
        ${V({label:R(`episode.end`),variant:`secondary`,action:`endEpisode`,data:{id:e.id},compact:!0})}
      </div>
    </section>`}function Zl(e,t,n,{href:r,add:i,empty:a=!1}={}){let o=I`
    <span class="tile__label">${L(e,{size:18})}${t}</span>
    <span class="tile__value${a?` tile__value--empty`:``}">${n}</span>`;return r?I`<a class="tile tile--link" href="${r}">${o}</a>`:i?I`
    <div class="tile tile--with-add">
      ${o}
      <a class="tile__add" href="${i.href}" aria-label="${i.label}" title="${i.label}">${L(`plus`,{size:22,strokeWidth:2.25})}</a>
    </div>`:I`<div class="tile">${o}</div>`}function Ql(e){let t=new Map;for(let n of e)for(let e of n.symptoms){let n=t.get(e.key);t.set(e.key,n==null?e.intensity:Math.max(n,e.intensity??n))}return I`
    <ul class="sym-chips" aria-label="${R(`today.symptomsToday`)}">
      ${[...t].map(([e,t])=>I`<li class="sym-chip">${Gc(e)}${t==null?``:I` <strong>${t}</strong>`}</li>`)}
    </ul>`}function $l(){let e=I`<span class="visually-hidden">${R(`community.external`)}</span>`,t=(t,n)=>{let r=I`
      ${L(n)}
      <span class="list__text">
        <span class="list__label">${R(`community.${t}`)}</span>
        <span class="list__hint">${R(`community.${t}Hint`)}</span>
      </span>`;return ll[t]?I`
      <a class="list__row" href="${ll[t]}" target="_blank" rel="noopener noreferrer">
        ${r}
        <span class="community__ext">${L(`externalLink`,{size:18})}</span>
        ${e}
      </a>`:I`<div class="list__row">${r}${gn(R(`community.soon`),{neutral:!0})}</div>`};return I`
    <section class="section" aria-labelledby="community-title">
      <h2 class="section-title" id="community-title">${R(`community.title`)}</h2>
      <p class="community__lead">${R(`community.lead`)}</p>
      <div class="list">${t(`facebook`,`users`)}${t(`instagram`,`camera`)}${t(`discord`,`messages`)}</div>
      <div class="community-web">
        <h3 class="community-web__title">${R(`community.webTitle`)}</h3>
        <p class="muted">${R(`community.webText`)}</p>
        <a class="community-web__link" href="${ll.web}" target="_blank" rel="noopener noreferrer">
          ${R(`community.webUrl`)}${L(`externalLink`,{size:18})}${e}
        </a>
      </div>
      <p class="disclaimer">${L(`info`,{size:20})}<span>${R(`community.note`)}</span></p>
    </section>`}var eu={render(){let{name:e}=F(),t=Mt(),n=ht(),r=t.episodes.length+t.symptomLogs.length+t.intakes.length>0||!!t.sleep,i=t.sleep?[Oc(t.sleep.minutes),t.sleep.quality?nl(t.sleep.quality):``].filter(Boolean).join(` · `):``,a=`#/sleep?date=${M()}`,o=R(`today.nothingYet`);return rn(`today`,I`
      <header class="today-header">
        <h1 class="screen-title today-title" tabindex="-1">
          ${e?R(`today.greetingName`,{name:e}):R(`today.greeting`)}
        </h1>
        ${ln()}
        <p class="today-date">${xc()}</p>
      </header>

      ${n?Xl(n):``}

      <section class="card feeling" aria-labelledby="feeling-title">
        <h2 class="card__title" id="feeling-title">${R(`today.howAreYou`)}</h2>
        ${t.symptomLogs.length?Ql(t.symptomLogs):I`${$s({size:150})}<p class="muted">${R(`today.noEntries`)}</p>`}
        <div class="btn-row">
          ${V({label:R(`today.addSymptom`),iconName:`plus`,action:`addSymptom`,compact:!0})}
        </div>
      </section>

      <section class="section" aria-labelledby="overview-title">
        <h2 class="section-title" id="overview-title">${R(`today.overview`)}</h2>
        <div class="tiles">
          ${t.sleep?Zl(`bed`,R(`today.sleep`),i,{href:a}):Zl(`bed`,R(`today.sleep`),o,{empty:!0,add:{href:a,label:R(`sleep.add`)}})}
          ${Zl(`pill`,R(`today.meds`),t.intakes.length?$t(`plural.entries`,t.intakes.length):o,{empty:!t.intakes.length,add:{href:`#/medication-intake`,label:R(`today.logIntake`)}})}
        </div>
        ${r?cl(t):I`<p class="empty">${R(`today.entriesEmpty`)}</p>`}
      </section>

      ${$l()}`)},mount(e,t){if(!ht())return null;let n=setInterval(()=>t.rerender(),3e4);return()=>clearInterval(n)},actions:{addSymptom(){dl(),a(`/log/symptoms`)},details(){a(Nl(ht()))},async endEpisode(e,t){let{id:n}=e.dataset;e.disabled=!0,await Os(e.closest(`.episode-live`)),vt(n),t.rerender(),Q(R(`episode.endedToast`),{actionLabel:R(`common.undo`),onAction:()=>{xt(n),t.rerender()}})}}};function tu(){return z({header:B({back:`/today`}),body:I`<h1 class="screen-title" tabindex="-1">${R(`episode.title`)}</h1>
      <p class="screen-lead">${R(`episode.notFound`)}</p>`})}function nu(e){return z({variant:`screen--center`,header:B({back:`/today`}),body:I`
      <div class="episode-started">
        ${_n(`timer`,{large:!0})}
        <h1 class="screen-title" tabindex="-1">${R(`episode.started`)}</h1>
        <p class="big-time">
          <span class="big-time__label">${R(`episode.startedAt`)}</span>
          <time datetime="${e.startedAt}">${Sc(e.startedAt)}</time>
        </p>
        <p class="muted">${R(`episode.detailsLater`)}</p>
      </div>`,footer:I`
      ${V({label:R(`episode.addDetails`),action:`addDetails`,block:!0})}
      ${V({label:R(`episode.finishLater`),variant:`outline`,action:`finishLater`,block:!0})}
      <p class="mistake">
        <span>${R(`episode.mistake`)}</span>
        <button type="button" class="link-btn" data-action="cancelNew">${R(`episode.cancel`)}</button>
      </p>`})}function ru(e){let t=nt(e.id),n=qe().filter(t=>t.episodeId===e.id);return I`
    ${t.length?I`<section class="section"><h2 class="section-title">${R(`episode.linkedSymptoms`)}</h2>${cl({symptomLogs:t})}</section>`:``}
    ${n.length?I`<section class="section"><h2 class="section-title">${R(`episode.linkedIntakes`)}</h2>${cl({intakes:n})}</section>`:``}`}function iu(e){let t=!e.endedAt,n=Al(e),r=kl(e,{withTime:!1}).filter(e=>e.value);return z({header:B({back:`/today`}),body:I`
      <div class="episode-head">
        <h1 class="screen-title" tabindex="-1">${R(`episode.title`)}</h1>
        ${t?gn(R(`episode.statusOngoing`),{live:!0}):gn(R(`episode.statusEnded`),{neutral:!0})}
      </div>
      <p class="screen-lead">${xc(new Date(e.startedAt))}</p>
      <dl class="facts">
        <div class="fact">
          <dt>${R(`episode.startedAt`)}</dt>
          <dd>${Sc(e.startedAt)}</dd>
        </div>
        <div class="fact">
          <dt>${R(`episode.endedAt`)}</dt>
          <dd>${t?`—`:Sc(e.endedAt)}</dd>
        </div>
        <div class="fact">
          <dt>${R(`episode.duration`)}</dt>
          <dd>${kc(e.startedAt,e.endedAt??new Date)}</dd>
        </div>
      </dl>
      ${n?I`<section class="section" aria-labelledby="details-title">
            <h2 class="section-title" id="details-title">${R(`episode.details`)}</h2>
            ${jl(r)}
          </section>`:``}
      ${ru(e)}`,footer:I`
      ${t?V({label:R(`episode.end`),action:`end`,block:!0}):``}
      ${V({label:R(n?`episode.editDetails`:`episode.addDetails`),variant:t?`secondary`:`primary`,action:`addDetails`,block:!0})}
      ${t||n?``:V({label:R(`episode.saveLater`),variant:`secondary`,action:`saveLater`,block:!0})}
      ${V({label:R(`episode.delete`),variant:`danger`,action:`delete`,block:!0})}`})}var au={render(e){let t=mt(e.params.id);return t?e.query.new===`1`&&!t.endedAt?nu(t):iu(t):tu()},actions:{addDetails(e,t){a(Nl(mt(t.params.id)),{replace:t.query.new===`1`})},saveLater(){a(`/today`,{replace:!0}),Q(R(`episode.savedLater`))},finishLater(){a(`/today`,{replace:!0})},cancelNew(e,t){let n=St(t.params.id);a(`/today`,{replace:!0}),Q(R(`episode.cancelledToast`),{actionLabel:R(`common.undo`),onAction:()=>{Ct(n),t.rerender()}})},end(e,t){let{id:n}=t.params;vt(n),t.rerender(),Q(R(`episode.endedToast`),{actionLabel:R(`common.undo`),onAction:()=>{xt(n),t.rerender()}})},async delete(e,t){if(!await Ns({title:R(`episode.deleteTitle`),text:R(`episode.deleteText`),confirmLabel:R(`episode.delete`)}))return;let n=St(t.params.id);s(`/today`),Q(R(`episode.deletedToast`),{actionLabel:R(`common.undo`),onAction:()=>{Ct(n),t.rerender()}})}}};function ou(e){return I`
    <li>
      <a class="entry" href="#/treatment/${e.id}/intake" data-replace>
        <span class="entry__main">
          <span class="entry__title">${[e.name,e.dose].filter(Boolean).join(` · `)}</span>
          ${e.frequency?I`<span class="entry__meta">${e.frequency}</span>`:``}
        </span>
        ${L(`chevronRight`,{size:20})}
      </a>
    </li>`}function su(e,t){let n=t.filter(t=>t.type===e);return n.length?I`
    <section class="section" aria-labelledby="pick-${e}">
      <h2 class="section-title" id="pick-${e}">${R(`treatment.${e}`)}</h2>
      <ul class="entries">${n.map(ou)}</ul>
    </section>`:``}var cu={render(){let e=Be();return z({header:B({back:`/today`}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`quickIntake.title`)}</h1>
        ${e.length?I`<p class="screen-lead">${R(`quickIntake.lead`)}</p>${su(`acute`,e)}${su(`preventive`,e)}`:I`<p class="screen-lead">${R(`quickIntake.empty`)}</p>`}`,footer:V({label:R(`quickIntake.add`),iconName:`plus`,variant:e.length?`secondary`:`primary`,action:`add`,block:!0})})},actions:{add(){a(`/treatment/new`)}}},lu=[0,1,5,15];function uu(e){let t=j();return I`
    <section class="profile-section" aria-labelledby="security-title">
      <h2 id="security-title">${R(`security.title`)}</h2>
      <div class="list">
        ${hn({name:`appLock`,label:R(`security.pin`),hint:R(t?`security.pinOnHint`:`security.pinOffHint`),checked:t,iconName:`lock`})}
        ${t?I`
              <a class="list__row" href="#/security/pin?mode=change">
                ${L(`keyRound`)}<span class="list__label">${R(`security.changePin`)}</span>${L(`chevronRight`,{size:20})}
              </a>
              <div class="list__field">
                <label class="field__label" for="f-autoLock">${R(`security.autoLock`)}</label>
                <select class="field__input" id="f-autoLock" name="autoLock">
                  ${lu.map(t=>I`<option value="${t}"${t===(e.autoLockMinutes??1)?I` selected`:``}>
                      ${R(`security.autoLockOptions.m${t}`)}
                    </option>`)}
                </select>
              </div>`:``}
        <label class="list__row list__row--switch is-disabled" for="f-biometrics">
          ${L(`scanFace`)}
          <span class="list__text">
            <span class="list__label">${R(`security.biometrics`)}</span>
            <span class="list__hint" id="f-biometrics-hint">${R(`security.biometricsHint`)}</span>
          </span>
          <input class="switch" type="checkbox" role="switch" id="f-biometrics" disabled aria-describedby="f-biometrics-hint" />
        </label>
      </div>
    </section>`}function du(){let e=new Blob([JSON.stringify(At(),null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`vestie-${M()}.json`,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}var fu={render(){let e=F();return rn(`profile`,I`
      <h1 class="screen-title" tabindex="-1">${R(`profile.title`)}</h1>

      <section class="profile-section" aria-labelledby="me-title">
        <h2 id="me-title">${R(`profile.me`)}</h2>
        ${H({label:R(`profile.name`),name:`name`,value:e.name,placeholder:R(`profile.namePlaceholder`),hint:R(`profile.nameHint`),autocomplete:`given-name`,maxlength:40})}
      </section>

      <section class="profile-section" aria-labelledby="lang-title">
        <h2 id="lang-title">${R(`profile.language`)}</h2>
        <label class="visually-hidden" for="f-language">${R(`profile.language`)}</label>
        <select class="field__input" id="f-language" name="language">
          ${Gt.map(t=>I`<option value="${t}" lang="${t}"${t===e.language?I` selected`:``}>${Qt(t,`language.${t}`)}</option>`)}
        </select>
      </section>

      <section class="profile-section" aria-labelledby="tracking-title">
        <h2 id="tracking-title">${R(`profile.tracking`)}</h2>
        <div class="list">
          ${hn({name:`cycleTracking`,label:R(`profile.cycle`),checked:e.cycleTracking===!0,iconName:`calendar`})}
          ${hn({name:`reminderEnabled`,label:R(`profile.reminders`),checked:e.reminder.enabled,iconName:`bell`})}
          ${e.reminder.enabled?I`<div class="list__field">
                ${H({label:R(`profile.reminderTime`),name:`reminderTime`,type:`time`,value:e.reminder.time})}
              </div>`:``}
        </div>
      </section>

      <section class="profile-section" aria-labelledby="display-title">
        <h2 id="display-title">${R(`profile.display`)}</h2>
        <div class="list">
          <div class="list__field list__field--first">
            <span class="field__label" aria-hidden="true">${R(`profile.appearance`)}</span>
            ${fn({name:`theme`,legend:R(`profile.appearance`),selected:e.theme??`system`,options:Ps.map(e=>({value:e,label:R(`profile.themes.${e}`)}))})}
          </div>
          ${hn({name:`reduceMotion`,label:R(`profile.reduceMotion`),hint:R(`profile.reduceMotionHint`),checked:e.reduceMotion,iconName:`sparkles`})}
        </div>
      </section>

      <section class="profile-section" aria-labelledby="integrations-title">
        <h2 id="integrations-title">${R(`profile.integrations`)}</h2>
        <div class="list">
          <div class="list__row">
            ${L(`watch`)}
            <span class="list__text">
              <span class="list__label">${R(`profile.health`)}</span>
              <span class="list__hint">${R(`profile.healthHint`)}</span>
              <span class="list__chip">${gn(R(`profile.comingSoon`),{neutral:!0})}</span>
            </span>
          </div>
        </div>
      </section>

      ${uu(e)}

      <section class="profile-section" aria-labelledby="privacy-title">
        <h2 id="privacy-title">${R(`profile.privacy`)}</h2>
        <div class="list">
          <div class="list__row">
            ${L(`smartphone`)}
            <span class="list__text">
              <span class="list__label">${R(`privacy.deviceOnly`)}</span>
              <span class="list__hint">${R(`privacy.deviceOnlyHint`)}</span>
            </span>
          </div>
          <button type="button" class="list__row" data-action="exportData">
            ${L(`download`)}
            <span class="list__text">
              <span class="list__label">${R(`privacy.export`)}</span>
              <span class="list__hint">${R(`privacy.exportHint`)}</span>
            </span>
          </button>
          <a class="list__row" href="#/privacy-policy">
            ${L(`fileText`)}
            <span class="list__label">${R(`privacyPolicy.title`)}</span>
            ${L(`chevronRight`,{size:20})}
          </a>
          <div class="list__row list__row--stacked">
            ${L(`shield`)}
            <span class="list__text">
              <span class="list__label">${R(`privacy.consent`)}</span>
              ${e.consent?.healthDataAt?I`<span class="list__hint">${R(`privacy.consentGiven`,{date:Tc(e.consent.healthDataAt)})}</span>`:``}
              <button type="button" class="link-btn list__action" data-action="withdrawConsent">${R(`privacy.withdraw`)}</button>
            </span>
          </div>
          <button type="button" class="list__row list__row--danger" data-action="deleteAll">
            ${L(`trash`)}
            <span class="list__label">${R(`profile.deleteAll`)}</span>
          </button>
        </div>
      </section>

      <div class="section">
        ${V({label:R(`profile.logout`),variant:`outline`,iconName:`logOut`,action:`logout`,block:!0})}
      </div>

      <p class="disclaimer">${L(`info`,{size:20})}<span>${R(`profile.disclaimer`)}</span></p>`,{header:B({back:`/today`})})},onChange(e,t){let{reminder:n}=F();switch(e.name){case`name`:Le({name:e.value.trim(),nameSetAt:e.value.trim()?new Date().toISOString():null}),Q(R(`profile.saved`));break;case`language`:Jt(e.value),Le({language:e.value}),re({language:e.value}),t.rerender();break;case`theme`:Le({theme:e.value}),re({theme:e.value}),Ls(e.value);break;case`appLock`:a(`/security/pin?mode=${e.checked?`set`:`disable`}`);break;case`autoLock`:Le({autoLockMinutes:Number(e.value)}),Q(R(`profile.saved`));break;case`cycleTracking`:Le({cycleTracking:e.checked});break;case`reminderEnabled`:Le({reminder:{...n,enabled:e.checked}}),t.rerender(),e.checked&&Ds(document.querySelector(`.list__field`));break;case`reduceMotion`:Le({reduceMotion:e.checked}),bs();break;case`reminderTime`:e.value&&Le({reminder:{...n,time:e.value}})}},actions:{exportData(){du(),Q(R(`privacy.exportDone`))},async logout(){j()?Us():await Ns({title:R(`profile.logoutNoPinTitle`),text:R(`profile.logoutNoPinText`),confirmLabel:R(`profile.logoutNoPinConfirm`)})&&a(`/security/pin?mode=set&logout=1`)},async withdrawConsent(){await Ns({title:R(`privacy.withdrawTitle`),text:R(`privacy.withdrawText`),confirmLabel:R(`privacy.withdrawConfirm`)})&&(Lt(),bs(),a(`/start/language`,{replace:!0}))},async deleteAll(){await Ns({title:R(`profile.deleteAllTitle`),text:R(`profile.deleteAllText`),confirmLabel:R(`profile.deleteAllConfirm`)})&&(Lt(),bs(),a(`/start/language`,{replace:!0}))}}},pu=`/log/symptoms`;function mu(){let e=fl().symptoms.length,t=document.getElementById(`log-continue`);t.disabled=e===0,t.querySelector(`span`).textContent=e?R(`log.continueCount`,{n:e}):R(`common.continue`)}var hu={render(){let e=fl(),{step:t,total:n}=hl(pu),r=e.symptoms.map(e=>e.key),i=r.length;return z({header:B({back:`/today`,step:t,total:n}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`log.symptomsTitle`)}</h1>
        <p class="screen-lead">${R(`log.symptomsLead`)}</p>

        <div class="search">
          ${L(`search`,{size:20})}
          <input class="field__input search__input" type="search" id="symptom-search" autocomplete="off"
            placeholder="${R(`log.search`)}" aria-label="${R(`log.search`)}" />
        </div>

        ${wl({name:`symptom`,legend:R(`log.symptomsTitle`),items:Sl(),selected:r,search:!0})}
        <p class="empty" id="sym-empty" hidden>${R(`log.noMatch`)}</p>

        <form class="custom-add" data-form="custom">
          <label class="field__label" for="custom-symptom">${R(`log.custom`)}</label>
          <div class="custom-add__row">
            <input class="field__input" id="custom-symptom" name="custom" maxlength="40" autocomplete="off"
              placeholder="${R(`log.customPlaceholder`)}" />
            <button type="submit" class="btn btn--secondary btn--compact">${L(`plus`,{size:20})}<span>${R(`log.customAdd`)}</span></button>
          </div>
        </form>`,footer:V({label:i?R(`log.continueCount`,{n:i}):R(`common.continue`),action:`next`,id:`log-continue`,disabled:i===0,block:!0})})},onInput(e){if(e.id!==`symptom-search`)return;let t=xl(e.value.trim()),n=0;for(let e of document.querySelectorAll(`.sym-cell`)){let r=!t||e.dataset.search.includes(t);e.hidden=!r,r&&(n+=1)}document.getElementById(`sym-empty`).hidden=n>0},onChange(e){if(e.name!==`symptom`)return;let t=fl();e.checked?t.symptoms.push({key:e.value,intensity:null,pending:!0}):t.symptoms=t.symptoms.filter(t=>t.key!==e.value),mu()},onSubmit(e,t){if(e.dataset.form!==`custom`)return;let n=lt(e.elements.custom.value);if(!n)return;let r=fl();r.symptoms.some(e=>e.key===n.key)||r.symptoms.push({key:n.key,intensity:null,pending:!0}),t.rerender(),document.getElementById(`custom-symptom`).value=``},actions:{...Tl,next(){fl().symptoms.length&&a(hl(pu).next,{replace:!0})}}},gu=`/log/intensity`,_u={render(){let{symptoms:e}=fl(),{step:t,total:n}=hl(gu);return z({header:B({backAction:`prevStep`,step:t,total:n}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`log.intensityTitle`)}</h1>
        <p class="screen-lead">${R(`log.intensityLead`)}</p>
        <div class="intensity-list">
          ${e.map((e,t)=>yl({index:t,label:Gc(e.key),value:gl(e),iconName:Kc(e.key)}))}
        </div>`,footer:I`
        ${V({label:R(`common.continue`),action:`next`,block:!0})}
        ${V({label:R(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onInput(e){if(e.type!==`range`)return;let t=Number(e.dataset.index);_l(fl().symptoms[t],Number(e.value)),bl(t,Number(e.value))},onChange(e){this.onInput(e)},actions:{clear(e){let t=Number(e.dataset.index);_l(fl().symptoms[t],null),bl(t,null),document.querySelector(`[data-action="restore"][data-index="${t}"]`).focus()},restore(e){let t=Number(e.dataset.index);_l(fl().symptoms[t],5),bl(t,5),document.getElementById(`int-${t}`).focus()},next(){fl().symptoms.forEach(vl),a(hl(gu).next,{replace:!0})},skip(){for(let e of fl().symptoms)_l(e,null);a(hl(gu).next,{replace:!0})},prevStep(){a(hl(gu).prev,{replace:!0})}}},vu=`/log/details`;function yu(e){return e.episodeId?mt(e.episodeId):Ce(e.date)?ht():null}function bu(e){return Ce(ve(e.date))?R(`log.whenToday`,{time:e.time}):R(`log.whenOn`,{date:xc(ve(e.date)),time:e.time})}var xu={render(){let e=fl(),{step:t,total:n}=hl(vu),r=yu(e);return z({header:B({backAction:`prevStep`,step:t,total:n}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`log.detailsTitle`)}</h1>
        <p class="screen-lead">${R(`log.detailsLead`)}</p>
        <div class="step-options">
          ${dn({name:`duration`,legend:R(`log.detailsTitle`),options:jc.map(e=>({value:e,label:Yc(e)})),selected:e.duration})}
        </div>

        <fieldset class="form-section">
          <legend class="section-title">${R(`log.when`)}</legend>
          <!-- Čas je predvyplnený (teraz alebo deň z kalendára); polia sa ukážu až na požiadanie -->
          <div class="when-summary"${e.editTime?I` hidden`:``}>
            <span>${bu(e)}</span>
            <button type="button" class="link-btn" data-action="changeTime" aria-controls="when-fields">${R(`log.changeTime`)}</button>
          </div>
          <div class="field-row" id="when-fields"${e.editTime?``:I` hidden`}>
            <div class="field">
              <label class="field__label" for="f-date">${R(`log.date`)}</label>
              <input class="field__input" type="date" id="f-date" name="date" value="${e.date}" max="${M()}" required />
            </div>
            <div class="field">
              <label class="field__label" for="f-time">${R(`log.time`)}</label>
              <input class="field__input" type="time" id="f-time" name="time" value="${e.time}" required />
            </div>
          </div>
          ${r?dn({name:`linkEpisode`,type:`checkbox`,legend:R(`log.linkEpisode`),options:[{value:`yes`,label:`${R(`log.linkEpisode`)} (${R(`episode.since`,{time:Sc(r.startedAt)})})`}],selected:e.linkEpisode?`yes`:null}):``}
        </fieldset>

        <div class="form-section">
          ${H({label:R(`log.note`),name:`note`,value:e.note,multiline:!0,optional:!0})}
        </div>`,footer:V({label:R(`log.save`),action:`save`,iconName:`check`,block:!0})})},onChange(e){let t=fl();e.name===`duration`&&(t.duration=e.value),e.name===`date`&&e.value&&(t.date=e.value),e.name===`time`&&e.value&&(t.time=e.value),e.name===`linkEpisode`&&(t.linkEpisode=e.checked)},onInput(e){e.name===`note`&&(fl().note=e.value)},actions:{changeTime(){fl().editTime=!0,document.querySelector(`.when-summary`).hidden=!0,document.getElementById(`when-fields`).hidden=!1,document.getElementById(`f-date`).focus()},save(){let e=fl(),t=yu(e);rt({id:e.id,occurredAt:be(e.date,e.time),symptoms:e.symptoms,vertigoType:e.vertigoType,duration:e.duration,note:e.note,episodeId:t&&e.linkEpisode?t.id:null}),pl(),s(`/today`),Q(R(`log.saved`))},prevStep(){a(hl(vu).prev,{replace:!0})}}};function Su(e){return I`
    <ul class="sym-rows">
      ${e.symptoms.map(e=>I`
          <li class="sym-row">
            <span class="icon-badge">${L(Kc(e.key),{size:22})}</span>
            <span class="sym-row__label">${Gc(e.key)}</span>
            <span class="sym-row__value ${e.intensity==null?`muted`:``}">${qc(e.intensity)}</span>
          </li>`)}
    </ul>`}var Cu={render(e){let t=tt(e.params.id);if(!t)return z({header:B({back:`/today`}),body:I`<h1 class="screen-title" tabindex="-1">${R(`symptomLog.title`)}</h1>
          <p class="screen-lead">${R(`symptomLog.notFound`)}</p>`});let n=t.episodeId?mt(t.episodeId):null;return z({header:B({back:`/today`}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`symptomLog.title`)}</h1>
        <p class="screen-lead">${xc(new Date(t.occurredAt))} · ${Sc(t.occurredAt)}</p>
        ${Su(t)}
        <dl class="facts">
          ${t.duration?I`<div class="fact"><dt>${R(`symptomLog.duration`)}</dt><dd>${Yc(t.duration)}</dd></div>`:``}
          ${n?I`<div class="fact"><dt>${R(`symptomLog.episode`)}</dt>
                <dd><a href="#/episode/${n.id}">${R(`episode.since`,{time:Sc(n.startedAt)})}</a></dd></div>`:``}
        </dl>
        ${t.note?I`<h2 class="section-title section">${R(`symptomLog.note`)}</h2><p class="note-text">${t.note}</p>`:``}`,footer:I`
        ${V({label:R(`symptomLog.edit`),variant:`secondary`,iconName:`pencil`,action:`edit`,block:!0})}
        ${V({label:R(`symptomLog.delete`),variant:`danger`,action:`delete`,block:!0})}`})},actions:{edit(e,t){dl({logId:t.params.id}),a(`/log/symptoms`)},async delete(e,t){if(!await Ns({title:R(`symptomLog.deleteTitle`),text:R(`symptomLog.deleteText`),confirmLabel:R(`symptomLog.delete`)}))return;let n=it(t.params.id);s(`/today`),Q(R(`symptomLog.deletedToast`),{actionLabel:R(`common.undo`),onAction:()=>{at(n),t.rerender()}})}}};function wu(e){let t=qe(e.id)[0];return I`
    <li>
      <a class="entry" href="#/treatment/${e.id}">
        <span class="entry__main">
          <span class="entry__title">${[e.name,e.dose].filter(Boolean).join(` · `)}</span>
          <span class="entry__meta">
            ${[e.frequency,t?R(`treatment.lastTaken`,{when:Cc(t.takenAt)}):R(`treatment.neverTaken`)].filter(Boolean).join(` · `)}
          </span>
        </span>
        ${L(`chevronRight`,{size:20})}
      </a>
    </li>`}function Tu(e,t){let n=t.filter(t=>t.type===e);return I`
    <section class="section" aria-labelledby="group-${e}">
      <h2 class="section-title" id="group-${e}">${R(`treatment.${e}`)}</h2>
      ${n.length?I`<ul class="entries">${n.map(wu)}</ul>`:I`<p class="empty">${R(`treatment.noneOfType`)}</p>`}
    </section>`}var Eu={render(){let e=Be();return rn(`treatment`,I`
        ${un(R(`treatment.title`))}
        <p class="screen-lead">${R(`treatment.lead`)}</p>
        ${e.length?I`<p class="treatment-hint">${R(`treatment.hint`)}</p>`:``}
        ${e.length?I`${Tu(`preventive`,e)}${Tu(`acute`,e)}`:I`<p class="empty section">${R(`treatment.empty`)}</p>`}
        <div class="section">
          ${V({label:R(`treatment.add`),iconName:`plus`,variant:e.length?`secondary`:`primary`,action:`add`,block:!0})}
        </div>
        <p class="disclaimer">${L(`info`,{size:20})}<span>${R(`treatment.disclaimer`)}</span></p>`)},actions:{add(){a(`/treatment/new`)}}},Du=20,Ou=(e,t)=>t?I`<div class="fact"><dt>${e}</dt><dd>${t}</dd></div>`:``;function ku(e){let t=[e.dose,e.effect?Xc(e.effect):R(`treatment.effectMissing`),e.episodeId?R(`treatment.inEpisode`):``].filter(Boolean);return I`
    <li>
      <a class="entry" href="#/intake/${e.id}">
        <span class="entry__main">
          <span class="entry__title">${wc(e.takenAt)}</span>
          <span class="entry__meta">${t.join(` · `)}</span>
        </span>
        ${L(`chevronRight`,{size:20})}
      </a>
    </li>`}var Au={render(e){let t=Ve(e.params.id);if(!t)return z({header:B({back:`/treatment`}),body:I`<h1 class="screen-title" tabindex="-1">${R(`treatment.title`)}</h1>
          <p class="screen-lead">${R(`treatment.notFound`)}</p>`});let n=qe(t.id),r=e.query.all===`1`,i=Bc.map(e=>({key:e,count:n.filter(t=>t.effect===e).length})).filter(e=>e.count);return z({header:B({back:`/treatment`}),body:I`
        <div class="episode-head">
          <h1 class="screen-title" tabindex="-1">${t.name}</h1>
          ${gn(R(`medications.types.${t.type}`),{neutral:!0})}
        </div>
        <dl class="facts">
          ${Ou(R(`treatment.dose`),t.dose)}
          ${Ou(R(`treatment.frequency`),t.frequency)}
          ${Ou(R(`treatment.taken`),$t(`plural.times`,n.length))}
        </dl>
        ${t.note?I`<p class="note-text section-sm">${t.note}</p>`:``}

        ${i.length?I`<section class="section" aria-labelledby="effect-title">
              <h2 class="section-title" id="effect-title">${R(`treatment.effectSummary`)}</h2>
              <ul class="sym-chips sym-chips--start">
                ${i.map(e=>I`<li class="sym-chip">${Xc(e.key)} <strong>${$t(`plural.times`,e.count)}</strong></li>`)}
              </ul>
            </section>`:``}

        <section class="section" aria-labelledby="history-title">
          <h2 class="section-title" id="history-title">${R(`treatment.history`)}</h2>
          ${n.length?I`<ul class="entries">${(r?n:n.slice(0,Du)).map(ku)}</ul>
                ${!r&&n.length>Du?I`<button type="button" class="link-btn section-sm" id="show-all" data-action="showAll">
                      ${R(`treatment.showAll`,{n:n.length})}
                    </button>`:``}`:I`<p class="empty">${R(`treatment.historyEmpty`)}</p>`}
        </section>

        <div class="list section">
          <a class="list__row" href="#/treatment/${t.id}/edit">
            ${L(`pencil`)}<span class="list__label">${R(`treatment.edit`)}</span>${L(`chevronRight`,{size:20})}
          </a>
          <button type="button" class="list__row list__row--danger" data-action="delete">
            ${L(`trash`)}<span class="list__label">${R(`treatment.delete`)}</span>
          </button>
        </div>
        <p class="disclaimer">${L(`info`,{size:20})}<span>${R(`treatment.disclaimer`)}</span></p>`,footer:V({label:R(`treatment.logIntake`),iconName:`plus`,action:`logIntake`,block:!0})})},actions:{showAll(e,t){o(`/treatment/${t.params.id}?all=1`),t.rerender()},logIntake(e,t){a(`/treatment/${t.params.id}/intake`)},async delete(e,t){if(!await Ns({title:R(`treatment.deleteTitle`),text:R(`treatment.deleteText`),confirmLabel:R(`treatment.delete`)}))return;let n=Ge(t.params.id);s(`/treatment`),Q(R(`treatment.deletedToast`),{actionLabel:R(`common.undo`),onAction:()=>{Ke(n),t.rerender()}})}}};function ju(e,t){if(t===`edit`){let t=Je(e.params.id);return{intake:t,medication:t?Ve(t.medicationId):null}}return{intake:null,medication:Ve(e.params.id)}}function Mu({mode:e}){return{render(t){let{intake:n,medication:r}=ju(t,e),i=r?`/treatment/${r.id}`:`/treatment`;if(!r||e===`edit`&&!n)return z({header:B({back:i}),body:I`<h1 class="screen-title" tabindex="-1">${R(`intake.title`)}</h1>
            <p class="screen-lead">${R(`intake.notFound`)}</p>`});let a=n?new Date(n.takenAt):new Date,o=n?M(a):t.query.date??M(a);return z({form:!0,header:B({back:i}),body:I`
          <h1 class="screen-title" tabindex="-1">${R(n?`intake.editTitle`:`intake.title`)}</h1>
          <p class="screen-lead">${[r.name,r.dose].filter(Boolean).join(` · `)}</p>
          <div class="form-stack">
            <div class="field-row">
              ${H({label:R(`intake.date`),name:`date`,type:`date`,value:o})}
              ${H({label:R(`intake.time`),name:`time`,type:`time`,value:ye(a)})}
            </div>
            ${H({label:R(`intake.dose`),name:`dose`,value:n?.dose??r.dose,optional:!0})}
            <fieldset class="form-section form-section--tight">
              <legend class="field__label">${R(`intake.effect`)}</legend>
              <p class="field__hint">${R(`intake.effectHint`)}</p>
              ${dn({name:`effect`,legend:R(`intake.effect`),options:Bc.map(e=>({value:e,label:Xc(e)})),selected:n?.effect})}
            </fieldset>
            ${H({label:R(`intake.note`),name:`note`,value:n?.note??``,multiline:!0,optional:!0})}
          </div>`,footer:I`
          ${V({label:R(`intake.save`),type:`submit`,iconName:`check`,block:!0})}
          ${n?V({label:R(`intake.delete`),variant:`danger`,action:`delete`,block:!0}):``}`})},onSubmit(t,n){let{intake:r,medication:i}=ju(n,e);if(!i)return;let a=new FormData(t),o=String(a.get(`date`)||M()),c={medicationId:i.id,takenAt:be(o,String(a.get(`time`)||ye())),dose:String(a.get(`dose`)??``),effect:a.get(`effect`),note:String(a.get(`note`)??``)};r?Qe(r.id,c):Ze(c),Q(R(`intake.saved`)),s(`/treatment/${i.id}`)},actions:{async delete(t,n){let{intake:r,medication:i}=ju(n,e);if(!await Ns({title:R(`intake.deleteTitle`),text:R(`intake.deleteText`),confirmLabel:R(`intake.delete`)}))return;let a=$e(r.id);s(`/treatment/${i.id}`),Q(R(`intake.deletedToast`),{actionLabel:R(`common.undo`),onAction:()=>{et(a),n.rerender()}})}}}}function Nu(e){let t=jt(e);return{entries:t,count:t.symptomLogs.length+t.episodes.length,episode:t.episodes.length>0,symptoms:t.symptomLogs.length>0,period:t.period}}function Pu(){let e=new Date(2024,0,1),t=new Intl.DateTimeFormat(Yt(),{weekday:`short`});return Array.from({length:7},(n,r)=>{let i=t.format(xe(e,r)).replace(`.`,``);return i.charAt(0).toLocaleUpperCase(Yt())+i.slice(1)})}function Fu(e,t,{isToday:n,isSelected:r}){let i=[xc(ve(e))];return n&&i.push(R(`calendar.today`)),t.episode&&i.push(R(`calendar.summaryEpisode`)),t.count&&i.push(R(`calendar.summaryEntries`,{n:t.count})),t.period&&i.push(R(`calendar.summaryPeriod`)),!t.count&&!t.period&&i.push(R(`calendar.summaryNone`)),r&&i.push(R(`calendar.selected`)),i.join(`, `)}function Iu(e,{inMonth:t,selectedKey:n,todayKey:r,cycleOn:i}){let a=Nu(e),o=e===r,s=e===n;return I`
    <button type="button" class="${[`cal-day`,t?``:`cal-day--outside`,a.episode?`cal-day--episode`:``,o?`cal-day--today`:``,s?`cal-day--selected`:``].filter(Boolean).join(` `)}" id="day-${e}" data-action="selectDay" data-day="${e}"
      aria-label="${Fu(e,a,{isToday:o,isSelected:s})}"${s?I` aria-pressed="true"`:I` aria-pressed="false"`}>
      <span class="cal-day__num" aria-hidden="true">${Number(e.slice(8))}</span>
      <span class="cal-day__marks" aria-hidden="true">${a.symptoms?I`<span class="cal-dot"></span>`:``}</span>
      ${i&&a.period?I`<span class="cal-period" aria-hidden="true"></span>`:``}
    </button>`}function Lu(e,t,n){let r=Te(e),i=(r.getDay()+6)%7,a=xe(r,-i),o=M(),s=Math.ceil((i+new Date(r.getFullYear(),r.getMonth()+1,0).getDate())/7),c=Array.from({length:s*7},(e,t)=>M(xe(a,t)));return I`
    <div class="cal">
      <div class="cal-weekdays" aria-hidden="true">${Pu().map(e=>I`<span>${e}</span>`)}</div>
      <div class="cal-grid">
        ${c.map(r=>Iu(r,{inMonth:r.startsWith(e),selectedKey:t,todayKey:o,cycleOn:n}))}
      </div>
    </div>`}function Ru(e,t){let{entries:n,count:r}=Nu(e),i=r+n.intakes.length>0||!!n.sleep,a=e>M();return I`
    <section class="section cal-detail" aria-labelledby="day-title">
      <h2 class="section-title" id="day-title">${xc(ve(e))}</h2>
      ${i?cl(n):I`<p class="empty">${R(`calendar.dayEmpty`)}</p>`}
      ${t?I`<div class="list cal-period-toggle">
            <label class="list__row list__row--switch" for="f-period">
              ${L(`droplet`)}
              <span class="list__label">${R(`calendar.periodMark`)}</span>
              <input class="switch" type="checkbox" role="switch" id="f-period" name="period" data-day="${e}"${n.period?I` checked`:``} />
            </label>
          </div>`:``}
      ${a?``:I`<div class="cal-detail__actions">
            ${V({label:R(`calendar.addSymptom`),iconName:`plus`,variant:`secondary`,action:`addSymptom`,data:{day:e},block:!0})}
            ${n.sleep?``:V({label:R(`sleep.add`),iconName:`bed`,variant:`secondary`,action:`addSleep`,data:{day:e},block:!0})}
          </div>`}
    </section>`}var zu={render(e){let t=M(),n=e.query.day??t,r=e.query.month??n.slice(0,7),i=F().cycleTracking===!0,a=r===we();return rn(`calendar`,I`
        ${un(R(`calendar.title`))}
        <div class="cal-head">
          <button type="button" class="icon-btn" id="cal-prev" data-action="month" data-month="${Ee(r,-1)}" aria-label="${R(`calendar.prev`)}">
            ${L(`chevronLeft`)}
          </button>
          <h2 class="cal-head__title" aria-live="polite">${Ec(Te(r))}</h2>
          <button type="button" class="icon-btn" id="cal-next" data-action="month" data-month="${Ee(r,1)}" aria-label="${R(`calendar.next`)}">
            ${L(`chevronRight`)}
          </button>
        </div>
        ${a?``:I`<button type="button" class="link-btn cal-today-link" data-action="goToday">${R(`calendar.backToday`)}</button>`}
        ${Lu(r,n,i)}
        <ul class="cal-legend" aria-label="${R(`calendar.legend`)}">
          <li><span class="cal-legend__mark cal-legend__mark--episode" aria-hidden="true"></span>${R(`calendar.legendEpisode`)}</li>
          <li><span class="cal-legend__mark" aria-hidden="true"><span class="cal-dot"></span></span>${R(`calendar.legendSymptoms`)}</li>
          ${i?I`<li><span class="cal-legend__mark" aria-hidden="true"><span class="cal-period cal-period--legend"></span></span>${R(`calendar.legendPeriod`)}</li>`:``}
        </ul>
        ${Ru(n,i)}`)},onChange(e,t){e.name===`period`&&(Tt(e.dataset.day),t.rerender())},actions:{month(e,t){let n=t.query.day;o(`/calendar?month=${e.dataset.month}${n?`&day=${n}`:``}`),t.rerender()},goToday(e,t){o(`/calendar`),t.rerender(),document.getElementById(`day-${M()}`)?.focus()},selectDay(e,t){let n=e.dataset.day;o(`/calendar?month=${n.slice(0,7)}&day=${n}`),t.rerender(),document.getElementById(`day-title`)?.scrollIntoView({block:`nearest`})},addSymptom(e){dl({date:e.dataset.day}),a(`/log/symptoms`)},addSleep(e){a(`/sleep?date=${e.dataset.day}`)}}};function Bu(e){return{from:M(xe(new Date,-(e-1))),to:M()}}function Vu(e){let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return[...t].map(([e,t])=>({key:e,count:t})).sort((e,t)=>t.count-e.count)}var Hu=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:null;function Uu({from:e,to:t}){let{symptomLogs:n,episodes:r,medicationIntakes:i,medications:a,cycleEntries:o,sleepLogs:s}=At(),c=s.filter(n=>n.date>=e&&n.date<=t).sort((e,t)=>e.date.localeCompare(t.date)),l=n=>{let r=M(n);return r>=e&&r<=t},u=n.filter(e=>l(e.occurredAt)).sort((e,t)=>e.occurredAt.localeCompare(t.occurredAt)),d=r.filter(e=>l(e.startedAt)).sort((e,t)=>e.startedAt.localeCompare(t.startedAt)),f=i.filter(e=>l(e.takenAt)).sort((e,t)=>e.takenAt.localeCompare(t.takenAt)),p=new Set([...u.map(e=>M(e.occurredAt)),...d.map(e=>M(e.startedAt))]),m=[...u.map(ot),...d.map(e=>e.intensity)].filter(e=>e!=null),h=d.filter(e=>e.endedAt).map(e=>(new Date(e.endedAt)-new Date(e.startedAt))/6e4),g=a.map(e=>{let t=f.filter(t=>t.medicationId===e.id);return{medication:e,count:t.length,effects:Vu(t.map(e=>e.effect).filter(Boolean))}}).filter(e=>e.count>0).sort((e,t)=>t.count-e.count);return{from:e,to:t,logs:u,episodes:d,intakes:f,recordCount:u.length+d.length,symptomDays:p.size,episodeCount:d.length,avgIntensity:Hu(m),avgDurationMinutes:Hu(h),symptoms:Vu([...u.flatMap(e=>e.symptoms.map(e=>e.key)),...d.flatMap(e=>(e.symptoms??[]).map(e=>e.key??e))]),triggers:Vu(d.flatMap(e=>(e.triggers??[]).map(e=>e.key??e))),meds:g,periodDays:o.filter(n=>n.type===`period`&&n.date>=e&&n.date<=t).length,sleeps:c,avgSleepMinutes:Hu(c.map(e=>e.minutes)),sleepQuality:Vu(c.map(e=>e.quality).filter(Boolean))}}var Wu=[30,60,90];function Gu(e,t){let n=Math.max(...e.map(e=>e.count),1);return I`
    <ul class="bars">
      ${e.map(e=>I`
          <li class="bars__row">
            <span class="bars__label">${t(e.key)}</span>
            <span class="bars__value">${$t(`plural.times`,e.count)}</span>
            <span class="bars__track" aria-hidden="true"><span class="bars__fill" style="width:${Math.max(e.count/n*100,4)}%"></span></span>
          </li>`)}
    </ul>`}var Ku=(e,t,{empty:n=!1}={})=>I`
  <div class="stat">
    <span class="stat__value ${n?`stat__value--empty`:``}">${t}</span>
    <span class="stat__label">${e}</span>
  </div>`,qu={render(e){let t=Wu.includes(Number(e.query.days))?Number(e.query.days):30,n=Uu(Bu(t)),r=R(`insights.noValue`),i=I`
      ${un(R(`insights.title`))}
      <div class="insights-period">
        ${fn({name:`days`,legend:R(`insights.periodLabel`),selected:String(t),options:Wu.map(e=>({value:String(e),label:$t(`plural.days`,e)}))})}
      </div>`;return!n.recordCount&&!n.intakes.length&&!n.sleeps.length?rn(`insights`,I`${i}
          <div class="coming">
            ${$s({symbol:`chart`,size:200})}
            <p class="muted">${R(`insights.empty`)}</p>
          </div>
          ${V({label:R(`insights.report`),iconName:`fileText`,variant:`secondary`,action:`report`,block:!0})}`):rn(`insights`,I`${i}
        <section class="section" aria-labelledby="ov-title">
          <h2 class="section-title" id="ov-title">${R(`insights.overview`)}</h2>
          <div class="stats">
            ${Ku(R(`insights.symptomDays`),n.symptomDays)}
            ${Ku(R(`insights.episodes`),n.episodeCount)}
            ${Ku(R(`insights.avgIntensity`),n.avgIntensity==null?r:Dc(n.avgIntensity),{empty:n.avgIntensity==null})}
            ${Ku(R(`insights.avgDuration`),n.avgDurationMinutes==null?r:Oc(n.avgDurationMinutes),{empty:n.avgDurationMinutes==null})}
          </div>
        </section>

        <section class="section" aria-labelledby="sym-title">
          <h2 class="section-title" id="sym-title">${R(`insights.topSymptoms`)}</h2>
          <p class="muted small">${R(`insights.topSymptomsLead`)}</p>
          ${n.symptoms.length?Gu(n.symptoms.slice(0,6),Gc):I`<p class="muted">${R(`insights.empty`)}</p>`}
        </section>

        <section class="section" aria-labelledby="trig-title">
          <h2 class="section-title" id="trig-title">${R(`insights.topTriggers`)}</h2>
          ${n.triggers.length?Gu(n.triggers.slice(0,6),Zc):I`<p class="muted">${R(`insights.triggersEmpty`)}</p>`}
        </section>

        <section class="section" aria-labelledby="sleep-title">
          <h2 class="section-title" id="sleep-title">${R(`sleep.title`)}</h2>
          ${n.sleeps.length?I`<div class="stats">
                  ${Ku(R(`sleep.avg`),Oc(n.avgSleepMinutes))}
                  ${Ku(R(`sleep.nights`),n.sleeps.length)}
                </div>
                ${n.sleepQuality.length?Gu(n.sleepQuality,nl):``}`:I`<p class="muted">${R(`report.sleepNone`)}</p>`}
        </section>

        <section class="section" aria-labelledby="meds-title">
          <h2 class="section-title" id="meds-title">${R(`insights.meds`)}</h2>
          ${n.meds.length?I`<ul class="med-stats">
                ${n.meds.map(e=>I`
                    <li class="med-stats__row">
                      <a href="#/treatment/${e.medication.id}" class="med-stats__name">${e.medication.name}</a>
                      <span class="med-stats__count">${$t(`plural.times`,e.count)}</span>
                      ${e.effects.length?I`<span class="med-stats__effects">${e.effects.map(e=>`${Xc(e.key)} ${$t(`plural.times`,e.count)}`).join(` · `)}</span>`:``}
                    </li>`)}
              </ul>`:I`<p class="muted">${R(`insights.medsEmpty`)}</p>`}
        </section>

        <p class="disclaimer">${L(`info`,{size:20})}<span>${R(`insights.interpretation`)}</span></p>
        <div class="section">
          ${V({label:R(`insights.report`),iconName:`fileText`,action:`report`,block:!0})}
        </div>`)},onChange(e,t){e.name===`days`&&(o(`/insights?days=${e.value}`),t.rerender())},actions:{report(e,t){a(`/report?days=${t.query.days??30}`)}}},Ju={render(e){let t=Wu.includes(Number(e.query.days))?String(e.query.days):`30`,n=Bu(30);return z({form:!0,header:B({back:`/insights`}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`report.title`)}</h1>
        <p class="screen-lead">${R(`report.lead`)}</p>
        <div class="step-options">
          ${dn({name:`range`,legend:R(`report.period`),options:[...Wu.map(e=>({value:String(e),label:$t(`plural.days`,e)})),{value:`custom`,label:R(`report.custom`)}],selected:t})}
        </div>
        <!-- Zobrazí sa iba pri „Vlastné obdobie“ (CSS :has) -->
        <div class="report-custom field-row">
          ${H({label:R(`report.from`),name:`from`,type:`date`,value:n.from})}
          ${H({label:R(`report.to`),name:`to`,type:`date`,value:n.to})}
        </div>`,footer:V({label:R(`report.create`),type:`submit`,iconName:`fileText`,block:!0})})},onSubmit(e){let t=new FormData(e),n=t.get(`range`),r,i;if(n===`custom`){if(r=String(t.get(`from`)||``),i=String(t.get(`to`)||M()),!r||r>i){pn(e,`from`,R(`report.invalidRange`));return}}else({from:r,to:i}=Bu(Number(n)));a(`/report/view?from=${r}&to=${i}`)}},Yu=5;function Xu(e,t){return e.length?I`
    <table class="report-table">
      <tbody>
        ${e.map(e=>I`<tr><td>${t(e.key)}</td><td class="num">${$t(`plural.times`,e.count)}</td></tr>`)}
      </tbody>
    </table>`:I`<p class="report-none">${R(`report.none`)}</p>`}function Zu(e){let t=[...e.logs.map(e=>{let t=ot(e);return{at:e.occurredAt,entry:R(`symptomLog.title`),detail:[Jc(e),t==null?``:R(`intensity.highest`,{value:qc(t)}),e.duration?Yc(e.duration):``].filter(Boolean).join(` · `)}}),...e.episodes.map(e=>({at:e.startedAt,entry:R(`episode.title`),detail:e.endedAt?`${wc(e.startedAt)} – ${wc(e.endedAt)}`:R(`episode.statusOngoing`)})),...e.intakes.filter(e=>Ve(e.medicationId)?.type===`acute`||e.effect||e.episodeId).map(e=>({at:e.takenAt,entry:Ve(e.medicationId)?.name??R(`today.intakeTitle`),detail:[e.dose,e.effect?Xc(e.effect):``].filter(Boolean).join(` · `)})),...e.sleeps.map(e=>({at:e.wakeTime??be(e.date,`06:00`),dateOnly:!0,entry:R(`sleep.title`),detail:[Oc(e.minutes),e.quality?nl(e.quality):``].filter(Boolean).join(` · `)}))].sort((e,t)=>e.at.localeCompare(t.at));return t.length?I`
    <table class="report-table report-table--timeline">
      <thead><tr><th>${R(`report.colDate`)}</th><th>${R(`report.colEntry`)}</th><th>${R(`report.colDetail`)}</th></tr></thead>
      <tbody>${t.map(e=>I`<tr><td>${e.dateOnly?Tc(e.at):wc(e.at)}</td><td>${e.entry}</td><td>${e.detail}</td></tr>`)}</tbody>
    </table>`:I`<p class="report-none">${R(`report.none`)}</p>`}var Qu={render(e){let t=e.query.from??M(),n=e.query.to??M(),r=Uu({from:t,to:n}),i=F().cycleTracking===!0,a=r.logs.filter(e=>e.note),o=R(`insights.noValue`);return z({variant:`screen--report`,header:B({back:`/insights`}),body:I`
        <h1 class="visually-hidden" tabindex="-1">${R(`report.title`)}</h1>
        <p class="report-hint">${R(`report.printHint`)}</p>
        <article class="report-doc">
          <header class="report-doc__head">
            <p class="report-doc__app">${R(`app.name`)}</p>
            <h2 class="report-doc__title screen-title" tabindex="-1">${R(`report.docTitle`)}</h2>
            <dl class="report-meta">
              <div><dt>${R(`report.period`)}</dt><dd>${Tc(ve(t))} – ${Tc(ve(n))}</dd></div>
              <div><dt>${R(`report.created`)}</dt><dd>${Tc(new Date)}</dd></div>
            </dl>
            <p class="report-disclaimer">${R(`report.disclaimer`)}</p>
            ${r.recordCount<Yu?I`<p class="report-warning">${R(`report.fewData`)}</p>`:``}
          </header>

          <section>
            <h3>${R(`report.summary`)}</h3>
            <table class="report-table">
              <tbody>
                <tr><td>${R(`insights.symptomDays`)}</td><td class="num">${r.symptomDays}</td></tr>
                <tr><td>${R(`insights.episodes`)}</td><td class="num">${r.episodeCount}</td></tr>
                <tr><td>${R(`insights.avgIntensity`)}</td><td class="num">${r.avgIntensity==null?o:Dc(r.avgIntensity)}</td></tr>
                <tr><td>${R(`insights.avgDuration`)}</td><td class="num">${r.avgDurationMinutes==null?o:Oc(r.avgDurationMinutes)}</td></tr>
              </tbody>
            </table>
          </section>

          <section>
            <h3>${R(`report.symptoms`)}</h3>
            ${Xu(r.symptoms,Gc)}
          </section>

          <section>
            <h3>${R(`report.triggers`)}</h3>
            ${Xu(r.triggers,Zc)}
          </section>

          <section>
            <h3>${R(`report.meds`)}</h3>
            ${r.meds.length?I`<table class="report-table">
                  <tbody>
                    ${r.meds.map(e=>I`<tr>
                        <td>${[e.medication.name,e.medication.dose].filter(Boolean).join(` `)}<br /><span class="report-sub">${R(`medications.types.${e.medication.type}`)}</span></td>
                        <td class="num">${$t(`plural.times`,e.count)}</td>
                        <td>${e.effects.map(e=>`${Xc(e.key)} ${$t(`plural.times`,e.count)}`).join(`, `)||R(`treatment.effectMissing`)}</td>
                      </tr>`)}
                  </tbody>
                </table>`:I`<p class="report-none">${R(`report.none`)}</p>`}
          </section>

          <section>
            <h3>${R(`report.sleep`)}</h3>
            ${r.sleeps.length?I`<table class="report-table">
                  <tbody>
                    <tr><td>${R(`sleep.avg`)}</td><td class="num">${Oc(r.avgSleepMinutes)}</td></tr>
                    <tr><td>${R(`sleep.nights`)}</td><td class="num">${r.sleeps.length}</td></tr>
                    ${r.sleepQuality.map(e=>I`<tr><td>${R(`report.sleepQuality`)}: ${nl(e.key)}</td><td class="num">${$t(`plural.times`,e.count)}</td></tr>`)}
                  </tbody>
                </table>`:I`<p class="report-none">${R(`report.sleepNone`)}</p>`}
          </section>

          ${i?I`<section>
                <h3>${R(`report.cycle`)}</h3>
                <p>${R(`report.cycleDays`)}: <strong>${r.periodDays}</strong></p>
              </section>`:``}

          ${a.length?I`<section>
                <h3>${R(`report.notes`)}</h3>
                <ul class="report-notes">
                  ${a.map(e=>I`<li><strong>${wc(e.occurredAt)}:</strong> ${e.note}</li>`)}
                </ul>
              </section>`:``}

          <section>
            <h3>${R(`report.timeline`)}</h3>
            ${Zu(r)}
          </section>
        </article>`,footer:V({label:R(`report.print`),iconName:`printer`,action:`print`,block:!0})})},actions:{print(){window.print()}}},$u=[`good`,`fair`,`poor`],ed=Array.from({length:17},(e,t)=>t),td=Array.from({length:12},(e,t)=>t*5);function nd({name:e,label:t,values:n,selected:r,suffix:i=``}){return I`
    <div class="field">
      <label class="field__label" for="f-${e}">${t}</label>
      <select class="field__input" id="f-${e}" name="${e}" aria-describedby="f-${e}-error">
        ${n.map(e=>I`<option value="${e}"${e===r?I` selected`:``}>${e}${i}</option>`)}
      </select>
    </div>`}var rd={render(e){let t=e.query.date??M(),n=Et(t),r=n?Math.floor(n.minutes/60):7,i=n?Math.min(55,Math.round(n.minutes%60/5)*5):0;return z({form:!0,header:B({back:`/today`}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`sleep.formTitle`)}</h1>
        <p class="screen-lead">${R(`sleep.lead`)}</p>
        <div class="form-stack">
          ${H({label:R(`sleep.date`),name:`date`,type:`date`,value:t})}
          <fieldset class="form-section form-section--tight">
            <legend class="field__label">${R(`sleep.duration`)}</legend>
            <div class="field-row">
              ${nd({name:`hours`,label:R(`sleep.hours`),values:ed,selected:r,suffix:` h`})}
              ${nd({name:`minutes`,label:R(`sleep.minutes`),values:td,selected:i,suffix:` min`})}
            </div>
            <p class="field__error" id="f-hours-error" hidden></p>
          </fieldset>
          <fieldset class="form-section form-section--tight">
            <legend class="field__label">${R(`sleep.quality`)} <span class="field__optional">(${R(`common.optional`)})</span></legend>
            ${dn({name:`quality`,legend:R(`sleep.quality`),options:$u.map(e=>({value:e,label:R(`sleep.qualities.${e}`)})),selected:n?.quality})}
          </fieldset>
          ${H({label:R(`sleep.note`),name:`note`,value:n?.note??``,multiline:!0,optional:!0})}
        </div>`,footer:I`
        ${V({label:R(`sleep.save`),type:`submit`,iconName:`check`,block:!0})}
        ${n?V({label:R(`sleep.delete`),variant:`danger`,action:`delete`,block:!0}):``}`})},onSubmit(e){let t=new FormData(e),n=Number(t.get(`hours`))*60+Number(t.get(`minutes`));n<=0?pn(e,`hours`,R(`sleep.durationRequired`)):(Dt({date:String(t.get(`date`)||M()),minutes:n,quality:t.get(`quality`),note:String(t.get(`note`)??``)}),Q(R(`sleep.saved`)),s(`/today`))},actions:{async delete(e,t){let n=t.query.date??M();if(!await Ns({title:R(`sleep.deleteTitle`),text:R(`sleep.deleteText`),confirmLabel:R(`sleep.delete`)}))return;let r=Ot(n);s(`/today`),Q(R(`sleep.deletedToast`),{actionLabel:R(`common.undo`),onAction:()=>{kt(r),t.rerender()}})}}},id=`2026-10`,ad=[[`smartphone`,`consent.factDevice`],[`shield`,`consent.factNoServer`],[`lock`,`consent.factPin`],[`download`,`consent.factControl`]];function od(){let e=document.querySelectorAll(`input[name="consent"]:checked`).length;document.getElementById(`consent-submit`).disabled=e<2}function sd({onboarding:e}){let t=`/start/privacy`;return{render(){let n=!!F().consent?.healthDataAt,r=e?rc(t):null;return z({form:!0,header:e?B({back:r.prev,step:r.step,total:r.total}):``,variant:e?``:`screen--tab`,body:I`
          <h1 class="screen-title" tabindex="-1">${R(`consent.title`)}</h1>
          <p class="screen-lead">${R(`consent.lead`)}</p>
          <ul class="facts-list">
            ${ad.map(([e,t])=>I`<li>${L(e,{size:22})}<span>${R(t)}</span></li>`)}
          </ul>
          <div class="step-options">
            ${dn({name:`consent`,type:`checkbox`,legend:R(`consent.title`),options:[{value:`health`,label:R(`consent.health`)},{value:`age`,label:R(`consent.age`)}],selected:n?[`health`,`age`]:[]})}
          </div>
          <p class="section-sm"><a href="#/privacy-policy">${R(`consent.policyLink`)}</a></p>`,footer:V({label:R(`consent.submit`),type:`submit`,id:`consent-submit`,disabled:!n,block:!0})})},onChange(e){e.name===`consent`&&od()},onSubmit(n){let r=new FormData(n).getAll(`consent`);if(!r.includes(`health`)||!r.includes(`age`))return;let i=new Date().toISOString();Le({consent:{healthDataAt:i,ageConfirmedAt:i,policyVersion:id}}),a(e?rc(t).next:`/today`,{replace:!e})}}}var cd=[`controller`,`data`,`storage`,`purpose`,`legal`,`rights`,`security`,`backup`,`age`,`changes`],ld={render(){return z({header:B({back:`/profile`}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`privacyPolicy.title`)}</h1>
        <p class="screen-lead">${gn(R(`privacyPolicy.draft`),{neutral:!0})} ${R(`privacyPolicy.version`,{version:id})}</p>
        <p class="field__hint section-sm">${R(`privacyPolicy.draftNote`)}</p>
        <div class="policy">
          ${cd.map(e=>I`
              <section>
                <h2 class="section-title">${R(`privacyPolicy.${e}Title`)}</h2>
                <p>${R(`privacyPolicy.${e}Text`)}</p>
              </section>`)}
        </div>`})}},ud=`/start/profile`,dd={render(){let{step:e,total:t,prev:n}=rc(ud);return z({form:!0,header:B({back:n,step:e,total:t}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`profileSetup.title`)}</h1>
        <p class="screen-lead">${R(`profileSetup.lead`)}</p>
        <div class="form-stack">
          ${H({label:R(`profileSetup.nameLabel`),name:`name`,value:F().name,placeholder:R(`profileSetup.namePlaceholder`),hint:R(`profileSetup.nameHint`),autocomplete:`given-name`,maxlength:40})}
          <div class="card card--accent pin-offer">
            <div class="pin-offer__head">${L(`lock`,{size:22})}<h2 class="card__title">${R(`profileSetup.pinTitle`)}</h2></div>
            <p class="muted">${R(j()?`profileSetup.pinAlready`:`profileSetup.pinText`)}</p>
          </div>
        </div>`,footer:V({label:R(`common.continue`),type:`submit`,block:!0})})},onSubmit(e){let t=String(new FormData(e).get(`name`)??``).trim();Le({name:t,nameSetAt:t?new Date().toISOString():null});let n=rc(ud).next;j()?a(n):a(`/security/pin?mode=set&next=${encodeURIComponent(n)}`)}};function fd(){return I`
    <div class="pin">
      <div class="pin__dots" id="pin-dots" role="img" aria-label="${R(`pin.progress`,{n:0,total:6})}">
        ${Array.from({length:6},()=>I`<span class="pin__dot"></span>`)}
      </div>
      <p class="pin__status" id="pin-status" role="status" aria-live="polite"></p>
      <div class="pinpad" role="group" aria-label="${R(`pin.keypad`)}">
        ${[1,2,3,4,5,6,7,8,9].map(e=>I`<button type="button" class="pinpad__key" data-action="pinDigit" data-digit="${e}">${e}</button>`)}
        <span></span>
        <button type="button" class="pinpad__key" data-action="pinDigit" data-digit="0">0</button>
        <button type="button" class="pinpad__key pinpad__key--icon" data-action="pinBackspace" aria-label="${R(`pin.delete`)}">
          ${L(`delete`,{size:26})}
        </button>
      </div>
    </div>`}function pd({onComplete:e}){let t=``,n=!1;function r(){let e=document.getElementById(`pin-dots`);e&&([...e.children].forEach((e,n)=>e.classList.toggle(`is-filled`,n<t.length)),e.setAttribute(`aria-label`,R(`pin.progress`,{n:t.length,total:6})))}let i={async digit(a){if(!(n||t.length>=6)&&(t+=a,r(),t.length===6)){let a=t;n=!0,i.setDisabled(!0);try{await e(a)}finally{n=!1,t=``,r(),i.setDisabled(!1)}}},backspace(){n||(t=t.slice(0,-1),r())},status(e,{error:t=!1}={}){let n=document.getElementById(`pin-status`);n&&(n.textContent=e??``,n.classList.toggle(`pin__status--error`,t))},setDisabled(e){document.querySelectorAll(`.pinpad__key`).forEach(t=>{t.disabled=e})},listenToKeyboard(){let e=e=>{/^[0-9]$/.test(e.key)?i.digit(e.key):e.key===`Backspace`&&i.backspace()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)}};return i}function md(e,t){let n=Math.ceil((e-Date.now())/1e3);return n<=120?R(`pin.blockedSeconds`,{n:Math.max(n,1)}):R(`pin.blocked`,{time:t(e)})}function hd(e){if(/^(\d)\1+$/.test(e))return!0;let t=[...e].slice(1).map((t,n)=>Number(t)-Number(e[n]));return t.every(e=>e===1)||t.every(e=>e===-1)}var gd={set:`new`,change:`current`,disable:`current`},_d=null,vd=null;function yd(){return R(`pin.prompt.${_d.step}`)}function bd(){let e=document.querySelector(`.pin-setup__prompt`);e&&(e.textContent=yd())}function xd(e){return e?.blockedUntil?md(e.blockedUntil,Sc):R(`pin.wrong`)}var Sd={render(e){let t=[`set`,`change`,`disable`].includes(e.query.mode)?e.query.mode:`set`;return _d={mode:t,step:gd[t],first:null},z({variant:`screen--pin`,header:B({back:e.query.next?`/start/profile`:`/profile`}),body:I`
        <h1 class="screen-title" tabindex="-1">${R(`pin.title.${t}`)}</h1>
        ${t===`set`?I`<p class="screen-lead">${R(`pin.setLead`)}</p>`:``}
        <p class="pin-setup__prompt">${yd()}</p>
        ${fd()}`})},mount(e,t){return vd=pd({onComplete:async e=>{if(vd.status(``),_d.step===`current`){vd.status(R(`pin.checking`));try{await de(e)}catch(e){vd.status(xd(e),{error:!0});return}if(_d.mode===`disable`){await me(At()),Q(R(`pin.disabled`)),s(`/profile`);return}_d.step=`new`,vd.status(``),bd()}else if(_d.step===`new`){if(hd(e)){vd.status(R(`pin.weak`),{error:!0});return}_d.first=e,_d.step=`confirm`,bd()}else e===_d.first?(vd.status(R(`pin.saving`)),_d.mode===`set`?await fe(e,At(),{language:F().language,theme:F().theme}):await pe(e),Q(R(_d.mode===`set`?`pin.enabled`:`pin.changed`)),t.query.logout?Us():t.query.next?a(t.query.next,{replace:!0}):s(`/profile`)):(_d.step=`new`,_d.first=null,bd(),vd.status(R(`pin.mismatch`),{error:!0}))}}),vd.listenToKeyboard()},actions:{pinDigit(e){vd?.digit(e.dataset.digit)},pinBackspace(){vd?.backspace()}}},Cd=null;function wd(){let e=ie();return e>Date.now()&&(Cd.setDisabled(!0),Cd.status(md(e,Sc),{error:!0}),!0)}n(`/start/language`,ec),n(`/start/welcome`,tc),n(`/start/privacy`,sd({onboarding:!0})),n(`/start/goals`,oc),n(`/start/condition`,lc),n(`/start/cycle`,fc),n(`/start/medications`,hc),n(`/start/medications/new`,yc({returnTo:`/start/medications`})),n(`/start/reminders`,_c),n(`/start/profile`,dd),n(`/consent`,sd({onboarding:!1})),n(`/privacy-policy`,ld),n(`/security/pin`,Sd),n(`/lock`,{render(){return z({variant:`screen--pin screen--lock`,body:I`
        <div class="lock">
          ${Qs()}
          <h1 class="screen-title lock__title" tabindex="-1">${R(`lock.title`)}</h1>
          <p class="pin-setup__prompt">${R(`lock.lead`)}</p>
          ${fd()}
          <button type="button" class="link-btn lock__forgot" data-action="forgot">${R(`lock.forgot`)}</button>
        </div>`})},mount(){Cd=pd({onComplete:async e=>{Cd.status(R(`pin.checking`));try{let t=await ue(e);Cd.status(``),zs(t),a(Gs(),{replace:!0})}catch(e){e?.code===`blocked`||e?.blockedUntil?Cd.status(md(e.blockedUntil,Sc),{error:!0}):Cd.status(R(`pin.wrong`),{error:!0})}}});let e=wd(),t=setInterval(()=>{let t=wd();!t&&e&&(Cd.setDisabled(!1),Cd.status(``)),e=t},1e3),n=Cd.listenToKeyboard();return()=>{clearInterval(t),n()}},actions:{pinDigit(e){ie()<=Date.now()&&Cd?.digit(e.dataset.digit)},pinBackspace(){Cd?.backspace()},async forgot(){await Ns({title:R(`lock.forgotTitle`),text:R(`lock.forgotText`),confirmLabel:R(`lock.forgotConfirm`)})&&(ge(),Me(),a(`/start/language`,{replace:!0}))}}}),n(`/today`,eu),n(`/episode/:id`,au),n(`/episode/:id/details/:step`,Yl),n(`/log/symptoms`,hu),n(`/log/intensity`,_u),n(`/log/details`,xu),n(`/symptom/:id`,Cu),n(`/calendar`,zu),n(`/insights`,qu),n(`/report`,Ju),n(`/report/view`,Qu),n(`/sleep`,rd),n(`/treatment`,Eu),n(`/treatment/new`,yc({returnTo:`/treatment`})),n(`/treatment/:id`,Au),n(`/treatment/:id/edit`,yc({returnTo:e=>`/treatment/${e.params.id}`})),n(`/treatment/:id/intake`,Mu({mode:`new`})),n(`/intake/:id`,Mu({mode:`edit`})),n(`/medication-intake`,cu),n(`/profile`,fu);var Td=[`/privacy-policy`,`/security/pin`];function Ed(e){return Vs()?e===`/lock`?`/today`:F().language?Re()?e===`/`||e.startsWith(`/start/`)?`/today`:F().consent?.healthDataAt?e.startsWith(`/log/`)&&!fl()?`/today`:null:e===`/consent`||e===`/privacy-policy`?null:`/consent`:e.startsWith(`/start/`)||Td.includes(e)?null:`/start/welcome`:e===`/start/language`?null:`/start/language`:(Ws(e),e===`/lock`?null:`/lock`)}var Dd=document.getElementById(`app`),Od=null;function kd({navigation:e=!0}={}){let{path:t,query:n}=r(),o=Ed(t);if(o)return a(o,{replace:!0});let s=i(t);if(!s)return a(`/today`,{replace:!0});let c=e?null:document.activeElement?.id,l=e?0:Dd.querySelector(`.screen__body`)?.scrollTop??0;Od?.cleanup?.();let u=document.getElementById(`dialog`);e&&u.open&&u.close();let d={params:s.params,query:n,rerender:()=>kd({navigation:!1})};Dd.innerHTML=String(s.screen.render(d)),Od={screen:s.screen,ctx:d,cleanup:s.screen.mount?.(Dd,d)};let f=Dd.querySelector(`.screen__body`);f&&(f.scrollTop=l),e?(Dd.querySelector(`.screen-title`)?.focus({preventScroll:!0}),Ts(Dd)):c&&document.getElementById(c)?.focus({preventScroll:!0})}var Ad={back:e=>s(e.dataset.fallback||`/today`),startEpisode:()=>{a(`/episode/${gt().id}?new=1`)},stopEpisode:(e,t)=>{let{id:n}=e.dataset;vt(n),t.rerender(),Q(R(`episode.endedToast`),{actionLabel:R(`common.undo`),onAction:()=>{xt(n),t.rerender()}})}};Dd.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#/"]`);if(t){e.preventDefault(),a(t.getAttribute(`href`).slice(1),{replace:t.hasAttribute(`data-replace`)});return}let n=e.target.closest(`[data-action]`);if(!n||!Od)return;let r=Od.screen.actions?.[n.dataset.action]??Ad[n.dataset.action];r&&(e.preventDefault(),r(n,Od.ctx,e))}),Dd.addEventListener(`submit`,e=>{e.preventDefault(),Od?.screen.onSubmit?.(e.target,Od.ctx,e)}),Dd.addEventListener(`change`,e=>{e.target.matches(`.option input`)&&Es(e.target),Od?.screen.onChange?.(e.target,Od.ctx,e)}),Dd.addEventListener(`input`,e=>{mn(e.target),Od?.screen.onInput?.(e.target,Od.ctx,e)});var jd=0;function Md(){Hs(r().path),a(`/lock`,{replace:!0})}document.addEventListener(`visibilitychange`,()=>{if(!j()||!Vs())return;let e=F().autoLockMinutes??1;document.hidden?(jd=Date.now(),e===0&&Md()):jd&&Date.now()-jd>=e*6e4&&Md()}),Bs(),history.state||history.replaceState({index:0},``,location.href),c(()=>kd());