
const SUPABASE_URL = 'https://uzzxgotfvnhwltdgutzr.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV6enhnb3Rmdm5od2x0ZGd1dHpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0Nzg5NzYsImV4cCI6MjExNDA1NDk3Nn0.mqWkENc1GV1xVq7MjBrH_yhQ-lUkL4U1JlKsRP0VfLo';
const EMAIL_DOMAIN = 'elaf.chat';
let sb=null, me=null, myProfile=null;
const MASCOT_SRC='data:image/webp;base64,UklGRggRAABXRUJQVlA4WAoAAAAQAAAAdwAAfQAAQUxQSEIGAAABoIVt2xlJ+pJyV3fatnts2/ZcWu+Obdu2bdu2bbN2rKp2oTv5Dqp3N/nzrc4iYgLg/0WNFwfc3xFXrlOVaq0i3DjNH/D834Fu4MvHr4/nd9PW6Nqwcc1q9bsNqBxopA+q3Edc5OXG1bv2/t2rF28yPy2dNbZBfl/B20yYMX+z2/jtO8jTe4IT3cU0h/PDlU1r1i5q40OTPiS5/fFHTse66LyEntY8/qT0dnZ5Iz3GCsP2XP6AiC/qgzGxQGh405n3xL+CmHOnXwQ1Qtf7dnSXNgZD5Orbe/e+zUVZUzfX8iJF086CeYsLopK7vUAFxadTCxDCVbyGf2w5dPmbqASi42QbXyq82552/QkmLQM8SeAKznyDrJ+obVKfxq/NCQcyn35zUjkPlRlCf3uKqnTdG+inKoMpcTu6MizP01ysIX78iVcRp9c0vHZ6Yod6zefcEZnDLYFqAo/23WOMHgkdtz6XmBP3FefVo+H5QAGix5/4nCshe8+2dQhVi8ELACBgcjaq1TrJSx3BvScXBE1Kg52OG4seqQNf1lYDxxU+6Rqn40vWab+nVeJ+lYizzeyZmtf3n5XekwedZ2KdoLavVYLHotkL2Xm8ybYPDQEAjMaEQ6jWp60EQcuYvufrm9ZPjd0AfrKpJufh/MZGxiB0lRMzljQpKQBwo3JVg2hpCO68jh2o9xqlrM/3umkhYqukosyJfm7h4exof/6E7jdrVFhqQzV/Hixw2gKtQpkRfrku5WE/d8OF6n45uceQRS15RjSG+k+RTpfDubewjhGu8Bo7IYj4ZsvQQjwTgQvsSO23nloW+HYfkdycbQksRB9EgrOGGpTjf7NShFeLK2eaiyTbh2gVM86USMINgmJci3c0rROAUwjC9pHkGG0y8ErpR9opSh1axA8Ub2elyHm8iVYZDjRhU7MoQtv0MiZF9OX7bXkvkSTabg2JVsC/1Wk70p25PkEubdkVbySkPLO3RqaKp0UkfolJHr+VuUh89mCtPLEXkfr7lUHeyJPUScv9ZTIN/0wcLjDLBKFTM2mz99XIZR6WTtv9ciB3qUtI+qcBHnIJcxy0nUgBuUveQ9pfdfaSSdMlnTh8MzFcHp+VEnX4po48ofuRfEsteYL30rcpWh7ztBzisj5MD5YHSl8i7cuWbk3KmmXS/PZMIuxYEQ7k5sDU6KJI1rcBQRrZfKPNIfMdVL0eF24yyuZZfsDqpyJRd78zA8fLBmF7kF7x1Y1MxBdtdaBI1BmCPvWpfARxewAoG32OoLeNoMGpL7M8FPIa/1kiJ2uILqjzuLKcQhD04+w9NlpcZwfGmxIDQHk+ouMLSuw3JjaonwRM+g256SBEOlFLH5jPwEYtC1Kau6uKidMAmzV/JwXTbkwqwTESODvDTcqRaEDMOVuTZwOipn9AxMtTz+cSgdLxLi0LCyxA6BrEjIHhk+1UoCv18+YiTPhPOnR9eY2BDyQyENEytrA3r5y5XKGiSaUuI60Zx1oGGRQDngOI3SPR4loRbw42KOYesokY228Agi8TjX5HRPHlxW9UuDYXjogzMVHxpoR4pkGFk1Rg1rkjc4KY0Lf7hM9bge8OMhDxWTUmIHzWxpaeEHkIUXx8x06Da5KeCc7XjwMo+wilWy2rX6ABzxdkIu+4UUsm19SaVxGRtbq4v483zwZnNBuAb/qACMy+snPFoEA28ix0Bil9UJIZruhaByl3izJjmOpCUtf5MuOxFEm1tuOYMUzPJWVfLLDb7A0h4tXaHEOBayU6HjTVAMPcYCcd5woAyzE7JSqy7x+uzFLglFSk8suYSgJD+t42JNMxzggMF7uEhB6IZMhzupOSN3UZKnoTKXUO4pnh2tlIwTU+zPiulGh52ZxnpfhtpFU6ksxKg0/EoH1eBCNtrdRg6pxwJoxTcsnBzOn+LCScQoLfNmGhwjOKsrqwkHKeohfVWYg7SdHpeBYqPiPIMczIgDAynR7xeAFgsIUF6T1Xg2NAWIR0Wk9cTpckybazCg8MRp8i5FaNwr0XLFzUOwaYLHuPkK/DvXiTh0kLTHrPzCIELU2B3UrPkdTNEew0/0pGzkuLhNY+Olb4julk3P+x+xvEk7GseC6QyFjrLcx24dsGrARtRzLX+UO1x/i2oWxWUDggoAoAADAxAJ0BKngAfgA+vUygSqckIyGx94uw4BeJYgDPXHdVIK++oHp3B/O2vEr/qvbj3s+SgJ+hmj15cfLXUCep2iMEAsk0CPGB0e6hzBIVRyxoPnzMepomGimDc6i2US7lIjv6Zw+XVR5hWnemmF2UHN9UMZaAJ8qn+DtrUWzAEIxzcow9crdhOIz+f84gO9dN4Rjgk+PCbVXzlxXSmVBtIO5fv88v0JThk4o0BZfE2OJf2q3Gw+PJn9Ck5xJ2U3OhTxmJZd+SFIN1GAVNdNdyDTlGlQrYASMROxdz9XSzuyj8Vzk1GIAEI2Q7tDIzXUiRXTlFc6DK0siNm2YY6MfoVARhsdMpZUfBD4f2yZRRJG91xc7oDks3fE3cCtiQbgssdXpkaFwheIyZcWlc3kaiv4r3rDpVNfxCWNID0pG/ue2bKBn6ShJvyTkC4Dbkt1lNP4lVeg59NvVuOg7jN/Yyps9PO019TiU+IuDooJLC4f8FnYaFvH5vW/TUSNZ3nxEfzi7gE4By/xTzYmInjOyjfuZPcAD+/PhJujEn4qrYGHejI0/RjmcRT6FcGcRPujo589mv228idEDUdahBzRl/hqpegMWy78sk1st4Y/ZHFYO25xYleasoV+xgaKiH4DDE8fOoZFrYo+9Bhbfl9osWrsci0KKRvAu52jLKBRD4I49MMrnRzcd1j/vkGeQhujeq4wYsctYVtqa8NK8cD1HxmXVKUW6INrXsF38H5+kdAQBaeAuq5zSOctNoD3WpoZVM+gpuwjXfR/kgBbAZSD7m5hpGmYHqYpbbxTtqixjlZMuxiyAfq8oh24/x6JVsXbkI/iZh7A1AnZX1kf2vdiH6Lxb8mv/RO0CPIW5c/rJKW8O7T0X7v+LU2H5M1ld82kdiIRtIWcveyA8VO8NgTukfPxUjwwjxp4UnpjzgpZZYlVAgnxxLhZ9/acis+UlOo0DB8VL/CioMfzdEDZBmMo+1vyuWH8RFrGq9fhdI3wtKZUUlhLyLWT73m7bEjv2qBSwaTZBIwCZCiXOztCfWygltp/7mRDt0iRIC8+SfceTMaBZDJsvLz7MYk+MYvbKJyRtUqMLoBiRTkflrsJe6VwMLoVa2MAYFm+ftEmeGBf0vToC+dqAlck6TRBPWikMbQDvZANUJ2iHV0iViwT8/jcwEbxcpenZmDpRv3Wa+aU8Z6s6PMlWecp/QC6BBxWtLPj+im9s3jihdJkP3U4Vxa8Yvzv0qH1FNL/nt+wb6U+BLN3uhy67xGQp4ji8hBoS/bRxOck9wiNLpHsTFk0oWCQhI6vRat2yVYe8paAZwIIGs+jIAwrmoxQomlw2eAi0mwILcr+EdRlLh8NHhDtVCSVs6HZu9MANVb5CrKgWy+JChGrvj2Ca+PwRG5h0e5Y83Auk+DUCyhmoSxkMd0V5eZ+HI46FJ90z0x2p+Rx8Bn8NGlReuXlo2qHdmDAFn7FA00keWQOfp+MqTmOtbj9s3MwdPiu8XYpxUrI72xDWpRiNE4FzLGnzcQ+5f7IsQ5qcJ5VPLmLPXN721hFjsgcKJzjNUy8jVCPAmCG37aKjL9EBnlgOqwzH31sZw/7GIzl+29VV5CynL4xSkkDOSe0pEDEtyoZ99r9JJprfjGPHKxhJ2ifc2FPS5HbUuJ7xM+14sXp87/Vbn3+EegTUZxSV5A1IPC5tRyrAgTypNe7aKEkZD4+LzSrRUvQ+jRA1N/2Epi9HX3qMpxvescaVj9GyzAmPnkesx+2t1ILrYQ9x5rkoJ3dgv6c7xq6LIX7L6dq3bXbMTx2vmMohMH1niORrLZo6m0KjMpZWiBFYHodAX8HQ5/ig0qbzuMEcqLk64b5xfqPB6jXVX2F7m0q8vkwnAQmtdXzDt/IovpdwkYFsusfW0eXHuRyfysNkW7Oi+lCaCHavvL34ReoU2b9A7u643a1aYdlK06jJhTuK1sYjUvlSyk9DAp5hN8pVlyaAXsOAfjqrAOjiF2uQJw7H/jdwePu0oEjsTPWPG1GdPzBd/w9yO0FUcUJCwYg4qBrVw0bJa82w6X1xyubWUzMfCI2OsxKDGuLzu+/fvHvf1gXZXyty7Z9Bxyh2pMdHxLa7HvdBPWEq0cfu3OuWD8N5XXFHJGco/bhNLEYgCvNaKF/cCfuOFdPpTmJnYl2eBMNyroPZb2zt5FTWRJjEuWBNjkVDNsQW1XakjpiMQXvUIe7r3bsJnZk18knPtLKhXt0qJhDa18TKjeMXn47SdRjm8MjncmQr+ybObDEgzslled1MfK1kfVrwaMeolsFlxD+ElniM5qfpMGa/3T0VirtCEB4ksX5etHV85jj9K4gd++ljUwlzynzic0aetQLaBUa56fKMwEgrHOeq5Ew89LeVl3Df8YykTcewoohUbAhzOm04pocp23nbhDx4ff9kUw3yS+sRgFC80dpNP9/xnXwCTgHnL9VARLHJyvsi8UM+5nms0XXvlRS8SqFjkTctg38pluvnWZbYq06og2nnd1jzTh/KrepshbgusbxrH0LT8tU1/sNbKszlRZEX8XbrSF0ds8WhW340JPzYu8ehfD1lefGwRdfsj9tKoHhYki1kimM7eCwPNAgOjnxm5n9AHqmyfe9JrD26t+VknSJNVHE72+iv+kr5h7iBobZuWoXfC1/FudFX5XxknEpCPAjIWV6kH+Dg+hqO7jRo1ko2sIz5M8YrJs7wnQ5HiVXZyhhR9DlVRUWiaM2U4dEVzdekskxdKPXWu0m4k3Jd4pcmaLSg5wejZ50cwlGtePh8WSP6AYNg2nnpJM2j92e1leuYr5XBlOahYuJfJRLItoMzSQVOKcDbSZwuoQfEQGWs9tpVgJgfw568EDBgMOYsZCtOxeCOoU5dtlw/yelIhWYf3RBnDVu8M+yXbSbgqFhy647k05+P9wVj61Id6cqdOI5yJSWJe9HQ4NjmxHLtmp2o2bWzkZFxyXgN+lymX7tzb6lygD6Lp990Gf2YTFJv8fi5gcjH1Mxx2JIR13JW/JoSnoMwszAQyDgfY2aEywuM7Nj6zGRwvgXW7DQNN6g7yfA+w5PqJgtAA8MsD4QhhzJEb+E5xRn1jRpAWQzMUcxgS5EJe4l2DEzilx5NQ7G/k+kz/x7xAR4Kxf6y10Dtxv88ByGdoulwflccV7GpcgsK+OMahdAkSNqKLVO7WjqXYqnrOsvobbUJUMZHiuDW0H5fusa4pJnH3cAIrfhiOeMSb5nvja3fvGp2XKCm1DitWml3MDmwwRqC5oHpw86W67I0FgUGOhKX0JK1uas1+uL2K0lcxlxYtMEBuaNkGDf9P5ulkMBEpcY+7sDhYVSBcgQtZa3fsFwkTpJSH1lZMuQTPznP7LA1411vgO0G30N9v3KZM/gRSpj6SZ8qdmIrkNLF+mHRFac0iKI1WQ31Y/XCztRG+lBkL09q///EvZEHlaUyuKbPwgDI8lXN9a4ewl/S1qukUcPzk4DouHb02vHWsn44yHuCs/1ld6Jwkhx50larAfInYKlL7mM3WA0qmr74s4bANQwEtzEYhX1o+POhskwNprz2VoSeXWTu+B2X3jXX6fqWeUUlsto3MvGoSclZz18X+rpee8JAgD/CFQqMQlPh2355rJhDCAAAA';
function paintMascots(){try{document.querySelectorAll('img[data-mascot]').forEach(function(i){if(!i.src||i.src.indexOf('data:')!==0)i.src=MASCOT_SRC;});}catch(e){}}
document.addEventListener('DOMContentLoaded',paintMascots);
setTimeout(paintMascots,300);setTimeout(paintMascots,1500);
const profiles = new Map();
let chats=[], current=null, msgs=[], rx=new Map(), peerReadAt=null;
let dbChannel=null, typingChannel=null, typingTimer=null, typingStop=null;
let recorder=null, recChunks=[], recStartAt=0, audioEl=null;
const DEVICE_ID = localStorage.getItem('elaf_device') || (()=>{const d='web-'+Math.random().toString(36).slice(2,10);localStorage.setItem('elaf_device',d);return d;})();
const $ = (s)=>document.querySelector(s);
const el = (t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const esc = (s)=>(s==null?'':String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const EMOJIS=['🙂','😎','🦋','🌸','⭐','🐼','🍓','🚀','💙','🎈'];
const COLORS=['#EC1B6E','#0090F0','#8018C8','#4CB41A','#F0A000','#E00050'];
const RX_SET=['❤️','😂','👍','😮','😢'];
function toast(t,ms=3200){try{if(window.elafT)t=window.elafT(t);}catch(e){}const n=el('div','toast',esc(t));$('#toast').appendChild(n);setTimeout(()=>n.remove(),ms);}
function uiLoc(){return (document.documentElement.lang==='en')?'en-GB':'ar-EG';}
function timeShort(iso){const d=new Date(iso),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString(uiLoc(),{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString(uiLoc(),{day:'numeric',month:'short'});}
function clockOf(iso){return new Date(iso).toLocaleTimeString(uiLoc(),{hour:'2-digit',minute:'2-digit'});}
function dayLabel(iso){const d=new Date(iso),n=new Date(),y=new Date(n.getTime()-864e5);if(d.toDateString()===n.toDateString())return'النهاردة';if(d.toDateString()===y.toDateString())return'امبارح';return d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});}
function isPhoto(p){return !!(p&&/^https?:\/\//.test(p.avatar_emoji||''));}
function avaHTML(p,cls='av'){if(!p)return `<div class="${cls}" style="background:#B9B9C7">🙂</div>`;if(isPhoto(p))return `<div class="${cls}" style="background-image:url('${esc(p.avatar_emoji)}');background-size:cover;background-position:center"></div>`;return `<div class="${cls}" style="background:${esc(p.avatar_color||'#EC1B6E')}">${esc(p.avatar_emoji||'🙂')}</div>`;}
async function loadLib(){const urls=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm','https://esm.sh/@supabase/supabase-js@2','https://unpkg.com/@supabase/supabase-js@2/+esm'];for(const u of urls){try{const m=await import(u);if(m&&m.createClient)return m;}catch(e){console.warn('cdn fail',u,e);}}throw new Error('تعذر تحميل مكتبة الشات. اتأكد من النت وجرب تاني.');}
async function init(){try{const lib=await loadLib();sb=lib.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true}});}catch(e){$('#authErr').textContent=e.message;return;}const{data}=await sb.auth.getSession();if(data&&data.session){const uid=data.session.user.id;let st=null;try{st=JSON.parse(localStorage.getItem("elaf_bio_"+uid)||"null");}catch(e){}if(st&&st.id){showLock(uid);}else{await boot();}}else showAuth();sb.auth.onAuthStateChange((ev)=>{if(ev==='SIGNED_OUT'){me=null;myProfile=null;showAuth();}});}
function showAuth(){try{$('#app').classList.add('auth');}catch(e){}$('#authScreen').classList.remove('hidden');$('#mainScreen').classList.add('hidden');$('#chatScreen').classList.add('hidden');}
async function boot(){const{data:{user}}=await sb.auth.getUser();if(!user)return showAuth();if(await mfaRequired()){var _ok=await askMfaCode();if(!_ok){try{await sb.auth.signOut();}catch(e){}return showAuth();}}me=user;try{document.getElementById('app').classList.remove('auth');document.getElementById('app').classList.add('nochat');}catch(e){}try{loadBlocks();}catch(e){}try{loadFriends();}catch(e){}try{loadRequests();}catch(e){}const{data:prof}=await sb.from('profiles').select('*').eq('id',user.id).maybeSingle();myProfile=prof||{id:user.id,username:(user.email||'').split('@')[0],display_name:(user.email||'').split('@')[0],avatar_emoji:'🙂',avatar_color:'#EC1B6E'};profiles.set(myProfile.id,myProfile);$('#authScreen').classList.add('hidden');$('#mainScreen').classList.remove('hidden');$('#chatScreen').classList.add('hidden');$('#meAv').style.background=myProfile.avatar_color;if(isPhoto(myProfile)){$('#meAv').textContent='';$('#meAv').style.backgroundImage="url('"+myProfile.avatar_emoji+"')";$('#meAv').style.backgroundSize='cover';$('#meAv').style.backgroundPosition='center';}else{$('#meAv').textContent=myProfile.avatar_emoji;}$('#meName').textContent=myProfile.display_name;$('#meUser').textContent='@'+myProfile.username;await loadChats();subscribeAll();try{sb.rpc('touch_seen');loadActive();setInterval(function(){try{sb.rpc('touch_seen');}catch(e){}try{loadActive();}catch(e){}},60000);}catch(e){}if('Notification'in window&&Notification.permission==='default'){try{Notification.requestPermission();}catch(e){}}try{joinCallChannel();}catch(e){}try{updateBioBtn();}catch(e){}try{adminGate();}catch(e){}setTimeout(callDeepLink,400);}
function callDeepLink(){
try{
const q=new URLSearchParams(location.search);
const conv=q.get('callconv'); if(!conv) return;
const c=chats.find(x=>x.conversation_id===conv);
if(c) openChat(c);
history.replaceState(null,'',location.pathname);
}catch(e){}
}
try{
if(navigator.serviceWorker){
navigator.serviceWorker.addEventListener('message',(e)=>{
const d=e.data||{};
if(d.type==='open-call'&&d.conv){
const c=chats.find(x=>x.conversation_id===d.conv);
if(c)openChat(c);
}
});
}
}catch(e){}
let mode='in',pickEmoji=EMOJIS[0],pickColor=COLORS[0];
function renderAvatars(){const box=$('#avaPick');box.innerHTML='';EMOJIS.forEach((e,i)=>{const b=el('button',e===pickEmoji?'on':'',e);b.onclick=()=>{pickEmoji=e;pickColor=COLORS[i%COLORS.length];renderAvatars();};box.appendChild(b);});}
$('#segIn').onclick=()=>setMode('in');
$('#segUp').onclick=()=>setMode('up');
function setMode(m){mode=m;$('#segIn').classList.toggle('on',m==='in');$('#segUp').classList.toggle('on',m==='up');$('#nameField').style.display=m==='up'?'':'none';$('#avaField').style.display=m==='up'?'':'none';$('#authBtn').textContent=m==='up'?'اعمل حسابي':'دخول';$('#authErr').textContent='';$('#authHint').textContent=m==='up'?'اسم المستخدم هو اللي الناس هتلاقيك بيه.':'أول مرة؟ اضغط «حساب جديد».';}
var _fb=$('#forgotBtn'); if(_fb) _fb.onclick=openForgotSheet;
$('#authBtn').onclick=async()=>{const rawUser=($('#fUser').value||'').trim();const user=rawUser.toLowerCase().replace(/\s+/g,'_').replace(/[^a-z0-9_.]/g,'');if(user!==rawUser){$('#fUser').value=user;toast('ظبطنا اسم المستخدم: '+user,3500);}const pass=$('#fPass').value||'';const pwOk=(p)=>p.length>=6?p:p+'_elaf_min6';const name=($('#fName').value||'').trim();const err=$('#authErr');err.textContent='';if(!/^[a-z0-9_.]{3,20}$/.test(user))return err.textContent='اسم المستخدم لازم 3–20 حرف إنجليزي أو أرقام أو _ . والمسافة بتتحول لـ _';if(pass.length<3)return err.textContent='كلمة السر 3 حروف على الأقل، حروف وأرقام عادي.';$('#authBtn').disabled=true;try{if(mode==='up'){const{data:taken}=await sb.rpc('username_taken',{u:user});if(taken){err.textContent='الاسم ده متاخد، جرّب اسم تاني.';return;}const{data,error}=await sb.auth.signUp({email:user+'@'+EMAIL_DOMAIN,password:pwOk(pass),options:{data:{username:user,display_name:name||user,avatar_emoji:pickEmoji,avatar_color:pickColor}}});if(error)throw error;if(!data.session){err.textContent='الحساب اتعمل. جرّب تدخل.';setMode('in');return;}}else{let{error}=await sb.auth.signInWithPassword({email:user+'@'+EMAIL_DOMAIN,password:pass});if(error&&pass.length<6){const r2=await sb.auth.signInWithPassword({email:user+'@'+EMAIL_DOMAIN,password:pwOk(pass)});error=r2.error;}if(error)throw error;}await boot();}catch(e){const m=(e&&e.message)||'حصلت مشكلة';err.textContent=/Invalid login/i.test(m)?'الاسم أو كلمة السر غلط.':m;}finally{$('#authBtn').disabled=false;}};
renderAvatars();
document.querySelectorAll('.bottomnav button').forEach(b=>{b.onclick=()=>{document.querySelectorAll('.bottomnav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const t=b.dataset.tab;['chats','people','calls','statuses','me'].forEach(k=>$('#tab'+k[0].toUpperCase()+k.slice(1)).classList.toggle('hidden',k!==t));if(t==='calls')renderCalls();if(t==='statuses')loadStatuses();if(t==='people')setTimeout(()=>$('#searchPeople').focus(),60);};});
$('#newChatBtn').onclick=()=>openNewChat();
$('#newCallBtn')&&($('#newCallBtn').onclick=()=>openCallPicker());
$('#stPost')&&($('#stPost').onclick=postStatus);
$('#stPhotoBtn')&&($('#stPhotoBtn').onclick=()=>$('#stPhotoInput').click());
$('#stPhotoInput')&&($('#stPhotoInput').onchange=(e)=>{stPickPhoto(e.target.files[0]);});
$('#stVideoBtn')&&($('#stVideoBtn').onclick=()=>$('#stVideoInput').click());
$('#stVideoInput')&&($('#stVideoInput').onchange=(e)=>{stPickVideo(e.target.files[0]);});
$('#stPreviewX')&&($('#stPreviewX').onclick=()=>stClearPhoto(true));
document.querySelectorAll('.st-emoji').forEach(b=>{b.onclick=()=>{stEmoji=b.getAttribute('data-e');document.querySelectorAll('.st-emoji').forEach(x=>{x.style.background=x===b?'var(--pink-soft)':'#F2F2F7';});};});
$('#stCamBtn')&&($('#stCamBtn').onclick=()=>{ const c=$('#stComposer'); if(c) c.classList.remove('hidden'); const i=$('#stPhotoInput'); if(i) i.click(); });
$('#stPenBtn')&&($('#stPenBtn').onclick=()=>{ const c=$('#stComposer'); if(c) c.classList.remove('hidden'); setTimeout(()=>{ const t=$('#stText'); if(t) t.focus(); },80); });
$('#stMine')&&($('#stMine').onclick=(e)=>{ if(e.target.closest&&e.target.closest('.stcam')) return; const c=$('#stComposer'); if(c) c.classList.toggle('hidden'); });
$('#stMore')&&($('#stMore').onclick=()=>{ stShowAll=!stShowAll; loadStatuses(); });
$('#adminLoad')&&($('#adminLoad').onclick=loadAdminUsers);
$('#stvEye')&&($('#stvEye').onclick=()=>{ const b=$('#stvViewers'); if(!b) return; stPauseTimer(); const l=$('#stvViewersList'); l.innerHTML=(stViewers||[]).map(v=>'<div class="vw">'+avaHTML(v,'av')+'<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px">'+esc(v.display_name)+'</div><div style="font-size:11.5px;opacity:.7">@'+esc(v.username)+' · '+stWhen(v.viewed_at)+'</div></div></div>').join('')||'<div style="padding:18px;text-align:center;opacity:.7;font-size:13px">مفيش مشاهدات لسه</div>'; b.classList.remove('hidden'); });
$('#stvClose')&&($('#stvClose').onclick=stClose);
$('#stvNext')&&($('#stvNext').onclick=stNext);
$('#stvPrev')&&($('#stvPrev').onclick=stPrev);
$('#stvDel')&&($('#stvDel').onclick=stDeleteCurrent);
$('#stvViewers')&&($('#stvViewers').addEventListener('click',(e)=>{ if(e.target.id==='stvViewers'){ $('#stvViewers').classList.add('hidden'); stResumeTimer(); } }));
$('#stvReplyInput')&&($('#stvReplyInput').addEventListener('focus',()=>{ stPauseTimer(); }));
$('#stvReplyInput')&&($('#stvReplyInput').addEventListener('blur',()=>{ stResumeTimer(); }));
$('#stvReplyInput')&&($('#stvReplyInput').addEventListener('keydown',(e)=>{ if(e.key==='Enter'){ const v=e.currentTarget.value.trim(); const g=stGroups[stGi]; e.currentTarget.value=''; if(v&&g) stSendReply(g.uid,v); e.currentTarget.blur(); } }));
document.querySelectorAll('.stvRe').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); const g=stGroups[stGi]; if(g) stSendReply(g.uid,b.getAttribute('data-e')); }; });
$('#stvLike')&&($('#stvLike').onclick=(e)=>{ e.stopPropagation(); const g=stGroups[stGi]; if(g) stSendReply(g.uid,'❤️'); });
let stTapGuard=0, stGestureOn=false;
function stGestureBind(){
const b=$('#stvBody'); if(!b||stGestureOn) return; stGestureOn=true;
let active=false, x0=0, y0=0, dx=0, dy=0, axis=null, useTouch=false, moved=false;
const slEl=()=>$('#stvSlide'), vwEl=()=>$('#stViewer');
function begin(x,y){ active=true; x0=x; y0=y; dx=0; dy=0; axis=null; moved=false; stHold=true; stHoldAt=Date.now(); stPauseTimer(); }
function drag(x,y,ev){
if(!active) return;
const ddx=x-x0, ddy=y-y0;
if(!axis){ if(Math.abs(ddx)<9&&Math.abs(ddy)<9) return; axis=Math.abs(ddx)>Math.abs(ddy)?'x':'y'; }
if(Math.abs(ddx)>12||Math.abs(ddy)>12) moved=true;
if(axis==='x'){
dx=ddx;
if(ev&&ev.cancelable) ev.preventDefault();
const s=slEl(); if(s){ s.style.transition='none'; s.style.transform='translate3d('+dx+'px,0,0)'; s.style.opacity=String(Math.max(.3,1-Math.abs(dx)/560)); }
} else {
dy=Math.max(0,ddy);
if(dy>6&&ev&&ev.cancelable) ev.preventDefault();
const v=vwEl(); if(v){ v.style.transition='none'; v.style.transform='translate3d(0,'+dy+'px,0)'; v.style.opacity=String(Math.max(.25,1-dy/520)); }
}
}
function settle(){
const s=slEl(), v=vwEl();
if(s){ s.style.transition='transform .2s ease, opacity .2s ease'; s.style.transform='translate3d(0,0,0)'; s.style.opacity='1'; }
if(v){ v.style.transition='transform .2s ease, opacity .2s ease'; v.style.transform='translate3d(0,0,0)'; v.style.opacity='1'; }
setTimeout(()=>{ if(s) s.style.transition=''; if(v){ v.style.transition=''; v.style.transform=''; v.style.opacity=''; } },240);
}
function end(ev){
if(!active) return; active=false;
const s=slEl();
if(axis==='x'&&Math.abs(dx)>64){
const next=dx<0, out=next?-1:1;
if(ev&&ev.cancelable) ev.preventDefault();
if(s){ s.style.transition='transform .19s ease-in, opacity .19s ease-in'; s.style.transform='translate3d('+(out*(window.innerWidth||360))+'px,0,0)'; s.style.opacity='0'; }
stEnter = next?1:-1;
setTimeout(()=>{ next?stNext():stPrev(); },170);
} else if(axis==='y'&&dy>110){ stTapGuard=Date.now(); stHold=false; stClose(); return; }
else settle();
stHold=false; if(moved) stTapGuard=Date.now(); if(stDur>0) stResumeTimer();
}
b.addEventListener('touchstart',function(e){ useTouch=true; const t=e.touches[0]; if(t) begin(t.clientX,t.clientY); },{passive:true});
b.addEventListener('touchmove',function(e){ if(!useTouch) return; const t=e.touches[0]; if(t) drag(t.clientX,t.clientY,e); },{passive:false});
b.addEventListener('touchend',function(e){ if(!useTouch) return; end(e); },{passive:false});
b.addEventListener('touchcancel',function(){ if(useTouch){ active=false; stHold=false; if(stDur>0) stResumeTimer(); } });
b.addEventListener('pointerdown',function(e){ if(useTouch||e.pointerType==='touch') return; begin(e.clientX,e.clientY); });
b.addEventListener('pointermove',function(e){ if(useTouch||e.pointerType==='touch') return; drag(e.clientX,e.clientY,e); });
b.addEventListener('pointerup',function(e){ if(useTouch||e.pointerType==='touch') return; end(e); });
b.addEventListener('pointercancel',function(){ active=false; stHold=false; if(stDur>0) stResumeTimer(); });
b.addEventListener('click',function(e){ if(Date.now()-(stTapGuard||0)<260) return; if(Date.now()-stHoldAt>300) return; const r=b.getBoundingClientRect(); const x=e.clientX-r.left; if(x>r.width*0.42) stNext(); else stPrev(); });
}
stGestureBind();
$('#secBtn')&&($('#secBtn').onclick=()=>openSecurity());
$('#logoutBtn').onclick=async()=>{await sb.auth.signOut();location.reload();};
$('#backBtn').onclick=closeChat;
$('#lbClose').onclick=()=>$('#lightbox').classList.add('hidden');
let stEmoji='💬';
setTimeout(()=>{ try{ fetch('https://uzzxgotfvnhwltdgutzr.supabase.co/functions/v1/status-gc',{method:'POST',headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY}}).catch(()=>{}); }catch(e){} },5000);
function agoShort(iso){ const d=new Date(iso), n=Date.now(), m=Math.round((n-d.getTime())/60000); const en=(document.documentElement.lang==='en'); if(m<1)return en?'now':'الآن'; if(m<60)return en?(m+'m'):(m+' د'); const h=Math.round(m/60); if(h<24)return en?(h+'h'):(h+' س'); return en?(Math.round(h/24)+'d'):(Math.round(h/24)+' ي'); }
async function stSendReply(uid, text){
const body=('رد على حالتك: '+text).slice(0,300);
const{data:cid,error}=await sb.rpc('start_direct_chat',{other:uid});
if(error){ toast('مش قادر أفتح المحادثة: '+error.message); return; }
const row={id:crypto.randomUUID(),conversation_id:cid,sender_id:me.id,kind:'text',body,media_url:null,duration_ms:null,reply_to_id:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};
const{error:e2}=await sb.from('messages').insert(row);
if(e2){ toast('مش اتبعتت: '+e2.message); return; }
if(current&&current.conversation_id===cid){ msgs.push(row); renderMessages(); scrollBottom(); }
toast('اتبعت الرد ✅',1600);
try{ loadChats(); }catch(e){}
}
const ADMIN_ID='6dcca29c-82ff-43ae-8b56-9a4802438291';
function fmtDay(iso){ if(!iso) return '—'; try{ const d=new Date(iso); return d.toLocaleDateString('ar-EG',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return '—'; } }
function adminGate(){ const c=$('#adminCard'); if(!c) return; c.classList.toggle('hidden', !(me&&me.id===ADMIN_ID)); }
async function loadAdminUsers(){
const box=$('#adminList'); if(!box) return;
box.textContent='بنحمّل...';
const{data,error}=await sb.rpc('admin_users');
if(error){ box.textContent='مش قادر أحمّل القائمة: '+error.message; return; }
const rows=data||[];
const cnt=$('#adminCount'); if(cnt) cnt.textContent='('+rows.length+')';
box.innerHTML=rows.map(u=>'<div style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:0"><div style="font-weight:800;color:var(--ink);font-size:13.5px">'+esc(u.display_name)+'</div><div style="font-size:11.5px;color:var(--muted)">@'+esc(u.username)+'</div></div><div style="font-size:11px;color:var(--muted);text-align:left;line-height:1.6">سجّل '+fmtDay(u.created_at)+'<br>آخر دخول '+fmtDay(u.last_sign_in_at)+'</div></div>').join('') || '<div style="color:var(--muted)">مفيش بيانات</div>';
}
let stViewers=[];
function stWhen(iso){ const t=agoShort(iso); return t==='الآن'?t:'من '+t; }
let stAll=[], stGroups=[], stProfs={}, stShowAll=false, stGi=0, stSi=0;
function stSeenIds(){ try{ return JSON.parse(localStorage.getItem('elaf_st_seen')||'[]'); }catch(e){ return []; } }
function stMarkSeen(id){ try{ const a=stSeenIds(); if(a.indexOf(id)<0){ a.push(id); localStorage.setItem('elaf_st_seen',JSON.stringify(a.slice(-600))); } }catch(e){} }
let stAudience={mode:'friends',ids:[]};
function stPrivLabelText(){
if(stAudience.mode==='only')return tr('مختارين بس')+' ('+stAudience.ids.length+')';
if(stAudience.mode==='except')return tr('جهات اتصالي ما عدا')+' ('+stAudience.ids.length+')';
if(stAudience.mode==='everyone'||stAudience.mode==='all')return tr('كل الناس');
return tr('جهات اتصالي فقط');
return tr('كل الناس');
}
function paintStatusPriv(){var e=document.getElementById('stPrivLabel');if(e)e.textContent=stPrivLabelText();}
async function loadStatusAudience(){
try{
var r=await sb.from('status_audience').select('mode,ids').eq('user_id',me.id).maybeSingle();
if(r&&r.data){var mm=r.data.mode||'friends';if(mm==='all')mm='everyone';stAudience={mode:mm,ids:r.data.ids||[]};}
}catch(e){}
paintStatusPriv();
}
function pwStrength(v){
var n=0; if(!v) return 0;
if(v.length>=6)n++; if(v.length>=10)n++;
if(/[a-z]/.test(v)&&/[A-Z]/.test(v))n++;
if(/[0-9]/.test(v))n++;
if(/[^A-Za-z0-9]/.test(v))n++;
return Math.min(4,n);
}
function openListenSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('استمع')+'</h4><div style="background:#F5F5FA;border-radius:16px;overflow:hidden">'
+'<button data-l="q" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start">📖 '+tr('اسمع قرآن')+'</button>'
+'<button data-l="p" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">🎙 '+tr('بودكاست')+'</button>'
+'<button data-l="t" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">🎵 '+tr('تواشيح')+'</button></div>'
+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var q=sh.querySelector('[data-l=q]'), p=sh.querySelector('[data-l=p]'), t=sh.querySelector('[data-l=t]');
if(q) q.onclick=function(){ sh.remove(); openQuran(); };
if(p) p.onclick=function(){ sh.remove(); openPodcasts(); };
if(t) t.onclick=function(){ sh.remove(); try{openTaw();}catch(e){} };
}
function openMoreSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('المزيد')+'</h4><div style="background:#F5F5FA;border-radius:16px;overflow:hidden">'
+'<button data-m="sel" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start">☑️ '+tr('تحديد محادثات')+'</button>'
+'<button data-m="new" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">✏️ '+tr('محادثة جديدة')+'</button>'
+'<button data-m="sec" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">🔐 '+tr('الأمان والحساب')+'</button></div>'
+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var a=sh.querySelector('[data-m=sel]'), b=sh.querySelector('[data-m=new]'), c=sh.querySelector('[data-m=sec]');
if(a) a.onclick=function(){ sh.remove(); selMode?exitSel():enterSel(); };
if(b) b.onclick=function(){ sh.remove(); try{$('#newChatBtn').click();}catch(e){} };
if(c) c.onclick=function(){ sh.remove(); openSecurity(); };
}
document.addEventListener('click',function(e){
var t=e.target && e.target.closest ? e.target.closest('#listenBtn,#moreBtn') : null;
if(!t) return;
e.preventDefault(); e.stopPropagation();
if(t.id==='listenBtn') openListenSheet(); else openMoreSheet();
},true);
function openSecurity(){
var sh=el('div','sheet');
var cur=myProfile||{};
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink);max-height:88vh;overflow:auto">'
+'<h4>'+tr('الأمان والحساب')+'</h4>'
+'<div style="font-weight:900;font-size:14px;margin:6px 0 8px">'+tr('تغيير كلمة المرور')+'</div>'
+'<div style="position:relative;margin-bottom:8px"><input id="pwNew" type="password" placeholder="'+tr('كلمة المرور الجديدة')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px 46px 13px 13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink)"><button id="pwEye" type="button" style="position:absolute;inset-inline-end:8px;top:8px;border:0;background:transparent;font-size:18px">👁</button></div>'
+'<div id="pwBar" style="height:6px;border-radius:3px;background:rgba(127,127,127,.18);margin-bottom:6px"><i style="display:block;height:100%;width:0;border-radius:3px;background:var(--pink);transition:width .2s"></i></div>'
+'<div id="pwHint" style="font-size:12px;color:var(--muted);margin-bottom:10px">'+tr('٦ حروف أو أكتر أحسن')+'</div>'
+'<input id="pwNew2" type="password" placeholder="'+tr('تأكيد كلمة المرور')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<button id="pwSave" class="btn" style="margin-bottom:16px">'+tr('حفظ كلمة المرور')+'</button>'
+'<div style="border-top:1px solid var(--line);padding-top:12px;font-weight:900;font-size:14px;margin-bottom:8px">'+tr('بريد الاسترداد')+'</div>'
+'<input id="recMail" type="email" value="'+esc(cur.recovery_email||'')+'" placeholder="name@example.com" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:6px">'
+'<div style="font-size:12px;color:var(--muted);line-height:1.8;margin-bottom:8px">'+tr('بنحفظه عشان نرجّع حسابك لو نسيت كلمة المرور.')+'</div>'
+'<button id="recSave" class="btn ghost" style="margin-bottom:16px">'+tr('حفظ البريد')+'</button>'
+'<div style="border-top:1px solid var(--line);padding-top:12px;font-weight:900;font-size:14px;margin-bottom:8px">'+tr('التحقق بخطوتين')+'</div>'
+'<div id="mfaBox" style="font-size:13px;color:var(--muted);margin-bottom:8px">'+tr('بنحمّل...')+'</div>'
+'<div style="border-top:1px solid var(--line);padding-top:12px;font-weight:900;font-size:14px;margin-bottom:8px">'+tr('الأجهزة')+'</div>'
+'<div style="font-size:12.5px;color:var(--muted);line-height:1.8;margin-bottom:8px" id="devInfo"></div>'
+'<button id="devOut" class="btn ghost" style="margin-bottom:6px">'+tr('اخرج من الأجهزة التانية')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var pw=sh.querySelector('#pwNew'), pw2=sh.querySelector('#pwNew2'), eye=sh.querySelector('#pwEye');
eye.onclick=function(){ var t=pw.type==='password'?'text':'password'; pw.type=t; pw2.type=t; eye.textContent=t==='text'?'🙈':'👁'; };
pw.oninput=function(){
var st=pwStrength(pw.value);
var bar=sh.querySelector('#pwBar i'); if(bar) bar.style.width=(st*25)+'%';
var hint=sh.querySelector('#pwHint');
if(hint) hint.textContent = st<=1? tr('ضعيفة') : st===2? tr('متوسطة') : st===3? tr('كويسة') : tr('قوية');
};
sh.querySelector('#pwSave').onclick=async function(){
var v=pw.value||'';
if(v.length<3) return toast(tr('كلمة المرور قصيرة'),2500);
if(v!==pw2.value) return toast(tr('كلمتين المرور مش زي بعض'),2500);
var r=await sb.auth.updateUser({password:v});
if(r.error) return toast(r.error.message,4000);
toast(tr('كلمة المرور اتغيرت'),2200); pw.value=''; pw2.value='';
};
sh.querySelector('#recSave').onclick=async function(){
var em=(sh.querySelector('#recMail').value||'').trim();
if(!em){ await sb.from('profiles').update({recovery_email:null,recovery_verified_at:null}).eq('id',me.id); if(myProfile){myProfile.recovery_email=null;myProfile.recovery_verified_at=null;} return toast(tr('اتشال'),2000); }
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return toast(tr('البريد مش صح'),2500);
var r=await recCall('verify',{email:em});
if(r.error) return toast(tr('حصلت مشكلة، جرّب تاني'),3000);
var old=sh.querySelector('#recCodeBox'); if(old) old.remove();
var box=document.createElement('div'); box.id='recCodeBox';
box.innerHTML='<div style="font-size:12.5px;color:var(--muted);margin:6px 0 8px">'+tr('بعتنالك كود على البريد. اكتبه هنا:')+'</div><input id="recCode" inputmode="numeric" maxlength="6" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:8px"><button id="recOk" class="btn">'+tr('تأكيد البريد')+'</button>';
var saveBtn=sh.querySelector('#recSave');
saveBtn.parentNode.insertBefore(box, saveBtn.nextSibling);
box.querySelector('#recOk').onclick=async function(){
var c=(box.querySelector('#recCode').value||'').trim();
var rr=await sb.rpc('rec_confirm_verify',{p_code:c});
var d=(rr&&rr.data)||{};
if(d.error==='code') return toast(tr('الكود غلط'),2500);
if(!d.ok) return toast(tr('الكود مش صح أو انتهى'),3000);
if(myProfile){ myProfile.recovery_email=d.email; myProfile.recovery_verified_at=new Date().toISOString(); }
box.remove(); toast(tr('البريد اتأكد'),2500);
};
};
var di=sh.querySelector('#devInfo');
if(di) di.textContent=(navigator.platform||'')+' · '+(navigator.userAgent||'').slice(0,60);
sh.querySelector('#devOut').onclick=async function(){
var r=await sb.auth.signOut({scope:'others'});
if(r.error) return toast(r.error.message,3500);
toast(tr('اتقفلت الأجهزة التانية'),2500);
};
(async function(){
var box=sh.querySelector('#mfaBox');
try{
var f=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
var list=await sb.auth.mfa.listFactors();
var totp=(list.data&&list.data.totp)||[];
if(totp.length){
box.innerHTML='<div style="color:#118A4B;font-weight:900;margin-bottom:6px">'+tr('مفعّل ✅')+'</div>';
var b=document.createElement('button'); b.className='btn ghost'; b.textContent=tr('إيقاف التحقق');
b.onclick=async function(){
var un=await sb.auth.mfa.unenroll({factorId:totp[0].id});
if(un.error) return toast(un.error.message,3500);
toast(tr('اتوقف التحقق'),2200); sh.remove(); openSecurity();
};
box.appendChild(b);
} else {
box.innerHTML='<div style="margin-bottom:6px">'+tr('أضف طبقة حماية تانية بحساب مصادقة.')+'</div>';
var e2=document.createElement('button'); e2.className='btn'; e2.textContent=tr('تشغيل التحقق بخطوتين');
e2.onclick=async function(){
var en=await sb.auth.mfa.enroll({factorType:'totp'});
if(en.error) return toast(en.error.message,4000);
var secret=en.data.totp.secret, uri=en.data.totp.uri, fid=en.data.id;
box.innerHTML='<div style="font-size:12.5px;line-height:1.9;margin-bottom:6px">'+tr('افتح تطبيق المصادقة (Google Authenticator) وأضف المفتاح ده:')+'</div><div style="font-family:monospace;font-size:15px;font-weight:900;background:rgba(127,127,127,.14);border-radius:12px;padding:10px;word-break:break-all;margin-bottom:8px">'+esc(secret)+'</div><input id="mfaCode" inputmode="numeric" placeholder="123456" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:16px;background:var(--card);color:var(--ink);margin-bottom:8px"><button id="mfaOk" class="btn">'+tr('تأكيد')+'</button>';
box.querySelector('#mfaOk').onclick=async function(){
var code=(box.querySelector('#mfaCode').value||'').trim();
var ch=await sb.auth.mfa.challenge({factorId:fid});
if(ch.error) return toast(ch.error.message,3500);
var vf=await sb.auth.mfa.verify({factorId:fid,challengeId:ch.data.id,code:code});
if(vf.error) return toast(vf.error.message,3500);
toast(tr('التحقق اتفعّل'),2200); sh.remove(); openSecurity();
};
};
box.appendChild(e2);
}
}catch(err){ box.textContent=tr('التحقق بخطوتين مش متاح دلوقتي'); }
})();
}
function openStatusPrivacy(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('مين يقدر يشوف حالاتي؟')+'</h4>'
+'<div id="spOpts" style="display:flex;flex-direction:column;gap:8px"></div>'
+'<div id="spPeople" style="display:none;max-height:38vh;overflow:auto;margin-top:10px"></div>'
+'<button id="spSave" class="btn" style="margin-top:12px">'+tr('حفظ')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var draft={mode:stAudience.mode,ids:(stAudience.ids||[]).slice()};
var peopleCache=null;
function paintOpts(){
var box=document.getElementById('spOpts'); box.innerHTML='';
[['friends',tr('جهات اتصالي فقط')],['except',tr('جهات اتصالي ما عدا...')],['only',tr('مختارين بس')],['everyone',tr('كل الناس')]].forEach(function(o){
var b=document.createElement('button');
var on=(draft.mode===o[0]);
b.style.cssText='width:100%;text-align:right;border:0;border-radius:14px;padding:13px 14px;font-family:inherit;font-weight:900;font-size:14.5px;background:'+(on?'var(--pink-soft)':'rgba(127,127,127,.14)')+';color:'+(on?'var(--pink)':'var(--ink)');
b.textContent=(on?'\u2713 ':'')+o[1];
b.onclick=function(){draft.mode=o[0];paintOpts();};
box.appendChild(b);
});
paintPeople();
}
async function paintPeople(){
var box=document.getElementById('spPeople');
if(draft.mode==='friends'||draft.mode==='everyone'||draft.mode==='all'){box.style.display='none';box.innerHTML='';return;}
box.style.display='';
if(!peopleCache){
box.innerHTML='<div class="empty">'+tr('بنحمّل...')+'</div>';
var r=await sb.rpc('my_friends');
peopleCache=(r.data||[]);
}
box.innerHTML='';
if(!peopleCache.length){box.innerHTML='<div class="empty">'+tr('لسه مفيش أصدقاء — ضيف حد من صفحة الأشخاص')+'</div>';return;}
peopleCache.forEach(function(p){
var on=draft.ids.indexOf(p.id)>=0;
var row=document.createElement('div');
row.style.cssText='display:flex;align-items:center;gap:10px;padding:9px 4px;border-bottom:1px solid var(--line);cursor:pointer';
row.innerHTML=avaHTML(p,'av')+'<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px">'+esc(p.display_name||p.username||'')+'</div></div><div style="font-size:16px;color:var(--pink);font-weight:900">'+(on?'\u2713':'')+'</div>';
row.onclick=function(){
var i=draft.ids.indexOf(p.id);
if(i>=0)draft.ids.splice(i,1); else draft.ids.push(p.id);
paintPeople();
};
box.appendChild(row);
});
}
document.getElementById('spSave').onclick=async function(){
var btn=document.getElementById('spSave');
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنحفظ...');
var up=await sb.from('status_audience').upsert({user_id:me.id,mode:draft.mode,ids:draft.ids,updated_at:new Date().toISOString()});
if(up.error){btn.dataset.busy='';btn.textContent=tr('حفظ');return toast(up.error.message);}
stAudience={mode:draft.mode,ids:draft.ids.slice()};
paintStatusPriv(); sh.remove(); toast(tr('تم حفظ الخصوصية ✅')); loadStatuses();
};
paintOpts();
}
$('#stPrivBtn')&&($('#stPrivBtn').onclick=openStatusPrivacy);
(function waitMe(){ if(me){ loadStatusAudience(); } else setTimeout(waitMe,700); })();
async function loadStatuses(){
const box=$('#statusList'); if(!box) return;
const myAva=$('#stMyAva'); const myMe=myProfile||me; if(myAva&&myMe) myAva.innerHTML=avaHTML(myMe,'av');
const{data,error}=await sb.from('statuses').select('*').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(100);
if(error){ box.innerHTML='<div class="empty">تعذر تحميل الحالات.</div>'; return; }
stAll=data||[];
const ids=[...new Set(stAll.map(x=>x.user_id))];
stProfs={};
if(ids.length){ const{data:pp}=await sb.from('profiles').select('id,display_name,avatar_emoji,avatar_color').in('id',ids); (pp||[]).forEach(x=>stProfs[x.id]=x); }
const groups=[], by={};
stAll.forEach(st=>{ if(!by[st.user_id]){ by[st.user_id]={uid:st.user_id,items:[]}; groups.push(by[st.user_id]); } by[st.user_id].items.push(st); });
groups.sort((x,y)=> (x.uid===me.id?-1:0)-(y.uid===me.id?-1:0));
stGroups=groups;
const more=$('#stMoreWrap');
if(!groups.length){ box.innerHTML='<div class="empty"><span class="big">◎</span>لسه مفيش حالات.<br>اضغط «حالتي» فوق وانشر أول حالة.</div>'; if(more) more.classList.add('hidden'); return; }
const seen=new Set(stSeenIds());
const show=stShowAll?groups:groups.slice(0,5);
box.innerHTML='';
show.forEach(g=>{
const p=stProfs[g.uid]||{display_name:'إيلاف',avatar_emoji:'🙂',avatar_color:'#EC1B6E'};
const unread=g.items.some(x=>!seen.has(x.id));
const row=el('div','strow');
row.innerHTML='<div class="stwrap"><div class="string'+(unread?'':' seen')+'">'+avaHTML(p,'av')+'</div></div><div class="stmeta"><div class="stname">'+esc(p.display_name)+(g.uid===me.id?' (إنت)':'')+'</div><div class="stsub">'+(agoShort(g.items[0].created_at)==='الآن'?'الآن':'من '+agoShort(g.items[0].created_at))+(g.items.length>1?' · '+g.items.length:'')+'</div></div>';
row.onclick=()=>stOpen(g.uid);
box.appendChild(row);
});
if(more){ if(groups.length>5){ more.classList.remove('hidden'); $('#stMore').textContent=stShowAll?'عرض أقل':'عرض المزيد'; } else more.classList.add('hidden'); }
}
async function stOpen(uid){
const gi=stGroups.findIndex(g=>g.uid===uid); if(gi<0) return;
stGi=gi; stSi=0;
$('#stViewer').classList.remove('hidden');
await stPaint();
}
let stTimer=null, stStart=0, stDur=0, stHold=false, stHoldAt=0, stEnter=0;
let swActive=false, swX=0, swY=0, swDX=0;
function stStopTimer(){ if(stTimer){ clearTimeout(stTimer); stTimer=null; } }
function stStartTimer(){
stStopTimer();
const cur=stGroups[stGi]&&stGroups[stGi].items[stSi];
stDur=cur&&cur.media_url?(stIsVideo(cur.media_url)?30000:7000):5000;
const bar=document.querySelector('#stvBars i.on'); if(!bar) return;
bar.style.transition='none'; bar.style.backgroundSize='0% 100%';
stStart=Date.now();
requestAnimationFrame(()=>{ bar.style.transition='background-size '+stDur+'ms linear'; bar.style.backgroundSize='100% 100%'; });
stTimer=setTimeout(()=>{ stTimer=null; stNext(); }, stDur);
}
function stPauseTimer(){
if(!stTimer) return;
const bar=document.querySelector('#stvBars i.on');
const elapsed=Date.now()-stStart; stStopTimer();
if(bar){ const pct=Math.min(100,(elapsed/stDur)*100); bar.style.transition='none'; bar.style.backgroundSize=pct+'% 100%'; }
stDur=Math.max(400,stDur-elapsed); stStart=Date.now();
}
function stResumeTimer(){
const bar=document.querySelector('#stvBars i.on'); if(!bar||!stDur) return;
stStopTimer();
bar.style.transition='background-size '+stDur+'ms linear'; bar.style.backgroundSize='100% 100%';
stStart=Date.now();
stTimer=setTimeout(()=>{ stTimer=null; stNext(); }, stDur);
}
async function stPaint(){
const g=stGroups[stGi]; if(!g) return stClose();
const st=g.items[stSi]; if(!st) return stClose();
const p=stProfs[g.uid]||{display_name:'إيلاف',avatar_emoji:'🙂',avatar_color:'#EC1B6E'};
$('#stvAva').innerHTML=avaHTML(p,'av');
$('#stvName').textContent=p.display_name+(g.uid===me.id?' (إنت)':'');
$('#stvTime').textContent='من '+agoShort(st.created_at);
$('#stvDel').style.display=(g.uid===me.id)?'':'none';
$('#stvBars').innerHTML=g.items.map((_,i)=>'<i class="'+(i<stSi?'done':(i===stSi?'on':''))+'"></i>').join('');
const body=$('#stvBody');
body.innerHTML='<div id="stvSlide"><div id="stvInner"></div></div>';
const inner=$('#stvInner');
if(st.media_url){
const priv=st.media_url.indexOf('status_media/')===0;
const u=priv?await stSignedUrl(st.media_url.slice(13),3600):st.media_url;
if(u && stIsVideo(st.media_url)){
const vd=document.createElement('video');
vd.src=u; vd.playsInline=true; vd.autoplay=true; vd.setAttribute('playsinline','');
vd.style.width='100%'; vd.style.maxHeight='100%'; vd.style.borderRadius='16px';
vd.onended=()=>{ stStopTimer(); stNext(); };
inner.appendChild(vd);
try{ var pr=vd.play(); if(pr&&pr.catch) pr.catch(function(){ vd.controls=true; }); }catch(e){ vd.controls=true; }
vd.onclick=function(){ if(vd.paused) vd.play(); else vd.pause(); };
} else if(u){ const im=document.createElement('img'); im.src=u; im.alt=''; inner.appendChild(im); }
} else {
inner.innerHTML='<div class="sttext">'+esc(st.emoji||'')+' '+esc(st.text||'')+'</div>';
}
if(stEnter){ const sl=$('#stvSlide'); if(sl){
const d=stEnter>0?1:-1, w=window.innerWidth||360;
sl.style.transition='none';
sl.style.transform='translate3d('+(d*w*0.55)+'px,0,0)';
sl.style.opacity='0';
requestAnimationFrame(()=>{ sl.style.transition='transform .26s cubic-bezier(.2,.7,.3,1), opacity .26s ease'; sl.style.transform='translate3d(0,0,0)'; sl.style.opacity='1'; });
setTimeout(()=>{ sl.style.transition=''; },320);
} stEnter=0; }
stMarkSeen(st.id);
const vv=$('#stvViewers'); if(vv) vv.classList.add('hidden');
const eye=$('#stvEye');
const rp=$('#stvReply');
if(rp) rp.classList.toggle('hidden', g.uid===me.id);
if(g.uid===me.id){
if(eye){ eye.classList.add('hidden'); $('#stvEyeTxt').textContent=''; }
sb.rpc('status_viewers',{p_status:st.id}).then(({data})=>{
stViewers=data||[];
if(eye&&stViewers.length){ $('#stvEyeTxt').textContent='👁 شوهد بواسطة '+stViewers.length; eye.classList.remove('hidden'); }
}).catch(()=>{});
} else {
if(eye) eye.classList.add('hidden');
try{ sb.from('status_views').upsert({status_id:st.id,viewer_id:me.id},{onConflict:'status_id,viewer_id',ignoreDuplicates:true}).then(()=>{}).catch(()=>{}); }catch(e){}
}
stStartTimer();
}
function stNext(){ const g=stGroups[stGi]; if(!g) return stClose(); if(stSi+1<g.items.length){ stSi++; stPaint(); } else if(stGi+1<stGroups.length){ stGi++; stSi=0; stPaint(); } else stClose(); }
function stPrev(){ if(stSi>0){ stSi--; stPaint(); } else if(stGi>0){ stGi--; stSi=stGroups[stGi].items.length-1; stPaint(); } }
function stClose(){ stStopTimer(); const v=$('#stViewer'); if(v){ v.classList.add('hidden'); v.style.transition=''; v.style.transform=''; v.style.opacity=''; } loadStatuses(); }
async function stDeleteCurrent(){
const g=stGroups[stGi]; if(!g) return; const st=g.items[stSi]; if(!st) return;
if(st.media_url){
try{
if(st.media_url.indexOf('status_media/')===0){ sb.storage.from(STATUS_BUCKET).remove([st.media_url.slice(13)]); }
else { const mm=st.media_url.match(/\/object\/public\/media\/(.+)$/); if(mm) sb.storage.from('media').remove([decodeURIComponent(mm[1])]); }
}catch(e){}
}
await sb.from('statuses').delete().eq('id',st.id);
toast('الحالة اتمسحت',1800);
g.items.splice(stSi,1);
if(!g.items.length) stGroups.splice(stGi,1);
if(!stGroups.length) return stClose();
if(stGi>=stGroups.length) stGi=stGroups.length-1;
if(stSi>=stGroups[stGi].items.length) stSi=stGroups[stGi].items.length-1;
stPaint();
}
let stPhotoPath=null, stPhotoPreview=null;
const STATUS_BUCKET='status_media';
async function stSignedUrl(path,secs){ try{ const{data}=await sb.storage.from(STATUS_BUCKET).createSignedUrl(path,secs||3600); return (data&&data.signedUrl)||null; }catch(e){ return null; } }
async function stPickPhoto(file){
if(!file) return;
toast('بنرفع الصورة...',2000);
try{
const blob=await compress(file);
const path=me.id+'/'+crypto.randomUUID()+'.jpg';
const{error}=await sb.storage.from(STATUS_BUCKET).upload(path,blob,{contentType:'image/jpeg'});
if(error) throw error;
if(stPhotoPath){ try{ sb.storage.from(STATUS_BUCKET).remove([stPhotoPath]); }catch(e){} }
stPhotoPath=path;
stPhotoPreview=await stSignedUrl(path,3600);
document.getElementById('stPreviewImg').src=stPhotoPreview||'';
document.getElementById('stPreviewImg').classList.remove('hidden');
var vd0=document.getElementById('stPreviewVid'); if(vd0){ vd0.classList.add('hidden'); try{vd0.pause();}catch(e){} vd0.removeAttribute('src'); }
document.getElementById('stPreview').classList.remove('hidden');
}catch(e){ toast('مش قادر أرفع الصورة: '+(e.message||'')); }
}
function stIsVideo(p){ return /\.(mp4|webm|mov|m4v|ogv)$/i.test(String(p||'')); }
async function stPickVideo(file){
if(!file) return;
if(file.size>40*1024*1024) return toast(tr('الفيديو كبير أوي (أقصى ٤٠ ميجا)'),3500);
try{
var dur=await new Promise(function(res){
var v=document.createElement('video'); v.preload='metadata';
var url=URL.createObjectURL(file);
v.onloadedmetadata=function(){ var d=v.duration||0; URL.revokeObjectURL(url); res(d); };
v.onerror=function(){ URL.revokeObjectURL(url); res(-1); };
v.src=url;
});
if(dur<0) return toast(tr('مش قادر أقرا الفيديو'),3000);
if(dur>30.6) return toast(tr('الفيديو أقصى ٣٠ ثانية'),3500);
toast(tr('بنرفع الفيديو...'),3000);
var ext=(file.name.match(/\.[a-z0-9]+$/i)||['.mp4'])[0].toLowerCase();
var path=me.id+'/'+crypto.randomUUID()+ext;
var up=await sb.storage.from(STATUS_BUCKET).upload(path,file,{contentType:file.type||'video/mp4'});
if(up.error) throw up.error;
if(stPhotoPath){ try{ sb.storage.from(STATUS_BUCKET).remove([stPhotoPath]); }catch(e){} }
stPhotoPath=path;
var url2=await stSignedUrl(path,3600);
var im=document.getElementById('stPreviewImg'); var vd=document.getElementById('stPreviewVid');
if(vd){ vd.src=url2||''; vd.classList.remove('hidden'); try{vd.play();}catch(e){} }
if(im){ im.src=''; im.classList.add('hidden'); }
document.getElementById('stPreview').classList.remove('hidden');
}catch(e){ toast(tr('مش قادر أرفع الفيديو')+': '+(e.message||''),4000); }
}
function stClearPhoto(discard){ if(discard&&stPhotoPath){ try{ sb.storage.from(STATUS_BUCKET).remove([stPhotoPath]); }catch(e){} } stPhotoPath=null; stPhotoPreview=null; const pv=document.getElementById('stPreview'); if(pv) pv.classList.add('hidden'); const inp=document.getElementById('stPhotoInput'); if(inp) inp.value=''; }
async function postStatus(){
const ta=$('#stText'); const text=(ta&&ta.value||'').trim();
if(!text && !stPhotoPath) return toast('اكتب حاجة أو اختار صورة أو فيديو');
if(text.length>140) return toast('الحالة أقصى ١٤٠ حرف');
const media=stPhotoPath?('status_media/'+stPhotoPath):null;
const{error}=await sb.from('statuses').insert({user_id:me.id,text:text||null,emoji:stEmoji,media_url:media});
if(error) return toast('مش قادر أنشر: '+error.message);
ta.value=''; stClearPhoto(false); const c=$('#stComposer'); if(c) c.classList.add('hidden'); toast('حالتك اتنشرت ✅ هتختفي بعد ٢٤ ساعة'); loadStatuses();
}
async function renderCalls(){
const box=$('#callList'); if(!box) return;
const ids=(chats||[]).map(c=>c.conversation_id);
if(!ids.length){ box.innerHTML='<div class="empty"><span class="big">📞</span>لسه مفيش مكالمات.</div>'; return; }
const{data,error}=await sb.from('messages').select('conversation_id,body,server_created_at').in('conversation_id',ids).ilike('body','%مكالمة%').order('server_created_at',{ascending:false}).limit(120);
if(error){ box.innerHTML='<div class="empty">تعذر تحميل المكالمات.</div>'; return; }
const rows=(data||[]).map(m=>{ const c=(chats||[]).find(x=>x.conversation_id===m.conversation_id); return c?{c:c,m:m}:null; }).filter(Boolean);
if(!rows.length){ box.innerHTML='<div class="empty"><span class="big">📞</span>لسه مفيش مكالمات.<br>افتح أي محادثة واضغط 📞 أو 📹</div>'; return; }
box.innerHTML='';
rows.forEach(r=>{
const label=r.m.body||'📞 مكالمة';
const row=el('div','row');
row.innerHTML=`${avaHTML({avatar_emoji:r.c.peer_emoji,avatar_color:r.c.peer_color})}<div class="row-main"><div class="row-top"><div class="row-name">${esc(r.c.peer_name||'إيلاف')}</div><div class="row-time">${r.m.server_created_at?timeShort(r.m.server_created_at):''}</div></div><div class="row-top"><div class="row-prev">${esc(label)}</div></div></div><button class="iconbtn primary" data-call="audio">📞</button>`;
row.onclick=(e)=>{ const b=e.target.closest('[data-call]'); openChat(r.c).then(()=>{ if(b) setTimeout(()=>startCall('audio'),350); }); };
box.appendChild(row);
});
}
let hiddenConvs=new Set();
let mutedConvs=new Set();
let flaggedConvs=new Set();
let archivedConvs=new Set();
let chatFilter='all';
let wallMap=new Map();
let themeMap=new Map();
let nickMap=new Map();
let starSet=new Set();
let hiddenSet=new Set();
let msgSelMode=false;
let msgSelSet=new Set();
let ttlSec=0;
let pendingOnce=false;
let pinnedMsgId=null;
let requestConvs=new Set(), requestList=[];
async function loadRequests(){
try{ const r=await sb.rpc('my_requests'); requestList=r.data||[]; }catch(e){ requestList=[]; }
requestConvs=new Set(requestList.map(x=>x.conversation_id));
const row=$('#reqRow');
if(row){
row.classList.toggle('hidden', !requestList.length);
const t=$('#reqTxt');
if(t) t.textContent=tr('طلبات المراسلة')+' ('+requestList.length+')';
}
}
async function openRequestsSheet(){
const sh=el('div','sheet');
const rows=requestList.map(function(r){
const prev=(r.last_body||'').slice(0,60);
return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)"><div style="width:46px;height:46px">'+avaHTML({avatar_emoji:r.avatar_emoji,avatar_color:r.avatar_color},'av')+'</div><div style="flex:1;min-width:0"><div style="font-weight:900">'+esc(r.display_name)+'</div><div style="font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(prev)+'</div></div><button data-acc="'+r.conversation_id+'" style="border:0;border-radius:12px;padding:9px 13px;background:var(--pink);color:#fff;font-family:inherit;font-weight:900">'+tr('قبول')+'</button><button data-del="'+r.conversation_id+'" style="border:0;border-radius:12px;padding:9px 11px;background:#F2F2F7;color:var(--ink);font-family:inherit;font-weight:900">'+tr('حذف')+'</button></div>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('طلبات المراسلة')+'</h4><div style="font-size:12.5px;color:var(--muted);margin-bottom:10px;line-height:1.8">'+tr('الناس اللي مش أصدقاء بيوصلوا هنا الأول. لما تقبل، المحادثة تروح للقائمة.')+'</div>'+(rows||'<div class="hint">'+tr('مفيش طلبات')+'</div>')+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-acc]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('respond_request',{p_conv:b.getAttribute('data-acc'),p_accept:true});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadRequests(); await loadChats(); toast(tr('اتقبلت المحادثة'),1800);
};});
sh.querySelectorAll('[data-del]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('respond_request',{p_conv:b.getAttribute('data-del'),p_accept:false});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadRequests(); await loadChats(); toast(tr('اتشالت'),1600);
};});
}
document.addEventListener('click',(e)=>{ const r=e.target.closest&&e.target.closest('#reqRow'); if(r) openRequestsSheet(); });
let selMode=false;
let selSet=new Set();
async function loadChats(){const{data,error}=await sb.rpc('list_chats');if(error){console.warn(error);return;}chats=data||[];try{const{data:h}=await sb.from('conversation_members').select('conversation_id').eq('user_id',me.id).not('hidden_at','is',null);hiddenConvs=new Set((h||[]).map(x=>x.conversation_id));try{const{data:st2}=await sb.from('conversation_members').select('conversation_id,muted,flagged_unread,archived_at,wallpaper,theme,nickname').eq('user_id',me.id);const rows=st2||[];mutedConvs=new Set(rows.filter(x=>x.muted).map(x=>x.conversation_id));flaggedConvs=new Set(rows.filter(x=>x.flagged_unread).map(x=>x.conversation_id));wallMap=new Map(rows.filter(x=>x.wallpaper).map(x=>[x.conversation_id,x.wallpaper]));themeMap=new Map(rows.filter(x=>x.theme).map(x=>[x.conversation_id,x.theme]));nickMap=new Map(rows.filter(x=>x.nickname).map(x=>[x.conversation_id,x.nickname]));archivedConvs=new Set(rows.filter(x=>x.archived_at).map(x=>x.conversation_id));}catch(e){}try{const{data:ga}=await sb.rpc('my_group_avatars');const gm=new Map((ga||[]).map(x=>[x.conversation_id,x]));chats.forEach(c=>{const g=gm.get(c.conversation_id);if(g){if(g.avatar_url)c.avatar_url=g.avatar_url;if(g.title)c.peer_name=g.title;}});}catch(e){}if(hiddenConvs.size)chats=chats.filter(c=>!hiddenConvs.has(c.conversation_id));}catch(e){}renderChats();}
function chatSheet(c){
const sheet=el('div','sheet');
sheet.innerHTML='<div class="body"><h4>'+esc(c.peer_name||'إيلاف')+'</h4><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="pin" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">📌 '+(c.pinned?tr('إلغاء التثبيت'):tr('تثبيت المحادثة'))+'</button><button data-a="unread" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">'+tr('🔵 تعليم كغير مقروء')+'</button><button data-a="arch" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">'+(archivedConvs.has(c.conversation_id)?tr('📥 إلغاء الأرشفة'):tr('📥 أرشفة المحادثة'))+'</button><button data-a="mute" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">'+(mutedConvs.has(c.conversation_id)?tr('🔔 إلغاء الكتم'):tr('🔇 كتم الإشعارات'))+'</button><button data-a="del" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:#E00050;text-align:start">🗑 حذف المحادثة</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">إلغاء</button></div>';
document.body.appendChild(sheet);
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
sheet.querySelector('[data-a=no]').onclick=()=>sheet.remove();
sheet.querySelector('[data-a=pin]').onclick=async()=>{ sheet.remove(); try{var r=await sb.rpc('pin_chat',{p_conv:c.conversation_id,p_on:!c.pinned});if(r.error)return toast(r.error.message);await loadChats();toast(c.pinned?tr('إلغاء التثبيت'):tr('تثبيت المحادثة'));}catch(e){} };
sheet.querySelector('[data-a=unread]').onclick=async()=>{ sheet.remove(); const r=await sb.rpc('set_unread_flag',{p_conv:c.conversation_id,p_on:true}); if(r.error) return toast(r.error.message,4000); flaggedConvs.add(c.conversation_id); renderChats(); toast(tr('اتعلمت كغير مقروء'),1800); };
sheet.querySelector('[data-a=arch]').onclick=async()=>{ sheet.remove(); const on=!archivedConvs.has(c.conversation_id); const r=await sb.rpc('archive_chat',{p_conv:c.conversation_id,p_on:on}); if(r.error) return toast(r.error.message,4000); if(on) archivedConvs.add(c.conversation_id); else archivedConvs.delete(c.conversation_id); renderChats(); toast(on?tr('اتأرشفت'):tr('رجعت للقائمة'),1800); };
sheet.querySelector('[data-a=mute]').onclick=async()=>{ sheet.remove(); const on=!mutedConvs.has(c.conversation_id); const r=await sb.rpc('set_muted',{p_conv:c.conversation_id,p_on:on}); if(r.error) return toast(r.error.message,4000); if(on) mutedConvs.add(c.conversation_id); else mutedConvs.delete(c.conversation_id); renderChats(); toast(on?tr('اتكتمت، مش هتوصلك إشعارات منها'):tr('الكتم اتلغى'),2200); };
sheet.querySelector('[data-a=del]').onclick=()=>{ sheet.remove(); confirmHideChat(c); };
}
function confirmHideChat(c){
const sheet=el('div','sheet');
sheet.innerHTML='<div class="body"><h4>حذف المحادثة؟</h4><div style="font-size:13px;color:var(--muted);line-height:1.9;margin-bottom:14px">هتتشال من عندك بس، والطرف التاني هيفضل عنده نسخة. لو بعتلك رسالة تاني هترجع تظهر.</div><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="ok" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:#E00050;text-align:start">حذف</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">إلغاء</button></div>';
document.body.appendChild(sheet);
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
sheet.querySelector('[data-a=no]').onclick=()=>sheet.remove();
sheet.querySelector('[data-a=ok]').onclick=async()=>{
sheet.remove();
const{error}=await sb.rpc('hide_conversation',{conv:c.conversation_id});
if(error) return toast('مش قادر أمسح: '+error.message);
hiddenConvs.add(c.conversation_id); chats=chats.filter(x=>x.conversation_id!==c.conversation_id); try{localStorage.removeItem(draftKey(c.conversation_id));}catch(e){} renderChats(); toast('اتشالت من عندك',1800);
};
}
function draftKey(id){ return 'elaf_draft_'+id; }
function getDraft(id){ try{ return localStorage.getItem(draftKey(id))||''; }catch(e){ return ''; } }
function setDraft(id,v){
try{ if(v&&v.trim()) localStorage.setItem(draftKey(id),v); else localStorage.removeItem(draftKey(id)); }catch(e){}
try{
var row=document.querySelector('.row[data-cid="'+id+'"]');
if(row){ var pv=row.querySelector('.row-prev'); var c=chats.find(function(x){return x.conversation_id===id;});
if(pv&&c){ pv.textContent=previewOf(c); pv.style.color=(v&&v.trim())?'var(--pink)':''; pv.style.fontWeight=(v&&v.trim())?'800':''; } }
}catch(e){}
}
function hasDraft(id){ return !!getDraft(id).trim(); }
function previewOf(c){const dr=getDraft(c.conversation_id);if(dr&&dr.trim())return tr('مسودة')+': '+dr.slice(0,40);if(!c.last_kind)return'ابدأ الكلام';if(c.last_kind==='system')return sysText(c.last_body);if(c.last_kind==='sticker')return'ملصق';if(c.last_kind==='file')return'📄 ملف';if(c.last_kind==='contact')return'👤 جهة اتصال';if(c.last_kind==='gif')return'GIF';if(c.last_kind==='image')return'📷 صورة';if(c.last_kind==='voice')return'🎤 رسالة صوتية';return c.last_body||'';}
async function mfaRequired(){
try{ var r=await sb.auth.mfa.getAuthenticatorAssuranceLevel(); var d=r&&r.data; return !!(d && d.nextLevel==='aal2' && d.currentLevel!=='aal2'); }catch(e){ return false; }
}
function askMfaCode(){
return new Promise(function(resolve){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('التحقق بخطوتين')+'</h4><div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">'+tr('اكتب الكود من تطبيق المصادقة.')+'</div><input id="mfaLoginCode" inputmode="numeric" maxlength="6" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:18px;text-align:center;background:var(--card);color:var(--ink);margin-bottom:10px"><button id="mfaLoginOk" class="btn">'+tr('تأكيد')+'</button></div>';
document.body.appendChild(sh);
sh.querySelector('#mfaLoginOk').onclick=async function(){
var code=(sh.querySelector('#mfaLoginCode').value||'').trim();
try{
var lf=await sb.auth.mfa.listFactors();
var totp=(lf.data&&lf.data.totp)||[];
if(!totp.length){ sh.remove(); return resolve(true); }
var ch=await sb.auth.mfa.challenge({factorId:totp[0].id});
if(ch.error) return toast(ch.error.message,3000);
var vf=await sb.auth.mfa.verify({factorId:totp[0].id,challengeId:ch.data.id,code:code});
if(vf.error) return toast(tr('الكود غلط'),2500);
sh.remove(); resolve(true);
}catch(e){ toast(tr('حصلت مشكلة، جرّب تاني'),3000); }
};
});
}
async function recCall(action, payload){
var tok=SUPABASE_KEY;
try{ var g=await sb.auth.getSession(); var se=g&&g.data&&g.data.session; if(se&&se.access_token) tok=se.access_token; }catch(e){}
try{
var r=await fetch(SUPABASE_URL+'/functions/v1/recovery',{method:'POST',headers:{'apikey':SUPABASE_KEY,'Authorization':'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify(Object.assign({action:action},payload||{}))});
return await r.json();
}catch(e){ return {error:'net'}; }
}
function openForgotSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('استعادة كلمة السر')+'</h4>'
+'<div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">'+tr('اكتب اسم المستخدم، وهنبعت كود على بريد الاسترداد المسجل.')+'</div>'
+'<input id="fgUser" placeholder="'+tr('اسم المستخدم')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<button id="fgSend" class="btn">'+tr('ابعت الكود')+'</button>'
+'<div id="fgStep2" class="hidden" style="margin-top:14px">'
+'<div id="fgMasked" style="font-size:12.5px;font-weight:800;color:var(--pink);margin-bottom:8px"></div>'
+'<input id="fgCode" inputmode="numeric" maxlength="6" placeholder="'+tr('الكود ٦ أرقام')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<input id="fgPass" type="password" placeholder="'+tr('كلمة السر الجديدة')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<button id="fgDone" class="btn">'+tr('غيّر كلمة السر')+'</button></div>'
+'<button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelector('#fgSend').onclick=async function(){
var u=(sh.querySelector('#fgUser').value||'').trim().toLowerCase();
if(!u) return toast(tr('اكتب اسم المستخدم'),2000);
this.disabled=true;
var r=await recCall('reset',{username:u});
this.disabled=false;
if(r.error) return toast(tr('حصلت مشكلة، جرّب تاني'),3000);
if(!r.sent) return toast(tr('الحساب ده مفيهوش بريد استرداد موثّق. سجّل دخولك وأضف بريد من الأمان والحساب.'),5500);
var mtxt=sh.querySelector('#fgMasked');
if(mtxt) mtxt.textContent = r.masked ? (tr('بعتنالك كود على')+' '+r.masked) : tr('بعتنالك كود على بريد الاسترداد');
sh.querySelector('#fgStep2').classList.remove('hidden');
toast(tr('بعتنالك كود على بريد الاسترداد'),3000);
};
sh.querySelector('#fgDone').onclick=async function(){
var u=(sh.querySelector('#fgUser').value||'').trim().toLowerCase();
var c=(sh.querySelector('#fgCode').value||'').trim();
var p=sh.querySelector('#fgPass').value||'';
if(p.length<3) return toast(tr('كلمة السر ٣ حروف على الأقل'),2500);
var r=await sb.rpc('rec_confirm_reset',{p_user:u,p_code:c,p_newpass:p});
var d=(r&&r.data)||{};
if(d.error==='code') return toast(tr('الكود غلط'),2500);
if(d.error==='expired') return toast(tr('الكود انتهت صلاحيته'),2500);
if(!d.ok) return toast(tr('مش عارفين نغيّرها. جرّب تاني.'),3000);
sh.remove();
try{ var f=document.getElementById('fUser'); if(f) f.value=u; var pp=document.getElementById('fPass'); if(pp) pp.value=''; }catch(e){}
toast(tr('اتغيرت. ادخل بكلمة السر الجديدة'),4000);
};
}
var activeFriends=[];
async function loadActive(){
if(!sb||!myProfile) return;
try{ var r=await sb.rpc('active_friends'); activeFriends=(r.data||[]); }catch(e){ activeFriends=[]; }
renderActive();
}
function noteBubHTML(t){ t=(t||'').trim(); if(!t) return ''; return '<span class="noteBub on">'+esc(t.slice(0,30))+'</span>'; }
function renderActive(){
var host=document.getElementById('activeRow'); if(!host) return;
var mp=myProfile||{}; var myNote=(mp.note||'').trim();
var h='';
h+='<div class="act" id="myNoteBtn"><div class="actAva">'+avaHTML(mp)+'<span class="noteBub'+(myNote?' on':'')+'">'+(myNote?esc(myNote.slice(0,30)):'✎')+'</span></div><div class="actName">'+tr('نوتتك')+'</div></div>';
activeFriends.forEach(function(u){
h+='<div class="act" data-uid="'+esc(u.id)+'"><div class="actAva">'+avaHTML(u)+'<i class="onDot"></i>'+noteBubHTML(u.note)+'</div><div class="actName">'+esc(u.display_name||u.username||'')+'</div></div>';
});
host.innerHTML=h;
var mb=document.getElementById('myNoteBtn'); if(mb) mb.onclick=openNoteSheet;
Array.prototype.forEach.call(host.querySelectorAll('.act[data-uid]'),function(x){
x.onclick=async function(){
var uid=x.getAttribute('data-uid'); if(!uid) return;
var r=await sb.rpc('start_direct_chat',{other:uid}); if(r.error) return toast(r.error.message);
await loadChats(); var c2=chats.find(function(y){return y.conversation_id===r.data;}); if(c2) openChat(c2);
};
});
}
function openNoteSheet(){
var mp=myProfile||{};
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('نوتتك')+'</h4>'
+'<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">'+tr('تظهر فوق صورتك لأصحابك لمدة ٢٤ ساعة')+'</div>'
+'<textarea id="noteTxt" maxlength="60" rows="2" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);resize:none">'+esc(mp.note||'')+'</textarea>'
+'<button id="noteSave" class="btn" style="margin-top:10px">'+tr('حفظ النوتة')+'</button>'
+'<button id="noteClear" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('مسح النوتة')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
async function saveNote(v){
var r=await sb.rpc('set_note',{t:v});
if(r.error){ toast(r.error.message); return; }
myProfile.note=(v||'').trim()||null;
sh.remove(); renderActive();
toast(myProfile.note?tr('اتحفظت النوتة'):tr('اتمسحت النوتة'));
}
sh.querySelector('#noteSave').onclick=function(){ saveNote(sh.querySelector('#noteTxt').value); };
sh.querySelector('#noteClear').onclick=function(){ saveNote(''); };
}
function renderChats(){const q=($('#searchChats').value||'').trim().toLowerCase();const box=$('#chatList');box.innerHTML='';const list=chats.filter(c=>!requestConvs.has(c.conversation_id)).filter(c=>(c.is_group||c.last_kind)&&(!q||(c.peer_name||'').toLowerCase().includes(q))&&(chatFilter==='archived'?archivedConvs.has(c.conversation_id):(!archivedConvs.has(c.conversation_id)&&(chatFilter==='all'||(chatFilter==='unread'&&(c.unread>0||flaggedConvs.has(c.conversation_id)))||(chatFilter==='pinned'&&c.pinned)||(chatFilter==='groups'&&c.is_group)))));if(!list.length){box.innerHTML=`<div class="empty"><span class="big">💬</span>مفيش محادثات لسه.<br>روح لـ «الأشخاص» ودور على حد وابدأ كلام.</div>`;return;}list.forEach(c=>{const p={avatar_emoji:c.avatar_url||c.peer_emoji,avatar_color:c.peer_color};const row=el('div','row');row.dataset.cid=c.conversation_id;row.innerHTML=`${selMode?`<div class="selchk ${selSet.has(c.conversation_id)?'on':''}">${selSet.has(c.conversation_id)?'✓':''}</div>`:''}${avaHTML(p)}<div class="row-main"><div class="row-top"><div class="row-name">${c.pinned?'📌 ':''}${esc(nickMap.get(c.conversation_id)||c.peer_name||'إيلاف')}${c.is_group?' 👥':''}${mutedConvs.has(c.conversation_id)?' 🔇':''}</div><div class="row-time">${c.last_at?timeShort(c.last_at):''}</div></div><div class="row-top"><div class="row-prev ${(c.unread>0||flaggedConvs.has(c.conversation_id))?'unread':''}" ${hasDraft(c.conversation_id)?'style="color:var(--pink);font-weight:800"':''}>${esc(previewOf(c))}</div>${(c.unread>0||flaggedConvs.has(c.conversation_id))?`<div class="badge">${c.unread>0?c.unread:1}</div>`:''}</div></div>`;row.onclick=()=>{ if(c._lp){ c._lp=false; return; } if(selMode){ toggleSel(c.conversation_id); return; } openChat(c); };
let lpT=null;
row.addEventListener('pointerdown',()=>{ if(selMode) return; lpT=setTimeout(()=>{ lpT=null; c._lp=true; chatSheet(c); },550); });
row.addEventListener('pointerup',()=>{ if(lpT){ clearTimeout(lpT); lpT=null; } });
row.addEventListener('pointermove',()=>{ if(lpT){ clearTimeout(lpT); lpT=null; } });
box.appendChild(row);});}
function askSheet(title,okText){
return new Promise(res=>{
const sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+esc(title)+'</h4><div style="font-size:13px;color:var(--muted);line-height:1.9;margin-bottom:14px">هتتشال من عندك انت بس، ومش هتتشال من عند الطرف التاني.</div><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="ok" style="width:100%;border:0;background:transparent;padding:15px;font-family:inherit;font-size:15px;font-weight:900;color:#E00050">'+esc(okText||'موافق')+'</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">إلغاء</button></div>';
document.body.appendChild(sh);
sh.onclick=(e)=>{ if(e.target===sh){ sh.remove(); res(false); } };
sh.querySelector('[data-a=ok]').onclick=()=>{ sh.remove(); res(true); };
sh.querySelector('[data-a=no]').onclick=()=>{ sh.remove(); res(false); };
});
}
function toggleSel(id){ if(selSet.has(id)) selSet.delete(id); else selSet.add(id); renderChats(); paintSel(); }
function paintSel(){ const bar=$('#selBar'); if(!bar) return; bar.classList.toggle('hidden',!selMode); $('#selCount').textContent=String(selSet.size); }
function enterSel(){ selMode=true; selSet=new Set(); renderChats(); paintSel(); }
function exitSel(){ selMode=false; selSet=new Set(); renderChats(); paintSel(); }
async function selDo(a){
const ids=Array.from(selSet); if(!ids.length) return;
if(a==='del'){ const ok=await askSheet('حذف '+ids.length+' محادثة؟','حذف'); if(!ok) return; }
toast('لحظة...',1200);
for(const id of ids){
try{
if(a==='unread') await sb.rpc('set_unread_flag',{p_conv:id,p_on:true});
else if(a==='arch') await sb.rpc('archive_chat',{p_conv:id,p_on:true});
else if(a==='mute') await sb.rpc('set_muted',{p_conv:id,p_on:true});
else if(a==='del') await sb.rpc('hide_conversation',{conv:id});
}catch(e){}
if(a==='unread') flaggedConvs.add(id);
if(a==='arch') archivedConvs.add(id);
if(a==='mute') mutedConvs.add(id);
if(a==='del'){ hiddenConvs.add(id); chats=chats.filter(x=>x.conversation_id!==id); }
}
if(a==='del'){ await loadChats(); }
exitSel();
toast(a==='unread'?'اتعلموا كغير مقروء':a==='arch'?'اتأرشفوا':a==='mute'?'اتكتموا':'اتشالوا من عندك',1800);
}
document.addEventListener('click',(e)=>{ const b=e.target.closest&&e.target.closest('#selBtn'); if(b){ selMode?exitSel():enterSel(); } });
document.addEventListener('click',(e)=>{ const b=e.target.closest&&e.target.closest('#selBar button'); if(b){ const a=b.dataset.sa; if(a==='x') exitSel(); else selDo(a); } });
$('#searchChats').oninput=renderChats;
document.querySelectorAll('[data-cf]').forEach(b=>{ b.onclick=()=>{ chatFilter=b.dataset.cf; document.querySelectorAll('[data-cf]').forEach(x=>x.classList.toggle('on',x===b)); renderChats(); }; });
let peopleTimer=null;
document.addEventListener('click',async(e)=>{
const t=e.target.closest&&e.target.closest('[data-fbtn]');
if(!t) return;
e.stopPropagation();
const uid=t.getAttribute('data-fbtn');
try{
const r=await sb.rpc('friend_request',{p_user:uid});
if(r.error) return toast(r.error.message,3000);
const st=r.data||'out';
t.innerHTML=friendBtnHTML(st);
if(st==='friends') toast(tr('بقيتوا أصدقاء'),1800);
else toast(tr('اتبعت طلب صداقة'),1800);
await loadFriends();
}catch(err){ toast(String(err&&err.message||err),3000); }
},true);
$('#searchPeople').oninput=()=>{clearTimeout(peopleTimer);const q=($('#searchPeople').value||'').trim();if(!q){$('#peopleList').innerHTML=`<div class="empty"><span class="big">🙋‍♀️</span>اكتب اسم مستخدم وابدأ كلام</div>`;return;}peopleTimer=setTimeout(()=>searchPeople(q),280);};
let friendSet=new Set(), friendReqList=[];
async function loadFriends(){
try{ const r=await sb.rpc('my_friends'); friendSet=new Set((r.data||[]).map(x=>x.id)); }catch(e){ friendSet=new Set(); }
try{ const r2=await sb.rpc('friend_requests'); friendReqList=r2.data||[]; }catch(e){ friendReqList=[]; }
const row=$('#friendReqRow');
if(row){
row.classList.toggle('hidden', !friendReqList.length);
const t=$('#friendReqTxt');
if(t) t.textContent=tr('طلبات الصداقة')+' ('+friendReqList.length+')';
}
}
function friendBtnHTML(st){
if(st==='friends') return '<span class="fbtn ok">✓ '+tr('صديق')+'</span>';
if(st==='out') return '<span class="fbtn wait">⏳ '+tr('مطلوب')+'</span>';
if(st==='in') return '<span class="fbtn in">🤝 '+tr('قبول')+'</span>';
return '<span class="fbtn add">＋ '+tr('أضف')+'</span>';
}
async function refreshFriendBtns(container, list){
for(const p of list){
try{
const st=await sb.rpc('friend_state',{p_user:p.id});
const elb=container.querySelector('[data-fbtn="'+p.id+'"]');
if(elb) elb.innerHTML=friendBtnHTML(st.data||'none');
}catch(e){}
}
}
async function openFriendRequests(){
const sh=el('div','sheet');
const rows=friendReqList.map(function(r){
return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)"><div style="width:44px;height:44px">'+avaHTML({avatar_emoji:r.avatar_emoji,avatar_color:r.avatar_color},'av')+'</div><div style="flex:1"><div style="font-weight:900">'+esc(r.display_name)+'</div><div style="font-size:12px;color:var(--muted)">@'+esc(r.username||'')+'</div></div><button data-acc="'+r.id+'" style="border:0;border-radius:12px;padding:9px 14px;background:var(--pink);color:#fff;font-family:inherit;font-weight:900">'+tr('قبول')+'</button><button data-dec="'+r.id+'" style="border:0;border-radius:12px;padding:9px 12px;background:#F2F2F7;color:var(--ink);font-family:inherit;font-weight:900">'+tr('رفض')+'</button></div>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('طلبات الصداقة')+'</h4>'+(rows||'<div class="hint">'+tr('مفيش طلبات')+'</div>')+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-acc]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('friend_respond',{p_id:b.getAttribute('data-acc'),p_accept:true});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadFriends(); toast(tr('بقيتوا أصدقاء'),1800);
};});
sh.querySelectorAll('[data-dec]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('friend_respond',{p_id:b.getAttribute('data-dec'),p_accept:false});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadFriends(); toast(tr('اترفض الطلب'),1600);
};});
}
document.addEventListener('click',(e)=>{ const r=e.target.closest&&e.target.closest('#friendReqRow'); if(r) openFriendRequests(); });
async function searchPeople(q){const{data,error}=await sb.rpc('search_users',{q});if(error)return;const box=$('#peopleList');box.innerHTML='';if(!data||!data.length){box.innerHTML=`<div class="empty">مفيش حد بالاسم ده.<br>قول لصاحبك يعمل حساب على إيلاف.</div>`;return;}data.forEach(p=>{const row=el('div','row');row.innerHTML=`${avaHTML(p)}<div class="row-main"><div class="row-name">${esc(p.display_name)}</div><div class="row-prev">@${esc(p.username)}</div></div><span data-fbtn="${p.id}" style="cursor:pointer">${friendBtnHTML(friendSet.has(p.id)?'friends':'none')}</span>`;row.onclick=async()=>{const{data:cid,error:e2}=await sb.rpc('start_direct_chat',{other:p.id});if(e2)return toast(e2.message);await loadChats();const c=chats.find(x=>x.conversation_id===cid)||{conversation_id:cid,peer_id:p.id,peer_name:p.display_name,peer_emoji:p.avatar_emoji,peer_color:p.avatar_color};openChat(c);};box.appendChild(row);});refreshFriendBtns(box,data);}
function applyWallpaper(id){const m=$('#msgs');if(!m)return;const w=wallMap.get(id),t=themeMap.get(id);m.className='msgs'+(w?' wp-'+w:'')+(t?' th-'+t:'');}
async function openChat(c){current=c;try{applyWallpaper(c.conversation_id);}catch(e){}try{const dr=getDraft(c.conversation_id);inp.value=dr||'';inp.style.height='auto';if(dr)inp.style.height=Math.min(120,inp.scrollHeight)+'px';$('#sendBtn').classList.toggle('hidden',!inp.value.trim());$('#micBtn').classList.toggle('hidden',!!inp.value.trim());}catch(e){}try{$('#app').classList.remove('nochat');}catch(e){}try{setTimeout(applyBlockUI,80);}catch(e){}$('#mainScreen').classList.add('hidden');$('#chatScreen').classList.remove('hidden');const holder=$('#chatAv');const html=avaHTML({avatar_emoji:c.avatar_url||c.peer_emoji,avatar_color:c.peer_color},'av sm');const tmp=document.createElement('div');tmp.innerHTML=html;const avNew=tmp.firstElementChild;if(avNew){avNew.id='chatAv';holder.replaceWith(avNew);}$('#chatName').textContent=nickMap.get(c.conversation_id)||c.peer_name||'إيلاف';$('#chatStatus').textContent=c.is_group?'محادثة جماعية':'';groupMembers=new Map();if(c.is_group){try{loadGroupMembers(c.conversation_id);}catch(e){}}msgs=[];rx=new Map();peerReadAt=null;starSet=new Set();pinnedMsgId=null;try{var pb=document.getElementById('pinBar');if(pb){pb.style.display='none';pb.innerHTML='';}}catch(e){}$('#msgs').innerHTML=`<div class="chat-empty"><div><img data-mascot="1"><br>ابدأ الكلام مع ${esc(c.peer_name||'')}</div></div>`;try{await loadStarsAndPin(c.conversation_id);}catch(e){}await loadMessages();try{renderPinBar();}catch(e){}await markRead();joinTyping();setTimeout(()=>$('#msgInput').focus(),80);}
function closeChat(){current=null;try{$('#app').classList.add('nochat');}catch(e){}if(typingChannel){sb.removeChannel(typingChannel);typingChannel=null;}$('#chatScreen').classList.add('hidden');$('#mainScreen').classList.remove('hidden');loadChats();}
(function(){
var scr=document.getElementById('chatScreen'); if(!scr)return;
var sx=0,sy=0,dx=0,active=false,dir=null,EDGE=28;
function reset(){ if(active){ scr.style.transition='transform .18s ease'; scr.style.transform=''; } active=false; dx=0; dir=null; }
scr.addEventListener('touchstart',function(e){
if(e.touches.length!==1) return;
var t=e.touches[0];
if(t.clientX>EDGE) return;
if(!current) return;
sx=t.clientX; sy=t.clientY; dx=0; dir=null; active=true;
scr.style.transition='none';
},{passive:true,capture:true});
scr.addEventListener('touchmove',function(e){
if(!active) return;
var t=e.touches[0];
var mx=t.clientX-sx, my=t.clientY-sy;
if(dir===null){
if(Math.abs(mx)<8 && Math.abs(my)<8) return;
dir=(mx>0 && Math.abs(mx)>Math.abs(my))?'h':'v';
if(dir==='v'){ reset(); return; }
}
if(dir!=='h') return;
e.stopPropagation(); e.preventDefault();
dx=Math.max(0,mx);
scr.style.transform='translateX('+Math.min(dx,window.innerWidth*0.7)+'px)';
},{passive:false,capture:true});
function end(e){
if(!active) return;
var go=(dir==='h' && dx>Math.max(90,window.innerWidth*0.22));
active=false; dx=0; dir=null;
if(go){
if(e) e.stopPropagation();
scr.style.transition='transform .15s ease';
scr.style.transform='translateX(100%)';
setTimeout(function(){
closeChat();
scr.style.transition='none'; scr.style.transform='';
setTimeout(function(){ scr.style.transition=''; },30);
},150);
} else { reset(); }
}
scr.addEventListener('touchend',end,{capture:true});
scr.addEventListener('touchcancel',end,{capture:true});
})();
var SIGN_CACHE={};
async function signMedia(u){
if(!u) return u;
var p=null;
if(u.indexOf('media/')===0) p=u.slice(6);
else { var mm=u.match(/\/object\/public\/media\/(.+)$/); if(mm) p=decodeURIComponent(mm[1]); }
if(!p) return u;
if(SIGN_CACHE[p] && SIGN_CACHE[p].exp>Date.now()+60000) return SIGN_CACHE[p].url;
try{ var r=await sb.storage.from('media').createSignedUrl(p,3600); if(r.data&&r.data.signedUrl){ SIGN_CACHE[p]={url:r.data.signedUrl,exp:Date.now()+3300000}; return r.data.signedUrl; } }catch(e){}
return u;
}
async function signMsgs(arr){ for(var i=0;i<(arr||[]).length;i++){ var m=arr[i]; if(m&&m.media_url) m.media_url=await signMedia(m.media_url); } return arr; }
async function loadMessages(){try{await sb.rpc('purge_expired_messages',{p_conv:current.conversation_id});}catch(e){}const{data,error}=await sb.from('messages').select('*').eq('conversation_id',current.conversation_id).order('server_created_at',{ascending:true}).limit(300);if(error){toast(error.message);return;}var _now=Date.now();msgs=(data||[]).filter(m=>!hiddenSet.has(m.id)&&(!m.expires_at||new Date(m.expires_at).getTime()>_now));await signMsgs(msgs);const ids=msgs.map(m=>m.id);if(ids.length){const{data:r}=await sb.from('reactions').select('*').in('message_id',ids);rx=new Map();(r||[]).forEach(x=>{const a=rx.get(x.message_id)||[];a.push(x);rx.set(x.message_id,a);});}await loadPeerRead();renderMessages();scrollBottom();}
async function loadPeerRead(){const{data}=await sb.from('conversation_members').select('user_id,last_read_at').eq('conversation_id',current.conversation_id).neq('user_id',me.id);peerReadAt=(data||[]).reduce((acc,r)=>(!acc||r.last_read_at>acc?r.last_read_at:acc),null);}
async function markRead(){if(!current)return;await sb.rpc('mark_read',{conv:current.conversation_id});if(flaggedConvs.has(current.conversation_id)){flaggedConvs.delete(current.conversation_id);try{await sb.rpc('set_unread_flag',{p_conv:current.conversation_id,p_on:false});}catch(e){}renderChats();}}
function scrollBottom(){const m=$('#msgs');m.scrollTop=m.scrollHeight;}
function fmtDur(ms){const s=Math.max(1,Math.round((ms||0)/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
let replyTarget=null;
function replyQuote(m){ if(!m) return ''; if(m.kind==='image')return '📷 صورة'; if(m.kind==='voice')return '🎤 رسالة صوتية'; if(m.media_url&&/\.(mp4|webm|mov|m4v)$/i.test(m.media_url))return '🎥 فيديو'; return (m.body||'').slice(0,90); }
function setReply(m){
replyTarget=m;
const bar=document.getElementById('replyBar'); if(!bar) return;
if(!m){ bar.classList.add('hidden'); return; }
bar.classList.remove('hidden');
const who=(m.sender_id===me.id)?'رسالتك':((current&&current.peer_name)||'إيلاف');
document.getElementById('replyWho').textContent='رد على '+who;
document.getElementById('replyTxt').textContent=replyQuote(m);
const inp=document.getElementById('msgInput'); if(inp) inp.focus();
}
function linkify(text){const e=esc(text);return e.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;word-break:break-all">$1</a>');}
function sysText(raw){
var o=null;
try{ o=JSON.parse(raw||'{}'); }catch(e){ o={t:'text',text:String(raw||'')}; }
var t=o.t||'text', by=o.by||'', name=o.name||'';
if(t==='join'){ return by&&by!==name ? tr('{by} ضاف {name}').replace('{by}',by).replace('{name}',name) : tr('{name} انضم للمجموعة').replace('{name}',name); }
if(t==='leave'){ return tr('{name} خرج من المجموعة').replace('{name}',name); }
if(t==='rename'){ return tr('الاسم اتغير لـ {text}').replace('{text}',o.text||''); }
return o.text||'';
}
function renderMessages(){const box=$('#msgs');box.innerHTML='';if(!msgs.length){box.innerHTML=`<div class="chat-empty"><div><img data-mascot="1"><br>مفيش رسايل لسه.. ابدأ إنت</div></div>`;return;}let lastDay='';msgs.forEach((m,i)=>{const d=new Date(m.server_created_at).toDateString();if(d!==lastDay){lastDay=d;box.appendChild(el('div','day',esc(dayLabel(m.server_created_at))));}const mine=m.sender_id===me.id;const prev=msgs[i-1];const showAv=!mine&&(!prev||prev.sender_id!==m.sender_id);const wrap=el('div','mwrap'+(mine?' me':''));const p=mine?myProfile:(profiles.get(m.sender_id)||{avatar_emoji:'🙂',avatar_color:'#B9B9C7'});wrap.innerHTML=`<div class="mav" style="background:${esc(p.avatar_color)};visibility:${showAv?'visible':'hidden'}${isPhoto(p)?";background-image:url('"+esc(p.avatar_emoji)+"');background-size:cover;background-position:center":""}">${isPhoto(p)?'':esc(p.avatar_emoji)}</div>`;if(m.kind==='system'){box.appendChild(el('div','sys-line',esc(sysText(m.body))));return;}
if(m.kind==='text'&&m.body&&(m.body.indexOf('📞')===0||m.body.indexOf('📹')===0)){box.appendChild(el('div','call-line',esc(m.body)));return;}const qq=(()=>{ if(!m.reply_to_id) return ''; const q=msgs.find(x=>x.id===m.reply_to_id); if(!q) return ''; return '<div class="quoted" style="border-inline-start:3px solid rgba(255,255,255,.55);padding:4px 8px;margin-bottom:6px;border-radius:8px;background:rgba(0,0,0,.09);font-size:12px;text-align:start"><b style="display:block;font-size:11px;opacity:.85">'+(q.sender_id===me.id?'إنت':esc((current&&current.peer_name)||'إيلاف'))+'</b>'+esc(replyQuote(q))+'</div>'; })();
const gq=(current&&current.is_group&&!mine)?('<div class="gname" style="font-size:11.5px;font-weight:900;color:var(--pink);margin-bottom:3px;text-align:start">'+esc((groupMembers.get(m.sender_id)||{}).display_name||'إيلاف')+'</div>'):'';
const b=el('div','bubble '+(mine?'mine':'other'));
if(m.kind==='file'){
b.innerHTML=gq+qq+`<a href="${esc(m.media_url)}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none"><span style="font-size:26px">📄</span><span style="max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:700">${esc(m.body||'ملف')}</span></a><span class="t">${clockOf(m.server_created_at)}</span>`;
}else if(m.kind==='contact'){
var ct={};try{ct=JSON.parse(m.body||'{}');}catch(e){}
b.innerHTML=gq+qq+`<div class="ctcard" data-uid="${esc(ct.id||'')}" style="display:flex;align-items:center;gap:10px;min-width:170px"><span style="width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:${esc(ct.color||'#EC1B6E')};font-size:18px">${esc(ct.emoji||'👤')}</span><span><b style="display:block;font-size:14px">${esc(ct.name||'')}</b><span style="font-size:12px;opacity:.75">@${esc(ct.username||'')}</span></span></div><span class="t">${clockOf(m.server_created_at)}</span>`;
var cc=b.querySelector('.ctcard');
if(cc)cc.onclick=async function(){var uid=cc.getAttribute('data-uid');if(!uid)return;var r=await sb.rpc('start_direct_chat',{other:uid});if(r.error)return toast(r.error.message);await loadChats();var c2=chats.find(function(x){return x.conversation_id===r.data;});if(c2)openChat(c2);};
}else if(m.kind==='gif'){
b.style.background='transparent';b.style.padding='0';b.style.boxShadow='none';b.style.borderRadius='0';
b.innerHTML=gq+qq+`<video src="${esc(m.media_url)}" autoplay loop muted playsinline style="width:180px;height:180px;object-fit:cover;border-radius:20px;display:block"></video><span class="t">${clockOf(m.server_created_at)}</span>`;
}else if(m.kind==='sticker'){
b.style.background='transparent';b.style.padding='0';b.style.boxShadow='none';b.style.borderRadius='0';
b.innerHTML=gq+qq+`<div style="position:relative;display:inline-block"><video src="${esc(m.media_url)}" autoplay loop muted playsinline style="width:180px;height:180px;object-fit:cover;border-radius:20px;display:block"></video><button class="stkmute" style="position:absolute;top:8px;left:8px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:15px;display:grid;place-items:center">🔇</button></div><span class="t">${clockOf(m.server_created_at)}</span>`;
const sv=b.querySelector('video'),smb=b.querySelector('.stkmute');
smb.onclick=(e)=>{e.stopPropagation();sv.muted=!sv.muted;if(!sv.muted){try{sv.play();}catch(x){}}smb.textContent=sv.muted?'🔇':'🔊';};
try{sv.setAttribute('preload','auto');}catch(x){}
const forcePaint=function(){try{if(sv.readyState>=2&&sv.paused){var pr=sv.play();if(pr&&pr.catch)pr.catch(function(){});}}catch(x){}};
sv.addEventListener('loadeddata',forcePaint);
sv.addEventListener('canplay',forcePaint);
sv.addEventListener('stalled',forcePaint);
sv.addEventListener('error',function(){
try{sv.style.display='none';}catch(x){}
var fb=document.createElement('div');
fb.style.cssText='width:180px;height:180px;border-radius:20px;background:var(--pink-soft);display:grid;place-items:center;font-size:12.5px;font-weight:900;color:var(--pink);text-align:center;padding:12px';
fb.textContent=tr('الاستيكر مش راضي يفتح');
if(sv.parentNode)sv.parentNode.insertBefore(fb,sv);
});
if('IntersectionObserver' in window){try{new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)forcePaint();});},{threshold:.15}).observe(sv);}catch(x){}}
setTimeout(forcePaint,700);
}else if(m.kind==='text'&&m.media_url&&/\.(mp4|webm|mov|m4v)$/i.test(m.media_url)){b.innerHTML=gq+qq+`<video class="photo" src="${esc(m.media_url)}" controls playsinline preload="metadata"></video><span class="t">${clockOf(m.server_created_at)}</span>`;}else if(m.kind==='image'){if(m.once){if(m.once_opened_at){b.innerHTML=gq+qq+'<div style="display:flex;align-items:center;gap:8px;opacity:.8"><span style="font-size:20px">👁</span><span style="font-size:13px;font-weight:800">'+tr('الصورة اتفتحت واختفت')+'</span></div><span class="t">'+clockOf(m.server_created_at)+'</span>';}else if(m.sender_id===me.id){b.innerHTML=gq+qq+'<div style="display:flex;align-items:center;gap:8px;opacity:.9"><span style="font-size:20px">👁</span><span style="font-size:13px;font-weight:800">'+tr('صورة تشوفها مرة واحدة')+'</span></div><span class="t">'+clockOf(m.server_created_at)+'</span>';}else{b.innerHTML=gq+qq+'<button data-openonce style="border:0;background:rgba(0,0,0,.18);color:inherit;border-radius:14px;padding:12px 14px;font-family:inherit;font-size:13.5px;font-weight:900;display:flex;align-items:center;gap:8px"><span style="font-size:20px">👁</span>'+tr('افتح الصورة مرة واحدة')+'</button><span class="t">'+clockOf(m.server_created_at)+'</span>';b.querySelector('[data-openonce]').onclick=function(){openOnceViewer(m);};}}else{b.innerHTML=gq+qq+`<img class="photo" src="${esc(m.media_url)}" alt=""><span class="t">${clockOf(m.server_created_at)}</span>`;b.querySelector('img').onclick=()=>{$('#lbImg').src=m.media_url;$('#lightbox').classList.remove('hidden');};}}else if(m.kind==='voice'){b.innerHTML=gq+qq+`<div class="voice"><button data-play>▶</button><div class="wave">${Array.from({length:18},()=>`<i style="height:${4+Math.round(Math.random()*14)}px"></i>`).join('')}</div><div class="vdur">${fmtDur(m.duration_ms)}</div><button data-spd style="width:auto;padding:0 8px;border-radius:10px;font-size:11px;font-weight:800">${voiceRate}×</button></div><span class="t">${clockOf(m.server_created_at)}</span>`;b.querySelector('[data-play]').onclick=(ev)=>playVoice(ev.currentTarget,m.media_url);const spd=b.querySelector('[data-spd]');if(spd)spd.onclick=(ev)=>{ev.stopPropagation();voiceRate=voiceRate===1?1.5:(voiceRate===1.5?2:1);if(audioEl)audioEl.playbackRate=voiceRate;spd.textContent=voiceRate+'×';toast('سرعة التشغيل '+voiceRate+'×',1500);};}else{b.innerHTML=gq+qq+linkify(m.body||'')+(m.edited_at?'<span style="font-size:10.5px;opacity:.7;margin-inline-end:4px">'+tr('تم التعديل')+'</span>':'')+`<span class="t">${clockOf(m.server_created_at)}</span>`;}b.dataset.mid=m.id;if(m.fwd){var fl=document.createElement('div');fl.textContent='↪️ '+tr('تم التوجيه');fl.style.cssText='font-size:10.5px;font-weight:800;opacity:.72;margin-bottom:3px';b.insertBefore(fl,b.firstChild);}b.ondblclick=()=>react(m.id,'❤️');let holdTimer=null;let sx=0,sy=0,sw=false;
b.addEventListener('touchstart',(e)=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;sw=false;},{passive:true});
b.addEventListener('touchmove',(e)=>{const t=e.touches[0];const dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);if(dx>20&&dy<35){sw=true;b.style.transform='translateX('+Math.min(dx*0.6,70)+'px)';}},{passive:true});
b.addEventListener('touchend',()=>{b.style.transform='';if(sw){setReply(m);sw=false;}});b.addEventListener('touchstart',()=>{holdTimer=setTimeout(()=>reactPicker(m.id),480);},{passive:true});b.addEventListener('touchend',()=>clearTimeout(holdTimer));b.addEventListener('contextmenu',(e)=>{e.preventDefault();if(msgSelMode){toggleSelMsg(m.id);return;}reactPicker(m.id);});if(starSet.has(m.id)){var stx=document.createElement('span');stx.textContent='⭐';stx.style.cssText='font-size:10px;margin-inline-start:4px;opacity:.95';var ttx=b.querySelector('.t');if(ttx)ttx.appendChild(stx);else b.appendChild(stx);}
if(msgSelMode){wrap.classList.add('selwrap');b.addEventListener('click',function(ev){if(msgSelMode){ev.preventDefault();ev.stopPropagation();toggleSelMsg(m.id);}},true);var chk=document.createElement('div');chk.className='selchk2'+(msgSelSet.has(m.id)?' on':'');chk.textContent=msgSelSet.has(m.id)?'✓':'';wrap.insertBefore(chk,wrap.firstChild);}
wrap.appendChild(b);box.appendChild(wrap);const rs=rx.get(m.id);if(rs&&rs.length){const counts={};rs.forEach(r=>counts[r.emoji]=(counts[r.emoji]||0)+1);const line=el('div','rx');line.style.alignSelf=mine?'flex-start':'flex-end';line.innerHTML=Object.entries(counts).map(([e,n])=>`<span>${e}${n>1?' '+n:''}</span>`).join('');box.appendChild(line);}const isLastMine=mine&&!msgs.slice(i+1).some(x=>x.sender_id===me.id);if(isLastMine){const seen=peerReadAt&&new Date(peerReadAt)>=new Date(m.server_created_at);const meta=el('div','meta me');meta.innerHTML=seen?'<span class="seen">'+tr('تم القراءة ✓✓')+'</span>':'<span>'+tr('تم الإرسال ✓')+'</span>';box.appendChild(meta);}});}
let voiceRate=1;
function playVoice(btn,url){if(audioEl){audioEl.pause();audioEl=null;}audioEl=new Audio(url);audioEl.playbackRate=voiceRate;btn.textContent='⏸';audioEl.onended=()=>{btn.textContent='▶';};audioEl.play().catch(()=>toast('مش قادر أشغل الرسالة'));}
function reactPicker(mid){
const m=msgs.find(x=>x.id===mid); if(!m) return;
const mine=m.sender_id===me.id;
const RX1=['❤️','😆','😮','😢','😡','👍'];
const RX2=['😍','🔥','👏','🙏','💯','😂','🎉','🤍'];
const sheet=el('div','sheet');
sheet.style.alignItems='center';
const btn=(e)=>`<button data-e="${e}" style="border:0;background:transparent;font-size:27px;line-height:1;padding:2px 4px">${e}</button>`;
const row=(arr)=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;background:#fff;border-radius:26px;padding:8px 10px;box-shadow:0 12px 28px rgba(0,0,0,.18);margin-bottom:10px;direction:ltr">${arr.map(btn).join('')}<button data-more style="border:0;background:#F1F1F7;border-radius:50%;width:34px;height:34px;font-size:17px;flex:none">＋</button></div>`;
const item=(act,label,icon)=>`<button data-act="${act}" style="display:flex;align-items:center;justify-content:space-between;width:100%;border:0;background:#fff;padding:14px 18px;font-family:inherit;font-size:15.5px;font-weight:700;color:#14141B;border-bottom:1px solid #F0F0F4"><span>${label}</span><span style="font-size:17px">${icon}</span></button>`;
sheet.innerHTML=`<div style="width:min(420px,92vw);padding:10px 8px">
<div id="rxRow">${row(RX1)}</div>
<div id="rxRow2" style="display:none">${row(RX2)}</div>
<div style="background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 12px 28px rgba(0,0,0,.18)">
${item('reply','رد','↩')}
${item('forward','إعادة توجيه','➦')}
${item('more','المزيد','⋯')}
</div>
</div>`;
const close=()=>sheet.remove();
sheet.querySelectorAll('[data-e]').forEach(b=>b.onclick=async()=>{ await react(mid,b.dataset.e); close(); });
const more=sheet.querySelector('[data-more]');
if(more) more.onclick=()=>{ const r2=sheet.querySelector('#rxRow2'); const r1=sheet.querySelector('#rxRow'); const show=r2.style.display==='none'; r2.style.display=show?'block':'none'; r1.style.display=show?'none':'block'; };
const act=(a)=>sheet.querySelector(`[data-act="${a}"]`);
act('reply').onclick=()=>{ close(); setReply(m); };
act('forward').onclick=()=>{ close(); forwardPicker(m); };
act('more').onclick=()=>{ close(); moreActions(m); };
sheet.onclick=(e)=>{ if(e.target===sheet) close(); };
document.getElementById('app').appendChild(sheet);
}
function forwardPicker(m){
const sheet=el('div','sheet');
const rows=(chats||[]).map(c=>`<div class="row" data-c="${c.conversation_id}" style="cursor:pointer"><div class="av sm" style="background:${esc(c.peer_color||'#EC1B6E')}">${esc(c.peer_emoji||'🙂')}</div><div class="row-main"><div class="row-name">${esc(c.peer_name||'إيلاف')}</div><div class="row-prev">${esc(c.is_group?'محادثة جماعية':'محادثة')}</div></div></div>`).join('');
sheet.innerHTML=`<div class="body"><h4>إعادة توجيه إلى</h4><div style="max-height:52vh;overflow:auto">${rows||'<div class="hint">مفيش محادثات</div>'}</div><button class="btn ghost" data-x>إلغاء</button></div>`;
sheet.querySelectorAll('[data-c]').forEach(r=>r.onclick=async()=>{
const cid=r.dataset.c;
sheet.remove();
const row={id:crypto.randomUUID(),conversation_id:cid,sender_id:me.id,kind:m.kind,body:m.body||null,media_url:m.media_url||null,duration_ms:m.duration_ms||null,reply_to_id:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};
const{error}=await sb.from('messages').insert(row);
if(error) return toast('مش قادر أحوّل الرسالة: '+error.message);
toast('الرسالة اتحوّلت ✅',2200);
if(current&&current.conversation_id===cid) loadMessages();
});
sheet.querySelector('[data-x]').onclick=()=>sheet.remove();
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
document.getElementById('app').appendChild(sheet);
}
async function loadStarsAndPin(cid){
try{ const{data}=await sb.from('message_stars').select('message_id').eq('user_id',me.id).eq('conversation_id',cid); starSet=new Set((data||[]).map(x=>x.message_id)); }catch(e){ starSet=new Set(); }
try{ const{data}=await sb.from('message_pins').select('message_id').eq('conversation_id',cid).maybeSingle(); pinnedMsgId=data?data.message_id:null; }catch(e){ pinnedMsgId=null; }
try{ const{data}=await sb.from('message_hides').select('message_id').eq('user_id',me.id).eq('conversation_id',cid); hiddenSet=new Set((data||[]).map(x=>x.message_id)); }catch(e){ hiddenSet=new Set(); }
try{ const{data}=await sb.from('conversation_settings').select('ttl_seconds').eq('conversation_id',cid).maybeSingle(); ttlSec=data?(data.ttl_seconds||0):0; }catch(e){ ttlSec=0; }
renderPinBar();
}
function renderPinBar(){
var ms=document.getElementById('msgs'); if(!ms||!ms.parentNode) return;
var bar=document.getElementById('pinBar');
if(!bar){ bar=document.createElement('div'); bar.id='pinBar'; ms.parentNode.insertBefore(bar, ms); }
if(!pinnedMsgId){ bar.style.display='none'; bar.innerHTML=''; return; }
var m=msgs.find(function(x){return x.id===pinnedMsgId;});
if(!m){ bar.style.display='none'; bar.innerHTML=''; return; }
bar.style.cssText='display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--card,#fff);border-bottom:1px solid var(--line);cursor:pointer';
bar.innerHTML='<span style="font-size:15px">📌</span><div style="flex:1;overflow:hidden"><div style="font-size:11px;font-weight:900;color:var(--pink)">'+tr('رسالة مثبتة')+'</div><div style="font-size:12.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink)">'+esc(replyQuote(m))+'</div></div><button id="pinClose" style="border:0;background:transparent;color:var(--muted);font-size:17px;cursor:pointer;padding:4px 6px">✕</button>';
bar.onclick=function(e){
if(e.target && e.target.id==='pinClose'){ unpinMessage(); return; }
var node=document.querySelector('[data-mid="'+pinnedMsgId+'"]'); if(node) node.scrollIntoView({block:'center',behavior:'smooth'});
};
}
async function toggleStar(m){
var on=starSet.has(m.id);
if(on){ starSet.delete(m.id); try{ await sb.from('message_stars').delete().eq('user_id',me.id).eq('message_id',m.id); }catch(e){} }
else { starSet.add(m.id); try{ await sb.from('message_stars').insert({user_id:me.id,message_id:m.id,conversation_id:current.conversation_id}); }catch(e){} }
renderMessages(); toast(on?tr('النجمة اتشالت'):tr('اتميزت بنجمة ⭐'),1500);
}
async function pinMessage(m){
if(!current) return;
pinnedMsgId=m.id; renderPinBar();
try{ await sb.from('message_pins').upsert({conversation_id:current.conversation_id,message_id:m.id,pinned_by:me.id,pinned_at:new Date().toISOString()},{onConflict:'conversation_id'}); }catch(e){}
toast(tr('اتثبتت في المحادثة 📌'),1500);
}
async function unpinMessage(){
var cid=current&&current.conversation_id;
pinnedMsgId=null; renderPinBar();
if(cid){ try{ await sb.from('message_pins').delete().eq('conversation_id',cid); }catch(e){} }
toast(tr('التثبيت اتشال'),1500);
}
async function openStarredSheet(){
if(!current) return;
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>⭐ '+tr('الرسائل المميزة')+'</h4><div id="starList"><div class="hint" style="padding:8px 0">'+tr('بحمّل...')+'</div></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var box=sh.querySelector('#starList');
var ids=[].concat(Array.from(starSet));
if(!ids.length){ box.innerHTML='<div class="hint" style="padding:10px 0">'+tr('مفيش رسائل مميزة لسه')+'</div>'; return; }
var res=null;
try{ res=await sb.from('messages').select('id,body,kind,sender_id,server_created_at').in('id',ids); }catch(e){}
var rows=((res&&res.data)||[]).slice().sort(function(a,b){return new Date(b.server_created_at)-new Date(a.server_created_at);});
if(!rows.length){ box.innerHTML='<div class="hint" style="padding:10px 0">'+tr('مفيش رسائل مميزة لسه')+'</div>'; return; }
box.innerHTML=rows.map(function(m){
var who=(m.sender_id===me.id)?tr('إنت'):((current&&current.peer_name)||'إيلاف');
var txt=(m.kind==='text')?(m.body||''):(m.kind==='photo'?'📷 '+tr('صورة'):(m.kind==='voice'?'🎤 '+tr('فويس'):(m.kind==='file'?'📄 '+tr('ملف'):tr('رسالة'))));
return '<div data-open="'+m.id+'" style="display:flex;gap:10px;align-items:center;padding:10px 6px;border-bottom:1px solid var(--line);cursor:pointer"><div style="flex:1;overflow:hidden"><div style="font-size:11px;font-weight:900;color:var(--pink)">'+esc(who)+' · '+esc(clockOf(m.server_created_at))+'</div><div style="font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink)">'+esc(String(txt).slice(0,120))+'</div></div><span style="color:var(--muted)">›</span></div>';
}).join('');
box.querySelectorAll('[data-open]').forEach(function(r){
r.onclick=function(){ var id=r.getAttribute('data-open'); sh.remove(); var node=document.querySelector('[data-mid="'+id+'"]'); if(node){ node.scrollIntoView({block:'center',behavior:'smooth'}); } };
});
}
async function hideForMe(m){
if(!current) return;
hiddenSet.add(m.id);
msgs=msgs.filter(function(x){return x.id!==m.id;});
renderMessages();
try{ await sb.from('message_hides').insert({user_id:me.id,message_id:m.id,conversation_id:current.conversation_id}); }catch(e){}
toast(tr('اتشالت من عندك'),1600);
}
function renderSelBar(){
var ms=document.getElementById('msgs'); if(!ms||!ms.parentNode) return;
var bar=document.getElementById('msgSelBar');
if(!bar){ bar=document.createElement('div'); bar.id='msgSelBar'; ms.parentNode.insertBefore(bar, ms); }
if(!msgSelMode){ bar.style.display='none'; bar.innerHTML=''; return; }
bar.style.cssText='display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--card,#fff);border-bottom:1px solid var(--line);overflow-x:auto';
bar.innerHTML='<div style="flex:1;font-size:13px;font-weight:900;color:var(--ink)">'+msgSelSet.size+' '+tr('محدد')+'</div>'
+'<button data-s="copy" style="border:0;background:#F5F5FA;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:#14141B">📋 '+tr('نسخ')+'</button>'
+'<button data-s="fwd" style="border:0;background:#F5F5FA;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:#14141B">↪️ '+tr('توجيه')+'</button>'
+'<button data-s="star" style="border:0;background:#F5F5FA;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:#14141B">⭐ '+tr('نجمة')+'</button>'
+'<button data-s="del" style="border:0;background:#FFF0F4;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:var(--pink)">🗑 '+tr('حذف من عندي')+'</button>'
+'<button data-s="x" style="border:0;background:transparent;color:var(--muted);font-size:17px;padding:4px 6px">✕</button>';
bar.querySelector('[data-s="copy"]').onclick=selCopy;
bar.querySelector('[data-s="fwd"]').onclick=openForwardPicker;
bar.querySelector('[data-s="star"]').onclick=selStar;
bar.querySelector('[data-s="del"]').onclick=selDelete;
bar.querySelector('[data-s="x"]').onclick=endSel;
}
function startSel(m){
msgSelMode=true; msgSelSet=new Set([m.id]);
renderSelBar(); renderMessages();
}
function toggleSelMsg(id){
if(msgSelSet.has(id)) msgSelSet.delete(id); else msgSelSet.add(id);
if(!msgSelSet.size){ endSel(); return; }
renderSelBar();
var box=document.getElementById('msgs'); var y=box?box.scrollTop:0;
renderMessages();
if(box) box.scrollTop=y;
}
function endSel(){
msgSelMode=false; msgSelSet.clear();
renderSelBar(); renderMessages();
}
async function selCopy(){
var txt=msgs.filter(function(m){return msgSelSet.has(m.id);}).map(function(m){return (m.kind==='text')?(m.body||''):'';}).filter(Boolean).join('\n');
try{ await navigator.clipboard.writeText(txt); toast(tr('اتنسخوا ✅'),1600); }catch(e){ toast(tr('مش قادر أنسخ')); }
endSel();
}
async function selStar(){
var ids=[].concat(Array.from(msgSelSet));
for(var i=0;i<ids.length;i++){
var id=ids[i];
if(starSet.has(id)) continue;
starSet.add(id);
try{ await sb.from('message_stars').insert({user_id:me.id,message_id:id,conversation_id:current.conversation_id}); }catch(e){}
}
toast(tr('اتميزوا بنجمة ⭐'),1600);
endSel();
}
async function selDelete(){
var ids=[].concat(Array.from(msgSelSet));
var cid=current&&current.conversation_id;
for(var i=0;i<ids.length;i++){
var id=ids[i];
hiddenSet.add(id);
try{ await sb.from('message_hides').insert({user_id:me.id,message_id:id,conversation_id:cid}); }catch(e){}
}
msgs=msgs.filter(function(m){return !hiddenSet.has(m.id);});
toast(tr('اتشالوا من عندك'),1600);
endSel();
}
function openForwardPicker(){
var sh=el('div','sheet');
var list=(chats||[]);
sh.innerHTML='<div class="body"><h4>↪️ '+tr('توجيه لـ')+'</h4><div class="search" style="margin:0 0 8px"><span>🔎</span><input id="fwQ" placeholder="'+tr('اكتب اسم')+'"></div><div id="fwList" style="max-height:48vh;overflow:auto"></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:#14141B">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var box=sh.querySelector('#fwList');
function paint(q){
q=(q||'').trim().toLowerCase();
var rows=list.filter(function(c){return !q||((c.peer_name||'').toLowerCase().indexOf(q)>=0);}).slice(0,40);
if(!rows.length){ box.innerHTML='<div class="hint" style="padding:10px 0">'+tr('مفيش نتايج')+'</div>'; return; }
box.innerHTML=rows.map(function(c){
return '<div data-cid="'+c.conversation_id+'" style="display:flex;gap:10px;align-items:center;padding:9px 4px;border-bottom:1px solid var(--line);cursor:pointer"><div style="width:34px;height:34px">'+avaHTML({avatar_emoji:c.avatar_url||c.peer_emoji,avatar_color:c.peer_color},'av sm')+'</div><div style="flex:1;font-size:14px;font-weight:800;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(c.peer_name||'إيلاف')+(c.is_group?' 👥':'')+'</div></div>';
}).join('');
box.querySelectorAll('[data-cid]').forEach(function(r){
r.onclick=function(){ var cid=r.getAttribute('data-cid'); sh.remove(); forwardMsgs(cid); };
});
}
paint('');
sh.querySelector('#fwQ').oninput=function(e){ paint(e.target.value); };
}
async function forwardMsgs(targetCid){
var items=msgs.filter(function(m){return msgSelSet.has(m.id);});
var ok=0;
for(var i=0;i<items.length;i++){
var m=items[i];
var row={id:crypto.randomUUID(),conversation_id:targetCid,sender_id:me.id,kind:m.kind,body:m.body,media_url:m.media_url,duration_ms:m.duration_ms||null,reply_to_id:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced',fwd:true};
try{ var r=await sb.from('messages').insert(row); if(!r.error) ok++; }catch(e){}
}
endSel();
toast(ok?(tr('اتوجهت ✅')+' ('+ok+')'):tr('مش قادر أوجّه'),1800);
try{ loadChats(); }catch(e){}
}
function ttlLabel(v){
if(!v) return tr('مقفلة');
if(v>=7776000) return tr('90 يوم');
if(v>=604800) return tr('7 أيام');
return tr('24 ساعة');
}
function openDisappearSheet(){
if(!current) return;
var opts=[[0,'مقفلة'],[86400,'24 ساعة'],[604800,'7 أيام'],[7776000,'90 يوم']];
var sh=el('div','sheet');
var rows=opts.map(function(o){
var on=(ttlSec===o[0]);
return '<div data-ttl="'+o[0]+'" style="display:flex;align-items:center;gap:10px;padding:13px 6px;border-bottom:1px solid var(--line);cursor:pointer"><div style="flex:1;font-size:14.5px;font-weight:800;color:var(--ink)">'+tr(o[1])+'</div>'+(on?'<span style="color:var(--pink);font-weight:900">✓</span>':'')+'</div>';
}).join('');
sh.innerHTML='<div class="body"><h4>⏳ '+tr('الرسائل المؤقتة')+'</h4><div class="hint" style="margin-bottom:8px">'+tr('الرسائل الجديدة في المحادثة دي هتتشال بعد المدة اللي تختارها.')+'</div>'+rows+'<button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:#14141B">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-ttl]').forEach(function(r){
r.onclick=async function(){
var v=parseInt(r.getAttribute('data-ttl'),10)||0;
ttlSec=v;
sh.remove();
try{ await sb.from('conversation_settings').upsert({conversation_id:current.conversation_id,ttl_seconds:v,set_by:me.id,set_at:new Date().toISOString()},{onConflict:'conversation_id'}); }catch(e){}
toast(v?tr('الرسائل المؤقتة اتفعّلت'):tr('الرسائل المؤقتة اتقفلت'),1800);
};
});
}
function moreActions(m){
const when=new Date(m.server_created_at||m.client_created_at||Date.now()).toLocaleString('ar-EG');
const mine=m.sender_id===me.id;
const canEdit=mine&&m.kind==='text';
const sheet=el('div','sheet');
sheet.innerHTML=`<div class="body"><h4>المزيد</h4>
<div style="background:#fff;border-radius:16px;overflow:hidden;margin-bottom:10px">
${canEdit?'<button data-edit style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4">تعديل الرسالة</button>':''}
${mine?'<button data-del style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;color:#D3163B;border-bottom:1px solid #F0F0F4">حذف الرسالة</button>':''}
<button data-hide style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;color:#B08900;border-bottom:1px solid #F0F0F4"></button><button data-sel style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4"></button><button data-copy style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4">نسخ النص</button><button data-star style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4"></button><button data-pin style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4"></button>
<button data-info style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700">معلومات الرسالة</button>
</div>
<div id="mAInfo" class="hint hidden" style="text-align:center;margin-bottom:10px">${esc(when)}</div>
<button class="btn ghost" data-x>إلغاء</button></div>`;
const eb=sheet.querySelector('[data-edit]');
if(eb) eb.onclick=async()=>{
sheet.remove();
const next=prompt('عدّل رسالتك:',m.body||'');
if(next===null) return;
const t=next.trim(); if(!t) return;
const{error}=await sb.from('messages').update({body:t,edited_at:new Date().toISOString()}).eq('id',m.id);
if(error) return toast('مش قادر أعدّل: '+error.message);
const row=msgs.find(x=>x.id===m.id); if(row){row.body=t;row.edited_at=new Date().toISOString();renderMessages();scrollBottom();}
toast('اتعدّلت ✅',1800);
};
const db=sheet.querySelector('[data-del]');
if(db) db.onclick=async()=>{
sheet.remove();
if(!confirm('تحذف الرسالة للطرفين؟')) return;
const{error}=await sb.from('messages').delete().eq('id',m.id);
if(error) return toast('مش قادر أحذف: '+error.message);
msgs=msgs.filter(x=>x.id!==m.id); renderMessages();
toast('اتحذفت',1800);
};
var slb=sheet.querySelector('[data-sel]');
if(slb){ slb.textContent='☑️ '+tr('تحديد رسائل'); slb.onclick=()=>{ sheet.remove(); startSel(m); }; }
var hb=sheet.querySelector('[data-hide]');
if(hb){ hb.textContent='🗑 '+tr('حذف من عندي'); hb.onclick=async()=>{ sheet.remove(); await hideForMe(m); }; }
var stb=sheet.querySelector('[data-star]');
if(stb){ stb.textContent='⭐ '+(starSet.has(m.id)?tr('شيل النجمة'):tr('تمييز بنجمة')); stb.onclick=async()=>{ sheet.remove(); await toggleStar(m); }; }
var pnb=sheet.querySelector('[data-pin]');
if(pnb){ pnb.textContent='📌 '+(pinnedMsgId===m.id?tr('إلغاء التثبيت'):tr('تثبيت في المحادثة')); pnb.onclick=async()=>{ sheet.remove(); if(pinnedMsgId===m.id) await unpinMessage(); else await pinMessage(m); }; }
sheet.querySelector('[data-copy]').onclick=async()=>{
try{ await navigator.clipboard.writeText(replyQuote(m)); toast('اتنسخ ✅',1800); }catch(e){ toast('مش قادر أنسخ'); }
sheet.remove();
};
sheet.querySelector('[data-info]').onclick=()=>{ const i=sheet.querySelector('#mAInfo'); i.classList.toggle('hidden'); };
sheet.querySelector('[data-x]').onclick=()=>sheet.remove();
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
document.getElementById('app').appendChild(sheet);
}
async function react(mid,emoji){const mine=(rx.get(mid)||[]).find(r=>r.user_id===me.id);if(mine&&mine.emoji===emoji){await sb.from('reactions').delete().eq('message_id',mid).eq('user_id',me.id);}else{await sb.from('reactions').upsert({message_id:mid,user_id:me.id,emoji});}}
const inp=$('#msgInput');
let draftTimer=null;
inp.addEventListener('input',()=>{
inp.style.height='auto';inp.style.height=Math.min(120,inp.scrollHeight)+'px';
const has=inp.value.trim().length>0;
$('#sendBtn').classList.toggle('hidden',!has);
$('#micBtn').classList.toggle('hidden',has);
sendTyping();
if(current&&current.conversation_id){
clearTimeout(draftTimer);
const cid=current.conversation_id, val=inp.value;
draftTimer=setTimeout(()=>setDraft(cid,val),250);
}
});
inp.addEventListener('keydown',(e)=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendText();}});
document.getElementById('replyCancel')&&(document.getElementById('replyCancel').onclick=()=>setReply(null));
$('#sendBtn').onclick=sendText;
$('#plusBtn').onclick=()=>openAttach();
try{ watchSheets(); }catch(e){}
$('#camInput').onchange=async(e)=>{const f=e.target.files[0];if(f)await sendPhoto(f);e.target.value='';};
$('#fileInput').onchange=async(e)=>{const f=e.target.files[0];if(f)await sendFile(f);e.target.value='';};
$('#photoInput').onchange=async(e)=>{const f=e.target.files[0];if(!f)return;if((f.type||'').indexOf('video/')===0)await sendVideo(f);else await sendPhoto(f);e.target.value='';};
async function sendText(){const body=inp.value.trim();if(!body||!current)return;try{setDraft(current.conversation_id,'');}catch(e){}const rt=replyTarget?replyTarget.id:null;inp.value='';inp.style.height='auto';$('#sendBtn').classList.add('hidden');$('#micBtn').classList.remove('hidden');setReply(null);await pushMessage({kind:'text',body,reply_to_id:rt});}
async function pushMessage(fields){if(fields&&fields.body){try{var cb=await sb.rpc('check_banned',{p_text:fields.body}); if(cb&&cb.data){toast(tr('الرسالة فيها كلام ممنوع، عدّلها قبل الإرسال'),4500);return;}}catch(e){}}const row={id:crypto.randomUUID(),conversation_id:current.conversation_id,sender_id:me.id,kind:fields.kind,body:fields.body||null,media_url:fields.media_url||null,duration_ms:fields.duration_ms||null,reply_to_id:fields.reply_to_id||null,once:!!fields.once,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};const{data,error}=await sb.from('messages').insert(row).select().single();if(error){toast('مش اتبعتت: '+error.message);return;}if(data.media_url)data.media_url=await signMedia(data.media_url);if(!msgs.some(m=>m.id===data.id)){msgs.push(data);renderMessages();scrollBottom();}}
async function compress(file){const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file);});const max=1280;const r=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return await new Promise(res=>c.toBlob(res,'image/jpeg',0.82));}
async function sendVideo(file){
if(!current)return;
const MAX=24*1024*1024;
if(file.size>MAX)return toast('الفيديو كبير. أقصى حجم ٢٤ ميجا.',4500);
toast('بنرفع الفيديو... ممكن ياخد شوية',2500);
try{
const ext=(file.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'');
const path=current.conversation_id+'/'+crypto.randomUUID()+'.'+ext;
const{error}=await sb.storage.from('media').upload(path,file,{contentType:file.type||'video/mp4'});
if(error)throw error;
const{data:pub}=sb.storage.from('media').getPublicUrl(path);
await pushMessage({kind:'text',body:'🎥 فيديو',media_url:'media/'+path});
}catch(e){toast('الفيديو مش اترفع: '+((e&&e.message)||''),4500);}
}
async function sendFile(file){
if(!current)return;
toast('بنرفع الملف...',1500);
try{
const safe=(file.name||'file').replace(/[^\w.\-\u0600-\u06FF]+/g,'_').slice(-60);
const path=current.conversation_id+'/'+crypto.randomUUID()+'-'+safe;
const{error}=await sb.storage.from('media').upload(path,file,{contentType:file.type||'application/octet-stream'});
if(error)throw error;
const{data:pub}=sb.storage.from('media').getPublicUrl(path);
await pushMessage({kind:'file',media_url:'media/'+path,body:file.name||safe});
}catch(e){toast('الملف مش اترفع: '+(e.message||''));}
}
async function sendPhoto(file){if(!current)return;toast('بنرفع الصورة...',1500);try{const blob=await compress(file);const path=current.conversation_id+'/'+crypto.randomUUID()+'.jpg';const{error}=await sb.storage.from('media').upload(path,blob,{contentType:'image/jpeg'});if(error)throw error;const{data:pub}=sb.storage.from('media').getPublicUrl(path);await pushMessage({kind:'image',media_url:'media/'+path,once:pendingOnce});pendingOnce=false;}catch(e){toast('الصورة مش اترفعت: '+(e.message||''));}}
$('#locBtn')&&($('#locBtn').onclick=()=>{
if(!navigator.geolocation) return toast('الجهاز ده مش بيدعم تحديد الموقع');
toast('بنجيب موقعك...',2000);
navigator.geolocation.getCurrentPosition(async(pos)=>{
const la=pos.coords.latitude, lo=pos.coords.longitude;
const url='https://maps.google.com/?q='+la.toFixed(5)+','+lo.toFixed(5);
try{ await pushMessage({kind:'text', body:'📍 موقعي: '+url}); toast('اتبعت موقعك 📍',2000); }
catch(e){ toast('مش قادر أبعت الموقع'); }
},()=>toast('مش قادر أجيب موقعك. اسمح بالموقع وجرب تاني.'),{enableHighAccuracy:true,timeout:10000,maximumAge:0});
});
let recHold=false, recCancel=false, recTick=null, recStartX=0;
function recBarShow(){
let b=document.getElementById('recBar');
if(!b){ b=document.createElement('div'); b.id='recBar'; b.className='recbar'; document.getElementById('app').appendChild(b); }
b.innerHTML='<span class="dot"></span><b id="recSec">0:00</b><span id="recHint" style="flex:1;text-align:end;font-size:12.5px;color:var(--muted)">'+tr('اسحب عشان تلغي')+'</span><button id="recX" style="border:0;background:#FDE7EF;color:#C2175B;border-radius:12px;padding:7px 12px;font-family:inherit;font-weight:900">'+tr('إلغاء')+'</button>';
b.classList.remove('hidden');
var x=b.querySelector('#recX');
if(x) x.onclick=function(){ recCancel=true; if(recorder&&recorder.state==='recording') recorder.stop(); };
clearInterval(recTick);
recTick=setInterval(function(){
var el=document.getElementById('recSec');
if(el&&recStartAt) el.textContent=fmtDur(Date.now()-recStartAt);
},200);
}
function recBarHide(){
clearInterval(recTick); recTick=null;
var b=document.getElementById('recBar'); if(b) b.classList.add('hidden');
}
async function startHoldRec(){
if(recorder&&recorder.state==='recording') return;
try{
const stream=await navigator.mediaDevices.getUserMedia({audio:true});
recChunks=[]; recStartAt=Date.now();
recorder=new MediaRecorder(stream,{mimeType:MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?'audio/webm;codecs=opus':'audio/webm'});
recorder.ondataavailable=(e)=>{ if(e.data.size) recChunks.push(e.data); };
recorder.onstop=async()=>{
stream.getTracks().forEach(t=>t.stop());
recBarHide();
const dur=Date.now()-recStartAt;
const cancelled=recCancel;
const blob=new Blob(recChunks,{type:'audio/webm'});
if(cancelled){ toast(tr('اتلغى التسجيل'),1600); return; }
if(dur<700){ toast(tr('التسجيل قصير جدًا'),2000); return; }
try{
const path=current.conversation_id+'/'+crypto.randomUUID()+'.webm';
const{error}=await sb.storage.from('media').upload(path,blob,{contentType:'audio/webm'});
if(error) throw error;
await pushMessage({kind:'voice',media_url:'media/'+path,duration_ms:dur});
}catch(e){ toast(tr('الفويس مش اترفع')+': '+(e.message||'')); }
};
recorder.start();
recBarShow();
if(!recHold){ setTimeout(function(){ if(recorder&&recorder.state==='recording') recorder.stop(); },150); }
}catch(e){ toast(tr('محتاج إذن المايك'),3000); }
}
$('#micBtn').addEventListener('pointerdown',(e)=>{ e.preventDefault(); recCancel=false; recStartX=e.clientX; recHold=true; startHoldRec(); });
$('#micBtn').addEventListener('contextmenu',(e)=>e.preventDefault());
window.addEventListener('pointermove',(e)=>{
if(!recHold) return;
const dx=e.clientX-recStartX;
if(dx<-60 && !recCancel){ recCancel=true; const h=document.getElementById('recHint'); if(h){ h.textContent=tr('سيب عشان تلغي'); h.style.color='#E00050'; } }
if(dx>-40 && recCancel){ recCancel=false; const h=document.getElementById('recHint'); if(h){ h.textContent=tr('اسحب عشان تلغي'); h.style.color=''; } }
},{passive:true});
window.addEventListener('pointerup',()=>{ if(!recHold) return; recHold=false; if(recorder&&recorder.state==='recording') recorder.stop(); });
window.addEventListener('pointercancel',()=>{ if(!recHold) return; recHold=false; recCancel=true; if(recorder&&recorder.state==='recording') recorder.stop(); });
function sendTyping(){if(!current||!typingChannel)return;if(typingStop)return;typingChannel.send({type:'broadcast',event:'typing',payload:{name:myProfile.display_name,id:me.id}});typingStop=setTimeout(()=>{typingStop=null;},2200);}
function joinTyping(){if(typingChannel){sb.removeChannel(typingChannel);typingChannel=null;}typingChannel=sb.channel('typing:'+current.conversation_id,{config:{broadcast:{self:false}}});typingChannel.on('broadcast',{event:'typing'},({payload})=>{if(!payload||payload.id===me.id)return;$('#chatStatus').innerHTML='<span class="typing-dot">يكتب...</span>';clearTimeout(typingTimer);typingTimer=setTimeout(()=>{$('#chatStatus').textContent='';},2600);});typingChannel.subscribe();}
function subscribeAll(){if(dbChannel)sb.removeChannel(dbChannel);dbChannel=sb.channel('elaf-db').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},async({new:row})=>{if(row.sender_id===me.id)return;if(current&&row.conversation_id===current.conversation_id){if(row.media_url)row.media_url=await signMedia(row.media_url);if(!msgs.some(m=>m.id===row.id)){msgs.push(row);renderMessages();scrollBottom();markRead();try{beep('msg');}catch(e){}}}else{const c=chats.find(x=>x.conversation_id===row.conversation_id);notify(row,c);}loadChats();}).on('postgres_changes',{event:'*',schema:'public',table:'reactions'},async({new:row})=>{if(!current)return;const mid=row&&row.message_id;if(!mid||!msgs.some(m=>m.id===mid))return;const{data}=await sb.from('reactions').select('*').eq('message_id',mid);rx.set(mid,data||[]);renderMessages();scrollBottom();}).subscribe((st)=>{try{setNet(st);}catch(e){}});}
let AC=null;
function audioUnlock(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){}}
['touchstart','click','keydown'].forEach(ev=>document.addEventListener(ev,audioUnlock,{passive:true}));
let ringAC=null, ringTimer=null, ringOn=false;
function startRingTone(){
if(ringOn) return; ringOn=true;
try{ if(!ringAC) ringAC=new (window.AudioContext||window.webkitAudioContext)(); if(ringAC.state==='suspended') ringAC.resume(); }catch(e){ return; }
const burst=()=>{
try{
const t0=ringAC.currentTime+0.02;
[0,0.55].forEach(function(off){
const o=ringAC.createOscillator(), g=ringAC.createGain();
o.type='sine'; o.frequency.value = off?470:425;
g.gain.setValueAtTime(0.0001,t0+off);
g.gain.exponentialRampToValueAtTime(0.2,t0+off+0.05);
g.gain.setValueAtTime(0.2,t0+off+0.42);
g.gain.exponentialRampToValueAtTime(0.0001,t0+off+0.5);
o.connect(g); g.connect(ringAC.destination); o.start(t0+off); o.stop(t0+off+0.52);
});
}catch(e){}
try{ if(navigator.vibrate) navigator.vibrate([420,180,420]); }catch(e){}
};
burst();
ringTimer=setInterval(function(){ if(ringOn) burst(); }, 3200);
}
function stopRingTone(){
ringOn=false;
if(ringTimer){ clearInterval(ringTimer); ringTimer=null; }
try{ if(navigator.vibrate) navigator.vibrate(0); }catch(e){}
}
function beep(kind){
try{
if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
if(AC.state==='suspended')AC.resume();
const t0=AC.currentTime+0.01;
const notes=kind==='call'?[880,1180,880]:[880,1320];
notes.forEach((f,i)=>{
const o=AC.createOscillator(),g=AC.createGain();
o.type='sine';o.frequency.value=f;
const at=t0+i*0.15;
g.gain.setValueAtTime(0.0001,at);
g.gain.exponentialRampToValueAtTime(0.16,at+0.02);
g.gain.exponentialRampToValueAtTime(0.0001,at+0.14);
o.connect(g);g.connect(AC.destination);o.start(at);o.stop(at+0.16);
});
}catch(e){}
try{if(navigator.vibrate)navigator.vibrate(kind==='call'?[200,120,200]:90);}catch(e){}
}
function notify(row,chat){try{beep('msg');}catch(e){}const who=(chat&&chat.peer_name)||'رسالة جديدة';const text=row.kind==='text'?row.body:row.kind==='image'?'📷 صورة':'🎤 فويس';toast(who+': '+text,4000);try{if('Notification'in window&&Notification.permission==='granted'&&document.hidden){new Notification('إيلاف شات — '+who,{body:text,icon:'icon-512.png'});}}catch(e){}}
window.addEventListener('focus',()=>{if(current){markRead().then(renderMessages);}});
window.addEventListener('online',()=>{$('#offlineBar').classList.add('hidden');loadChats();});
window.addEventListener('offline',()=>{$('#offlineBar').classList.remove('hidden');});
const RTC_CFG={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
let callIncomingT=null;
let callCh=null,callTx=null,callTxPeer=null,callTxState='none',callPc=null,callLocal=null,callPeer=null,callConv=null,callId=null,callState='idle',callKind='audio',callStart=0,callTimerIv=null,callRingT=null,callOffer=null,callPeerInfo=null,spkOn=true,preMuted=false,callReRingIv=null,callRingIv=null;
function joinCallChannel(){
if(!me)return;
if(callCh){try{sb.removeChannel(callCh);}catch(e){}}
callCh=sb.channel('callu:'+me.id,{config:{broadcast:{self:false}}});
callCh.on('broadcast',{event:'call'},({payload})=>{try{onCallSignal(payload);}catch(e){console.warn('call',e);}}).subscribe();
}
function openTx(peerId){
return new Promise(res=>{
if(callTx&&callTxPeer===peerId&&callTxState==='joined')return res();
if(callTx){try{sb.removeChannel(callTx);}catch(e){}}
callTxPeer=peerId;callTxState='joining';
let done=false;const fin=()=>{if(!done){done=true;res();}};
callTx=sb.channel('callu:'+peerId,{config:{broadcast:{self:false}}});
callTx.subscribe((st)=>{if(st==='SUBSCRIBED'){callTxState='joined';fin();}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){callTxState='error';fin();}});
setTimeout(fin,4000);
});
}
function sendSig(type,extra){
if(!callTx||!callPeer)return;
const payload=Object.assign({type:type,from:me.id,to:callPeer,callId:callId,conv:callConv,kind:callKind},extra||{});
try{callTx.send({type:'broadcast',event:'call',payload:payload});}catch(e){console.warn('sig',e);}
}
function fmtCall(sec){sec=Math.max(0,sec|0);const m=Math.floor(sec/60),s=sec%60;return m+':'+(s<10?'0':'')+s;}
function mediaFor(kind){
return {audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},
video:kind==='video'?{facingMode:'user',width:{ideal:1280},height:{ideal:720},frameRate:{ideal:24}}:false};
}
function callBtnHTML(kind,noHang){
const mute='<div class="cact"><button class="cbtn mute'+(preMuted?' off':'')+'" data-mute>'+(preMuted?'🔇':'🎙')+'</button><span class="clabel" data-mlabel>'+(preMuted?'الصوت مقفول':'كتم الصوت')+'</span></div>';
const cam=kind==='video'?'<div class="cact"><button class="cbtn mute" data-cam>📷</button><span class="clabel" data-clabel>الكاميرا</span></div>':'';
const spk='<div class="cact"><button class="cbtn spk" data-spk>🔊</button><span class="clabel" data-slabel>سماعة</span></div>';
const hang='<div class="cact"><button class="cbtn no" data-hang>✕</button><span class="clabel">إقفال</span></div>';
return mute+cam+spk+(noHang?'':hang);
}
function drawCall(mode){
const ov=$('#callOverlay');ov.classList.remove('hidden');
const vid=(callKind==='video'&&(mode==='active'||mode==='connecting'));
ov.classList.toggle('video',vid);
$('#remoteVideo').classList.toggle('hidden',!vid);
$('#localVideo').classList.toggle('hidden',!(vid&&mode==='active'));
const info=callPeerInfo||{};
$('#callAva').style.background=info.color||'#EC1B6E';
if(/^https?:\/\//.test(info.emoji||'')){$('#callAva').textContent='';$('#callAva').style.backgroundImage="url('"+info.emoji+"')";$('#callAva').style.backgroundSize='cover';$('#callAva').style.backgroundPosition='center';}
else{$('#callAva').textContent=info.emoji||'🙂';}
$('#callName').textContent=info.name||'إيلاف';
$('#callTimer').textContent='';
const acts=$('#callActions');
acts.classList.toggle('multi',mode==='incoming');
if(mode==='incoming'){
$('#callState').textContent=callKind==='video'?'مكالمة فيديو داخلة...':'مكالمة صوتية داخلة...';
acts.innerHTML='<div class="row"><button class="cbtn ok" data-accept>📞</button><button class="cbtn no" data-decline>✕</button></div>'
+'<div class="row">'+callBtnHTML(callKind,true)+'</div>';
}else if(mode==='calling'){
$('#callState').textContent=callKind==='video'?'بيتصل (فيديو)...':'بيتصل...';
acts.innerHTML=callBtnHTML(callKind);
}else if(mode==='connecting'){
$('#callState').textContent='بيوصل...';
acts.innerHTML=callBtnHTML(callKind);
}else{
$('#callState').textContent=callKind==='video'?'مكالمة فيديو شغالة':'المكالمة شغالة';
$('#callTimer').textContent='0:00';
acts.innerHTML=callBtnHTML(callKind);
}
}
async function makePc(){
callPc=new RTCPeerConnection(RTC_CFG);
if(callLocal)callLocal.getTracks().forEach(t=>callPc.addTrack(t,callLocal));
callPc.onicecandidate=(e)=>{if(e.candidate)sendSig('ice',{candidate:e.candidate});};
callPc.ontrack=(e)=>{
if(!e.streams||!e.streams[0])return;
const st=e.streams[0];
if(callKind==='video'){const v=$('#remoteVideo');if(v){v.srcObject=st;v.play().catch(()=>{});}const a=$('#remoteAudio');if(a)a.srcObject=null;}
else{const a=$('#remoteAudio');if(a){a.srcObject=st;a.play().catch(()=>{});}}
};
callPc.onconnectionstatechange=()=>{
if(!callPc)return;const s=callPc.connectionState;
if(s==='connected')onConnected();
else if(s==='failed')finishCall('failed');
};
if(callKind==='video'&&callLocal){const lv=$('#localVideo');if(lv){lv.srcObject=callLocal;lv.play().catch(()=>{});}}
}
function onConnected(){
if(callState==='active')return;
callState='active';clearTimeout(callRingT);clearTimeout(callIncomingT);stopRingTone();callStart=Date.now();
drawCall('active');
clearInterval(callTimerIv);
callTimerIv=setInterval(()=>{$('#callTimer').textContent=fmtCall(Math.round((Date.now()-callStart)/1000));},1000);
}
const PUSH_FN = 'https://uzzxgotfvnhwltdgutzr.supabase.co/functions/v1/push-send';
function ringPush(){
try{
fetch(PUSH_FN,{method:'POST',headers:{'Content-Type':'application/json',apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY},
body:JSON.stringify({type:'call',to:callPeer,from:me&&me.id,name:(myProfile&&myProfile.display_name)||'إيلاف شات',conv:callConv,kind:callKind})}).catch(()=>{});
}catch(e){}
}
async function startCall(kind){
callKind=kind==='video'?'video':'audio';
if(callState!=='idle')return toast('فيه مكالمة شغالة دلوقتي');
if(!current||current.is_group||!current.peer_id)return toast('المكالمات في المحادثات الفردية بس');
callPeer=current.peer_id;callConv=current.conversation_id;callId=crypto.randomUUID();
try{
const sc=await sb.rpc('start_call',{p_callee:callPeer,p_kind:callKind});
if(sc&&sc.error){ toast(sc.error.message,3500); return; }
if(sc&&sc.data) callId=sc.data;
}catch(e){ toast(tr('المكالمة مش متاحة دلوقتي'),3000); return; }
callPeerInfo={name:current.peer_name,emoji:current.peer_emoji,color:current.peer_color};
callState='calling';drawCall('calling');
startRingTone();
ringPush();
clearInterval(callReRingIv);
callReRingIv=setInterval(()=>{
if(callState!=='calling'){clearInterval(callReRingIv);callReRingIv=null;return;}
try{sendSig('ring',{sdp:callPc?callPc.localDescription:null,info:myProfile?{name:myProfile.display_name,emoji:myProfile.avatar_emoji,color:myProfile.avatar_color}:null});}catch(e){}
},3500);
await openTx(callPeer);
try{callLocal=await navigator.mediaDevices.getUserMedia(mediaFor(callKind));}
catch(e){
if(callKind==='video'){
try{callKind='audio';callLocal=await navigator.mediaDevices.getUserMedia(mediaFor('audio'));toast('الكاميرا مش متاحة، هنكلم صوت بس.',3500);}
catch(e2){callState='idle';$('#callOverlay').classList.add('hidden');return toast('محتاج إذن المايك عشان تعمل مكالمة.');}
}else{callState='idle';$('#callOverlay').classList.add('hidden');return toast('محتاج إذن المايك عشان تعمل مكالمة. اسمح للموقع بالمايك وجرب تاني.');}
}
if(preMuted&&callLocal)callLocal.getAudioTracks().forEach(t=>{t.enabled=false;});
await makePc();
const offer=await callPc.createOffer();await callPc.setLocalDescription(offer);
sendSig('ring',{sdp:callPc.localDescription,info:myProfile?{name:myProfile.display_name,emoji:myProfile.avatar_emoji,color:myProfile.avatar_color}:null});
callRingT=setTimeout(()=>{if(callState==='calling')finishCall('no-answer');},40000);
}
async function acceptCall(){
if(callState!=='incoming'||!callOffer)return;
stopRing();
callState='connecting';drawCall('connecting');
try{callLocal=await navigator.mediaDevices.getUserMedia(mediaFor(callKind));}
catch(e){
if(callKind==='video'){
try{callKind='audio';callLocal=await navigator.mediaDevices.getUserMedia(mediaFor('audio'));toast('الكاميرا مش متاحة، هترد صوت بس.',3500);}
catch(e2){sendSig('decline');return finishCall('no-mic');}
}else{sendSig('decline');return finishCall('no-mic');}
}
if(preMuted&&callLocal)callLocal.getAudioTracks().forEach(t=>{t.enabled=false;});
if(callConv&&(!current||current.conversation_id!==callConv)){
const c=chats.find(x=>x.conversation_id===callConv)||{conversation_id:callConv,peer_id:callPeer,peer_name:(callPeerInfo||{}).name,peer_emoji:(callPeerInfo||{}).emoji,peer_color:(callPeerInfo||{}).color};
openChat(c);
}
await makePc();
await callPc.setRemoteDescription(callOffer);
const ans=await callPc.createAnswer();await callPc.setLocalDescription(ans);
await openTx(callPeer);
try{sb.rpc('answer_call',{p_call:callId,p_accept:true});}catch(e){}
sendSig('accept',{sdp:callPc.localDescription});
}
function toggleMute(btn){
const track=callLocal?callLocal.getAudioTracks()[0]:null;
if(track){track.enabled=!track.enabled;preMuted=!track.enabled;}
else{preMuted=!preMuted;}
const on=!preMuted;
const buttons=document.querySelectorAll('[data-mute]');
buttons.forEach(b=>{b.classList.toggle('off',!on);b.textContent=on?'🎙':'🔇';});
const l=document.querySelector('[data-mlabel]');if(l)l.textContent=on?'كتم الصوت':'الصوت مقفول';
}
function toggleCam(btn){
if(!callLocal)return;
const t=callLocal.getVideoTracks()[0];
if(!t)return toast('مفيش كاميرا في المكالمة دي.');
t.enabled=!t.enabled;btn.classList.toggle('off',!t.enabled);
btn.textContent=t.enabled?'📷':'🚫';
const l=document.querySelector('[data-clabel]');if(l)l.textContent=t.enabled?'الكاميرا':'الكاميرا مقفولة';
const lv=$('#localVideo');if(lv)lv.style.opacity=t.enabled?'1':'.25';
}
async function toggleSpeaker(btn){
const a=$('#remoteAudio');if(!a)return;
const label=document.querySelector('[data-slabel]');
if(!('setSinkId' in HTMLMediaElement.prototype)){toast('جهازك مش بيسمح بالتبديل من المتصفح. استخدم زرار الصوت في التليفون.',4200);return;}
try{
if(spkOn){
const outs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audiooutput');
const pick=outs.find(d=>/speaker|سماعة|haut-parleur|loud/i.test(d.label||''))||outs.find(d=>d.deviceId!=='default'&&d.deviceId!=='')||null;
if(!pick){toast('مفيش مخرج صوت تاني متاح على الجهاز ده.',3800);return;}
await a.setSinkId(pick.deviceId);
spkOn=false;btn.classList.add('off');btn.textContent='🔈';if(label)label.textContent='أذن';
}else{
await a.setSinkId('');
spkOn=true;btn.classList.remove('off');btn.textContent='🔊';if(label)label.textContent='سماعة';
}
}catch(e){toast('مش قادر أبدل مخرج الصوت على المتصفح ده.');}
}
async function logCall(convId,text){
if(!me||!convId)return;
const row={id:crypto.randomUUID(),conversation_id:convId,sender_id:me.id,kind:'text',body:text,media_url:null,duration_ms:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};
const{data,error}=await sb.from('messages').insert(row).select().single();
if(error)return;
if(current&&current.conversation_id===convId&&!msgs.some(m=>m.id===data.id)){msgs.push(data);renderMessages();scrollBottom();}
}
function finishCall(reason){
const dur=callStart?Math.round((Date.now()-callStart)/1000):0;
const wasActive=callState==='active';
const prev=callState;
const conv=callConv;
const kind=callKind;
try{if(callTx)sendSig('bye');}catch(e){}
clearTimeout(callRingT);clearInterval(callTimerIv);callTimerIv=null;clearInterval(callReRingIv);callReRingIv=null;stopRingTone();stopRing();
if(callPc){try{callPc.onicecandidate=null;callPc.ontrack=null;callPc.onconnectionstatechange=null;callPc.close();}catch(e){}callPc=null;}
if(callLocal){callLocal.getTracks().forEach(t=>t.stop());callLocal=null;}
const a=$('#remoteAudio');if(a)a.srcObject=null;
const rv=$('#remoteVideo');if(rv){rv.srcObject=null;rv.classList.add('hidden');}
const lv=$('#localVideo');if(lv){lv.srcObject=null;lv.classList.add('hidden');lv.style.opacity='1';}
$('#callOverlay').classList.remove('video');
callState='idle';callStart=0;callOffer=null;callId=null;preMuted=false;stopRingTone();stopRing();clearTimeout(callIncomingT);
$('#callOverlay').classList.add('hidden');
const label=kind==='video'?'📹 مكالمة فيديو':'📞 مكالمة صوتية';
if(wasActive&&conv)logCall(conv,label+' · '+fmtCall(dur));
else if(prev==='calling'&&conv&&reason!=='declined-by-me')logCall(conv,'📞 مكالمة فايتة');
else if(prev==='incoming'&&conv&&reason==='no-answer')logCall(conv,'📞 مكالمة فايتة');
}
function startRing(){
try{beep('call');}catch(e){}
clearInterval(callRingIv);
callRingIv=setInterval(()=>{ if(callState!=='incoming'){clearInterval(callRingIv);callRingIv=null;} },2200);
}
function stopRing(){clearInterval(callRingIv);callRingIv=null;try{if(navigator.vibrate)navigator.vibrate(0);}catch(e){}}
async function onCallSignal(p){
if(!p||!p.type||p.from===me.id)return;
if(p.to&&p.to!==me.id)return;
if(p.type==='ring'){
if(!p.callId) return;
try{ const v=await sb.rpc('call_is_valid',{p_call:p.callId}); if(!v||!v.data) return; }catch(e){ return; }
if(callState!=='idle'){const sP=callPeer,sC=callConv,sI=callId,sK=callKind;callPeer=p.from;callConv=p.conv;callId=p.callId;callKind=p.kind||'audio';await openTx(p.from);sendSig('busy');callPeer=sP;callConv=sC;callId=sI;callKind=sK;return;}
callPeer=p.from;callConv=p.conv;callId=p.callId;callOffer=p.sdp;callKind=p.kind||'audio';callPeerInfo=p.info||{name:'إيلاف'};
callState='incoming';drawCall('incoming');
startRing();
clearTimeout(callIncomingT);
callIncomingT=setTimeout(()=>{ if(callState==='incoming'){ stopRingTone(); stopRing(); finishCall('missed'); } },40000);
startRingTone();
return;
}
if(p.callId&&callId&&p.callId!==callId)return;
if(p.type==='busy'){if(callState==='calling')finishCall('busy');return;}
if(p.type==='decline'){if(callState==='calling')finishCall('declined');return;}
if(p.type==='accept'){if(!callPc)return;try{await callPc.setRemoteDescription(p.sdp);callState='connecting';drawCall('connecting');}catch(e){}return;}
if(p.type==='ice'){if(callPc&&p.candidate){try{await callPc.addIceCandidate(p.candidate);}catch(e){}}return;}
if(p.type==='bye'){if(callState!=='idle')finishCall('peer-bye');return;}
}
function wireCallUI(){
const b1=$('#callBtn');if(b1)b1.onclick=()=>startCall('audio');
const b2=$('#callVideoBtn');if(b2)b2.onclick=()=>startCall('video');
const acts=$('#callActions');
if(acts)acts.addEventListener('click',(e)=>{
const t=e.target.closest('button');if(!t)return;
if('accept' in t.dataset)acceptCall();
else if('decline' in t.dataset){try{sb.rpc('answer_call',{p_call:callId,p_accept:false});}catch(e){}sendSig('decline');finishCall('declined-by-me');}
else if('hang' in t.dataset)finishCall('hangup');
else if('mute' in t.dataset)toggleMute(t);
else if('cam' in t.dataset)toggleCam(t);
else if('spk' in t.dataset)toggleSpeaker(t);
});
}
wireCallUI();
function setNet(st){
const d=document.getElementById('netDot');if(!d)return;
const on=(st==='SUBSCRIBED');
d.classList.toggle('off',!on);
d.title=on?'متصل مباشر':'الشبكة مش بتوصل مباشر — بنحدّث كل ١٠ ثواني';
}
setInterval(async()=>{
try{
if(!me||document.hidden)return;
await loadChats();
if(!current)return;
const row=chats.find(x=>x.conversation_id===current.conversation_id);
if(!row)return;
const stamp=row.last_message_at||row.last_at||row.last_msg_at||row.updated_at||null;
const lastMine=msgs.length?msgs[msgs.length-1].server_created_at:null;
if(stamp&&(!lastMine||new Date(stamp)>new Date(lastMine))){
await loadMessages();scrollBottom();
}
}catch(e){}
},10000);
function applyTheme(t){
const dark=(t!=='light');
document.body.classList.toggle('dark',dark);
try{localStorage.setItem('elaf_theme',dark?'dark':'light');}catch(e){}
const b=document.getElementById('themeBtn');
if(b)b.textContent=dark?'🌙 الوضع الليلي: شغال':'☀️ الوضع النهاري: شغال';
}
function wireTheme(){
const b=document.getElementById('themeBtn');
if(b)b.onclick=()=>applyTheme(document.body.classList.contains('dark')?'light':'dark');
let t='dark';
try{t=localStorage.getItem('elaf_theme')||'dark';}catch(e){}
applyTheme(t);
}
wireTheme();
function showAvatarBig(p){
const box=document.getElementById('avView'),big=document.getElementById('avBig');
if(!box||!big)return;
const em=(p&&p.avatar_emoji)||'🙂';
if(/^https?:\/\//.test(em)){big.textContent='';big.style.backgroundImage="url('"+em+"')";big.style.backgroundSize='cover';big.style.backgroundPosition='center';}
else{big.style.backgroundImage='none';big.style.background=(p&&p.avatar_color)||'#EC1B6E';big.textContent=em;}
box.classList.remove('hidden');
}
document.addEventListener('click',(e)=>{
try{
const v=document.getElementById('avView');
if(e.target.closest('#chatAv')){showAvatarBig({avatar_emoji:(current||{}).peer_emoji,avatar_color:(current||{}).peer_color});return;}
if(e.target.closest('#meAv')){showAvatarBig(myProfile);return;}
if(e.target.closest('#avView')){v.classList.add('hidden');}
}catch(err){}
});
const VAPID_PUBLIC='BN9jFDaTyaRlnUA0RMNhRAlp5QSyYwtAyfi00ZWcto7rNak5Fjn05mQa8cyzu99fKGat985UebelMJSX7Rrz6hg';
function b64ToU8(str){
const pad='='.repeat((4-str.length%4)%4);
const b=(str+pad).replace(/-/g,'+').replace(/_/g,'/');
const raw=atob(b);const out=new Uint8Array(raw.length);
for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
return out;
}
function updatePushBtn(on){
const b=document.getElementById('pushBtn');
if(!b)return;
if(on){b.textContent='🔔 الإشعارات شغالة على الجهاز ده';return;}
if(iosNeedsInstall()){b.textContent='📲 ثبّت إيلاف شات على الشاشة الرئيسية';return;}
b.textContent='🔔 تشغيل الإشعارات';
}
function isIOS(){return /iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function isStandalone(){return (window.navigator.standalone===true)||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);}
function iosNeedsInstall(){return isIOS()&&!isStandalone();}
function iosInstallHint(){
let m=document.getElementById('iosHint');
if(!m){
m=document.createElement('div');
m.id='iosHint';
m.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(10,10,20,.55);display:flex;align-items:flex-end;justify-content:center;padding:16px';
m.innerHTML='<div style="background:#fff;color:#14141B;border-radius:24px;padding:20px;max-width:420px;width:100%;font-family:inherit;direction:rtl;box-shadow:0 20px 50px rgba(0,0,0,.3)">'
+'<div style="font-size:19px;font-weight:900;margin-bottom:10px">عشان الإشعارات تشتغل على الآيفون 📲</div>'
+'<div style="font-size:14.5px;line-height:2;color:#3a3a48">الآيفون مش بيسمح بالإشعارات من داخل سفاري. لازم تضيف إيلاف شات على الشاشة الرئيسية:<br>'
+'1) دوس على زرار المشاركة <b>⬆️</b> تحت في سفاري.<br>'
+'2) اختار <b>«إضافة إلى الشاشة الرئيسية»</b>.<br>'
+'3) افتح إيلاف شات من الأيقونة اللي على الشاشة، وبعدها من «حسابي» دوس «تشغيل الإشعارات».</div>'
+'<button id="iosHintOk" style="margin-top:16px;width:100%;padding:14px;border:0;border-radius:16px;color:#fff;font-weight:800;font-size:16px;background:linear-gradient(95deg,#EC1B6E,#E00050)">تمام، فهمت</button></div>';
document.body.appendChild(m);
m.querySelector('#iosHintOk').onclick=()=>m.remove();
m.onclick=(e)=>{if(e.target===m)m.remove();};
}
m.style.display='flex';
}
async function pushState(){
try{
if(!('serviceWorker' in navigator)||!('PushManager' in window))return false;
const reg=await navigator.serviceWorker.getRegistration();
if(!reg)return false;
const sub=await reg.pushManager.getSubscription();
return !!sub;
}catch(e){return false;}
}
async function enablePush(){
if(!me)return;
if(iosNeedsInstall())return iosInstallHint();
if(!('serviceWorker' in navigator)||!('PushManager' in window))return toast('المتصفح ده مش بيدعم إشعارات الخلفية. جرّب كروم أو سفاري على الآيفون بعد ما تضيف التطبيق للشاشة الرئيسية.',5000);
try{
const perm=await Notification.requestPermission();
if(perm!=='granted')return toast('لازم تسمح بالإشعارات من إعدادات المتصفح.',4500);
const reg=await navigator.serviceWorker.register('sw.js');
await navigator.serviceWorker.ready;
let sub=await reg.pushManager.getSubscription();
if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToU8(VAPID_PUBLIC)});
const j=sub.toJSON();
const{error}=await sb.from('push_subs').upsert({user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});
if(error)throw error;
updatePushBtn(true);
toast('تم ✅ الإشعارات شغالة على الجهاز ده. هتوصلك الرسايل والمكالمات حتى لو التطبيق مقفول.',4500);
}catch(e){
const msg=(e&&e.message)||String(e);
if(/denied|notallowed/i.test(msg))toast('الإشعارات مرفوضة من إعدادات المتصفح. افتح إعدادات الموقع واسمح بالإشعارات.',5000);
else toast('مش قادر أفعّل الإشعارات: '+msg,5000);
}
}
function wireAccountSafety(){
try{
var pane=document.getElementById('tabMe');
if(!pane||document.getElementById('accSafety'))return;
var wrap=document.createElement('div');
wrap.id='accSafety';
wrap.style.cssText='margin-top:10px;display:flex;flex-direction:column;gap:8px';
wrap.innerHTML=''
+'<a href="privacy.html" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:800;font-size:14px">🔒 <span style="flex:1">'+tr('سياسة الخصوصية')+'</span><span style="color:var(--muted)">›</span></a>'
+'<a href="mailto:support@elafkids.com" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:800;font-size:14px">✉️ <span style="flex:1">'+tr('تواصل معنا')+'</span><span style="color:var(--muted);font-size:12px;font-weight:700">support@elafkids.com</span></a>'
+'<button id="modBtn" class="hidden" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:var(--ink);font-family:inherit;font-weight:900;font-size:14px">🛡 <span style="flex:1;text-align:right">'+tr('بلاغات المستخدمين')+'</span><span style="color:var(--muted);font-size:12px;font-weight:700" id="modCount"></span></button>'
+'<button id="delAccBtn" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:#D22;font-family:inherit;font-weight:900;font-size:14px">🗑 <span style="flex:1;text-align:right">'+tr('حذف حسابي')+'</span></button>';
(document.getElementById('accSafetyHost')||pane).appendChild(wrap);
document.getElementById('delAccBtn').onclick=openDeleteAccount;
var mb=document.getElementById('modBtn');
if(mb){ mb.onclick=openModeration;
try{ sb.rpc('is_admin').then(function(r){ if(r&&r.data===true){ mb.classList.remove('hidden'); } }); }catch(e){}
}
}catch(e){}
}
async function purgeMyFiles(uid){
var byBucket={};
function add(b,pp){ if(!pp)return; (byBucket[b]=byBucket[b]||[]).push(pp); }
try{ var l1=await sb.storage.from(STATUS_BUCKET).list(uid,{limit:1000}); (l1.data||[]).forEach(function(f){ if(f.name) add(STATUS_BUCKET, uid+'/'+f.name); }); }catch(e){}
try{ var l2=await sb.storage.from('media').list('user_stickers/'+uid,{limit:1000}); (l2.data||[]).forEach(function(f){ if(f.name) add('media','user_stickers/'+uid+'/'+f.name); }); }catch(e){}
try{ var l3=await sb.storage.from('avatars').list('',{limit:1000}); (l3.data||[]).forEach(function(f){ if(f.name&&f.name.indexOf(uid)===0) add('avatars',f.name); }); }catch(e){}
try{
var q=await sb.from('messages').select('media_url').eq('sender_id',uid).not('media_url','is',null).limit(1000);
(q.data||[]).forEach(function(m){ var u=m.media_url||'';
if(u.indexOf('status_media/')===0) add(STATUS_BUCKET,u.slice(13));
else if(u.indexOf('media/')===0) add('media',u.slice(6));
else { var mm=u.match(/\/media\/(.+)$/); if(mm) add('media',decodeURIComponent(mm[1])); }
});
}catch(e){}
var failed=0;
for(var b in byBucket){ var arr=byBucket[b];
for(var i=0;i<arr.length;i+=40){ try{ var rr=await sb.storage.from(b).remove(arr.slice(i,i+40)); if(rr&&rr.error) failed++; }catch(e){ failed++; } }
}
return failed;
}
async function openModeration(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('بلاغات المستخدمين')+'</h4><div id="modList" style="font-size:13.5px;color:var(--muted);max-height:60vh;overflow-y:auto">'+tr('بنحمّل...')+'</div><button id="modClose" style="width:100%;margin-top:10px;border:0;background:transparent;color:var(--muted);font-family:inherit;font-weight:800;padding:10px">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
document.getElementById('modClose').onclick=function(){sh.remove();};
var box=document.getElementById('modList');
try{
var tw=document.createElement('div');
tw.style.cssText='margin-bottom:10px';
tw.innerHTML='<div style="font-size:12.5px;font-weight:900;margin-bottom:6px;color:var(--ink)">'+tr('كلمات ممنوعة')+'</div>'
+'<div style="display:flex;gap:6px"><input id="termIn" placeholder="'+tr('كلمة أو عبارة')+'" style="flex:1;border:1px solid var(--line);border-radius:10px;padding:8px;font-family:inherit;font-size:13px;background:transparent;color:var(--ink)">'
+'<button id="termAdd" style="border:0;border-radius:10px;padding:8px 12px;font-family:inherit;font-weight:900;font-size:12.5px;background:var(--pink);color:#fff">'+tr('أضف')+'</button></div>'
+'<div id="termList" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:12px;color:var(--muted)"></div>';
box.parentNode.insertBefore(tw, box);
var paintTerms=async function(){
var tr1=await sb.rpc('admin_terms'); var arr=(tr1&&tr1.data)||[]; var tl=document.getElementById('termList');
if(!tl)return; tl.innerHTML='';
if(!arr.length){ tl.textContent=tr('مفيش كلمات ممنوعة'); return; }
arr.forEach(function(t){
var c=document.createElement('span');
c.style.cssText='border:1px solid var(--line);border-radius:999px;padding:4px 8px;color:var(--ink);background:var(--card,#fff)';
c.textContent=t+' ✕';
c.onclick=async function(){ await sb.rpc('admin_del_term',{p_term:t}); paintTerms(); };
tl.appendChild(c);
});
};
document.getElementById('termAdd').onclick=async function(){
var inp=document.getElementById('termIn'); var v=(inp.value||'').trim(); if(v.length<2)return toast(tr('اكتب كلمة من حرفين على الأقل'));
var rr=await sb.rpc('admin_add_term',{p_term:v});
if(rr.error)return toast(rr.error.message,4000);
inp.value=''; paintTerms();
};
paintTerms();
}catch(e){}
var r=await sb.rpc('admin_reports');
if(r.error){ box.textContent=r.error.message; return; }
var rows=r.data||[];
if(!rows.length){ box.textContent=tr('مفيش بلاغات مفتوحة'); return; }
box.innerHTML='';
rows.forEach(function(x){
var c=document.createElement('div');
c.style.cssText='border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:10px;color:var(--ink)';
var body=(x.message_body||'').slice(0,220);
var bst='border:1px solid var(--line);background:transparent;color:var(--ink);font-family:inherit;font-weight:800;font-size:12.5px;padding:8px 10px;border-radius:10px';
c.innerHTML='<div style="font-weight:900;font-size:13.5px">'+esc(x.reporter_name||'—')+' ← '+esc(x.reported_name||'—')+'</div>'
+'<div style="font-size:12.5px;color:var(--ink);opacity:.8;margin:4px 0">'+esc(x.reason||'')+(x.note?' · '+esc(x.note):'')+'</div>'
+(body?'<div style="background:rgba(127,127,127,.12);border-radius:10px;padding:8px;font-size:13px;margin:6px 0">'+esc(body)+'</div>':'<div style="font-size:12px;color:var(--muted);margin:6px 0">'+tr('مفيش رسالة مرفقة')+'</div>')
+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">'
+'<button data-act="dismiss" style="'+bst+'">'+tr('تجاهل')+'</button>'
+(x.message_id?'<button data-act="delete_message" style="'+bst+';color:#D22">'+tr('امسح الرسالة')+'</button>':'')
+(x.reported_id?'<button data-act="block_reported" style="'+bst+'">'+tr('احظر المُبلَّغ عنه')+'</button>':'')
+'</div>';
c.querySelectorAll('button').forEach(function(b){ b.onclick=function(){ actOnReport(x.id,b.getAttribute('data-act'),b); }; });
box.appendChild(c);
});
}
async function actOnReport(id,action,btn){
if(btn&&btn.dataset.busy)return; if(btn){ btn.dataset.busy='1'; btn.textContent=tr('بننفذ...'); }
var r=await sb.rpc('admin_report_action',{p_report:id,p_action:action});
if(r.error){ toast(r.error.message,5000); if(btn){ btn.dataset.busy=''; } return; }
toast(tr('تم ✅'),2200);
var sh=document.querySelector('.sheet'); if(sh) sh.remove();
openModeration();
}
function openDeleteAccount(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('حذف حسابي نهائيًا')+'</h4>'
+'<div style="font-size:13.5px;line-height:1.9;color:var(--muted);margin-bottom:12px">'+tr('هيتشال حسابك ورسايلك وحالاتك واستيكراتك واشتراك الإشعارات. الخطوة دي مفيش رجوع فيها.')+'</div>'
+'<input id="delAccWord" placeholder="'+tr('اكتب كلمة حذف للتأكيد')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:14px;background:transparent;color:var(--ink)">'
+'<button id="delAccGo" class="btn" style="margin-top:12px;background:#D22">'+tr('احذف حسابي')+'</button>'
+'<button id="delAccNo" style="width:100%;margin-top:8px;border:0;background:transparent;color:var(--muted);font-family:inherit;font-weight:800;font-size:13.5px;padding:10px">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
document.getElementById('delAccNo').onclick=function(){sh.remove();};
document.getElementById('delAccGo').onclick=async function(){
var w=(document.getElementById('delAccWord').value||'').trim();
if(w!=='حذف'&&w.toLowerCase()!=='delete')return toast(tr('اكتب كلمة حذف للتأكيد'));
var btn=document.getElementById('delAccGo');
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنحذف...');
btn.textContent=tr('بنشيل ملفاتك...');
var failed=await purgeMyFiles(me.id);
if(failed) toast(tr('في ملفات مش اتمسحت، بنكمل حذف الحساب'),3000);
btn.textContent=tr('بنحذف...');
var r=await sb.rpc('delete_my_account');
if(r.error){btn.dataset.busy='';btn.textContent=tr('احذف حسابي');return toast(r.error.message,5000);}
try{await sb.auth.signOut();}catch(e){}
sh.remove();
toast(tr('اتحذف حسابك. شكراً إنك كنت معانا.'),5000);
setTimeout(function(){location.reload();},1200);
};
}
setTimeout(wireAccountSafety,1600);
function wireIosInstallBar(){
try{
if(!iosNeedsInstall())return;
var bar=document.getElementById('iosInstallBar');
if(!bar)return;
var last=Number(localStorage.getItem('elaf_ios_bar')||0);
if(Date.now()-last<7*24*3600*1000)return;
bar.style.display='flex';
bar.onclick=function(){try{localStorage.setItem('elaf_ios_bar',String(Date.now()));}catch(x){}iosInstallHint();};
}catch(e){}
}
setTimeout(wireIosInstallBar,1200);
function wirePushUI(){
const b=document.getElementById('pushBtn');
if(b)b.onclick=()=>enablePush();
pushState().then(updatePushBtn);
if('serviceWorker' in navigator){
try{navigator.serviceWorker.register('sw.js').catch(()=>{});}catch(e){}
}
}
wirePushUI();
if(location.search.indexOf('dev')>=0){window.__elaf={drawCall:drawCall,state:()=>callState,setKind:(k)=>{callKind=k;}};}
function bioKey(uid){return 'elaf_bio_'+(uid||(me&&me.id)||'anon');}
function b64u(buf){let s2='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i++)s2+=String.fromCharCode(a[i]);return btoa(s2).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function unb64u(str){const p2=str.replace(/-/g,'+').replace(/_/g,'/');const b=atob(p2+'='.repeat((4-p2.length%4)%4));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function bioState(uid){try{return JSON.parse(localStorage.getItem(bioKey(uid))||'null');}catch(e){return null;}}
function bioSupported(){return !!(window.PublicKeyCredential&&navigator.credentials&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable);}
async function bioAvailable(){try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();}catch(e){return false;}}
function updateBioBtn(){
const b=$('#bioBtn');if(!b)return;
const on=!!bioState();
b.textContent=on?'🔐 قفل بالبصمة: شغال (دوس للإلغاء)':'🔐 قفل بالبصمة: مقفول (دوس للتفعيل)';
}
async function enableBio(){
if(!me)return;
if(!bioSupported())return toast('المتصفح ده مش بيدعم البصمة.');
if(!(await bioAvailable()))return toast('الجهاز ده مفيهوش بصمة أو وش متاح للمتصفح.');
try{
const cred=await navigator.credentials.create({publicKey:{
challenge:crypto.getRandomValues(new Uint8Array(32)),
rp:{name:'إيلاف',id:location.hostname},
user:{id:unb64u('elaf'+me.id.replace(/-/g,'').slice(0,24)),name:(myProfile&&myProfile.username)||'elaf',displayName:(myProfile&&myProfile.display_name)||'إيلاف'},
pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred',requireResidentKey:false},
timeout:60000,attestation:'none'
}});
if(!cred)return;
localStorage.setItem(bioKey(),JSON.stringify({id:b64u(cred.rawId),at:Date.now()}));
updateBioBtn();toast('تمام، البصمة اتفعّلت 🔐');
}catch(e){
toast('مش قادر أفعّل البصمة هنا ('+((e&&e.name)||'خطأ')+').');
}
}
function disableBio(){localStorage.removeItem(bioKey());updateBioBtn();toast('البصمة اتقفلت.');}
function showLock(uid){
const st=bioState(uid);
if(!st){boot();return;}
$('#lockScreen').classList.remove('hidden');
$('#unlockBtn').onclick=()=>unlockBio(uid,true);
$('#lockPwBtn').onclick=async()=>{
$('#lockScreen').classList.add('hidden');
try{await sb.auth.signOut();}catch(e){}
showAuth();
};
setTimeout(()=>unlockBio(uid,false),500);
}
async function unlockBio(uid,manual){
const st=bioState(uid);
if(!st)return boot();
try{
const ok=await navigator.credentials.get({publicKey:{
challenge:crypto.getRandomValues(new Uint8Array(32)),
allowCredentials:[{type:'public-key',id:unb64u(st.id)}],
userVerification:'required',timeout:60000
}});
if(ok){$('#lockScreen').classList.add('hidden');await boot();}
else if(manual)toast('ماحصلش تأكيد، جرب تاني.');
}catch(e){
if(manual)toast('البصمة مامشيتش. جرب تاني أو استخدم كلمة السر.');
}
}
function wireBioUI(){
const b=$('#bioBtn');
if(b)b.onclick=()=>{ if(bioState())disableBio(); else enableBio(); };
updateBioBtn();
}
wireBioUI();
async function changeAvatar(file){
if(!me)return;
toast('بنرفع صورتك...',2500);
try{
const bmp=await createImageBitmap(file);
const S=512;
const cv=document.createElement('canvas');cv.width=S;cv.height=S;
const ctx=cv.getContext('2d');
const scale=Math.max(S/bmp.width,S/bmp.height);
const w=bmp.width*scale,h=bmp.height*scale;
ctx.drawImage(bmp,(S-w)/2,(S-h)/2,w,h);
const blob=await new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(new Error('toBlob')),'image/jpeg',0.85));
const path=me.id+'-'+Date.now()+'.jpg';
const up=await Promise.race([
sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg'}),
new Promise(r=>setTimeout(()=>r({error:new Error('timeout')}),20000))
]);
if(up&&up.error)throw up.error;
const{data:pub}=sb.storage.from('avatars').getPublicUrl(path);
const upd=await Promise.race([
sb.from('profiles').update({avatar_emoji:pub.publicUrl}).eq('id',me.id),
new Promise(r=>setTimeout(()=>r({error:new Error('timeout')}),20000))
]);
if(upd&&upd.error)throw upd.error;
myProfile.avatar_emoji=pub.publicUrl;
profiles.set(myProfile.id,myProfile);
const a=$('#meAv');
if(a){a.textContent='';a.style.backgroundImage="url('"+pub.publicUrl+"')";a.style.backgroundSize='cover';a.style.backgroundPosition='center';}
await loadChats();
toast('صورتك اتغيرت ✅',3000);
}catch(e){toast('مش قادر أرفع الصورة: '+((e&&e.message)||e),4500);}
}
function wireAvatarUI(){
const b=$('#avaBtn'),i=$('#avaInput');
if(b&&i){b.onclick=()=>i.click();i.onchange=async(e)=>{const f=e.target.files[0];if(f)await changeAvatar(f);e.target.value='';};}
}
wireAvatarUI();
init();
var groupMembers=new Map();
function tr(s){try{return window.elafT?window.elafT(s):s;}catch(e){return s;}}
function ncRow(p,onTap,extra){var row=el('div','row');row.innerHTML=avaHTML(p)+'<div class="row-main"><div class="row-name">'+esc(p.display_name||'')+'</div><div class="row-prev">@'+esc(p.username||'')+'</div></div>'+(extra||'');row.onclick=onTap;return row;}
async function loadGroupMembers(conv){
var r=await sb.rpc('group_members',{p_conv:conv});
groupMembers=new Map();
(r.data||[]).forEach(function(g){groupMembers.set(g.user_id,g);});
if(current&&current.conversation_id===conv&&current.is_group){var st=$('#chatStatus');if(st)st.textContent=(r.data||[]).length+' '+tr('أعضاء');}
try{renderMessages();}catch(e){}
}
function openCallPicker(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('مكالمة جديدة')+'</h4>'
+'<div class="search" style="margin-bottom:10px"><span>🔎</span><input id="cpQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div>'
+'<div id="cpRes" style="max-height:52vh;overflow:auto"></div></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var run=async function(){
var q=($('#cpQ').value||'').trim();
var r=await sb.rpc('search_users',{q:q});
var data=(r.data||[]).filter(function(p){return p.id!==me.id;});
var box=$('#cpRes'); box.innerHTML='';
if(!data.length){box.innerHTML='<div class="empty">'+tr('مفيش حد بالاسم ده')+'</div>';return;}
data.forEach(function(p){
var row=document.createElement('div');
row.style.cssText='display:flex;align-items:center;gap:9px;padding:8px 2px;border-bottom:1px solid var(--line)';
row.innerHTML=avaHTML(p,'av')+'<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14.5px">'+esc(p.display_name||p.username||'')+'</div><div style="font-size:11.5px;color:var(--muted)">@'+esc(p.username||'')+'</div></div>'
+'<button data-k="audio" style="width:40px;height:40px;border-radius:50%;border:0;background:var(--pink-soft);color:var(--pink);font-size:17px">📞</button>'
+'<button data-k="video" style="width:40px;height:40px;border-radius:50%;border:0;background:var(--pink-soft);color:var(--pink);font-size:17px">📹</button>';
row.querySelectorAll('button[data-k]').forEach(function(btn){
btn.onclick=async function(){
var kind=btn.getAttribute('data-k');
sh.remove();
var c2=await sb.rpc('start_direct_chat',{other:p.id});
if(c2.error)return toast(c2.error.message);
await loadChats();
var c=chats.find(function(x){return x.conversation_id===c2.data;});
if(!c)c={conversation_id:c2.data,peer_id:p.id,peer_name:p.display_name,peer_emoji:p.avatar_emoji,peer_color:p.avatar_color};
await openChat(c);
setTimeout(function(){ try{startCall(kind);}catch(e){toast('المكالمة مش متاحة دلوقتي');} },350);
};
});
box.appendChild(row);
});
};
var t;$('#cpQ').oninput=function(){clearTimeout(t);t=setTimeout(run,320);};
run();
setTimeout(function(){$('#cpQ').focus();},150);
}
function openNewChat(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('محادثة جديدة')+'</h4>'+
'<div class="search" style="margin-bottom:10px"><span>🔎</span><input id="ncQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div>'+
'<button id="ncGroup" style="width:100%;border:0;border-radius:16px;height:50px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">👥 '+tr('مجموعة جديدة')+'</button>'+
'<div id="ncRes" style="max-height:45vh;overflow:auto;margin-top:8px"></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var run=async function(){var q=$('#ncQ').value.trim();var box=$('#ncRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});var data=(r.data||[]).filter(function(p){return p.id!==me.id;});
if(!data.length){box.innerHTML='<div class="empty">'+tr('مفيش حد بالاسم ده')+'</div>';return;}
data.forEach(function(p){box.appendChild(ncRow(p,async function(){sh.remove();var c2=await sb.rpc('start_direct_chat',{other:p.id});if(c2.error)return toast(c2.error.message);await loadChats();var c=chats.find(function(x){return x.conversation_id===c2.data;});if(!c)c={conversation_id:c2.data,peer_id:p.id,peer_name:p.display_name,peer_emoji:p.avatar_emoji,peer_color:p.avatar_color};openChat(c);}));});};
var t;$('#ncQ').oninput=function(){clearTimeout(t);t=setTimeout(run,320);};
$('#ncGroup').onclick=function(){sh.remove();openGroupCreate();};
setTimeout(function(){$('#ncQ').focus();},150);
}
function openGroupCreate(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('مجموعة جديدة')+'</h4>'+
'<div id="gcChips" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"></div>'+
'<div class="search" style="margin-bottom:8px"><span>🔎</span><input id="gcQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div>'+
'<div id="gcRes" style="max-height:30vh;overflow:auto"></div>'+
'<input id="gcName" placeholder="'+tr('اسم المجموعة')+'" style="width:100%;margin-top:10px;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:transparent;color:var(--ink)">'+
'<button id="gcGo" style="width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:900;font-size:16px;background:linear-gradient(95deg,var(--pink),var(--pink2));color:#fff">'+tr('إنشاء')+'</button></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var picked=new Map();
var paint=function(){var keys=Array.from(picked.keys());$('#gcChips').innerHTML=keys.map(function(k){return '<span style="background:#FDE7EF;color:#C2175B;border-radius:999px;padding:5px 10px;font-size:13px;font-weight:800">'+esc(picked.get(k).display_name)+' ✕</span>';}).join('');
Array.prototype.forEach.call($('#gcChips').children,function(sp,i){sp.onclick=function(){picked.delete(keys[i]);paint();run();};});};
var run=async function(){var q=$('#gcQ').value.trim();var box=$('#gcRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});
(r.data||[]).filter(function(p){return p.id!==me.id&&!picked.has(p.id);}).forEach(function(p){box.appendChild(ncRow(p,function(){picked.set(p.id,p);paint();run();},'<div class="badge" style="background:#FDE7EF;color:#C2175B">＋</div>'));});};
var t2;$('#gcQ').oninput=function(){clearTimeout(t2);t2=setTimeout(run,320);};
$('#gcGo').onclick=async function(){var name=$('#gcName').value.trim();
if(!name)return toast(tr('اسم المجموعة'));
if(!picked.size)return toast(tr('اختار الأعضاء'));
var btn=$('#gcGo');btn.textContent='...';
var r=await sb.rpc('create_group',{p_title:name,p_members:Array.from(picked.keys())});
if(r.error){toast(r.error.message);btn.textContent=tr('إنشاء');return;}
sh.remove();await loadChats();
var c=chats.find(function(x){return x.conversation_id===r.data;});if(!c)c={conversation_id:r.data,is_group:true,peer_name:name,peer_emoji:'👥',peer_color:'#EC1B6E'};
openChat(c);};
}
async function openAddMembers(){
if(!current||!current.is_group)return;
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('إضافة أعضاء')+'</h4><div class="search" style="margin-bottom:8px"><span>🔎</span><input id="gaQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div><div id="gaRes" style="max-height:50vh;overflow:auto"></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var picked=new Map();
var run=async function(){var q=$('#gaQ').value.trim();var box=$('#gaRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});
(r.data||[]).filter(function(p){return p.id!==me.id&&!groupMembers.has(p.id)&&!picked.has(p.id);}).forEach(function(p){box.appendChild(ncRow(p,function(){picked.set(p.id,p);var b=document.createElement('div');b.className='badge';b.textContent='✓';},'<div class="badge" style="background:#FDE7EF;color:#C2175B">＋</div>'));});};
var t3;$('#gaQ').oninput=function(){clearTimeout(t3);t3=setTimeout(run,320);};
var go=el('button','');go.textContent=tr('إضافة أعضاء');go.style.cssText='width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:900;background:linear-gradient(95deg,var(--pink),var(--pink2));color:#fff';
sh.querySelector('.body').appendChild(go);
go.onclick=async function(){if(!picked.size)return toast(tr('اختار الأعضاء'));
var r=await sb.rpc('group_add_members',{p_conv:current.conversation_id,p_ids:Array.from(picked.keys())});
if(r.error)return toast(r.error.message);
sh.remove();toast(tr('إضافة أعضاء'));loadGroupMembers(current.conversation_id);};
}
let blockedPeers=new Set();
async function loadBlocks(){
try{
var r=await sb.from('blocks').select('blocked').eq('blocker',me.id);
blockedPeers=new Set((r.data||[]).map(function(x){return x.blocked;}));
}catch(e){}
}
function isBlockedPeer(pid){return !!(pid&&blockedPeers.has(pid));}
function applyBlockUI(){
try{
var comp=document.querySelector('#chatScreen .composer');
var bar=document.getElementById('blockedBar');
var blocked=!!(current&&!current.is_group&&isBlockedPeer(current.peer_id));
if(blocked){
if(comp)comp.style.display='none';
if(!bar){
bar=document.createElement('div');
bar.id='blockedBar';
bar.style.cssText='padding:12px 16px calc(12px + var(--safe-b));text-align:center;font-weight:900;font-size:13px;color:var(--muted);background:var(--bg)';
bar.innerHTML='<div style="margin-bottom:8px">'+tr('إنت حاظر الشخص ده، مش هتقدر تتبادلوا رسايل')+'</div>';
var un=document.createElement('button');
un.textContent=tr('إلغاء الحظر');
un.style.cssText='border:0;border-radius:14px;padding:10px 16px;font-family:inherit;font-weight:900;font-size:13px;background:var(--pink-soft);color:var(--pink)';
un.onclick=async function(){await setBlock(current.peer_id,false);};
bar.appendChild(un);
var scr=document.getElementById('chatScreen');
if(scr)scr.appendChild(bar);
}
bar.style.display='';
}else{
if(comp)comp.style.display='';
if(bar)bar.remove();
}
}catch(e){}
}
async function setBlock(pid,on){
if(!pid)return;
try{
if(on){
var r1=await sb.from('blocks').upsert({blocker:me.id,blocked:pid},{onConflict:'blocker,blocked'});
if(r1.error)throw r1.error;
blockedPeers.add(pid);
toast(tr('تم الحظر'));
}else{
var r2=await sb.from('blocks').delete().eq('blocker',me.id).eq('blocked',pid);
if(r2.error)throw r2.error;
blockedPeers.delete(pid);
toast(tr('تم إلغاء الحظر'));
}
}catch(e){toast((e&&e.message)||tr('حصلت مشكلة'));}
applyBlockUI();
var b2=document.getElementById('ciBlockVal'); if(b2)b2.textContent=isBlockedPeer(pid)?tr('محظور'):tr('مسموح');
}
function chatMuteKey(){return 'elaf_mute_'+(current?current.conversation_id:'');}
function openReportSheet(peer){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('إبلاغ عن الشخص ده')+'</h4>'
+'<div id="rpOpts" style="display:flex;flex-direction:column;gap:8px"></div>'
+'<textarea id="rpNote" rows="3" placeholder="'+tr('تفاصيل إضافية (اختياري)')+'" style="width:100%;margin-top:10px;border:1px solid var(--line);border-radius:14px;padding:10px;font-family:inherit;font-size:14px;background:transparent;color:var(--ink)"></textarea>'
+'<button id="rpSend" class="btn" style="margin-top:12px">'+tr('إرسال الإبلاغ')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var reason=tr('محتوى غير مناسب');
var opts=[tr('محتوى غير مناسب'),tr('إزعاج أو تحرش'),tr('سبام'),tr('حساب مزيف')];
var box=document.getElementById('rpOpts');
function paint(){
box.innerHTML='';
opts.forEach(function(o){
var b3=document.createElement('button');
var on=(reason===o);
b3.style.cssText='width:100%;text-align:right;border:0;border-radius:14px;padding:12px 14px;font-family:inherit;font-weight:900;font-size:14px;background:'+(on?'var(--pink-soft)':'rgba(127,127,127,.14)')+';color:'+(on?'var(--pink)':'var(--ink)');
b3.textContent=(on?'\u2713 ':'')+o;
b3.onclick=function(){reason=o;paint();};
box.appendChild(b3);
});
}
paint();
document.getElementById('rpSend').onclick=async function(){
var btn=document.getElementById('rpSend');
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنرسل...');
var note=(document.getElementById('rpNote').value||'').trim();
var r=await sb.from('reports').insert({reporter:me.id,reported:peer.id,conversation_id:current?current.conversation_id:null,reason:reason,note:note});
if(r.error){btn.dataset.busy='';btn.textContent=tr('إرسال الإبلاغ');return toast(r.error.message);}
sh.remove();
toast(tr('تم الإبلاغ، شكراً. هنراجع البلاغ'),4200);
};
}
function askText(title,value,okText){
return new Promise(function(res){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+esc(title)+'</h4><input id="askIn" value="'+esc(value||'')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;font-weight:800;background:var(--card);color:var(--ink);margin-bottom:12px"><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="ok" style="width:100%;border:0;background:transparent;padding:15px;font-family:inherit;font-size:15px;font-weight:900;color:var(--pink)">'+esc(okText||'حفظ')+'</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
var inp=sh.querySelector('#askIn'); setTimeout(function(){try{inp.focus();inp.select();}catch(e){}},150);
sh.onclick=function(e){ if(e.target===sh){ sh.remove(); res(null); } };
sh.querySelector('[data-a=ok]').onclick=function(){ var v=inp.value; sh.remove(); res(v); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); res(null); };
});
}
function refreshChatHeader(){
if(!current) return;
try{ $('#chatName').textContent=nickMap.get(current.conversation_id)||current.peer_name||'إيلاف'; }catch(e){}
try{
var holder=$('#chatAv');
if(holder){
var html=avaHTML({avatar_emoji:current.avatar_url||current.peer_emoji,avatar_color:current.peer_color},'av sm');
var tmp=document.createElement('div'); tmp.innerHTML=html;
var nw=tmp.firstElementChild; if(nw){ nw.id='chatAv'; holder.replaceWith(nw); }
}
}catch(e){}
}
function openWallpaperPicker(){
if(!current) return;
var opts=[['','بدون'],['sunset','غروب'],['rose','وردي'],['mint','نعناع'],['sand','رملي'],['sky','سماوي'],['night','ليلي']];
var cur=wallMap.get(current.conversation_id)||'';
var sh=el('div','sheet');
var cells=opts.map(function(o){
var on=(o[0]===cur);
var bg=o[0]?'background:linear-gradient(160deg,#FFE3EE,#F3E9FF)':'background:#F5F5FA';
if(o[0]==='night') bg='background:linear-gradient(160deg,#1B1230,#0E0B16)';
if(o[0]==='mint') bg='background:linear-gradient(160deg,#E4FBF2,#F4FFF9)';
if(o[0]==='sand') bg='background:linear-gradient(160deg,#FFF3DF,#FFFBF3)';
if(o[0]==='sky') bg='background:linear-gradient(160deg,#E3F0FF,#F6FBFF)';
if(o[0]==='rose') bg='background:linear-gradient(160deg,#FFDDE6,#FFEEF4)';
return '<button data-w="'+o[0]+'" style="border:2px solid '+(on?'var(--pink)':'transparent')+';border-radius:16px;padding:0;overflow:hidden;background:transparent;font-family:inherit;cursor:pointer"><div style="height:64px;'+bg+'"></div><div style="font-size:12px;font-weight:800;color:var(--ink);padding:6px 0">'+esc(o[1])+'</div></button>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('خلفية المحادثة')+'</h4><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">'+cells+'</div><button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-w]').forEach(function(b){
b.onclick=async function(){
var v=b.getAttribute('data-w');
if(v) wallMap.set(current.conversation_id,v); else wallMap.delete(current.conversation_id);
applyWallpaper(current.conversation_id);
sh.remove();
try{ await sb.rpc('set_wallpaper',{p_conv:current.conversation_id,p_value:v}); }catch(e){}
toast(v?tr('الخلفية اتغيرت'):tr('الخلفية اتشالت'),1600);
};
});
}
var THEME_LABEL={'':'الافتراضي',blue:'أزرق',green:'أخضر',purple:'بنفسجي',orange:'برتقالي',teal:'تركواز'};
var THEME_SWATCH={'':'linear-gradient(135deg,#EC1B6E,#E00050)',blue:'linear-gradient(135deg,#2F8FF0,#0B63B8)',green:'linear-gradient(135deg,#43C06D,#1E9A4B)',purple:'linear-gradient(135deg,#9B51E8,#6A1FC4)',orange:'linear-gradient(135deg,#FF9A4D,#E85D04)',teal:'linear-gradient(135deg,#18BCAC,#0A8C80)'};
function openThemePicker(){
if(!current) return;
var opts=[['','الافتراضي'],['blue','أزرق'],['green','أخضر'],['purple','بنفسجي'],['orange','برتقالي'],['teal','تركواز']];
var cur=themeMap.get(current.conversation_id)||'';
var sh=el('div','sheet');
var cells=opts.map(function(o){
var on=(o[0]===cur);
return '<button data-t="'+o[0]+'" style="border:2px solid '+(on?'var(--pink)':'transparent')+';border-radius:16px;padding:0;overflow:hidden;background:transparent;font-family:inherit;cursor:pointer"><div style="height:56px;background:'+THEME_SWATCH[o[0]]+'"></div><div style="font-size:12px;font-weight:800;color:var(--ink);padding:6px 0">'+tr(o[1])+'</div></button>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('ثيم المحادثة')+'</h4><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+cells+'</div>'
+'<button data-reset style="width:100%;margin-top:12px;border:0;background:#FFF0F4;border-radius:16px;padding:13px;font-family:inherit;font-size:14.5px;font-weight:900;color:var(--pink)">'+tr('رجّع الشكل الافتراضي')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-t]').forEach(function(b){
b.onclick=async function(){
var v=b.getAttribute('data-t');
if(v) themeMap.set(current.conversation_id,v); else themeMap.delete(current.conversation_id);
applyWallpaper(current.conversation_id);
sh.remove();
try{ await sb.rpc('set_chat_look',{p_conv:current.conversation_id,p_theme:v}); }catch(e){}
toast(tr('الثيم اتغير'),1600);
};
});
sh.querySelector('[data-reset]').onclick=async function(){ sh.remove(); await resetChatLook(); };
}
async function resetChatLook(){
if(!current) return;
var id=current.conversation_id;
wallMap.delete(id); themeMap.delete(id); nickMap.delete(id);
applyWallpaper(id);
try{ await sb.rpc('set_chat_look',{p_conv:id,p_wallpaper:'',p_theme:'',p_nickname:''}); }catch(e){}
renderChats();
try{ refreshChatHeader(); }catch(e){}
toast(tr('الشكل رجع زي الأول'),1800);
}
function openNickSheet(){
if(!current) return;
var cur=nickMap.get(current.conversation_id)||'';
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('اسم مخصص')+'</h4><div class="hint" style="margin-bottom:10px">'+tr('الاسم ده يظهر لك انت بس')+'</div>'
+'<input id="nkIn" maxlength="40" value="'+esc(cur)+'" placeholder="'+tr('اكتب الاسم')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:#fff;color:var(--ink)">'
+'<button id="nkSave" class="btn" style="margin-top:12px">'+tr('حفظ')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelector('#nkSave').onclick=async function(){
var v=(sh.querySelector('#nkIn').value||'').trim();
var id=current.conversation_id;
if(v) nickMap.set(id,v); else nickMap.delete(id);
renderChats(); try{ refreshChatHeader(); }catch(e){}
sh.remove();
try{ await sb.rpc('set_chat_look',{p_conv:id,p_nickname:v}); }catch(e){}
toast(v?tr('الاسم اتحفظ ✅'):tr('الاسم اتشال'),1800);
};
}
function openChatInfo(){
if(!current)return;
var peer={display_name:(nickMap.get(current.conversation_id)||current.peer_name),username:current.peer_username,avatar_emoji:current.peer_emoji,avatar_color:current.peer_color,avatar_url:current.peer_avatar};
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink);max-height:88vh;overflow:auto">'
+'<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0 14px">'
+'<div style="width:78px;height:78px">'+avaHTML(peer,'av')+'</div>'
+'<div style="font-weight:900;font-size:17px">'+esc(peer.display_name||'')+'</div>'
+(peer.username?'<div style="font-size:12px;color:var(--muted)">@'+esc(peer.username)+'</div>':'')+'</div>'
+'<div id="ciBlock" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🚫</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('حظر الشخص ده')+'</div><div id="ciBlockVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciReport" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">⚠️</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('إبلاغ عن الشخص ده')+'</div><div style="font-size:12.5px;color:var(--muted);font-weight:900">›</div></div>'
+'<div id="ciMute" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🔇</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('كتم إشعارات المحادثة')+'</div><div id="ciMuteVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciWall" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🎨</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('خلفية المحادثة')+'</div><span style="color:var(--muted)">›</span></div>'
+'<div id="ciTheme" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🌈</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('ثيم المحادثة')+'</div><div id="ciThemeVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciStars" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">⭐</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('الرسائل المميزة')+'</div><div id="ciStarsVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciTtl" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">⏳</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('الرسائل المؤقتة')+'</div><div id="ciTtlVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciNick" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">✏️</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('اسم مخصص')+'</div><div id="ciNickVal" style="font-size:12.5px;color:var(--muted);font-weight:900;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div></div>'
+'<div style="padding:13px 4px;border-top:1px solid var(--line)"><div style="font-weight:800;font-size:14.5px;margin-bottom:8px">🔎 '+tr('بحث في المحادثة')+'</div><div class="search" style="margin:0"><span>🔎</span><input id="ciQ" placeholder="'+tr('اكتب كلمة')+'"></div><div id="ciRes" style="margin-top:8px"></div></div>'
+'<div style="padding:13px 4px;border-top:1px solid var(--line)"><div style="font-weight:800;font-size:14.5px;margin-bottom:8px">🖼 '+tr('الوسائط والملفات')+'</div><div id="ciMedia" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px"></div><div id="ciFiles" style="margin-top:8px"></div></div>'
+'</div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var ciW=sh.querySelector('#ciWall');
if(ciW) ciW.onclick=function(){ sh.remove(); openWallpaperPicker(); };
var ciT=sh.querySelector('#ciTheme');
var tv=sh.querySelector('#ciThemeVal');
if(tv){ var tk=themeMap.get(current.conversation_id)||''; tv.textContent=tk?tr(THEME_LABEL[tk]||tk):tr('الافتراضي'); }
if(ciT) ciT.onclick=function(){ sh.remove(); openThemePicker(); };
var ciS=sh.querySelector('#ciStars');
var sv=sh.querySelector('#ciStarsVal');
if(sv){ sv.textContent=starSet.size?String(starSet.size):''; }
if(ciS) ciS.onclick=function(){ sh.remove(); openStarredSheet(); };
var ciT2=sh.querySelector('#ciTtl');
var tv2=sh.querySelector('#ciTtlVal');
if(tv2){ tv2.textContent=ttlLabel(ttlSec); }
if(ciT2) ciT2.onclick=function(){ sh.remove(); openDisappearSheet(); };
var ciN=sh.querySelector('#ciNick');
var nv=sh.querySelector('#ciNickVal');
if(nv){ var nk=nickMap.get(current.conversation_id)||''; nv.textContent=nk||tr('بدون'); }
if(ciN) ciN.onclick=function(){ sh.remove(); openNickSheet(); };
function paintMute(){
var on=localStorage.getItem(chatMuteKey())==='1';
var v=document.getElementById('ciMuteVal'); if(v)v.textContent=on?tr('مكتوم'):tr('شغال');
}
document.getElementById('ciMute').onclick=function(){
var on=localStorage.getItem(chatMuteKey())==='1';
if(on)localStorage.removeItem(chatMuteKey()); else localStorage.setItem(chatMuteKey(),'1');
paintMute(); toast(on?tr('الإشعارات رجعت'):tr('تم كتم المحادثة'));
};
paintMute();
var cbv=document.getElementById('ciBlockVal'); if(cbv)cbv.textContent=isBlockedPeer(peer.id)?tr('محظور'):tr('مسموح');
document.getElementById('ciBlock').onclick=function(){ setBlock(peer.id,!isBlockedPeer(peer.id)); };
document.getElementById('ciReport').onclick=function(){ openReportSheet(peer); };
var q=document.getElementById('ciQ');
q.oninput=function(){
var term=(q.value||'').trim();
var box=document.getElementById('ciRes'); box.innerHTML='';
if(term.length<1)return;
var hits=(msgs||[]).filter(function(m){return (m.body||'').toLowerCase().indexOf(term.toLowerCase())>=0;}).slice(-30).reverse();
box.onclick=function(ev){
var t=ev.target.closest?ev.target.closest('[data-jump]'):null;
if(!t)return;
var mid=t.getAttribute('data-jump');
sh.remove();
var el2=document.querySelector('[data-mid="'+mid+'"]');
if(el2){ el2.scrollIntoView({block:'center',behavior:'smooth'}); var oldbg=el2.style.background; el2.style.background='var(--pink-soft)'; setTimeout(function(){el2.style.background=oldbg;},1200); }
};
if(!hits.length){box.innerHTML='<div class="empty" style="padding:8px 0">'+tr('مفيش نتايج')+'</div>';return;}
hits.forEach(function(m){
var r=document.createElement('div');
r.style.cssText='display:flex;gap:8px;align-items:center;padding:8px 2px;border-bottom:1px solid var(--line);cursor:pointer';
r.setAttribute('data-jump',m.id);
r.innerHTML='<div style="flex:1;min-width:0;font-size:13px">'+esc((m.body||'').slice(0,80))+'</div><div style="font-size:11px;color:var(--muted)">'+clockOf(m.server_created_at)+'</div>';
box.appendChild(r);
});
};
(function paintMedia(){
var grid=document.getElementById('ciMedia'), files=document.getElementById('ciFiles');
var media=(msgs||[]).filter(function(m){return m.kind==='image'||m.kind==='video'||m.kind==='sticker';}).slice(-24).reverse();
if(!media.length){grid.innerHTML='<div style="grid-column:1/-1;color:var(--muted);font-size:12.5px">'+tr('لسه مفيش وسائط')+'</div>';}
media.forEach(function(m){
var d=document.createElement('div');
d.style.cssText='aspect-ratio:1;border-radius:10px;overflow:hidden;background:rgba(127,127,127,.14)';
d.innerHTML=(m.kind==='video')?'<video src="'+esc(m.media_url||'')+'" muted playsinline style="width:100%;height:100%;object-fit:cover"></video>':'<img src="'+esc(m.media_url||'')+'" style="width:100%;height:100%;object-fit:cover" alt="">';
d.onclick=function(){ if(m.media_url) window.open(m.media_url,'_blank'); };
grid.appendChild(d);
});
var docs=(msgs||[]).filter(function(m){return m.kind==='file'||m.kind==='document';}).slice(-10).reverse();
docs.forEach(function(m){
var r=document.createElement('div');
r.style.cssText='display:flex;gap:8px;align-items:center;padding:8px 2px;cursor:pointer;font-size:13px';
r.innerHTML='<span>📄</span><div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(m.body||tr('ملف'))+'</div>';
r.onclick=function(){ if(m.media_url) window.open(m.media_url,'_blank'); };
files.appendChild(r);
});
})();
}
async function openGroupInfo(){
if(!current||!current.is_group)return;
var r=await sb.rpc('group_members',{p_conv:current.conversation_id});
var mem=r.data||[];var mineRow=mem.filter(function(x){return x.user_id===me.id;})[0]||{};var isAdmin=mineRow.role==='admin';
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+esc(current.peer_name||'')+'</h4><div style="display:flex;align-items:center;gap:10px;margin:2px 0 10px"><div style="width:58px;height:58px">'+avaHTML({avatar_emoji:current.avatar_url||'👥',avatar_color:'#EC1B6E'},'av')+'</div><div style="flex:1;font-size:12px;color:var(--muted)">'+mem.length+' '+tr('أعضاء')+'</div></div>'+(isAdmin?'<button id="giPhoto" style="width:100%;margin-bottom:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">🖼 '+tr('تغيير صورة المجموعة')+'</button><button id="giRename" style="width:100%;margin-bottom:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">✏️ '+tr('تغيير اسم المجموعة')+'</button>':'')+'<button id="giWall" style="width:100%;margin-bottom:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:#F5F5FA;color:var(--ink)">🎨 '+tr('خلفية المحادثة')+'</button>'+ '<div id="giList" style="max-height:42vh;overflow:auto;background:transparent"></div>'+
(isAdmin?'<button id="giAdd" style="width:100%;margin-top:10px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">＋ '+tr('إضافة أعضاء')+'</button>':'')+
'<button id="giLeave" style="width:100%;margin-top:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:#FDE7EF;color:#C2175B">'+tr('خروج من المجموعة')+'</button></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var giW=sh.querySelector('#giWall'); if(giW) giW.onclick=function(){ sh.remove(); openWallpaperPicker(); };
var giR=sh.querySelector('#giRename'); if(giR) giR.onclick=async function(){
var v=await askText(tr('اسم المجموعة'),current.peer_name||'',tr('حفظ'));
if(v===null) return;
v=v.trim(); if(!v) return toast(tr('الاسم فاضي'),2000);
var rr=await sb.rpc('group_rename',{p_conv:current.conversation_id,p_title:v});
if(rr.error) return toast(rr.error.message,4000);
current.peer_name=v; sh.remove(); await loadChats(); refreshChatHeader(); toast(tr('الاسم اتغير'),1800);
};
var giP=sh.querySelector('#giPhoto'); if(giP) giP.onclick=function(){
var inp=document.createElement('input'); inp.type='file'; inp.accept='image/*';
inp.onchange=async function(){
var f=inp.files&&inp.files[0]; if(!f) return;
toast(tr('بنرفع الصورة...'),2500);
try{
var bmp=await createImageBitmap(f); var S=512;
var cv=document.createElement('canvas'); cv.width=S; cv.height=S;
var ctx=cv.getContext('2d'); var sc=Math.max(S/bmp.width,S/bmp.height);
var w=bmp.width*sc,h=bmp.height*sc; ctx.drawImage(bmp,(S-w)/2,(S-h)/2,w,h);
var blob=await new Promise(function(res,rej){cv.toBlob(function(b){b?res(b):rej(new Error('toBlob'));},'image/jpeg',0.85);});
var path='group-'+current.conversation_id+'-'+Date.now()+'.jpg';
var up=await sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg'});
if(up&&up.error) throw up.error;
var pub=sb.storage.from('avatars').getPublicUrl(path);
var url=pub.data.publicUrl;
var r2=await sb.rpc('group_set_avatar',{p_conv:current.conversation_id,p_url:url});
if(r2.error) throw r2.error;
current.avatar_url=url; sh.remove(); await loadChats(); refreshChatHeader(); toast(tr('صورة المجموعة اتغيرت'),1800);
}catch(e){ toast(tr('مش قادر أرفع الصورة')+': '+((e&&e.message)||e),4000); }
};
inp.click();
};
var list=$('#giList');
mem.forEach(function(g){
var row=el('div','row');row.style.background='transparent';
var roleTxt=g.is_creator?'👑':(g.role==='admin'?tr('مشرف'):'');
row.innerHTML=avaHTML({avatar_emoji:g.avatar_emoji,avatar_color:g.avatar_color})+'<div class="row-main"><div class="row-name">'+esc(g.display_name)+(g.user_id===me.id?' (إنت)':'')+'</div><div class="row-prev">@'+esc(g.username||'')+' '+roleTxt+'</div></div>'+((isAdmin&&!g.is_creator&&g.user_id!==me.id)?'<button style="border:0;background:#FDE7EF;color:#C2175B;border-radius:12px;padding:7px 11px;font-weight:900">✕</button>':'');
var rm=row.querySelector('button');
if(rm)rm.onclick=async function(){var x=await sb.rpc('group_remove_member',{p_conv:current.conversation_id,p_user:g.user_id});if(x.error)return toast(x.error.message);row.remove();toast(tr('إزالة'));loadGroupMembers(current.conversation_id);};
list.appendChild(row);
});
if(isAdmin&&$('#giAdd'))$('#giAdd').onclick=function(){sh.remove();openAddMembers();};
$('#giLeave').onclick=async function(){var x=await sb.rpc('leave_group',{p_conv:current.conversation_id});if(x.error)return toast(x.error.message);sh.remove();current=null;$('#chatScreen').classList.add('hidden');$('#mainScreen').classList.remove('hidden');await loadChats();toast(tr('خروج من المجموعة'));};
}
async function gifSearch(){
if(!GIPHY_KEY)return;
var q=($('#gifQ').value||'').trim()||'مصر';
var box=$('#gifRes'); if(!box)return;
box.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:10px">...</div>';
try{
var u='https://api.giphy.com/v1/gifs/search?api_key='+encodeURIComponent(GIPHY_KEY)+'&q='+encodeURIComponent(q)+'&limit=24&rating=pg-13&lang=ar';
var r=await fetch(u); var j=await r.json();
var items=(j&&j.data)||[];
box.innerHTML='';
if(!items.length){box.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:10px">'+tr('مفيش نتايج')+'</div>';return;}
items.forEach(function(it){
var mp4=((it.images&&it.images.fixed_width&&it.images.fixed_width.mp4)||(it.images&&it.images.original&&it.images.original.mp4)||'');
if(!mp4)return;
var c=document.createElement('div');
c.style.cssText='border-radius:14px;overflow:hidden;background:var(--pink-soft);cursor:pointer';
c.innerHTML='<video src="'+mp4+'" autoplay loop muted playsinline style="width:100%;height:92px;object-fit:cover;display:block"></video>';
c.onclick=async function(){var sh=document.querySelector('.sheet');if(sh)sh.remove();await pushMessage({kind:'gif',media_url:mp4,body:(it.title||'GIF').slice(0,80)});};
box.appendChild(c);
});
}catch(e){box.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:10px">'+tr('مفيش نتايج')+'</div>';}
}
function enhanceSheet(sh){
try{
if(!sh || sh.dataset && sh.dataset.enh==='1') return;
var body=sh.querySelector('.body');
if(!body) return;
sh.dataset.enh='1';
var bar=document.createElement('div');
bar.className='sheetgrab';
bar.innerHTML='<button type="button" data-sheetclose>✕ '+tr('رجوع')+'</button><div class="grab"><i></i></div><span style="width:52px"></span>';
body.insertBefore(bar, body.firstChild);
bar.querySelector('[data-sheetclose]').onclick=function(e){ e.stopPropagation(); try{ sh.remove(); }catch(e){} };
var startY=null, dy=0, dragging=false;
body.addEventListener('touchstart',function(e){
if(!e.touches || !e.touches.length) return;
if(body.scrollTop>0){ startY=null; return; }
startY=e.touches[0].clientY; dy=0; dragging=false;
},{passive:true});
body.addEventListener('touchmove',function(e){
if(startY===null || !e.touches || !e.touches.length) return;
dy=e.touches[0].clientY-startY;
if(dy>0){ dragging=true; body.style.transition='none'; body.style.transform='translateY('+dy+'px)'; }
},{passive:true});
body.addEventListener('touchend',function(){
if(startY===null) return;
body.style.transition='transform .18s ease';
if(dragging && dy>110){ body.style.transform='translateY(110%)'; setTimeout(function(){ try{ sh.remove(); }catch(e){} },180); }
else { body.style.transform=''; }
startY=null; dy=0; dragging=false;
});
body.addEventListener('touchcancel',function(){ body.style.transform=''; startY=null; dy=0; dragging=false; });
}catch(e){}
}
function watchSheets(){
try{
document.querySelectorAll('.sheet').forEach(enhanceSheet);
new MutationObserver(function(muts){
muts.forEach(function(m){
if(!m.addedNodes) return;
for(var i=0;i<m.addedNodes.length;i++){
var n=m.addedNodes[i];
if(n.nodeType===1){
if(n.classList && n.classList.contains('sheet')) enhanceSheet(n);
else if(n.querySelectorAll) n.querySelectorAll('.sheet').forEach(enhanceSheet);
}
}
});
}).observe(document.body,{childList:true,subtree:true});
}catch(e){}
}
function openOnceViewer(m){
var ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;background:#000;z-index:120;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px';
ov.innerHTML='<img src="'+esc(m.media_url)+'" style="max-width:94vw;max-height:76vh;border-radius:14px;object-fit:contain" alt=""><button style="border:0;background:rgba(255,255,255,.18);color:#fff;font-family:inherit;font-weight:900;font-size:14px;padding:11px 20px;border-radius:14px">'+tr('إغلاق')+'</button>';
document.body.appendChild(ov);
var closed=false;
function close(){ if(closed) return; closed=true; try{ ov.remove(); }catch(e){} markOnceOpened(m); }
ov.querySelector('button').onclick=close;
ov.onclick=function(e){ if(e.target===ov) close(); };
}
async function markOnceOpened(m){
var nowIso=new Date().toISOString();
m.once_opened_at=nowIso; m.media_url=null;
try{ await sb.rpc('open_once_message',{p_id:m.id}); }catch(e){}
try{ renderMessages(); }catch(e){}
}
function openAttach(){
var sh=el('div','sheet');
var tile=function(id,emo,label){return '<button data-a="'+id+'" style="display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:transparent;font-family:inherit;color:var(--ink)"><span style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;font-size:24px;background:var(--pink-soft)">'+emo+'</span><span style="font-size:12px;font-weight:800">'+tr(label)+'</span></button>';};
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('المرفقات')+'</h4><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;padding:4px 0 8px">'+
tile('photos','🖼','صور')+tile('camera','📸','كاميرا')+tile('once','👁','مرة واحدة')+tile('loc','📍','الموقع')+tile('contact','👤','جهة اتصال')+tile('doc','📄','مستند')+tile('wa','🟢','واتساب')+'</div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
sh.querySelectorAll('[data-a]').forEach(function(b){
b.onclick=function(){
var k=b.getAttribute('data-a');sh.remove();
if(k==='once'){ pendingOnce=true; $('#photoInput').click(); }
else if(k==='photos')$('#photoInput').click();
else if(k==='camera')$('#camInput').click();
else if(k==='doc')$('#fileInput').click();
else if(k==='loc'){var lb=$('#locBtn');if(lb)lb.click();}
else if(k==='contact')openContactPicker();
else if(k==='wa')openWaSheet();
};
});
}
function openWaSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('واتساب')+'</h4>'+
'<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">'+tr('اكتب الرسالة وهتفتح في واتساب، إنت اللي بتدوس إرسال')+'</div>'+
'<textarea id="waText" rows="3" placeholder="'+tr('اكتب الرسالة')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:transparent;color:var(--ink);resize:vertical"></textarea>'+
'<input id="waNum" inputmode="tel" placeholder="'+tr('رقم واتساب (اختياري)')+'" style="width:100%;margin-top:8px;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:transparent;color:var(--ink)">'+
'<button id="waGo" style="width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:900;font-size:16px;background:#25D366;color:#fff">'+tr('افتح واتساب')+'</button></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
$('#waGo').onclick=function(){
var t=($('#waText').value||'').trim();
if(!t)return toast(tr('اكتب الرسالة'));
var num=($('#waNum').value||'').replace(/[^0-9]/g,'');
var url='https://wa.me/'+(num||'')+'?text='+encodeURIComponent(t);
window.open(url,'_blank');
sh.remove();
};
setTimeout(function(){$('#waText').focus();},150);
}
function openContactPicker(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('جهة اتصال')+'</h4><div class="search" style="margin-bottom:8px"><span>🔎</span><input id="cpQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div><div id="cpRes" style="max-height:45vh;overflow:auto"></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var run=async function(){var q=$('#cpQ').value.trim();var box=$('#cpRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});
(r.data||[]).filter(function(p){return p.id!==me.id;}).forEach(function(p){
box.appendChild(ncRow(p,async function(){sh.remove();await pushMessage({kind:'contact',body:JSON.stringify({id:p.id,name:p.display_name,username:p.username,emoji:p.avatar_emoji,color:p.avatar_color})});}));
});};
var t;$('#cpQ').oninput=function(){clearTimeout(t);t=setTimeout(run,320);};
setTimeout(function(){$('#cpQ').focus();},150);
}
var STICKER_NAMES=['audio-1','audio-2','audio-3','audio-4','audio-5','audio-6','text-1','text-2','text-3','text-4','text-5','text-6','hop','tilt','spin','slide','wiggle','bounce'];
var STICKERS=STICKER_NAMES.map(function(n){return 'https://uzzxgotfvnhwltdgutzr.supabase.co/storage/v1/object/public/media/stickers/'+n+'.mp4';});
var GIPHY_KEY='';   // free beta key from developers.giphy.com - GIF tab shows only when set
function openStickers(){
var sh=el('div','sheet');
var tabs = GIPHY_KEY ? ('<div style="display:flex;gap:8px;margin-bottom:10px">'+
'<button id="stkTabOwn" style="flex:1;border:0;border-radius:12px;padding:9px;font-family:inherit;font-weight:900;background:var(--pink-soft);color:var(--pink)">'+tr('ملصقاتنا')+'</button>'+
'<button id="stkTabGif" style="flex:1;border:0;border-radius:12px;padding:9px;font-family:inherit;font-weight:900;background:transparent;color:var(--muted)">GIF</button></div>') : '';
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('الملصقات')+'</h4>'+tabs+
'<div id="stkOwn"><div id="stkGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-height:46vh;overflow:auto"></div></div>'+
'<div id="stkGif" style="display:none"><div class="search" style="margin:0 0 8px"><span>🔎</span><input id="gifQ" placeholder="'+tr('دور على GIF')+'"></div><div id="gifRes" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-height:40vh;overflow:auto"></div><div style="text-align:center;font-size:11px;color:var(--muted);margin-top:8px">Powered by GIPHY</div></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
if(GIPHY_KEY){
$('#stkTabOwn').onclick=function(){$('#stkOwn').style.display='';$('#stkGif').style.display='none';$('#stkTabOwn').style.background='var(--pink-soft)';$('#stkTabOwn').style.color='var(--pink)';$('#stkTabGif').style.background='transparent';$('#stkTabGif').style.color='var(--muted)';};
$('#stkTabGif').onclick=function(){$('#stkOwn').style.display='none';$('#stkGif').style.display='';$('#stkTabGif').style.background='var(--pink-soft)';$('#stkTabGif').style.color='var(--pink)';$('#stkTabOwn').style.background='transparent';$('#stkTabOwn').style.color='var(--muted)';$('#gifQ').focus();};
var gt;$('#gifQ').oninput=function(){clearTimeout(gt);gt=setTimeout(gifSearch,420);};
$('#gifQ').onkeydown=function(e){if(e.key==='Enter'){clearTimeout(gt);gifSearch();}};
}
var mineBox=document.createElement('div');
mineBox.id='myStk';
mineBox.style.cssText='margin-bottom:10px';
var head=document.createElement('div');
head.style.cssText='display:flex;align-items:center;justify-content:space-between;margin-bottom:6px';
head.innerHTML='<span style="font-size:12.5px;font-weight:900;color:var(--muted)">'+tr('استيكراتي')+'</span>';
async function uploadStickerBlob(blob,kind,ext){
toast(tr('بنحفظ الاستيكر...'),1800);
var obj=me.id+'/stk_'+crypto.randomUUID()+'.'+ext;
var up=await sb.storage.from('status_media').upload(obj,blob,{contentType:blob.type||'application/octet-stream'});
if(up.error)throw up.error;
var ins=await sb.from('user_stickers').insert({user_id:me.id,url:'status_media/'+obj,kind:kind});
if(ins.error)throw ins.error;
try{sh.remove();}catch(e){}
openStickers();
}
async function recordClip(video,start,dur,muted){
var vw=video.videoWidth||480, vh=video.videoHeight||480;
var w=Math.min(vw,512), h=Math.max(1,Math.round(w*vh/vw));
var cv=document.createElement('canvas'); cv.width=w; cv.height=h;
var ctx=cv.getContext('2d');
var stream=cv.captureStream(25);
if(!muted){try{var vs=video.captureStream();vs.getAudioTracks().forEach(function(t){stream.addTrack(t);});}catch(e){}}
var mime='video/webm;codecs=vp9';
if(!window.MediaRecorder)throw new Error('no recorder');
if(!MediaRecorder.isTypeSupported(mime))mime='video/webm';
var rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:1400000});
var chunks=[]; rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
var stopped=new Promise(function(res){rec.onstop=res;});
video.muted=true;
await new Promise(function(res){
if(Math.abs(video.currentTime-start)<0.06)return res();
video.onseeked=function(){video.onseeked=null;res();};
video.currentTime=start;
});
rec.start();
try{await video.play();}catch(e){}
var t0=performance.now();
var drawing=true;
(function draw(){ if(!drawing)return; try{ctx.drawImage(video,0,0,w,h);}catch(e){} requestAnimationFrame(draw); })();
await new Promise(function(res){
(function tick(){ if(performance.now()-t0>=dur*1000||video.ended){return res();} requestAnimationFrame(tick); })();
});
drawing=false; try{video.pause();}catch(e){}
rec.stop(); await stopped;
return new Blob(chunks,{type:'video/webm'});
}
function createStickerFlow(f){
var isVid=(f.type||'').indexOf('video/')===0;
var src=URL.createObjectURL(f);
var wrap=document.createElement('div');
wrap.style.cssText='position:fixed;inset:0;z-index:99998;background:#0b0b0d;color:#fff;display:flex;flex-direction:column;font-family:inherit';
var head=document.createElement('div');
head.style.cssText='display:flex;align-items:center;gap:10px;padding:14px 14px 8px';
head.innerHTML='<button id="skCancel" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:17px">&#10005;</button>'
+'<div style="flex:1;text-align:center"><div style="font-weight:900;font-size:15px">'+tr('قص')+'</div>'
+'<div style="font-size:11.5px;color:#b9b9c0;margin-top:2px">'+tr('من ١ لـ ٥ ثواني')+'</div></div>'
+'<button id="skNext" style="border:0;border-radius:20px;padding:9px 16px;background:#fff;color:#111;font-family:inherit;font-weight:900;font-size:13.5px">'+tr('التالي')+'</button>';
wrap.appendChild(head);
var stage=document.createElement('div');
stage.style.cssText='flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;min-height:0';
wrap.appendChild(stage);
document.body.appendChild(wrap);
function close(){ try{URL.revokeObjectURL(src);}catch(e){} wrap.remove(); }
if(!isVid){
if(f.size>2*1024*1024){toast(tr('الصورة كبيرة'));close();return;}
var img=document.createElement('img');
img.src=src; img.style.cssText='max-width:86%;max-height:80%;border-radius:16px;object-fit:contain';
stage.appendChild(img);
head.querySelector('#skNext').textContent=tr('حفظ');
head.querySelector('#skNext').onclick=async function(){
try{await uploadStickerBlob(f,'image',(f.type.indexOf('png')>=0)?'png':'jpg');close();}
catch(e){toast('مش اترفع: '+(e.message||''));}
};
head.querySelector('#skCancel').onclick=close;
return;
}
if(f.size>60*1024*1024){toast(tr('الفيديو كبير'));close();return;}
var video=document.createElement('video');
video.src=src; video.playsInline=true; video.preload='auto';
video.style.cssText='max-width:100%;max-height:100%;object-fit:contain';
stage.appendChild(video);
var muteBtn=document.createElement('button');
muteBtn.style.cssText='position:absolute;bottom:14px;left:14px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:17px;z-index:3';
var muted=false;
function paintMute(){muteBtn.textContent=muted?'\u{1F507}':'\u{1F50A}';}
paintMute();
muteBtn.onclick=function(ev){ev.stopPropagation();muted=!muted;paintMute();};
stage.appendChild(muteBtn);
var stripWrap=document.createElement('div');
stripWrap.style.cssText='position:relative;margin:0 14px 14px;height:56px;border-radius:8px;overflow:hidden;background:#1b1b20;flex:0 0 auto';
var strip=document.createElement('div');
strip.style.cssText='position:absolute;inset:0;display:flex';
stripWrap.appendChild(strip);
var sel=document.createElement('div');
sel.style.cssText='position:absolute;top:0;bottom:0;border:3px solid #F5C242;border-radius:8px;box-sizing:border-box;pointer-events:none';
var hl=document.createElement('div'), hr=document.createElement('div');
[hl,hr].forEach(function(hd){
hd.style.cssText='position:absolute;top:50%;transform:translateY(-50%);width:14px;height:26px;background:#F5C242;border-radius:3px;pointer-events:auto;cursor:ew-resize';
});
hl.style.left='-2px'; hr.style.right='-2px';
sel.appendChild(hl); sel.appendChild(hr);
stripWrap.appendChild(sel);
wrap.appendChild(stripWrap);
var total=0, start=0, dur=1;
function layout(){
var W=stripWrap.clientWidth||280;
var w=Math.max(12,(dur/Math.max(total,0.1))*W);
sel.style.width=w+'px';
sel.style.left=Math.max(0,Math.min(W-w,(start/Math.max(total,0.1))*W))+'px';
try{video.currentTime=start;}catch(e){}
}
video.onloadedmetadata=async function(){
total=video.duration||5;
if(!isFinite(total)||total<=0)total=5;
dur=Math.min(5,Math.max(1,total));
start=0;
layout();
var N=8;
for(var i=0;i<N;i++){
var t=Math.min(total-0.05,(i/(N-1))*total);
await new Promise(function(res){
var done=false;
video.onseeked=function(){if(done)return;done=true;video.onseeked=null;res();};
setTimeout(function(){if(!done){done=true;res();}},700);
try{video.currentTime=t;}catch(e){res();}
});
var c=document.createElement('canvas'); c.width=44; c.height=56;
try{c.getContext('2d').drawImage(video,0,0,44,56);}catch(e){}
var im=new Image(); im.src=c.toDataURL('image/jpeg',0.6);
im.style.cssText='width:'+(100/N)+'%;height:100%;object-fit:cover;flex:0 0 auto;opacity:.9';
strip.appendChild(im);
}
try{video.currentTime=0;}catch(e){}
};
var drag=null;
function bindDrag(hd,mode){
hd.addEventListener('pointerdown',function(ev){
ev.preventDefault(); ev.stopPropagation();
var W=stripWrap.clientWidth||280;
drag={mode:mode,x0:ev.clientX,s0:start,d0:dur,W:W};
hd.setPointerCapture&&hd.setPointerCapture(ev.pointerId);
});
}
bindDrag(hl,'start'); bindDrag(hr,'end');
sel.addEventListener('pointerdown',function(ev){
if(ev.target===hl||ev.target===hr)return;
var W=stripWrap.clientWidth||280;
drag={mode:'move',x0:ev.clientX,s0:start,d0:dur,W:W};
});
window.addEventListener('pointermove',function(ev){
if(!drag)return;
var dt=((ev.clientX-drag.x0)/drag.W)*total;
if(drag.mode==='start'){
var ns=Math.max(0,Math.min(drag.s0+dt,total-1));
var ne=Math.min(total,drag.s0+drag.d0);
if(ne-ns>5){ns=ne-5;}
start=ns; dur=Math.max(1,Math.min(5,ne-ns));
}else if(drag.mode==='end'){
var ne2=Math.min(total,Math.max(drag.s0+drag.d0+dt,drag.s0+1));
dur=Math.max(1,Math.min(5,ne2-drag.s0));
}else{
start=Math.max(0,Math.min(drag.s0+dt,total-dur));
}
layout();
});
window.addEventListener('pointerup',function(){drag=null;});
head.querySelector('#skCancel').onclick=close;
head.querySelector('#skNext').onclick=async function(){
var btn=head.querySelector('#skNext');
if(btn.dataset.busy)return;
btn.dataset.busy='1'; btn.textContent=tr('بنجهز...');
try{
var blob=await recordClip(video,start,dur,muted);
if(!blob||!blob.size)throw new Error('empty');
stage.innerHTML='';
var pv=document.createElement('video');
pv.src=URL.createObjectURL(blob); pv.autoplay=true; pv.loop=true; pv.muted=true; pv.playsInline=true;
pv.style.cssText='max-width:86%;max-height:80%;border-radius:16px;object-fit:contain';
stage.appendChild(pv);
btn.textContent=tr('حفظ');
btn.dataset.busy='';
btn.onclick=async function(){
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنجهز...');
try{await uploadStickerBlob(blob,'video','webm');close();}
catch(e){toast('مش اترفع: '+(e.message||''));btn.dataset.busy='';btn.textContent=tr('حفظ');}
};
}catch(e){
btn.dataset.busy=''; btn.textContent=tr('التالي');
toast('مش عرفنا نقص الفيديو، جرّب تاني');
}
};
}
var addBtn=document.createElement('button');
addBtn.textContent='+ '+tr('ضيف استيكر');
addBtn.style.cssText='border:0;border-radius:12px;padding:7px 12px;font-family:inherit;font-weight:900;font-size:12.5px;background:var(--pink-soft);color:var(--pink)';
var inp=document.createElement('input');
inp.type='file'; inp.accept='image/*,video/mp4,video/webm'; inp.style.display='none';
addBtn.onclick=function(){inp.click();};
inp.onchange=async function(){
var f=inp.files[0]; if(!f)return; inp.value='';
createStickerFlow(f);
};
head.appendChild(addBtn);
mineBox.appendChild(head);
var myGrid=document.createElement('div');
myGrid.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:8px';
mineBox.appendChild(myGrid);
mineBox.appendChild(inp);
sh.querySelector('.body').insertBefore(mineBox, sh.querySelector('.body').firstChild.nextSibling);
(async function(){
try{
var r=await sb.from('user_stickers').select('id,url,kind').eq('user_id',me.id).order('created_at',{ascending:false}).limit(40);
var rows=r.data||[];
for(var ri=0;ri<rows.length;ri++){
var rowS=rows[ri];
if(rowS.url.indexOf('status_media/')===0){
try{var sg=await sb.storage.from('status_media').createSignedUrl(rowS.url.slice(13),3600); if(sg.data&&sg.data.signedUrl) rowS.play=sg.data.signedUrl;}catch(e){}
} else { rowS.play=rowS.url; }
}
rows.forEach(function(row){
var cell=document.createElement('div');
cell.style.cssText='position:relative;border-radius:14px;overflow:hidden;background:var(--pink-soft);cursor:pointer;height:64px';
var inner = row.kind==='video'
? '<video src="'+(row.play||'')+'" autoplay loop muted playsinline style="width:100%;height:64px;object-fit:cover;display:block"></video>'
const SUPABASE_URL = 'https://uzzxgotfvnhwltdgutzr.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV6enhnb3Rmdm5od2x0ZGd1dHpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0Nzg5NzYsImV4cCI6MjExNDA1NDk3Nn0.mqWkENc1GV1xVq7MjBrH_yhQ-lUkL4U1JlKsRP0VfLo';
const EMAIL_DOMAIN = 'elaf.chat';
let sb=null, me=null, myProfile=null;
const MASCOT_SRC='data:image/webp;base64,UklGRggRAABXRUJQVlA4WAoAAAAQAAAAdwAAfQAAQUxQSEIGAAABoIVt2xlJ+pJyV3fatnts2/ZcWu+Obdu2bdu2bbN2rKp2oTv5Dqp3N/nzrc4iYgLg/0WNFwfc3xFXrlOVaq0i3DjNH/D834Fu4MvHr4/nd9PW6Nqwcc1q9bsNqBxopA+q3Edc5OXG1bv2/t2rF28yPy2dNbZBfl/B20yYMX+z2/jtO8jTe4IT3cU0h/PDlU1r1i5q40OTPiS5/fFHTse66LyEntY8/qT0dnZ5Iz3GCsP2XP6AiC/qgzGxQGh405n3xL+CmHOnXwQ1Qtf7dnSXNgZD5Orbe/e+zUVZUzfX8iJF086CeYsLopK7vUAFxadTCxDCVbyGf2w5dPmbqASi42QbXyq82552/QkmLQM8SeAKznyDrJ+obVKfxq/NCQcyn35zUjkPlRlCf3uKqnTdG+inKoMpcTu6MizP01ysIX78iVcRp9c0vHZ6Yod6zefcEZnDLYFqAo/23WOMHgkdtz6XmBP3FefVo+H5QAGix5/4nCshe8+2dQhVi8ELACBgcjaq1TrJSx3BvScXBE1Kg52OG4seqQNf1lYDxxU+6Rqn40vWab+nVeJ+lYizzeyZmtf3n5XekwedZ2KdoLavVYLHotkL2Xm8ybYPDQEAjMaEQ6jWp60EQcuYvufrm9ZPjd0AfrKpJufh/MZGxiB0lRMzljQpKQBwo3JVg2hpCO68jh2o9xqlrM/3umkhYqukosyJfm7h4exof/6E7jdrVFhqQzV/Hixw2gKtQpkRfrku5WE/d8OF6n45uceQRS15RjSG+k+RTpfDubewjhGu8Bo7IYj4ZsvQQjwTgQvsSO23nloW+HYfkdycbQksRB9EgrOGGpTjf7NShFeLK2eaiyTbh2gVM86USMINgmJci3c0rROAUwjC9pHkGG0y8ErpR9opSh1axA8Ub2elyHm8iVYZDjRhU7MoQtv0MiZF9OX7bXkvkSTabg2JVsC/1Wk70p25PkEubdkVbySkPLO3RqaKp0UkfolJHr+VuUh89mCtPLEXkfr7lUHeyJPUScv9ZTIN/0wcLjDLBKFTM2mz99XIZR6WTtv9ciB3qUtI+qcBHnIJcxy0nUgBuUveQ9pfdfaSSdMlnTh8MzFcHp+VEnX4po48ofuRfEsteYL30rcpWh7ztBzisj5MD5YHSl8i7cuWbk3KmmXS/PZMIuxYEQ7k5sDU6KJI1rcBQRrZfKPNIfMdVL0eF24yyuZZfsDqpyJRd78zA8fLBmF7kF7x1Y1MxBdtdaBI1BmCPvWpfARxewAoG32OoLeNoMGpL7M8FPIa/1kiJ2uILqjzuLKcQhD04+w9NlpcZwfGmxIDQHk+ouMLSuw3JjaonwRM+g256SBEOlFLH5jPwEYtC1Kau6uKidMAmzV/JwXTbkwqwTESODvDTcqRaEDMOVuTZwOipn9AxMtTz+cSgdLxLi0LCyxA6BrEjIHhk+1UoCv18+YiTPhPOnR9eY2BDyQyENEytrA3r5y5XKGiSaUuI60Zx1oGGRQDngOI3SPR4loRbw42KOYesokY228Agi8TjX5HRPHlxW9UuDYXjogzMVHxpoR4pkGFk1Rg1rkjc4KY0Lf7hM9bge8OMhDxWTUmIHzWxpaeEHkIUXx8x06Da5KeCc7XjwMo+wilWy2rX6ABzxdkIu+4UUsm19SaVxGRtbq4v483zwZnNBuAb/qACMy+snPFoEA28ix0Bil9UJIZruhaByl3izJjmOpCUtf5MuOxFEm1tuOYMUzPJWVfLLDb7A0h4tXaHEOBayU6HjTVAMPcYCcd5woAyzE7JSqy7x+uzFLglFSk8suYSgJD+t42JNMxzggMF7uEhB6IZMhzupOSN3UZKnoTKXUO4pnh2tlIwTU+zPiulGh52ZxnpfhtpFU6ksxKg0/EoH1eBCNtrdRg6pxwJoxTcsnBzOn+LCScQoLfNmGhwjOKsrqwkHKeohfVWYg7SdHpeBYqPiPIMczIgDAynR7xeAFgsIUF6T1Xg2NAWIR0Wk9cTpckybazCg8MRp8i5FaNwr0XLFzUOwaYLHuPkK/DvXiTh0kLTHrPzCIELU2B3UrPkdTNEew0/0pGzkuLhNY+Olb4julk3P+x+xvEk7GseC6QyFjrLcx24dsGrARtRzLX+UO1x/i2oWxWUDggoAoAADAxAJ0BKngAfgA+vUygSqckIyGx94uw4BeJYgDPXHdVIK++oHp3B/O2vEr/qvbj3s+SgJ+hmj15cfLXUCep2iMEAsk0CPGB0e6hzBIVRyxoPnzMepomGimDc6i2US7lIjv6Zw+XVR5hWnemmF2UHN9UMZaAJ8qn+DtrUWzAEIxzcow9crdhOIz+f84gO9dN4Rjgk+PCbVXzlxXSmVBtIO5fv88v0JThk4o0BZfE2OJf2q3Gw+PJn9Ck5xJ2U3OhTxmJZd+SFIN1GAVNdNdyDTlGlQrYASMROxdz9XSzuyj8Vzk1GIAEI2Q7tDIzXUiRXTlFc6DK0siNm2YY6MfoVARhsdMpZUfBD4f2yZRRJG91xc7oDks3fE3cCtiQbgssdXpkaFwheIyZcWlc3kaiv4r3rDpVNfxCWNID0pG/ue2bKBn6ShJvyTkC4Dbkt1lNP4lVeg59NvVuOg7jN/Yyps9PO019TiU+IuDooJLC4f8FnYaFvH5vW/TUSNZ3nxEfzi7gE4By/xTzYmInjOyjfuZPcAD+/PhJujEn4qrYGHejI0/RjmcRT6FcGcRPujo589mv228idEDUdahBzRl/hqpegMWy78sk1st4Y/ZHFYO25xYleasoV+xgaKiH4DDE8fOoZFrYo+9Bhbfl9osWrsci0KKRvAu52jLKBRD4I49MMrnRzcd1j/vkGeQhujeq4wYsctYVtqa8NK8cD1HxmXVKUW6INrXsF38H5+kdAQBaeAuq5zSOctNoD3WpoZVM+gpuwjXfR/kgBbAZSD7m5hpGmYHqYpbbxTtqixjlZMuxiyAfq8oh24/x6JVsXbkI/iZh7A1AnZX1kf2vdiH6Lxb8mv/RO0CPIW5c/rJKW8O7T0X7v+LU2H5M1ld82kdiIRtIWcveyA8VO8NgTukfPxUjwwjxp4UnpjzgpZZYlVAgnxxLhZ9/acis+UlOo0DB8VL/CioMfzdEDZBmMo+1vyuWH8RFrGq9fhdI3wtKZUUlhLyLWT73m7bEjv2qBSwaTZBIwCZCiXOztCfWygltp/7mRDt0iRIC8+SfceTMaBZDJsvLz7MYk+MYvbKJyRtUqMLoBiRTkflrsJe6VwMLoVa2MAYFm+ftEmeGBf0vToC+dqAlck6TRBPWikMbQDvZANUJ2iHV0iViwT8/jcwEbxcpenZmDpRv3Wa+aU8Z6s6PMlWecp/QC6BBxWtLPj+im9s3jihdJkP3U4Vxa8Yvzv0qH1FNL/nt+wb6U+BLN3uhy67xGQp4ji8hBoS/bRxOck9wiNLpHsTFk0oWCQhI6vRat2yVYe8paAZwIIGs+jIAwrmoxQomlw2eAi0mwILcr+EdRlLh8NHhDtVCSVs6HZu9MANVb5CrKgWy+JChGrvj2Ca+PwRG5h0e5Y83Auk+DUCyhmoSxkMd0V5eZ+HI46FJ90z0x2p+Rx8Bn8NGlReuXlo2qHdmDAFn7FA00keWQOfp+MqTmOtbj9s3MwdPiu8XYpxUrI72xDWpRiNE4FzLGnzcQ+5f7IsQ5qcJ5VPLmLPXN721hFjsgcKJzjNUy8jVCPAmCG37aKjL9EBnlgOqwzH31sZw/7GIzl+29VV5CynL4xSkkDOSe0pEDEtyoZ99r9JJprfjGPHKxhJ2ifc2FPS5HbUuJ7xM+14sXp87/Vbn3+EegTUZxSV5A1IPC5tRyrAgTypNe7aKEkZD4+LzSrRUvQ+jRA1N/2Epi9HX3qMpxvescaVj9GyzAmPnkesx+2t1ILrYQ9x5rkoJ3dgv6c7xq6LIX7L6dq3bXbMTx2vmMohMH1niORrLZo6m0KjMpZWiBFYHodAX8HQ5/ig0qbzuMEcqLk64b5xfqPB6jXVX2F7m0q8vkwnAQmtdXzDt/IovpdwkYFsusfW0eXHuRyfysNkW7Oi+lCaCHavvL34ReoU2b9A7u643a1aYdlK06jJhTuK1sYjUvlSyk9DAp5hN8pVlyaAXsOAfjqrAOjiF2uQJw7H/jdwePu0oEjsTPWPG1GdPzBd/w9yO0FUcUJCwYg4qBrVw0bJa82w6X1xyubWUzMfCI2OsxKDGuLzu+/fvHvf1gXZXyty7Z9Bxyh2pMdHxLa7HvdBPWEq0cfu3OuWD8N5XXFHJGco/bhNLEYgCvNaKF/cCfuOFdPpTmJnYl2eBMNyroPZb2zt5FTWRJjEuWBNjkVDNsQW1XakjpiMQXvUIe7r3bsJnZk18knPtLKhXt0qJhDa18TKjeMXn47SdRjm8MjncmQr+ybObDEgzslled1MfK1kfVrwaMeolsFlxD+ElniM5qfpMGa/3T0VirtCEB4ksX5etHV85jj9K4gd++ljUwlzynzic0aetQLaBUa56fKMwEgrHOeq5Ew89LeVl3Df8YykTcewoohUbAhzOm04pocp23nbhDx4ff9kUw3yS+sRgFC80dpNP9/xnXwCTgHnL9VARLHJyvsi8UM+5nms0XXvlRS8SqFjkTctg38pluvnWZbYq06og2nnd1jzTh/KrepshbgusbxrH0LT8tU1/sNbKszlRZEX8XbrSF0ds8WhW340JPzYu8ehfD1lefGwRdfsj9tKoHhYki1kimM7eCwPNAgOjnxm5n9AHqmyfe9JrD26t+VknSJNVHE72+iv+kr5h7iBobZuWoXfC1/FudFX5XxknEpCPAjIWV6kH+Dg+hqO7jRo1ko2sIz5M8YrJs7wnQ5HiVXZyhhR9DlVRUWiaM2U4dEVzdekskxdKPXWu0m4k3Jd4pcmaLSg5wejZ50cwlGtePh8WSP6AYNg2nnpJM2j92e1leuYr5XBlOahYuJfJRLItoMzSQVOKcDbSZwuoQfEQGWs9tpVgJgfw568EDBgMOYsZCtOxeCOoU5dtlw/yelIhWYf3RBnDVu8M+yXbSbgqFhy647k05+P9wVj61Id6cqdOI5yJSWJe9HQ4NjmxHLtmp2o2bWzkZFxyXgN+lymX7tzb6lygD6Lp990Gf2YTFJv8fi5gcjH1Mxx2JIR13JW/JoSnoMwszAQyDgfY2aEywuM7Nj6zGRwvgXW7DQNN6g7yfA+w5PqJgtAA8MsD4QhhzJEb+E5xRn1jRpAWQzMUcxgS5EJe4l2DEzilx5NQ7G/k+kz/x7xAR4Kxf6y10Dtxv88ByGdoulwflccV7GpcgsK+OMahdAkSNqKLVO7WjqXYqnrOsvobbUJUMZHiuDW0H5fusa4pJnH3cAIrfhiOeMSb5nvja3fvGp2XKCm1DitWml3MDmwwRqC5oHpw86W67I0FgUGOhKX0JK1uas1+uL2K0lcxlxYtMEBuaNkGDf9P5ulkMBEpcY+7sDhYVSBcgQtZa3fsFwkTpJSH1lZMuQTPznP7LA1411vgO0G30N9v3KZM/gRSpj6SZ8qdmIrkNLF+mHRFac0iKI1WQ31Y/XCztRG+lBkL09q///EvZEHlaUyuKbPwgDI8lXN9a4ewl/S1qukUcPzk4DouHb02vHWsn44yHuCs/1ld6Jwkhx50larAfInYKlL7mM3WA0qmr74s4bANQwEtzEYhX1o+POhskwNprz2VoSeXWTu+B2X3jXX6fqWeUUlsto3MvGoSclZz18X+rpee8JAgD/CFQqMQlPh2355rJhDCAAAA';
function paintMascots(){try{document.querySelectorAll('img[data-mascot]').forEach(function(i){if(!i.src||i.src.indexOf('data:')!==0)i.src=MASCOT_SRC;});}catch(e){}}
document.addEventListener('DOMContentLoaded',paintMascots);
setTimeout(paintMascots,300);setTimeout(paintMascots,1500);
const profiles = new Map();
let chats=[], current=null, msgs=[], rx=new Map(), peerReadAt=null;
let dbChannel=null, typingChannel=null, typingTimer=null, typingStop=null;
let recorder=null, recChunks=[], recStartAt=0, audioEl=null;
const DEVICE_ID = localStorage.getItem('elaf_device') || (()=>{const d='web-'+Math.random().toString(36).slice(2,10);localStorage.setItem('elaf_device',d);return d;})();
const $ = (s)=>document.querySelector(s);
const el = (t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const esc = (s)=>(s==null?'':String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const EMOJIS=['🙂','😎','🦋','🌸','⭐','🐼','🍓','🚀','💙','🎈'];
const COLORS=['#EC1B6E','#0090F0','#8018C8','#4CB41A','#F0A000','#E00050'];
const RX_SET=['❤️','😂','👍','😮','😢'];
function toast(t,ms=3200){try{if(window.elafT)t=window.elafT(t);}catch(e){}const n=el('div','toast',esc(t));$('#toast').appendChild(n);setTimeout(()=>n.remove(),ms);}
function uiLoc(){return (document.documentElement.lang==='en')?'en-GB':'ar-EG';}
function timeShort(iso){const d=new Date(iso),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString(uiLoc(),{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString(uiLoc(),{day:'numeric',month:'short'});}
function clockOf(iso){return new Date(iso).toLocaleTimeString(uiLoc(),{hour:'2-digit',minute:'2-digit'});}
function dayLabel(iso){const d=new Date(iso),n=new Date(),y=new Date(n.getTime()-864e5);if(d.toDateString()===n.toDateString())return'النهاردة';if(d.toDateString()===y.toDateString())return'امبارح';return d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});}
function isPhoto(p){return !!(p&&/^https?:\/\//.test(p.avatar_emoji||''));}
function avaHTML(p,cls='av'){if(!p)return `<div class="${cls}" style="background:#B9B9C7">🙂</div>`;if(isPhoto(p))return `<div class="${cls}" style="background-image:url('${esc(p.avatar_emoji)}');background-size:cover;background-position:center"></div>`;return `<div class="${cls}" style="background:${esc(p.avatar_color||'#EC1B6E')}">${esc(p.avatar_emoji||'🙂')}</div>`;}
async function loadLib(){const urls=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm','https://esm.sh/@supabase/supabase-js@2','https://unpkg.com/@supabase/supabase-js@2/+esm'];for(const u of urls){try{const m=await import(u);if(m&&m.createClient)return m;}catch(e){console.warn('cdn fail',u,e);}}throw new Error('تعذر تحميل مكتبة الشات. اتأكد من النت وجرب تاني.');}
async function init(){try{const lib=await loadLib();sb=lib.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true}});}catch(e){$('#authErr').textContent=e.message;return;}const{data}=await sb.auth.getSession();if(data&&data.session){const uid=data.session.user.id;let st=null;try{st=JSON.parse(localStorage.getItem("elaf_bio_"+uid)||"null");}catch(e){}if(st&&st.id){showLock(uid);}else{await boot();}}else showAuth();sb.auth.onAuthStateChange((ev)=>{if(ev==='SIGNED_OUT'){me=null;myProfile=null;showAuth();}});}
function showAuth(){try{$('#app').classList.add('auth');}catch(e){}$('#authScreen').classList.remove('hidden');$('#mainScreen').classList.add('hidden');$('#chatScreen').classList.add('hidden');}
async function boot(){const{data:{user}}=await sb.auth.getUser();if(!user)return showAuth();if(await mfaRequired()){var _ok=await askMfaCode();if(!_ok){try{await sb.auth.signOut();}catch(e){}return showAuth();}}me=user;try{document.getElementById('app').classList.remove('auth');document.getElementById('app').classList.add('nochat');}catch(e){}try{loadBlocks();}catch(e){}try{loadFriends();}catch(e){}try{loadRequests();}catch(e){}const{data:prof}=await sb.from('profiles').select('*').eq('id',user.id).maybeSingle();myProfile=prof||{id:user.id,username:(user.email||'').split('@')[0],display_name:(user.email||'').split('@')[0],avatar_emoji:'🙂',avatar_color:'#EC1B6E'};profiles.set(myProfile.id,myProfile);$('#authScreen').classList.add('hidden');$('#mainScreen').classList.remove('hidden');$('#chatScreen').classList.add('hidden');$('#meAv').style.background=myProfile.avatar_color;if(isPhoto(myProfile)){$('#meAv').textContent='';$('#meAv').style.backgroundImage="url('"+myProfile.avatar_emoji+"')";$('#meAv').style.backgroundSize='cover';$('#meAv').style.backgroundPosition='center';}else{$('#meAv').textContent=myProfile.avatar_emoji;}$('#meName').textContent=myProfile.display_name;$('#meUser').textContent='@'+myProfile.username;await loadChats();subscribeAll();try{sb.rpc('touch_seen');loadActive();setInterval(function(){try{sb.rpc('touch_seen');}catch(e){}try{loadActive();}catch(e){}},60000);}catch(e){}if('Notification'in window&&Notification.permission==='default'){try{Notification.requestPermission();}catch(e){}}try{joinCallChannel();}catch(e){}try{updateBioBtn();}catch(e){}try{adminGate();}catch(e){}setTimeout(callDeepLink,400);}
function callDeepLink(){
try{
const q=new URLSearchParams(location.search);
const conv=q.get('callconv'); if(!conv) return;
const c=chats.find(x=>x.conversation_id===conv);
if(c) openChat(c);
history.replaceState(null,'',location.pathname);
}catch(e){}
}
try{
if(navigator.serviceWorker){
navigator.serviceWorker.addEventListener('message',(e)=>{
const d=e.data||{};
if(d.type==='open-call'&&d.conv){
const c=chats.find(x=>x.conversation_id===d.conv);
if(c)openChat(c);
}
});
}
}catch(e){}
let mode='in',pickEmoji=EMOJIS[0],pickColor=COLORS[0];
function renderAvatars(){const box=$('#avaPick');box.innerHTML='';EMOJIS.forEach((e,i)=>{const b=el('button',e===pickEmoji?'on':'',e);b.onclick=()=>{pickEmoji=e;pickColor=COLORS[i%COLORS.length];renderAvatars();};box.appendChild(b);});}
$('#segIn').onclick=()=>setMode('in');
$('#segUp').onclick=()=>setMode('up');
function setMode(m){mode=m;$('#segIn').classList.toggle('on',m==='in');$('#segUp').classList.toggle('on',m==='up');$('#nameField').style.display=m==='up'?'':'none';$('#avaField').style.display=m==='up'?'':'none';$('#authBtn').textContent=m==='up'?'اعمل حسابي':'دخول';$('#authErr').textContent='';$('#authHint').textContent=m==='up'?'اسم المستخدم هو اللي الناس هتلاقيك بيه.':'أول مرة؟ اضغط «حساب جديد».';}
var _fb=$('#forgotBtn'); if(_fb) _fb.onclick=openForgotSheet;
$('#authBtn').onclick=async()=>{const rawUser=($('#fUser').value||'').trim();const user=rawUser.toLowerCase().replace(/\s+/g,'_').replace(/[^a-z0-9_.]/g,'');if(user!==rawUser){$('#fUser').value=user;toast('ظبطنا اسم المستخدم: '+user,3500);}const pass=$('#fPass').value||'';const pwOk=(p)=>p.length>=6?p:p+'_elaf_min6';const name=($('#fName').value||'').trim();const err=$('#authErr');err.textContent='';if(!/^[a-z0-9_.]{3,20}$/.test(user))return err.textContent='اسم المستخدم لازم 3–20 حرف إنجليزي أو أرقام أو _ . والمسافة بتتحول لـ _';if(pass.length<3)return err.textContent='كلمة السر 3 حروف على الأقل، حروف وأرقام عادي.';$('#authBtn').disabled=true;try{if(mode==='up'){const{data:taken}=await sb.rpc('username_taken',{u:user});if(taken){err.textContent='الاسم ده متاخد، جرّب اسم تاني.';return;}const{data,error}=await sb.auth.signUp({email:user+'@'+EMAIL_DOMAIN,password:pwOk(pass),options:{data:{username:user,display_name:name||user,avatar_emoji:pickEmoji,avatar_color:pickColor}}});if(error)throw error;if(!data.session){err.textContent='الحساب اتعمل. جرّب تدخل.';setMode('in');return;}}else{let{error}=await sb.auth.signInWithPassword({email:user+'@'+EMAIL_DOMAIN,password:pass});if(error&&pass.length<6){const r2=await sb.auth.signInWithPassword({email:user+'@'+EMAIL_DOMAIN,password:pwOk(pass)});error=r2.error;}if(error)throw error;}await boot();}catch(e){const m=(e&&e.message)||'حصلت مشكلة';err.textContent=/Invalid login/i.test(m)?'الاسم أو كلمة السر غلط.':m;}finally{$('#authBtn').disabled=false;}};
renderAvatars();
document.querySelectorAll('.bottomnav button').forEach(b=>{b.onclick=()=>{document.querySelectorAll('.bottomnav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const t=b.dataset.tab;['chats','people','calls','statuses','me'].forEach(k=>$('#tab'+k[0].toUpperCase()+k.slice(1)).classList.toggle('hidden',k!==t));if(t==='calls')renderCalls();if(t==='statuses')loadStatuses();if(t==='people')setTimeout(()=>$('#searchPeople').focus(),60);};});
$('#newChatBtn').onclick=()=>openNewChat();
$('#newCallBtn')&&($('#newCallBtn').onclick=()=>openCallPicker());
$('#stPost')&&($('#stPost').onclick=postStatus);
$('#stPhotoBtn')&&($('#stPhotoBtn').onclick=()=>$('#stPhotoInput').click());
$('#stPhotoInput')&&($('#stPhotoInput').onchange=(e)=>{stPickPhoto(e.target.files[0]);});
$('#stVideoBtn')&&($('#stVideoBtn').onclick=()=>$('#stVideoInput').click());
$('#stVideoInput')&&($('#stVideoInput').onchange=(e)=>{stPickVideo(e.target.files[0]);});
$('#stPreviewX')&&($('#stPreviewX').onclick=()=>stClearPhoto(true));
document.querySelectorAll('.st-emoji').forEach(b=>{b.onclick=()=>{stEmoji=b.getAttribute('data-e');document.querySelectorAll('.st-emoji').forEach(x=>{x.style.background=x===b?'var(--pink-soft)':'#F2F2F7';});};});
$('#stCamBtn')&&($('#stCamBtn').onclick=()=>{ const c=$('#stComposer'); if(c) c.classList.remove('hidden'); const i=$('#stPhotoInput'); if(i) i.click(); });
$('#stPenBtn')&&($('#stPenBtn').onclick=()=>{ const c=$('#stComposer'); if(c) c.classList.remove('hidden'); setTimeout(()=>{ const t=$('#stText'); if(t) t.focus(); },80); });
$('#stMine')&&($('#stMine').onclick=(e)=>{ if(e.target.closest&&e.target.closest('.stcam')) return; const c=$('#stComposer'); if(c) c.classList.toggle('hidden'); });
$('#stMore')&&($('#stMore').onclick=()=>{ stShowAll=!stShowAll; loadStatuses(); });
$('#adminLoad')&&($('#adminLoad').onclick=loadAdminUsers);
$('#stvEye')&&($('#stvEye').onclick=()=>{ const b=$('#stvViewers'); if(!b) return; stPauseTimer(); const l=$('#stvViewersList'); l.innerHTML=(stViewers||[]).map(v=>'<div class="vw">'+avaHTML(v,'av')+'<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px">'+esc(v.display_name)+'</div><div style="font-size:11.5px;opacity:.7">@'+esc(v.username)+' · '+stWhen(v.viewed_at)+'</div></div></div>').join('')||'<div style="padding:18px;text-align:center;opacity:.7;font-size:13px">مفيش مشاهدات لسه</div>'; b.classList.remove('hidden'); });
$('#stvClose')&&($('#stvClose').onclick=stClose);
$('#stvNext')&&($('#stvNext').onclick=stNext);
$('#stvPrev')&&($('#stvPrev').onclick=stPrev);
$('#stvDel')&&($('#stvDel').onclick=stDeleteCurrent);
$('#stvViewers')&&($('#stvViewers').addEventListener('click',(e)=>{ if(e.target.id==='stvViewers'){ $('#stvViewers').classList.add('hidden'); stResumeTimer(); } }));
$('#stvReplyInput')&&($('#stvReplyInput').addEventListener('focus',()=>{ stPauseTimer(); }));
$('#stvReplyInput')&&($('#stvReplyInput').addEventListener('blur',()=>{ stResumeTimer(); }));
$('#stvReplyInput')&&($('#stvReplyInput').addEventListener('keydown',(e)=>{ if(e.key==='Enter'){ const v=e.currentTarget.value.trim(); const g=stGroups[stGi]; e.currentTarget.value=''; if(v&&g) stSendReply(g.uid,v); e.currentTarget.blur(); } }));
document.querySelectorAll('.stvRe').forEach(b=>{ b.onclick=(e)=>{ e.stopPropagation(); const g=stGroups[stGi]; if(g) stSendReply(g.uid,b.getAttribute('data-e')); }; });
$('#stvLike')&&($('#stvLike').onclick=(e)=>{ e.stopPropagation(); const g=stGroups[stGi]; if(g) stSendReply(g.uid,'❤️'); });
let stTapGuard=0, stGestureOn=false;
function stGestureBind(){
const b=$('#stvBody'); if(!b||stGestureOn) return; stGestureOn=true;
let active=false, x0=0, y0=0, dx=0, dy=0, axis=null, useTouch=false, moved=false;
const slEl=()=>$('#stvSlide'), vwEl=()=>$('#stViewer');
function begin(x,y){ active=true; x0=x; y0=y; dx=0; dy=0; axis=null; moved=false; stHold=true; stHoldAt=Date.now(); stPauseTimer(); }
function drag(x,y,ev){
if(!active) return;
const ddx=x-x0, ddy=y-y0;
if(!axis){ if(Math.abs(ddx)<9&&Math.abs(ddy)<9) return; axis=Math.abs(ddx)>Math.abs(ddy)?'x':'y'; }
if(Math.abs(ddx)>12||Math.abs(ddy)>12) moved=true;
if(axis==='x'){
dx=ddx;
if(ev&&ev.cancelable) ev.preventDefault();
const s=slEl(); if(s){ s.style.transition='none'; s.style.transform='translate3d('+dx+'px,0,0)'; s.style.opacity=String(Math.max(.3,1-Math.abs(dx)/560)); }
} else {
dy=Math.max(0,ddy);
if(dy>6&&ev&&ev.cancelable) ev.preventDefault();
const v=vwEl(); if(v){ v.style.transition='none'; v.style.transform='translate3d(0,'+dy+'px,0)'; v.style.opacity=String(Math.max(.25,1-dy/520)); }
}
}
function settle(){
const s=slEl(), v=vwEl();
if(s){ s.style.transition='transform .2s ease, opacity .2s ease'; s.style.transform='translate3d(0,0,0)'; s.style.opacity='1'; }
if(v){ v.style.transition='transform .2s ease, opacity .2s ease'; v.style.transform='translate3d(0,0,0)'; v.style.opacity='1'; }
setTimeout(()=>{ if(s) s.style.transition=''; if(v){ v.style.transition=''; v.style.transform=''; v.style.opacity=''; } },240);
}
function end(ev){
if(!active) return; active=false;
const s=slEl();
if(axis==='x'&&Math.abs(dx)>64){
const next=dx<0, out=next?-1:1;
if(ev&&ev.cancelable) ev.preventDefault();
if(s){ s.style.transition='transform .19s ease-in, opacity .19s ease-in'; s.style.transform='translate3d('+(out*(window.innerWidth||360))+'px,0,0)'; s.style.opacity='0'; }
stEnter = next?1:-1;
setTimeout(()=>{ next?stNext():stPrev(); },170);
} else if(axis==='y'&&dy>110){ stTapGuard=Date.now(); stHold=false; stClose(); return; }
else settle();
stHold=false; if(moved) stTapGuard=Date.now(); if(stDur>0) stResumeTimer();
}
b.addEventListener('touchstart',function(e){ useTouch=true; const t=e.touches[0]; if(t) begin(t.clientX,t.clientY); },{passive:true});
b.addEventListener('touchmove',function(e){ if(!useTouch) return; const t=e.touches[0]; if(t) drag(t.clientX,t.clientY,e); },{passive:false});
b.addEventListener('touchend',function(e){ if(!useTouch) return; end(e); },{passive:false});
b.addEventListener('touchcancel',function(){ if(useTouch){ active=false; stHold=false; if(stDur>0) stResumeTimer(); } });
b.addEventListener('pointerdown',function(e){ if(useTouch||e.pointerType==='touch') return; begin(e.clientX,e.clientY); });
b.addEventListener('pointermove',function(e){ if(useTouch||e.pointerType==='touch') return; drag(e.clientX,e.clientY,e); });
b.addEventListener('pointerup',function(e){ if(useTouch||e.pointerType==='touch') return; end(e); });
b.addEventListener('pointercancel',function(){ active=false; stHold=false; if(stDur>0) stResumeTimer(); });
b.addEventListener('click',function(e){ if(Date.now()-(stTapGuard||0)<260) return; if(Date.now()-stHoldAt>300) return; const r=b.getBoundingClientRect(); const x=e.clientX-r.left; if(x>r.width*0.42) stNext(); else stPrev(); });
}
stGestureBind();
$('#secBtn')&&($('#secBtn').onclick=()=>openSecurity());
$('#logoutBtn').onclick=async()=>{await sb.auth.signOut();location.reload();};
$('#backBtn').onclick=closeChat;
$('#lbClose').onclick=()=>$('#lightbox').classList.add('hidden');
let stEmoji='💬';
setTimeout(()=>{ try{ fetch('https://uzzxgotfvnhwltdgutzr.supabase.co/functions/v1/status-gc',{method:'POST',headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY}}).catch(()=>{}); }catch(e){} },5000);
function agoShort(iso){ const d=new Date(iso), n=Date.now(), m=Math.round((n-d.getTime())/60000); const en=(document.documentElement.lang==='en'); if(m<1)return en?'now':'الآن'; if(m<60)return en?(m+'m'):(m+' د'); const h=Math.round(m/60); if(h<24)return en?(h+'h'):(h+' س'); return en?(Math.round(h/24)+'d'):(Math.round(h/24)+' ي'); }
async function stSendReply(uid, text){
const body=('رد على حالتك: '+text).slice(0,300);
const{data:cid,error}=await sb.rpc('start_direct_chat',{other:uid});
if(error){ toast('مش قادر أفتح المحادثة: '+error.message); return; }
const row={id:crypto.randomUUID(),conversation_id:cid,sender_id:me.id,kind:'text',body,media_url:null,duration_ms:null,reply_to_id:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};
const{error:e2}=await sb.from('messages').insert(row);
if(e2){ toast('مش اتبعتت: '+e2.message); return; }
if(current&&current.conversation_id===cid){ msgs.push(row); renderMessages(); scrollBottom(); }
toast('اتبعت الرد ✅',1600);
try{ loadChats(); }catch(e){}
}
const ADMIN_ID='6dcca29c-82ff-43ae-8b56-9a4802438291';
function fmtDay(iso){ if(!iso) return '—'; try{ const d=new Date(iso); return d.toLocaleDateString('ar-EG',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return '—'; } }
function adminGate(){ const c=$('#adminCard'); if(!c) return; c.classList.toggle('hidden', !(me&&me.id===ADMIN_ID)); }
async function loadAdminUsers(){
const box=$('#adminList'); if(!box) return;
box.textContent='بنحمّل...';
const{data,error}=await sb.rpc('admin_users');
if(error){ box.textContent='مش قادر أحمّل القائمة: '+error.message; return; }
const rows=data||[];
const cnt=$('#adminCount'); if(cnt) cnt.textContent='('+rows.length+')';
box.innerHTML=rows.map(u=>'<div style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:0"><div style="font-weight:800;color:var(--ink);font-size:13.5px">'+esc(u.display_name)+'</div><div style="font-size:11.5px;color:var(--muted)">@'+esc(u.username)+'</div></div><div style="font-size:11px;color:var(--muted);text-align:left;line-height:1.6">سجّل '+fmtDay(u.created_at)+'<br>آخر دخول '+fmtDay(u.last_sign_in_at)+'</div></div>').join('') || '<div style="color:var(--muted)">مفيش بيانات</div>';
}
let stViewers=[];
function stWhen(iso){ const t=agoShort(iso); return t==='الآن'?t:'من '+t; }
let stAll=[], stGroups=[], stProfs={}, stShowAll=false, stGi=0, stSi=0;
function stSeenIds(){ try{ return JSON.parse(localStorage.getItem('elaf_st_seen')||'[]'); }catch(e){ return []; } }
function stMarkSeen(id){ try{ const a=stSeenIds(); if(a.indexOf(id)<0){ a.push(id); localStorage.setItem('elaf_st_seen',JSON.stringify(a.slice(-600))); } }catch(e){} }
let stAudience={mode:'friends',ids:[]};
function stPrivLabelText(){
if(stAudience.mode==='only')return tr('مختارين بس')+' ('+stAudience.ids.length+')';
if(stAudience.mode==='except')return tr('جهات اتصالي ما عدا')+' ('+stAudience.ids.length+')';
if(stAudience.mode==='everyone'||stAudience.mode==='all')return tr('كل الناس');
return tr('جهات اتصالي فقط');
return tr('كل الناس');
}
function paintStatusPriv(){var e=document.getElementById('stPrivLabel');if(e)e.textContent=stPrivLabelText();}
async function loadStatusAudience(){
try{
var r=await sb.from('status_audience').select('mode,ids').eq('user_id',me.id).maybeSingle();
if(r&&r.data){var mm=r.data.mode||'friends';if(mm==='all')mm='everyone';stAudience={mode:mm,ids:r.data.ids||[]};}
}catch(e){}
paintStatusPriv();
}
function pwStrength(v){
var n=0; if(!v) return 0;
if(v.length>=6)n++; if(v.length>=10)n++;
if(/[a-z]/.test(v)&&/[A-Z]/.test(v))n++;
if(/[0-9]/.test(v))n++;
if(/[^A-Za-z0-9]/.test(v))n++;
return Math.min(4,n);
}
function openListenSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('استمع')+'</h4><div style="background:#F5F5FA;border-radius:16px;overflow:hidden">'
+'<button data-l="q" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start">📖 '+tr('اسمع قرآن')+'</button>'
+'<button data-l="p" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">🎙 '+tr('بودكاست')+'</button>'
+'<button data-l="t" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">🎵 '+tr('تواشيح')+'</button></div>'
+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var q=sh.querySelector('[data-l=q]'), p=sh.querySelector('[data-l=p]'), t=sh.querySelector('[data-l=t]');
if(q) q.onclick=function(){ sh.remove(); openQuran(); };
if(p) p.onclick=function(){ sh.remove(); openPodcasts(); };
if(t) t.onclick=function(){ sh.remove(); try{openTaw();}catch(e){} };
}
function openMoreSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('المزيد')+'</h4><div style="background:#F5F5FA;border-radius:16px;overflow:hidden">'
+'<button data-m="sel" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start">☑️ '+tr('تحديد محادثات')+'</button>'
+'<button data-m="new" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">✏️ '+tr('محادثة جديدة')+'</button>'
+'<button data-m="sec" style="width:100%;border:0;background:transparent;padding:16px;font-family:inherit;font-size:15.5px;font-weight:900;color:var(--ink);text-align:start;border-top:1px solid var(--line)">🔐 '+tr('الأمان والحساب')+'</button></div>'
+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var a=sh.querySelector('[data-m=sel]'), b=sh.querySelector('[data-m=new]'), c=sh.querySelector('[data-m=sec]');
if(a) a.onclick=function(){ sh.remove(); selMode?exitSel():enterSel(); };
if(b) b.onclick=function(){ sh.remove(); try{$('#newChatBtn').click();}catch(e){} };
if(c) c.onclick=function(){ sh.remove(); openSecurity(); };
}
document.addEventListener('click',function(e){
var t=e.target && e.target.closest ? e.target.closest('#listenBtn,#moreBtn') : null;
if(!t) return;
e.preventDefault(); e.stopPropagation();
if(t.id==='listenBtn') openListenSheet(); else openMoreSheet();
},true);
function openSecurity(){
var sh=el('div','sheet');
var cur=myProfile||{};
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink);max-height:88vh;overflow:auto">'
+'<h4>'+tr('الأمان والحساب')+'</h4>'
+'<div style="font-weight:900;font-size:14px;margin:6px 0 8px">'+tr('تغيير كلمة المرور')+'</div>'
+'<div style="position:relative;margin-bottom:8px"><input id="pwNew" type="password" placeholder="'+tr('كلمة المرور الجديدة')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px 46px 13px 13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink)"><button id="pwEye" type="button" style="position:absolute;inset-inline-end:8px;top:8px;border:0;background:transparent;font-size:18px">👁</button></div>'
+'<div id="pwBar" style="height:6px;border-radius:3px;background:rgba(127,127,127,.18);margin-bottom:6px"><i style="display:block;height:100%;width:0;border-radius:3px;background:var(--pink);transition:width .2s"></i></div>'
+'<div id="pwHint" style="font-size:12px;color:var(--muted);margin-bottom:10px">'+tr('٦ حروف أو أكتر أحسن')+'</div>'
+'<input id="pwNew2" type="password" placeholder="'+tr('تأكيد كلمة المرور')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<button id="pwSave" class="btn" style="margin-bottom:16px">'+tr('حفظ كلمة المرور')+'</button>'
+'<div style="border-top:1px solid var(--line);padding-top:12px;font-weight:900;font-size:14px;margin-bottom:8px">'+tr('بريد الاسترداد')+'</div>'
+'<input id="recMail" type="email" value="'+esc(cur.recovery_email||'')+'" placeholder="name@example.com" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:6px">'
+'<div style="font-size:12px;color:var(--muted);line-height:1.8;margin-bottom:8px">'+tr('بنحفظه عشان نرجّع حسابك لو نسيت كلمة المرور.')+'</div>'
+'<button id="recSave" class="btn ghost" style="margin-bottom:16px">'+tr('حفظ البريد')+'</button>'
+'<div style="border-top:1px solid var(--line);padding-top:12px;font-weight:900;font-size:14px;margin-bottom:8px">'+tr('التحقق بخطوتين')+'</div>'
+'<div id="mfaBox" style="font-size:13px;color:var(--muted);margin-bottom:8px">'+tr('بنحمّل...')+'</div>'
+'<div style="border-top:1px solid var(--line);padding-top:12px;font-weight:900;font-size:14px;margin-bottom:8px">'+tr('الأجهزة')+'</div>'
+'<div style="font-size:12.5px;color:var(--muted);line-height:1.8;margin-bottom:8px" id="devInfo"></div>'
+'<button id="devOut" class="btn ghost" style="margin-bottom:6px">'+tr('اخرج من الأجهزة التانية')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var pw=sh.querySelector('#pwNew'), pw2=sh.querySelector('#pwNew2'), eye=sh.querySelector('#pwEye');
eye.onclick=function(){ var t=pw.type==='password'?'text':'password'; pw.type=t; pw2.type=t; eye.textContent=t==='text'?'🙈':'👁'; };
pw.oninput=function(){
var st=pwStrength(pw.value);
var bar=sh.querySelector('#pwBar i'); if(bar) bar.style.width=(st*25)+'%';
var hint=sh.querySelector('#pwHint');
if(hint) hint.textContent = st<=1? tr('ضعيفة') : st===2? tr('متوسطة') : st===3? tr('كويسة') : tr('قوية');
};
sh.querySelector('#pwSave').onclick=async function(){
var v=pw.value||'';
if(v.length<3) return toast(tr('كلمة المرور قصيرة'),2500);
if(v!==pw2.value) return toast(tr('كلمتين المرور مش زي بعض'),2500);
var r=await sb.auth.updateUser({password:v});
if(r.error) return toast(r.error.message,4000);
toast(tr('كلمة المرور اتغيرت'),2200); pw.value=''; pw2.value='';
};
sh.querySelector('#recSave').onclick=async function(){
var em=(sh.querySelector('#recMail').value||'').trim();
if(!em){ await sb.from('profiles').update({recovery_email:null,recovery_verified_at:null}).eq('id',me.id); if(myProfile){myProfile.recovery_email=null;myProfile.recovery_verified_at=null;} return toast(tr('اتشال'),2000); }
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return toast(tr('البريد مش صح'),2500);
var r=await recCall('verify',{email:em});
if(r.error) return toast(tr('حصلت مشكلة، جرّب تاني'),3000);
var old=sh.querySelector('#recCodeBox'); if(old) old.remove();
var box=document.createElement('div'); box.id='recCodeBox';
box.innerHTML='<div style="font-size:12.5px;color:var(--muted);margin:6px 0 8px">'+tr('بعتنالك كود على البريد. اكتبه هنا:')+'</div><input id="recCode" inputmode="numeric" maxlength="6" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:8px"><button id="recOk" class="btn">'+tr('تأكيد البريد')+'</button>';
var saveBtn=sh.querySelector('#recSave');
saveBtn.parentNode.insertBefore(box, saveBtn.nextSibling);
box.querySelector('#recOk').onclick=async function(){
var c=(box.querySelector('#recCode').value||'').trim();
var rr=await sb.rpc('rec_confirm_verify',{p_code:c});
var d=(rr&&rr.data)||{};
if(d.error==='code') return toast(tr('الكود غلط'),2500);
if(!d.ok) return toast(tr('الكود مش صح أو انتهى'),3000);
if(myProfile){ myProfile.recovery_email=d.email; myProfile.recovery_verified_at=new Date().toISOString(); }
box.remove(); toast(tr('البريد اتأكد'),2500);
};
};
var di=sh.querySelector('#devInfo');
if(di) di.textContent=(navigator.platform||'')+' · '+(navigator.userAgent||'').slice(0,60);
sh.querySelector('#devOut').onclick=async function(){
var r=await sb.auth.signOut({scope:'others'});
if(r.error) return toast(r.error.message,3500);
toast(tr('اتقفلت الأجهزة التانية'),2500);
};
(async function(){
var box=sh.querySelector('#mfaBox');
try{
var f=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
var list=await sb.auth.mfa.listFactors();
var totp=(list.data&&list.data.totp)||[];
if(totp.length){
box.innerHTML='<div style="color:#118A4B;font-weight:900;margin-bottom:6px">'+tr('مفعّل ✅')+'</div>';
var b=document.createElement('button'); b.className='btn ghost'; b.textContent=tr('إيقاف التحقق');
b.onclick=async function(){
var un=await sb.auth.mfa.unenroll({factorId:totp[0].id});
if(un.error) return toast(un.error.message,3500);
toast(tr('اتوقف التحقق'),2200); sh.remove(); openSecurity();
};
box.appendChild(b);
} else {
box.innerHTML='<div style="margin-bottom:6px">'+tr('أضف طبقة حماية تانية بحساب مصادقة.')+'</div>';
var e2=document.createElement('button'); e2.className='btn'; e2.textContent=tr('تشغيل التحقق بخطوتين');
e2.onclick=async function(){
var en=await sb.auth.mfa.enroll({factorType:'totp'});
if(en.error) return toast(en.error.message,4000);
var secret=en.data.totp.secret, uri=en.data.totp.uri, fid=en.data.id;
box.innerHTML='<div style="font-size:12.5px;line-height:1.9;margin-bottom:6px">'+tr('افتح تطبيق المصادقة (Google Authenticator) وأضف المفتاح ده:')+'</div><div style="font-family:monospace;font-size:15px;font-weight:900;background:rgba(127,127,127,.14);border-radius:12px;padding:10px;word-break:break-all;margin-bottom:8px">'+esc(secret)+'</div><input id="mfaCode" inputmode="numeric" placeholder="123456" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:16px;background:var(--card);color:var(--ink);margin-bottom:8px"><button id="mfaOk" class="btn">'+tr('تأكيد')+'</button>';
box.querySelector('#mfaOk').onclick=async function(){
var code=(box.querySelector('#mfaCode').value||'').trim();
var ch=await sb.auth.mfa.challenge({factorId:fid});
if(ch.error) return toast(ch.error.message,3500);
var vf=await sb.auth.mfa.verify({factorId:fid,challengeId:ch.data.id,code:code});
if(vf.error) return toast(vf.error.message,3500);
toast(tr('التحقق اتفعّل'),2200); sh.remove(); openSecurity();
};
};
box.appendChild(e2);
}
}catch(err){ box.textContent=tr('التحقق بخطوتين مش متاح دلوقتي'); }
})();
}
function openStatusPrivacy(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('مين يقدر يشوف حالاتي؟')+'</h4>'
+'<div id="spOpts" style="display:flex;flex-direction:column;gap:8px"></div>'
+'<div id="spPeople" style="display:none;max-height:38vh;overflow:auto;margin-top:10px"></div>'
+'<button id="spSave" class="btn" style="margin-top:12px">'+tr('حفظ')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var draft={mode:stAudience.mode,ids:(stAudience.ids||[]).slice()};
var peopleCache=null;
function paintOpts(){
var box=document.getElementById('spOpts'); box.innerHTML='';
[['friends',tr('جهات اتصالي فقط')],['except',tr('جهات اتصالي ما عدا...')],['only',tr('مختارين بس')],['everyone',tr('كل الناس')]].forEach(function(o){
var b=document.createElement('button');
var on=(draft.mode===o[0]);
b.style.cssText='width:100%;text-align:right;border:0;border-radius:14px;padding:13px 14px;font-family:inherit;font-weight:900;font-size:14.5px;background:'+(on?'var(--pink-soft)':'rgba(127,127,127,.14)')+';color:'+(on?'var(--pink)':'var(--ink)');
b.textContent=(on?'\u2713 ':'')+o[1];
b.onclick=function(){draft.mode=o[0];paintOpts();};
box.appendChild(b);
});
paintPeople();
}
async function paintPeople(){
var box=document.getElementById('spPeople');
if(draft.mode==='friends'||draft.mode==='everyone'||draft.mode==='all'){box.style.display='none';box.innerHTML='';return;}
box.style.display='';
if(!peopleCache){
box.innerHTML='<div class="empty">'+tr('بنحمّل...')+'</div>';
var r=await sb.rpc('my_friends');
peopleCache=(r.data||[]);
}
box.innerHTML='';
if(!peopleCache.length){box.innerHTML='<div class="empty">'+tr('لسه مفيش أصدقاء — ضيف حد من صفحة الأشخاص')+'</div>';return;}
peopleCache.forEach(function(p){
var on=draft.ids.indexOf(p.id)>=0;
var row=document.createElement('div');
row.style.cssText='display:flex;align-items:center;gap:10px;padding:9px 4px;border-bottom:1px solid var(--line);cursor:pointer';
row.innerHTML=avaHTML(p,'av')+'<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px">'+esc(p.display_name||p.username||'')+'</div></div><div style="font-size:16px;color:var(--pink);font-weight:900">'+(on?'\u2713':'')+'</div>';
row.onclick=function(){
var i=draft.ids.indexOf(p.id);
if(i>=0)draft.ids.splice(i,1); else draft.ids.push(p.id);
paintPeople();
};
box.appendChild(row);
});
}
document.getElementById('spSave').onclick=async function(){
var btn=document.getElementById('spSave');
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنحفظ...');
var up=await sb.from('status_audience').upsert({user_id:me.id,mode:draft.mode,ids:draft.ids,updated_at:new Date().toISOString()});
if(up.error){btn.dataset.busy='';btn.textContent=tr('حفظ');return toast(up.error.message);}
stAudience={mode:draft.mode,ids:draft.ids.slice()};
paintStatusPriv(); sh.remove(); toast(tr('تم حفظ الخصوصية ✅')); loadStatuses();
};
paintOpts();
}
$('#stPrivBtn')&&($('#stPrivBtn').onclick=openStatusPrivacy);
(function waitMe(){ if(me){ loadStatusAudience(); } else setTimeout(waitMe,700); })();
async function loadStatuses(){
const box=$('#statusList'); if(!box) return;
const myAva=$('#stMyAva'); const myMe=myProfile||me; if(myAva&&myMe) myAva.innerHTML=avaHTML(myMe,'av');
const{data,error}=await sb.from('statuses').select('*').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(100);
if(error){ box.innerHTML='<div class="empty">تعذر تحميل الحالات.</div>'; return; }
stAll=data||[];
const ids=[...new Set(stAll.map(x=>x.user_id))];
stProfs={};
if(ids.length){ const{data:pp}=await sb.from('profiles').select('id,display_name,avatar_emoji,avatar_color').in('id',ids); (pp||[]).forEach(x=>stProfs[x.id]=x); }
const groups=[], by={};
stAll.forEach(st=>{ if(!by[st.user_id]){ by[st.user_id]={uid:st.user_id,items:[]}; groups.push(by[st.user_id]); } by[st.user_id].items.push(st); });
groups.sort((x,y)=> (x.uid===me.id?-1:0)-(y.uid===me.id?-1:0));
stGroups=groups;
const more=$('#stMoreWrap');
if(!groups.length){ box.innerHTML='<div class="empty"><span class="big">◎</span>لسه مفيش حالات.<br>اضغط «حالتي» فوق وانشر أول حالة.</div>'; if(more) more.classList.add('hidden'); return; }
const seen=new Set(stSeenIds());
const show=stShowAll?groups:groups.slice(0,5);
box.innerHTML='';
show.forEach(g=>{
const p=stProfs[g.uid]||{display_name:'إيلاف',avatar_emoji:'🙂',avatar_color:'#EC1B6E'};
const unread=g.items.some(x=>!seen.has(x.id));
const row=el('div','strow');
row.innerHTML='<div class="stwrap"><div class="string'+(unread?'':' seen')+'">'+avaHTML(p,'av')+'</div></div><div class="stmeta"><div class="stname">'+esc(p.display_name)+(g.uid===me.id?' (إنت)':'')+'</div><div class="stsub">'+(agoShort(g.items[0].created_at)==='الآن'?'الآن':'من '+agoShort(g.items[0].created_at))+(g.items.length>1?' · '+g.items.length:'')+'</div></div>';
row.onclick=()=>stOpen(g.uid);
box.appendChild(row);
});
if(more){ if(groups.length>5){ more.classList.remove('hidden'); $('#stMore').textContent=stShowAll?'عرض أقل':'عرض المزيد'; } else more.classList.add('hidden'); }
}
async function stOpen(uid){
const gi=stGroups.findIndex(g=>g.uid===uid); if(gi<0) return;
stGi=gi; stSi=0;
$('#stViewer').classList.remove('hidden');
await stPaint();
}
let stTimer=null, stStart=0, stDur=0, stHold=false, stHoldAt=0, stEnter=0;
let swActive=false, swX=0, swY=0, swDX=0;
function stStopTimer(){ if(stTimer){ clearTimeout(stTimer); stTimer=null; } }
function stStartTimer(){
stStopTimer();
const cur=stGroups[stGi]&&stGroups[stGi].items[stSi];
stDur=cur&&cur.media_url?(stIsVideo(cur.media_url)?30000:7000):5000;
const bar=document.querySelector('#stvBars i.on'); if(!bar) return;
bar.style.transition='none'; bar.style.backgroundSize='0% 100%';
stStart=Date.now();
requestAnimationFrame(()=>{ bar.style.transition='background-size '+stDur+'ms linear'; bar.style.backgroundSize='100% 100%'; });
stTimer=setTimeout(()=>{ stTimer=null; stNext(); }, stDur);
}
function stPauseTimer(){
if(!stTimer) return;
const bar=document.querySelector('#stvBars i.on');
const elapsed=Date.now()-stStart; stStopTimer();
if(bar){ const pct=Math.min(100,(elapsed/stDur)*100); bar.style.transition='none'; bar.style.backgroundSize=pct+'% 100%'; }
stDur=Math.max(400,stDur-elapsed); stStart=Date.now();
}
function stResumeTimer(){
const bar=document.querySelector('#stvBars i.on'); if(!bar||!stDur) return;
stStopTimer();
bar.style.transition='background-size '+stDur+'ms linear'; bar.style.backgroundSize='100% 100%';
stStart=Date.now();
stTimer=setTimeout(()=>{ stTimer=null; stNext(); }, stDur);
}
async function stPaint(){
const g=stGroups[stGi]; if(!g) return stClose();
const st=g.items[stSi]; if(!st) return stClose();
const p=stProfs[g.uid]||{display_name:'إيلاف',avatar_emoji:'🙂',avatar_color:'#EC1B6E'};
$('#stvAva').innerHTML=avaHTML(p,'av');
$('#stvName').textContent=p.display_name+(g.uid===me.id?' (إنت)':'');
$('#stvTime').textContent='من '+agoShort(st.created_at);
$('#stvDel').style.display=(g.uid===me.id)?'':'none';
$('#stvBars').innerHTML=g.items.map((_,i)=>'<i class="'+(i<stSi?'done':(i===stSi?'on':''))+'"></i>').join('');
const body=$('#stvBody');
body.innerHTML='<div id="stvSlide"><div id="stvInner"></div></div>';
const inner=$('#stvInner');
if(st.media_url){
const priv=st.media_url.indexOf('status_media/')===0;
const u=priv?await stSignedUrl(st.media_url.slice(13),3600):st.media_url;
if(u && stIsVideo(st.media_url)){
const vd=document.createElement('video');
vd.src=u; vd.playsInline=true; vd.autoplay=true; vd.setAttribute('playsinline','');
vd.style.width='100%'; vd.style.maxHeight='100%'; vd.style.borderRadius='16px';
vd.onended=()=>{ stStopTimer(); stNext(); };
inner.appendChild(vd);
try{ var pr=vd.play(); if(pr&&pr.catch) pr.catch(function(){ vd.controls=true; }); }catch(e){ vd.controls=true; }
vd.onclick=function(){ if(vd.paused) vd.play(); else vd.pause(); };
} else if(u){ const im=document.createElement('img'); im.src=u; im.alt=''; inner.appendChild(im); }
} else {
inner.innerHTML='<div class="sttext">'+esc(st.emoji||'')+' '+esc(st.text||'')+'</div>';
}
if(stEnter){ const sl=$('#stvSlide'); if(sl){
const d=stEnter>0?1:-1, w=window.innerWidth||360;
sl.style.transition='none';
sl.style.transform='translate3d('+(d*w*0.55)+'px,0,0)';
sl.style.opacity='0';
requestAnimationFrame(()=>{ sl.style.transition='transform .26s cubic-bezier(.2,.7,.3,1), opacity .26s ease'; sl.style.transform='translate3d(0,0,0)'; sl.style.opacity='1'; });
setTimeout(()=>{ sl.style.transition=''; },320);
} stEnter=0; }
stMarkSeen(st.id);
const vv=$('#stvViewers'); if(vv) vv.classList.add('hidden');
const eye=$('#stvEye');
const rp=$('#stvReply');
if(rp) rp.classList.toggle('hidden', g.uid===me.id);
if(g.uid===me.id){
if(eye){ eye.classList.add('hidden'); $('#stvEyeTxt').textContent=''; }
sb.rpc('status_viewers',{p_status:st.id}).then(({data})=>{
stViewers=data||[];
if(eye&&stViewers.length){ $('#stvEyeTxt').textContent='👁 شوهد بواسطة '+stViewers.length; eye.classList.remove('hidden'); }
}).catch(()=>{});
} else {
if(eye) eye.classList.add('hidden');
try{ sb.from('status_views').upsert({status_id:st.id,viewer_id:me.id},{onConflict:'status_id,viewer_id',ignoreDuplicates:true}).then(()=>{}).catch(()=>{}); }catch(e){}
}
stStartTimer();
}
function stNext(){ const g=stGroups[stGi]; if(!g) return stClose(); if(stSi+1<g.items.length){ stSi++; stPaint(); } else if(stGi+1<stGroups.length){ stGi++; stSi=0; stPaint(); } else stClose(); }
function stPrev(){ if(stSi>0){ stSi--; stPaint(); } else if(stGi>0){ stGi--; stSi=stGroups[stGi].items.length-1; stPaint(); } }
function stClose(){ stStopTimer(); const v=$('#stViewer'); if(v){ v.classList.add('hidden'); v.style.transition=''; v.style.transform=''; v.style.opacity=''; } loadStatuses(); }
async function stDeleteCurrent(){
const g=stGroups[stGi]; if(!g) return; const st=g.items[stSi]; if(!st) return;
if(st.media_url){
try{
if(st.media_url.indexOf('status_media/')===0){ sb.storage.from(STATUS_BUCKET).remove([st.media_url.slice(13)]); }
else { const mm=st.media_url.match(/\/object\/public\/media\/(.+)$/); if(mm) sb.storage.from('media').remove([decodeURIComponent(mm[1])]); }
}catch(e){}
}
await sb.from('statuses').delete().eq('id',st.id);
toast('الحالة اتمسحت',1800);
g.items.splice(stSi,1);
if(!g.items.length) stGroups.splice(stGi,1);
if(!stGroups.length) return stClose();
if(stGi>=stGroups.length) stGi=stGroups.length-1;
if(stSi>=stGroups[stGi].items.length) stSi=stGroups[stGi].items.length-1;
stPaint();
}
let stPhotoPath=null, stPhotoPreview=null;
const STATUS_BUCKET='status_media';
async function stSignedUrl(path,secs){ try{ const{data}=await sb.storage.from(STATUS_BUCKET).createSignedUrl(path,secs||3600); return (data&&data.signedUrl)||null; }catch(e){ return null; } }
async function stPickPhoto(file){
if(!file) return;
toast('بنرفع الصورة...',2000);
try{
const blob=await compress(file);
const path=me.id+'/'+crypto.randomUUID()+'.jpg';
const{error}=await sb.storage.from(STATUS_BUCKET).upload(path,blob,{contentType:'image/jpeg'});
if(error) throw error;
if(stPhotoPath){ try{ sb.storage.from(STATUS_BUCKET).remove([stPhotoPath]); }catch(e){} }
stPhotoPath=path;
stPhotoPreview=await stSignedUrl(path,3600);
document.getElementById('stPreviewImg').src=stPhotoPreview||'';
document.getElementById('stPreviewImg').classList.remove('hidden');
var vd0=document.getElementById('stPreviewVid'); if(vd0){ vd0.classList.add('hidden'); try{vd0.pause();}catch(e){} vd0.removeAttribute('src'); }
document.getElementById('stPreview').classList.remove('hidden');
}catch(e){ toast('مش قادر أرفع الصورة: '+(e.message||'')); }
}
function stIsVideo(p){ return /\.(mp4|webm|mov|m4v|ogv)$/i.test(String(p||'')); }
async function stPickVideo(file){
if(!file) return;
if(file.size>40*1024*1024) return toast(tr('الفيديو كبير أوي (أقصى ٤٠ ميجا)'),3500);
try{
var dur=await new Promise(function(res){
var v=document.createElement('video'); v.preload='metadata';
var url=URL.createObjectURL(file);
v.onloadedmetadata=function(){ var d=v.duration||0; URL.revokeObjectURL(url); res(d); };
v.onerror=function(){ URL.revokeObjectURL(url); res(-1); };
v.src=url;
});
if(dur<0) return toast(tr('مش قادر أقرا الفيديو'),3000);
if(dur>30.6) return toast(tr('الفيديو أقصى ٣٠ ثانية'),3500);
toast(tr('بنرفع الفيديو...'),3000);
var ext=(file.name.match(/\.[a-z0-9]+$/i)||['.mp4'])[0].toLowerCase();
var path=me.id+'/'+crypto.randomUUID()+ext;
var up=await sb.storage.from(STATUS_BUCKET).upload(path,file,{contentType:file.type||'video/mp4'});
if(up.error) throw up.error;
if(stPhotoPath){ try{ sb.storage.from(STATUS_BUCKET).remove([stPhotoPath]); }catch(e){} }
stPhotoPath=path;
var url2=await stSignedUrl(path,3600);
var im=document.getElementById('stPreviewImg'); var vd=document.getElementById('stPreviewVid');
if(vd){ vd.src=url2||''; vd.classList.remove('hidden'); try{vd.play();}catch(e){} }
if(im){ im.src=''; im.classList.add('hidden'); }
document.getElementById('stPreview').classList.remove('hidden');
}catch(e){ toast(tr('مش قادر أرفع الفيديو')+': '+(e.message||''),4000); }
}
function stClearPhoto(discard){ if(discard&&stPhotoPath){ try{ sb.storage.from(STATUS_BUCKET).remove([stPhotoPath]); }catch(e){} } stPhotoPath=null; stPhotoPreview=null; const pv=document.getElementById('stPreview'); if(pv) pv.classList.add('hidden'); const inp=document.getElementById('stPhotoInput'); if(inp) inp.value=''; }
async function postStatus(){
const ta=$('#stText'); const text=(ta&&ta.value||'').trim();
if(!text && !stPhotoPath) return toast('اكتب حاجة أو اختار صورة أو فيديو');
if(text.length>140) return toast('الحالة أقصى ١٤٠ حرف');
const media=stPhotoPath?('status_media/'+stPhotoPath):null;
const{error}=await sb.from('statuses').insert({user_id:me.id,text:text||null,emoji:stEmoji,media_url:media});
if(error) return toast('مش قادر أنشر: '+error.message);
ta.value=''; stClearPhoto(false); const c=$('#stComposer'); if(c) c.classList.add('hidden'); toast('حالتك اتنشرت ✅ هتختفي بعد ٢٤ ساعة'); loadStatuses();
}
async function renderCalls(){
const box=$('#callList'); if(!box) return;
const ids=(chats||[]).map(c=>c.conversation_id);
if(!ids.length){ box.innerHTML='<div class="empty"><span class="big">📞</span>لسه مفيش مكالمات.</div>'; return; }
const{data,error}=await sb.from('messages').select('conversation_id,body,server_created_at').in('conversation_id',ids).ilike('body','%مكالمة%').order('server_created_at',{ascending:false}).limit(120);
if(error){ box.innerHTML='<div class="empty">تعذر تحميل المكالمات.</div>'; return; }
const rows=(data||[]).map(m=>{ const c=(chats||[]).find(x=>x.conversation_id===m.conversation_id); return c?{c:c,m:m}:null; }).filter(Boolean);
if(!rows.length){ box.innerHTML='<div class="empty"><span class="big">📞</span>لسه مفيش مكالمات.<br>افتح أي محادثة واضغط 📞 أو 📹</div>'; return; }
box.innerHTML='';
rows.forEach(r=>{
const label=r.m.body||'📞 مكالمة';
const row=el('div','row');
row.innerHTML=`${avaHTML({avatar_emoji:r.c.peer_emoji,avatar_color:r.c.peer_color})}<div class="row-main"><div class="row-top"><div class="row-name">${esc(r.c.peer_name||'إيلاف')}</div><div class="row-time">${r.m.server_created_at?timeShort(r.m.server_created_at):''}</div></div><div class="row-top"><div class="row-prev">${esc(label)}</div></div></div><button class="iconbtn primary" data-call="audio">📞</button>`;
row.onclick=(e)=>{ const b=e.target.closest('[data-call]'); openChat(r.c).then(()=>{ if(b) setTimeout(()=>startCall('audio'),350); }); };
box.appendChild(row);
});
}
let hiddenConvs=new Set();
let mutedConvs=new Set();
let flaggedConvs=new Set();
let archivedConvs=new Set();
let chatFilter='all';
let wallMap=new Map();
let themeMap=new Map();
let nickMap=new Map();
let starSet=new Set();
let hiddenSet=new Set();
let msgSelMode=false;
let msgSelSet=new Set();
let ttlSec=0;
let pendingOnce=false;
let pinnedMsgId=null;
let requestConvs=new Set(), requestList=[];
async function loadRequests(){
try{ const r=await sb.rpc('my_requests'); requestList=r.data||[]; }catch(e){ requestList=[]; }
requestConvs=new Set(requestList.map(x=>x.conversation_id));
const row=$('#reqRow');
if(row){
row.classList.toggle('hidden', !requestList.length);
const t=$('#reqTxt');
if(t) t.textContent=tr('طلبات المراسلة')+' ('+requestList.length+')';
}
}
async function openRequestsSheet(){
const sh=el('div','sheet');
const rows=requestList.map(function(r){
const prev=(r.last_body||'').slice(0,60);
return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)"><div style="width:46px;height:46px">'+avaHTML({avatar_emoji:r.avatar_emoji,avatar_color:r.avatar_color},'av')+'</div><div style="flex:1;min-width:0"><div style="font-weight:900">'+esc(r.display_name)+'</div><div style="font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(prev)+'</div></div><button data-acc="'+r.conversation_id+'" style="border:0;border-radius:12px;padding:9px 13px;background:var(--pink);color:#fff;font-family:inherit;font-weight:900">'+tr('قبول')+'</button><button data-del="'+r.conversation_id+'" style="border:0;border-radius:12px;padding:9px 11px;background:#F2F2F7;color:var(--ink);font-family:inherit;font-weight:900">'+tr('حذف')+'</button></div>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('طلبات المراسلة')+'</h4><div style="font-size:12.5px;color:var(--muted);margin-bottom:10px;line-height:1.8">'+tr('الناس اللي مش أصدقاء بيوصلوا هنا الأول. لما تقبل، المحادثة تروح للقائمة.')+'</div>'+(rows||'<div class="hint">'+tr('مفيش طلبات')+'</div>')+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-acc]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('respond_request',{p_conv:b.getAttribute('data-acc'),p_accept:true});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadRequests(); await loadChats(); toast(tr('اتقبلت المحادثة'),1800);
};});
sh.querySelectorAll('[data-del]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('respond_request',{p_conv:b.getAttribute('data-del'),p_accept:false});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadRequests(); await loadChats(); toast(tr('اتشالت'),1600);
};});
}
document.addEventListener('click',(e)=>{ const r=e.target.closest&&e.target.closest('#reqRow'); if(r) openRequestsSheet(); });
let selMode=false;
let selSet=new Set();
async function loadChats(){const{data,error}=await sb.rpc('list_chats');if(error){console.warn(error);return;}chats=data||[];try{const{data:h}=await sb.from('conversation_members').select('conversation_id').eq('user_id',me.id).not('hidden_at','is',null);hiddenConvs=new Set((h||[]).map(x=>x.conversation_id));try{const{data:st2}=await sb.from('conversation_members').select('conversation_id,muted,flagged_unread,archived_at,wallpaper,theme,nickname').eq('user_id',me.id);const rows=st2||[];mutedConvs=new Set(rows.filter(x=>x.muted).map(x=>x.conversation_id));flaggedConvs=new Set(rows.filter(x=>x.flagged_unread).map(x=>x.conversation_id));wallMap=new Map(rows.filter(x=>x.wallpaper).map(x=>[x.conversation_id,x.wallpaper]));themeMap=new Map(rows.filter(x=>x.theme).map(x=>[x.conversation_id,x.theme]));nickMap=new Map(rows.filter(x=>x.nickname).map(x=>[x.conversation_id,x.nickname]));archivedConvs=new Set(rows.filter(x=>x.archived_at).map(x=>x.conversation_id));}catch(e){}try{const{data:ga}=await sb.rpc('my_group_avatars');const gm=new Map((ga||[]).map(x=>[x.conversation_id,x]));chats.forEach(c=>{const g=gm.get(c.conversation_id);if(g){if(g.avatar_url)c.avatar_url=g.avatar_url;if(g.title)c.peer_name=g.title;}});}catch(e){}if(hiddenConvs.size)chats=chats.filter(c=>!hiddenConvs.has(c.conversation_id));}catch(e){}renderChats();}
function chatSheet(c){
const sheet=el('div','sheet');
sheet.innerHTML='<div class="body"><h4>'+esc(c.peer_name||'إيلاف')+'</h4><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="pin" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">📌 '+(c.pinned?tr('إلغاء التثبيت'):tr('تثبيت المحادثة'))+'</button><button data-a="unread" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">'+tr('🔵 تعليم كغير مقروء')+'</button><button data-a="arch" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">'+(archivedConvs.has(c.conversation_id)?tr('📥 إلغاء الأرشفة'):tr('📥 أرشفة المحادثة'))+'</button><button data-a="mute" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink);text-align:start">'+(mutedConvs.has(c.conversation_id)?tr('🔔 إلغاء الكتم'):tr('🔇 كتم الإشعارات'))+'</button><button data-a="del" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:#E00050;text-align:start">🗑 حذف المحادثة</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">إلغاء</button></div>';
document.body.appendChild(sheet);
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
sheet.querySelector('[data-a=no]').onclick=()=>sheet.remove();
sheet.querySelector('[data-a=pin]').onclick=async()=>{ sheet.remove(); try{var r=await sb.rpc('pin_chat',{p_conv:c.conversation_id,p_on:!c.pinned});if(r.error)return toast(r.error.message);await loadChats();toast(c.pinned?tr('إلغاء التثبيت'):tr('تثبيت المحادثة'));}catch(e){} };
sheet.querySelector('[data-a=unread]').onclick=async()=>{ sheet.remove(); const r=await sb.rpc('set_unread_flag',{p_conv:c.conversation_id,p_on:true}); if(r.error) return toast(r.error.message,4000); flaggedConvs.add(c.conversation_id); renderChats(); toast(tr('اتعلمت كغير مقروء'),1800); };
sheet.querySelector('[data-a=arch]').onclick=async()=>{ sheet.remove(); const on=!archivedConvs.has(c.conversation_id); const r=await sb.rpc('archive_chat',{p_conv:c.conversation_id,p_on:on}); if(r.error) return toast(r.error.message,4000); if(on) archivedConvs.add(c.conversation_id); else archivedConvs.delete(c.conversation_id); renderChats(); toast(on?tr('اتأرشفت'):tr('رجعت للقائمة'),1800); };
sheet.querySelector('[data-a=mute]').onclick=async()=>{ sheet.remove(); const on=!mutedConvs.has(c.conversation_id); const r=await sb.rpc('set_muted',{p_conv:c.conversation_id,p_on:on}); if(r.error) return toast(r.error.message,4000); if(on) mutedConvs.add(c.conversation_id); else mutedConvs.delete(c.conversation_id); renderChats(); toast(on?tr('اتكتمت، مش هتوصلك إشعارات منها'):tr('الكتم اتلغى'),2200); };
sheet.querySelector('[data-a=del]').onclick=()=>{ sheet.remove(); confirmHideChat(c); };
}
function confirmHideChat(c){
const sheet=el('div','sheet');
sheet.innerHTML='<div class="body"><h4>حذف المحادثة؟</h4><div style="font-size:13px;color:var(--muted);line-height:1.9;margin-bottom:14px">هتتشال من عندك بس، والطرف التاني هيفضل عنده نسخة. لو بعتلك رسالة تاني هترجع تظهر.</div><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="ok" style="width:100%;border:0;background:transparent;padding:15px 18px;font-family:inherit;font-size:15px;font-weight:800;color:#E00050;text-align:start">حذف</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">إلغاء</button></div>';
document.body.appendChild(sheet);
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
sheet.querySelector('[data-a=no]').onclick=()=>sheet.remove();
sheet.querySelector('[data-a=ok]').onclick=async()=>{
sheet.remove();
const{error}=await sb.rpc('hide_conversation',{conv:c.conversation_id});
if(error) return toast('مش قادر أمسح: '+error.message);
hiddenConvs.add(c.conversation_id); chats=chats.filter(x=>x.conversation_id!==c.conversation_id); try{localStorage.removeItem(draftKey(c.conversation_id));}catch(e){} renderChats(); toast('اتشالت من عندك',1800);
};
}
function draftKey(id){ return 'elaf_draft_'+id; }
function getDraft(id){ try{ return localStorage.getItem(draftKey(id))||''; }catch(e){ return ''; } }
function setDraft(id,v){
try{ if(v&&v.trim()) localStorage.setItem(draftKey(id),v); else localStorage.removeItem(draftKey(id)); }catch(e){}
try{
var row=document.querySelector('.row[data-cid="'+id+'"]');
if(row){ var pv=row.querySelector('.row-prev'); var c=chats.find(function(x){return x.conversation_id===id;});
if(pv&&c){ pv.textContent=previewOf(c); pv.style.color=(v&&v.trim())?'var(--pink)':''; pv.style.fontWeight=(v&&v.trim())?'800':''; } }
}catch(e){}
}
function hasDraft(id){ return !!getDraft(id).trim(); }
function previewOf(c){const dr=getDraft(c.conversation_id);if(dr&&dr.trim())return tr('مسودة')+': '+dr.slice(0,40);if(!c.last_kind)return'ابدأ الكلام';if(c.last_kind==='system')return sysText(c.last_body);if(c.last_kind==='sticker')return'ملصق';if(c.last_kind==='file')return'📄 ملف';if(c.last_kind==='contact')return'👤 جهة اتصال';if(c.last_kind==='gif')return'GIF';if(c.last_kind==='image')return'📷 صورة';if(c.last_kind==='voice')return'🎤 رسالة صوتية';return c.last_body||'';}
async function mfaRequired(){
try{ var r=await sb.auth.mfa.getAuthenticatorAssuranceLevel(); var d=r&&r.data; return !!(d && d.nextLevel==='aal2' && d.currentLevel!=='aal2'); }catch(e){ return false; }
}
function askMfaCode(){
return new Promise(function(resolve){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('التحقق بخطوتين')+'</h4><div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">'+tr('اكتب الكود من تطبيق المصادقة.')+'</div><input id="mfaLoginCode" inputmode="numeric" maxlength="6" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:18px;text-align:center;background:var(--card);color:var(--ink);margin-bottom:10px"><button id="mfaLoginOk" class="btn">'+tr('تأكيد')+'</button></div>';
document.body.appendChild(sh);
sh.querySelector('#mfaLoginOk').onclick=async function(){
var code=(sh.querySelector('#mfaLoginCode').value||'').trim();
try{
var lf=await sb.auth.mfa.listFactors();
var totp=(lf.data&&lf.data.totp)||[];
if(!totp.length){ sh.remove(); return resolve(true); }
var ch=await sb.auth.mfa.challenge({factorId:totp[0].id});
if(ch.error) return toast(ch.error.message,3000);
var vf=await sb.auth.mfa.verify({factorId:totp[0].id,challengeId:ch.data.id,code:code});
if(vf.error) return toast(tr('الكود غلط'),2500);
sh.remove(); resolve(true);
}catch(e){ toast(tr('حصلت مشكلة، جرّب تاني'),3000); }
};
});
}
async function recCall(action, payload){
var tok=SUPABASE_KEY;
try{ var g=await sb.auth.getSession(); var se=g&&g.data&&g.data.session; if(se&&se.access_token) tok=se.access_token; }catch(e){}
try{
var r=await fetch(SUPABASE_URL+'/functions/v1/recovery',{method:'POST',headers:{'apikey':SUPABASE_KEY,'Authorization':'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify(Object.assign({action:action},payload||{}))});
return await r.json();
}catch(e){ return {error:'net'}; }
}
function openForgotSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('استعادة كلمة السر')+'</h4>'
+'<div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">'+tr('اكتب اسم المستخدم، وهنبعت كود على بريد الاسترداد المسجل.')+'</div>'
+'<input id="fgUser" placeholder="'+tr('اسم المستخدم')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<button id="fgSend" class="btn">'+tr('ابعت الكود')+'</button>'
+'<div id="fgStep2" class="hidden" style="margin-top:14px">'
+'<div id="fgMasked" style="font-size:12.5px;font-weight:800;color:var(--pink);margin-bottom:8px"></div>'
+'<input id="fgCode" inputmode="numeric" maxlength="6" placeholder="'+tr('الكود ٦ أرقام')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<input id="fgPass" type="password" placeholder="'+tr('كلمة السر الجديدة')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);margin-bottom:10px">'
+'<button id="fgDone" class="btn">'+tr('غيّر كلمة السر')+'</button></div>'
+'<button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelector('#fgSend').onclick=async function(){
var u=(sh.querySelector('#fgUser').value||'').trim().toLowerCase();
if(!u) return toast(tr('اكتب اسم المستخدم'),2000);
this.disabled=true;
var r=await recCall('reset',{username:u});
this.disabled=false;
if(r.error) return toast(tr('حصلت مشكلة، جرّب تاني'),3000);
if(!r.sent) return toast(tr('الحساب ده مفيهوش بريد استرداد موثّق. سجّل دخولك وأضف بريد من الأمان والحساب.'),5500);
var mtxt=sh.querySelector('#fgMasked');
if(mtxt) mtxt.textContent = r.masked ? (tr('بعتنالك كود على')+' '+r.masked) : tr('بعتنالك كود على بريد الاسترداد');
sh.querySelector('#fgStep2').classList.remove('hidden');
toast(tr('بعتنالك كود على بريد الاسترداد'),3000);
};
sh.querySelector('#fgDone').onclick=async function(){
var u=(sh.querySelector('#fgUser').value||'').trim().toLowerCase();
var c=(sh.querySelector('#fgCode').value||'').trim();
var p=sh.querySelector('#fgPass').value||'';
if(p.length<3) return toast(tr('كلمة السر ٣ حروف على الأقل'),2500);
var r=await sb.rpc('rec_confirm_reset',{p_user:u,p_code:c,p_newpass:p});
var d=(r&&r.data)||{};
if(d.error==='code') return toast(tr('الكود غلط'),2500);
if(d.error==='expired') return toast(tr('الكود انتهت صلاحيته'),2500);
if(!d.ok) return toast(tr('مش عارفين نغيّرها. جرّب تاني.'),3000);
sh.remove();
try{ var f=document.getElementById('fUser'); if(f) f.value=u; var pp=document.getElementById('fPass'); if(pp) pp.value=''; }catch(e){}
toast(tr('اتغيرت. ادخل بكلمة السر الجديدة'),4000);
};
}
var activeFriends=[];
async function loadActive(){
if(!sb||!myProfile) return;
try{ var r=await sb.rpc('active_friends'); activeFriends=(r.data||[]); }catch(e){ activeFriends=[]; }
renderActive();
}
function noteBubHTML(t){ t=(t||'').trim(); if(!t) return ''; return '<span class="noteBub on">'+esc(t.slice(0,30))+'</span>'; }
function renderActive(){
var host=document.getElementById('activeRow'); if(!host) return;
var mp=myProfile||{}; var myNote=(mp.note||'').trim();
var h='';
h+='<div class="act" id="myNoteBtn"><div class="actAva">'+avaHTML(mp)+'<span class="noteBub'+(myNote?' on':'')+'">'+(myNote?esc(myNote.slice(0,30)):'✎')+'</span></div><div class="actName">'+tr('نوتتك')+'</div></div>';
activeFriends.forEach(function(u){
h+='<div class="act" data-uid="'+esc(u.id)+'"><div class="actAva">'+avaHTML(u)+'<i class="onDot"></i>'+noteBubHTML(u.note)+'</div><div class="actName">'+esc(u.display_name||u.username||'')+'</div></div>';
});
host.innerHTML=h;
var mb=document.getElementById('myNoteBtn'); if(mb) mb.onclick=openNoteSheet;
Array.prototype.forEach.call(host.querySelectorAll('.act[data-uid]'),function(x){
x.onclick=async function(){
var uid=x.getAttribute('data-uid'); if(!uid) return;
var r=await sb.rpc('start_direct_chat',{other:uid}); if(r.error) return toast(r.error.message);
await loadChats(); var c2=chats.find(function(y){return y.conversation_id===r.data;}); if(c2) openChat(c2);
};
});
}
function openNoteSheet(){
var mp=myProfile||{};
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('نوتتك')+'</h4>'
+'<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">'+tr('تظهر فوق صورتك لأصحابك لمدة ٢٤ ساعة')+'</div>'
+'<textarea id="noteTxt" maxlength="60" rows="2" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);resize:none">'+esc(mp.note||'')+'</textarea>'
+'<button id="noteSave" class="btn" style="margin-top:10px">'+tr('حفظ النوتة')+'</button>'
+'<button id="noteClear" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('مسح النوتة')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
async function saveNote(v){
var r=await sb.rpc('set_note',{t:v});
if(r.error){ toast(r.error.message); return; }
myProfile.note=(v||'').trim()||null;
sh.remove(); renderActive();
toast(myProfile.note?tr('اتحفظت النوتة'):tr('اتمسحت النوتة'));
}
sh.querySelector('#noteSave').onclick=function(){ saveNote(sh.querySelector('#noteTxt').value); };
sh.querySelector('#noteClear').onclick=function(){ saveNote(''); };
}
function renderChats(){const q=($('#searchChats').value||'').trim().toLowerCase();const box=$('#chatList');box.innerHTML='';const list=chats.filter(c=>!requestConvs.has(c.conversation_id)).filter(c=>(c.is_group||c.last_kind)&&(!q||(c.peer_name||'').toLowerCase().includes(q))&&(chatFilter==='archived'?archivedConvs.has(c.conversation_id):(!archivedConvs.has(c.conversation_id)&&(chatFilter==='all'||(chatFilter==='unread'&&(c.unread>0||flaggedConvs.has(c.conversation_id)))||(chatFilter==='pinned'&&c.pinned)||(chatFilter==='groups'&&c.is_group)))));if(!list.length){box.innerHTML=`<div class="empty"><span class="big">💬</span>مفيش محادثات لسه.<br>روح لـ «الأشخاص» ودور على حد وابدأ كلام.</div>`;return;}list.forEach(c=>{const p={avatar_emoji:c.avatar_url||c.peer_emoji,avatar_color:c.peer_color};const row=el('div','row');row.dataset.cid=c.conversation_id;row.innerHTML=`${selMode?`<div class="selchk ${selSet.has(c.conversation_id)?'on':''}">${selSet.has(c.conversation_id)?'✓':''}</div>`:''}${avaHTML(p)}<div class="row-main"><div class="row-top"><div class="row-name">${c.pinned?'📌 ':''}${esc(nickMap.get(c.conversation_id)||c.peer_name||'إيلاف')}${c.is_group?' 👥':''}${mutedConvs.has(c.conversation_id)?' 🔇':''}</div><div class="row-time">${c.last_at?timeShort(c.last_at):''}</div></div><div class="row-top"><div class="row-prev ${(c.unread>0||flaggedConvs.has(c.conversation_id))?'unread':''}" ${hasDraft(c.conversation_id)?'style="color:var(--pink);font-weight:800"':''}>${esc(previewOf(c))}</div>${(c.unread>0||flaggedConvs.has(c.conversation_id))?`<div class="badge">${c.unread>0?c.unread:1}</div>`:''}</div></div>`;row.onclick=()=>{ if(c._lp){ c._lp=false; return; } if(selMode){ toggleSel(c.conversation_id); return; } openChat(c); };
let lpT=null;
row.addEventListener('pointerdown',()=>{ if(selMode) return; lpT=setTimeout(()=>{ lpT=null; c._lp=true; chatSheet(c); },550); });
row.addEventListener('pointerup',()=>{ if(lpT){ clearTimeout(lpT); lpT=null; } });
row.addEventListener('pointermove',()=>{ if(lpT){ clearTimeout(lpT); lpT=null; } });
box.appendChild(row);});}
function askSheet(title,okText){
return new Promise(res=>{
const sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+esc(title)+'</h4><div style="font-size:13px;color:var(--muted);line-height:1.9;margin-bottom:14px">هتتشال من عندك انت بس، ومش هتتشال من عند الطرف التاني.</div><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="ok" style="width:100%;border:0;background:transparent;padding:15px;font-family:inherit;font-size:15px;font-weight:900;color:#E00050">'+esc(okText||'موافق')+'</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">إلغاء</button></div>';
document.body.appendChild(sh);
sh.onclick=(e)=>{ if(e.target===sh){ sh.remove(); res(false); } };
sh.querySelector('[data-a=ok]').onclick=()=>{ sh.remove(); res(true); };
sh.querySelector('[data-a=no]').onclick=()=>{ sh.remove(); res(false); };
});
}
function toggleSel(id){ if(selSet.has(id)) selSet.delete(id); else selSet.add(id); renderChats(); paintSel(); }
function paintSel(){ const bar=$('#selBar'); if(!bar) return; bar.classList.toggle('hidden',!selMode); $('#selCount').textContent=String(selSet.size); }
function enterSel(){ selMode=true; selSet=new Set(); renderChats(); paintSel(); }
function exitSel(){ selMode=false; selSet=new Set(); renderChats(); paintSel(); }
async function selDo(a){
const ids=Array.from(selSet); if(!ids.length) return;
if(a==='del'){ const ok=await askSheet('حذف '+ids.length+' محادثة؟','حذف'); if(!ok) return; }
toast('لحظة...',1200);
for(const id of ids){
try{
if(a==='unread') await sb.rpc('set_unread_flag',{p_conv:id,p_on:true});
else if(a==='arch') await sb.rpc('archive_chat',{p_conv:id,p_on:true});
else if(a==='mute') await sb.rpc('set_muted',{p_conv:id,p_on:true});
else if(a==='del') await sb.rpc('hide_conversation',{conv:id});
}catch(e){}
if(a==='unread') flaggedConvs.add(id);
if(a==='arch') archivedConvs.add(id);
if(a==='mute') mutedConvs.add(id);
if(a==='del'){ hiddenConvs.add(id); chats=chats.filter(x=>x.conversation_id!==id); }
}
if(a==='del'){ await loadChats(); }
exitSel();
toast(a==='unread'?'اتعلموا كغير مقروء':a==='arch'?'اتأرشفوا':a==='mute'?'اتكتموا':'اتشالوا من عندك',1800);
}
document.addEventListener('click',(e)=>{ const b=e.target.closest&&e.target.closest('#selBtn'); if(b){ selMode?exitSel():enterSel(); } });
document.addEventListener('click',(e)=>{ const b=e.target.closest&&e.target.closest('#selBar button'); if(b){ const a=b.dataset.sa; if(a==='x') exitSel(); else selDo(a); } });
$('#searchChats').oninput=renderChats;
document.querySelectorAll('[data-cf]').forEach(b=>{ b.onclick=()=>{ chatFilter=b.dataset.cf; document.querySelectorAll('[data-cf]').forEach(x=>x.classList.toggle('on',x===b)); renderChats(); }; });
let peopleTimer=null;
document.addEventListener('click',async(e)=>{
const t=e.target.closest&&e.target.closest('[data-fbtn]');
if(!t) return;
e.stopPropagation();
const uid=t.getAttribute('data-fbtn');
try{
const r=await sb.rpc('friend_request',{p_user:uid});
if(r.error) return toast(r.error.message,3000);
const st=r.data||'out';
t.innerHTML=friendBtnHTML(st);
if(st==='friends') toast(tr('بقيتوا أصدقاء'),1800);
else toast(tr('اتبعت طلب صداقة'),1800);
await loadFriends();
}catch(err){ toast(String(err&&err.message||err),3000); }
},true);
$('#searchPeople').oninput=()=>{clearTimeout(peopleTimer);const q=($('#searchPeople').value||'').trim();if(!q){$('#peopleList').innerHTML=`<div class="empty"><span class="big">🙋‍♀️</span>اكتب اسم مستخدم وابدأ كلام</div>`;return;}peopleTimer=setTimeout(()=>searchPeople(q),280);};
let friendSet=new Set(), friendReqList=[];
async function loadFriends(){
try{ const r=await sb.rpc('my_friends'); friendSet=new Set((r.data||[]).map(x=>x.id)); }catch(e){ friendSet=new Set(); }
try{ const r2=await sb.rpc('friend_requests'); friendReqList=r2.data||[]; }catch(e){ friendReqList=[]; }
const row=$('#friendReqRow');
if(row){
row.classList.toggle('hidden', !friendReqList.length);
const t=$('#friendReqTxt');
if(t) t.textContent=tr('طلبات الصداقة')+' ('+friendReqList.length+')';
}
}
function friendBtnHTML(st){
if(st==='friends') return '<span class="fbtn ok">✓ '+tr('صديق')+'</span>';
if(st==='out') return '<span class="fbtn wait">⏳ '+tr('مطلوب')+'</span>';
if(st==='in') return '<span class="fbtn in">🤝 '+tr('قبول')+'</span>';
return '<span class="fbtn add">＋ '+tr('أضف')+'</span>';
}
async function refreshFriendBtns(container, list){
for(const p of list){
try{
const st=await sb.rpc('friend_state',{p_user:p.id});
const elb=container.querySelector('[data-fbtn="'+p.id+'"]');
if(elb) elb.innerHTML=friendBtnHTML(st.data||'none');
}catch(e){}
}
}
async function openFriendRequests(){
const sh=el('div','sheet');
const rows=friendReqList.map(function(r){
return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)"><div style="width:44px;height:44px">'+avaHTML({avatar_emoji:r.avatar_emoji,avatar_color:r.avatar_color},'av')+'</div><div style="flex:1"><div style="font-weight:900">'+esc(r.display_name)+'</div><div style="font-size:12px;color:var(--muted)">@'+esc(r.username||'')+'</div></div><button data-acc="'+r.id+'" style="border:0;border-radius:12px;padding:9px 14px;background:var(--pink);color:#fff;font-family:inherit;font-weight:900">'+tr('قبول')+'</button><button data-dec="'+r.id+'" style="border:0;border-radius:12px;padding:9px 12px;background:#F2F2F7;color:var(--ink);font-family:inherit;font-weight:900">'+tr('رفض')+'</button></div>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('طلبات الصداقة')+'</h4>'+(rows||'<div class="hint">'+tr('مفيش طلبات')+'</div>')+'<button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-acc]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('friend_respond',{p_id:b.getAttribute('data-acc'),p_accept:true});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadFriends(); toast(tr('بقيتوا أصدقاء'),1800);
};});
sh.querySelectorAll('[data-dec]').forEach(function(b){ b.onclick=async function(){
const r=await sb.rpc('friend_respond',{p_id:b.getAttribute('data-dec'),p_accept:false});
if(r.error) return toast(r.error.message,3000);
sh.remove(); await loadFriends(); toast(tr('اترفض الطلب'),1600);
};});
}
document.addEventListener('click',(e)=>{ const r=e.target.closest&&e.target.closest('#friendReqRow'); if(r) openFriendRequests(); });
async function searchPeople(q){const{data,error}=await sb.rpc('search_users',{q});if(error)return;const box=$('#peopleList');box.innerHTML='';if(!data||!data.length){box.innerHTML=`<div class="empty">مفيش حد بالاسم ده.<br>قول لصاحبك يعمل حساب على إيلاف.</div>`;return;}data.forEach(p=>{const row=el('div','row');row.innerHTML=`${avaHTML(p)}<div class="row-main"><div class="row-name">${esc(p.display_name)}</div><div class="row-prev">@${esc(p.username)}</div></div><span data-fbtn="${p.id}" style="cursor:pointer">${friendBtnHTML(friendSet.has(p.id)?'friends':'none')}</span>`;row.onclick=async()=>{const{data:cid,error:e2}=await sb.rpc('start_direct_chat',{other:p.id});if(e2)return toast(e2.message);await loadChats();const c=chats.find(x=>x.conversation_id===cid)||{conversation_id:cid,peer_id:p.id,peer_name:p.display_name,peer_emoji:p.avatar_emoji,peer_color:p.avatar_color};openChat(c);};box.appendChild(row);});refreshFriendBtns(box,data);}
function applyWallpaper(id){const m=$('#msgs');if(!m)return;const w=wallMap.get(id),t=themeMap.get(id);m.className='msgs'+(w?' wp-'+w:'')+(t?' th-'+t:'');}
async function openChat(c){current=c;try{applyWallpaper(c.conversation_id);}catch(e){}try{const dr=getDraft(c.conversation_id);inp.value=dr||'';inp.style.height='auto';if(dr)inp.style.height=Math.min(120,inp.scrollHeight)+'px';$('#sendBtn').classList.toggle('hidden',!inp.value.trim());$('#micBtn').classList.toggle('hidden',!!inp.value.trim());}catch(e){}try{$('#app').classList.remove('nochat');}catch(e){}try{setTimeout(applyBlockUI,80);}catch(e){}$('#mainScreen').classList.add('hidden');$('#chatScreen').classList.remove('hidden');const holder=$('#chatAv');const html=avaHTML({avatar_emoji:c.avatar_url||c.peer_emoji,avatar_color:c.peer_color},'av sm');const tmp=document.createElement('div');tmp.innerHTML=html;const avNew=tmp.firstElementChild;if(avNew){avNew.id='chatAv';holder.replaceWith(avNew);}$('#chatName').textContent=nickMap.get(c.conversation_id)||c.peer_name||'إيلاف';$('#chatStatus').textContent=c.is_group?'محادثة جماعية':'';groupMembers=new Map();if(c.is_group){try{loadGroupMembers(c.conversation_id);}catch(e){}}msgs=[];rx=new Map();peerReadAt=null;starSet=new Set();pinnedMsgId=null;try{var pb=document.getElementById('pinBar');if(pb){pb.style.display='none';pb.innerHTML='';}}catch(e){}$('#msgs').innerHTML=`<div class="chat-empty"><div><img data-mascot="1"><br>ابدأ الكلام مع ${esc(c.peer_name||'')}</div></div>`;try{await loadStarsAndPin(c.conversation_id);}catch(e){}await loadMessages();try{renderPinBar();}catch(e){}await markRead();joinTyping();setTimeout(()=>$('#msgInput').focus(),80);}
function closeChat(){current=null;try{$('#app').classList.add('nochat');}catch(e){}if(typingChannel){sb.removeChannel(typingChannel);typingChannel=null;}$('#chatScreen').classList.add('hidden');$('#mainScreen').classList.remove('hidden');loadChats();}
(function(){
var scr=document.getElementById('chatScreen'); if(!scr)return;
var sx=0,sy=0,dx=0,active=false,dir=null,EDGE=28;
function reset(){ if(active){ scr.style.transition='transform .18s ease'; scr.style.transform=''; } active=false; dx=0; dir=null; }
scr.addEventListener('touchstart',function(e){
if(e.touches.length!==1) return;
var t=e.touches[0];
if(t.clientX>EDGE) return;
if(!current) return;
sx=t.clientX; sy=t.clientY; dx=0; dir=null; active=true;
scr.style.transition='none';
},{passive:true,capture:true});
scr.addEventListener('touchmove',function(e){
if(!active) return;
var t=e.touches[0];
var mx=t.clientX-sx, my=t.clientY-sy;
if(dir===null){
if(Math.abs(mx)<8 && Math.abs(my)<8) return;
dir=(mx>0 && Math.abs(mx)>Math.abs(my))?'h':'v';
if(dir==='v'){ reset(); return; }
}
if(dir!=='h') return;
e.stopPropagation(); e.preventDefault();
dx=Math.max(0,mx);
scr.style.transform='translateX('+Math.min(dx,window.innerWidth*0.7)+'px)';
},{passive:false,capture:true});
function end(e){
if(!active) return;
var go=(dir==='h' && dx>Math.max(90,window.innerWidth*0.22));
active=false; dx=0; dir=null;
if(go){
if(e) e.stopPropagation();
scr.style.transition='transform .15s ease';
scr.style.transform='translateX(100%)';
setTimeout(function(){
closeChat();
scr.style.transition='none'; scr.style.transform='';
setTimeout(function(){ scr.style.transition=''; },30);
},150);
} else { reset(); }
}
scr.addEventListener('touchend',end,{capture:true});
scr.addEventListener('touchcancel',end,{capture:true});
})();
var SIGN_CACHE={};
async function signMedia(u){
if(!u) return u;
var p=null;
if(u.indexOf('media/')===0) p=u.slice(6);
else { var mm=u.match(/\/object\/public\/media\/(.+)$/); if(mm) p=decodeURIComponent(mm[1]); }
if(!p) return u;
if(SIGN_CACHE[p] && SIGN_CACHE[p].exp>Date.now()+60000) return SIGN_CACHE[p].url;
try{ var r=await sb.storage.from('media').createSignedUrl(p,3600); if(r.data&&r.data.signedUrl){ SIGN_CACHE[p]={url:r.data.signedUrl,exp:Date.now()+3300000}; return r.data.signedUrl; } }catch(e){}
return u;
}
async function signMsgs(arr){ for(var i=0;i<(arr||[]).length;i++){ var m=arr[i]; if(m&&m.media_url) m.media_url=await signMedia(m.media_url); } return arr; }
async function loadMessages(){try{await sb.rpc('purge_expired_messages',{p_conv:current.conversation_id});}catch(e){}const{data,error}=await sb.from('messages').select('*').eq('conversation_id',current.conversation_id).order('server_created_at',{ascending:true}).limit(300);if(error){toast(error.message);return;}var _now=Date.now();msgs=(data||[]).filter(m=>!hiddenSet.has(m.id)&&(!m.expires_at||new Date(m.expires_at).getTime()>_now));await signMsgs(msgs);const ids=msgs.map(m=>m.id);if(ids.length){const{data:r}=await sb.from('reactions').select('*').in('message_id',ids);rx=new Map();(r||[]).forEach(x=>{const a=rx.get(x.message_id)||[];a.push(x);rx.set(x.message_id,a);});}await loadPeerRead();renderMessages();scrollBottom();}
async function loadPeerRead(){const{data}=await sb.from('conversation_members').select('user_id,last_read_at').eq('conversation_id',current.conversation_id).neq('user_id',me.id);peerReadAt=(data||[]).reduce((acc,r)=>(!acc||r.last_read_at>acc?r.last_read_at:acc),null);}
async function markRead(){if(!current)return;await sb.rpc('mark_read',{conv:current.conversation_id});if(flaggedConvs.has(current.conversation_id)){flaggedConvs.delete(current.conversation_id);try{await sb.rpc('set_unread_flag',{p_conv:current.conversation_id,p_on:false});}catch(e){}renderChats();}}
function scrollBottom(){const m=$('#msgs');m.scrollTop=m.scrollHeight;}
function fmtDur(ms){const s=Math.max(1,Math.round((ms||0)/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
let replyTarget=null;
function replyQuote(m){ if(!m) return ''; if(m.kind==='image')return '📷 صورة'; if(m.kind==='voice')return '🎤 رسالة صوتية'; if(m.media_url&&/\.(mp4|webm|mov|m4v)$/i.test(m.media_url))return '🎥 فيديو'; return (m.body||'').slice(0,90); }
function setReply(m){
replyTarget=m;
const bar=document.getElementById('replyBar'); if(!bar) return;
if(!m){ bar.classList.add('hidden'); return; }
bar.classList.remove('hidden');
const who=(m.sender_id===me.id)?'رسالتك':((current&&current.peer_name)||'إيلاف');
document.getElementById('replyWho').textContent='رد على '+who;
document.getElementById('replyTxt').textContent=replyQuote(m);
const inp=document.getElementById('msgInput'); if(inp) inp.focus();
}
function linkify(text){const e=esc(text);return e.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;word-break:break-all">$1</a>');}
function sysText(raw){
var o=null;
try{ o=JSON.parse(raw||'{}'); }catch(e){ o={t:'text',text:String(raw||'')}; }
var t=o.t||'text', by=o.by||'', name=o.name||'';
if(t==='join'){ return by&&by!==name ? tr('{by} ضاف {name}').replace('{by}',by).replace('{name}',name) : tr('{name} انضم للمجموعة').replace('{name}',name); }
if(t==='leave'){ return tr('{name} خرج من المجموعة').replace('{name}',name); }
if(t==='rename'){ return tr('الاسم اتغير لـ {text}').replace('{text}',o.text||''); }
return o.text||'';
}
function renderMessages(){const box=$('#msgs');box.innerHTML='';if(!msgs.length){box.innerHTML=`<div class="chat-empty"><div><img data-mascot="1"><br>مفيش رسايل لسه.. ابدأ إنت</div></div>`;return;}let lastDay='';msgs.forEach((m,i)=>{const d=new Date(m.server_created_at).toDateString();if(d!==lastDay){lastDay=d;box.appendChild(el('div','day',esc(dayLabel(m.server_created_at))));}const mine=m.sender_id===me.id;const prev=msgs[i-1];const showAv=!mine&&(!prev||prev.sender_id!==m.sender_id);const wrap=el('div','mwrap'+(mine?' me':''));const p=mine?myProfile:(profiles.get(m.sender_id)||{avatar_emoji:'🙂',avatar_color:'#B9B9C7'});wrap.innerHTML=`<div class="mav" style="background:${esc(p.avatar_color)};visibility:${showAv?'visible':'hidden'}${isPhoto(p)?";background-image:url('"+esc(p.avatar_emoji)+"');background-size:cover;background-position:center":""}">${isPhoto(p)?'':esc(p.avatar_emoji)}</div>`;if(m.kind==='system'){box.appendChild(el('div','sys-line',esc(sysText(m.body))));return;}
if(m.kind==='text'&&m.body&&(m.body.indexOf('📞')===0||m.body.indexOf('📹')===0)){box.appendChild(el('div','call-line',esc(m.body)));return;}const qq=(()=>{ if(!m.reply_to_id) return ''; const q=msgs.find(x=>x.id===m.reply_to_id); if(!q) return ''; return '<div class="quoted" style="border-inline-start:3px solid rgba(255,255,255,.55);padding:4px 8px;margin-bottom:6px;border-radius:8px;background:rgba(0,0,0,.09);font-size:12px;text-align:start"><b style="display:block;font-size:11px;opacity:.85">'+(q.sender_id===me.id?'إنت':esc((current&&current.peer_name)||'إيلاف'))+'</b>'+esc(replyQuote(q))+'</div>'; })();
const gq=(current&&current.is_group&&!mine)?('<div class="gname" style="font-size:11.5px;font-weight:900;color:var(--pink);margin-bottom:3px;text-align:start">'+esc((groupMembers.get(m.sender_id)||{}).display_name||'إيلاف')+'</div>'):'';
const b=el('div','bubble '+(mine?'mine':'other'));
if(m.kind==='file'){
b.innerHTML=gq+qq+`<a href="${esc(m.media_url)}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none"><span style="font-size:26px">📄</span><span style="max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:700">${esc(m.body||'ملف')}</span></a><span class="t">${clockOf(m.server_created_at)}</span>`;
}else if(m.kind==='contact'){
var ct={};try{ct=JSON.parse(m.body||'{}');}catch(e){}
b.innerHTML=gq+qq+`<div class="ctcard" data-uid="${esc(ct.id||'')}" style="display:flex;align-items:center;gap:10px;min-width:170px"><span style="width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:${esc(ct.color||'#EC1B6E')};font-size:18px">${esc(ct.emoji||'👤')}</span><span><b style="display:block;font-size:14px">${esc(ct.name||'')}</b><span style="font-size:12px;opacity:.75">@${esc(ct.username||'')}</span></span></div><span class="t">${clockOf(m.server_created_at)}</span>`;
var cc=b.querySelector('.ctcard');
if(cc)cc.onclick=async function(){var uid=cc.getAttribute('data-uid');if(!uid)return;var r=await sb.rpc('start_direct_chat',{other:uid});if(r.error)return toast(r.error.message);await loadChats();var c2=chats.find(function(x){return x.conversation_id===r.data;});if(c2)openChat(c2);};
}else if(m.kind==='gif'){
b.style.background='transparent';b.style.padding='0';b.style.boxShadow='none';b.style.borderRadius='0';
b.innerHTML=gq+qq+`<video src="${esc(m.media_url)}" autoplay loop muted playsinline style="width:180px;height:180px;object-fit:cover;border-radius:20px;display:block"></video><span class="t">${clockOf(m.server_created_at)}</span>`;
}else if(m.kind==='sticker'){
b.style.background='transparent';b.style.padding='0';b.style.boxShadow='none';b.style.borderRadius='0';
b.innerHTML=gq+qq+`<div style="position:relative;display:inline-block"><video src="${esc(m.media_url)}" autoplay loop muted playsinline style="width:180px;height:180px;object-fit:cover;border-radius:20px;display:block"></video><button class="stkmute" style="position:absolute;top:8px;left:8px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:15px;display:grid;place-items:center">🔇</button></div><span class="t">${clockOf(m.server_created_at)}</span>`;
const sv=b.querySelector('video'),smb=b.querySelector('.stkmute');
smb.onclick=(e)=>{e.stopPropagation();sv.muted=!sv.muted;if(!sv.muted){try{sv.play();}catch(x){}}smb.textContent=sv.muted?'🔇':'🔊';};
try{sv.setAttribute('preload','auto');}catch(x){}
const forcePaint=function(){try{if(sv.readyState>=2&&sv.paused){var pr=sv.play();if(pr&&pr.catch)pr.catch(function(){});}}catch(x){}};
sv.addEventListener('loadeddata',forcePaint);
sv.addEventListener('canplay',forcePaint);
sv.addEventListener('stalled',forcePaint);
sv.addEventListener('error',function(){
try{sv.style.display='none';}catch(x){}
var fb=document.createElement('div');
fb.style.cssText='width:180px;height:180px;border-radius:20px;background:var(--pink-soft);display:grid;place-items:center;font-size:12.5px;font-weight:900;color:var(--pink);text-align:center;padding:12px';
fb.textContent=tr('الاستيكر مش راضي يفتح');
if(sv.parentNode)sv.parentNode.insertBefore(fb,sv);
});
if('IntersectionObserver' in window){try{new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)forcePaint();});},{threshold:.15}).observe(sv);}catch(x){}}
setTimeout(forcePaint,700);
}else if(m.kind==='text'&&m.media_url&&/\.(mp4|webm|mov|m4v)$/i.test(m.media_url)){b.innerHTML=gq+qq+`<video class="photo" src="${esc(m.media_url)}" controls playsinline preload="metadata"></video><span class="t">${clockOf(m.server_created_at)}</span>`;}else if(m.kind==='image'){if(m.once){if(m.once_opened_at){b.innerHTML=gq+qq+'<div style="display:flex;align-items:center;gap:8px;opacity:.8"><span style="font-size:20px">👁</span><span style="font-size:13px;font-weight:800">'+tr('الصورة اتفتحت واختفت')+'</span></div><span class="t">'+clockOf(m.server_created_at)+'</span>';}else if(m.sender_id===me.id){b.innerHTML=gq+qq+'<div style="display:flex;align-items:center;gap:8px;opacity:.9"><span style="font-size:20px">👁</span><span style="font-size:13px;font-weight:800">'+tr('صورة تشوفها مرة واحدة')+'</span></div><span class="t">'+clockOf(m.server_created_at)+'</span>';}else{b.innerHTML=gq+qq+'<button data-openonce style="border:0;background:rgba(0,0,0,.18);color:inherit;border-radius:14px;padding:12px 14px;font-family:inherit;font-size:13.5px;font-weight:900;display:flex;align-items:center;gap:8px"><span style="font-size:20px">👁</span>'+tr('افتح الصورة مرة واحدة')+'</button><span class="t">'+clockOf(m.server_created_at)+'</span>';b.querySelector('[data-openonce]').onclick=function(){openOnceViewer(m);};}}else{b.innerHTML=gq+qq+`<img class="photo" src="${esc(m.media_url)}" alt=""><span class="t">${clockOf(m.server_created_at)}</span>`;b.querySelector('img').onclick=()=>{$('#lbImg').src=m.media_url;$('#lightbox').classList.remove('hidden');};}}else if(m.kind==='voice'){b.innerHTML=gq+qq+`<div class="voice"><button data-play>▶</button><div class="wave">${Array.from({length:18},()=>`<i style="height:${4+Math.round(Math.random()*14)}px"></i>`).join('')}</div><div class="vdur">${fmtDur(m.duration_ms)}</div><button data-spd style="width:auto;padding:0 8px;border-radius:10px;font-size:11px;font-weight:800">${voiceRate}×</button></div><span class="t">${clockOf(m.server_created_at)}</span>`;b.querySelector('[data-play]').onclick=(ev)=>playVoice(ev.currentTarget,m.media_url);const spd=b.querySelector('[data-spd]');if(spd)spd.onclick=(ev)=>{ev.stopPropagation();voiceRate=voiceRate===1?1.5:(voiceRate===1.5?2:1);if(audioEl)audioEl.playbackRate=voiceRate;spd.textContent=voiceRate+'×';toast('سرعة التشغيل '+voiceRate+'×',1500);};}else{b.innerHTML=gq+qq+linkify(m.body||'')+(m.edited_at?'<span style="font-size:10.5px;opacity:.7;margin-inline-end:4px">'+tr('تم التعديل')+'</span>':'')+`<span class="t">${clockOf(m.server_created_at)}</span>`;}b.dataset.mid=m.id;if(m.fwd){var fl=document.createElement('div');fl.textContent='↪️ '+tr('تم التوجيه');fl.style.cssText='font-size:10.5px;font-weight:800;opacity:.72;margin-bottom:3px';b.insertBefore(fl,b.firstChild);}b.ondblclick=()=>react(m.id,'❤️');let holdTimer=null;let sx=0,sy=0,sw=false;
b.addEventListener('touchstart',(e)=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;sw=false;},{passive:true});
b.addEventListener('touchmove',(e)=>{const t=e.touches[0];const dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);if(dx>20&&dy<35){sw=true;b.style.transform='translateX('+Math.min(dx*0.6,70)+'px)';}},{passive:true});
b.addEventListener('touchend',()=>{b.style.transform='';if(sw){setReply(m);sw=false;}});b.addEventListener('touchstart',()=>{holdTimer=setTimeout(()=>reactPicker(m.id),480);},{passive:true});b.addEventListener('touchend',()=>clearTimeout(holdTimer));b.addEventListener('contextmenu',(e)=>{e.preventDefault();if(msgSelMode){toggleSelMsg(m.id);return;}reactPicker(m.id);});if(starSet.has(m.id)){var stx=document.createElement('span');stx.textContent='⭐';stx.style.cssText='font-size:10px;margin-inline-start:4px;opacity:.95';var ttx=b.querySelector('.t');if(ttx)ttx.appendChild(stx);else b.appendChild(stx);}
if(msgSelMode){wrap.classList.add('selwrap');b.addEventListener('click',function(ev){if(msgSelMode){ev.preventDefault();ev.stopPropagation();toggleSelMsg(m.id);}},true);var chk=document.createElement('div');chk.className='selchk2'+(msgSelSet.has(m.id)?' on':'');chk.textContent=msgSelSet.has(m.id)?'✓':'';wrap.insertBefore(chk,wrap.firstChild);}
wrap.appendChild(b);box.appendChild(wrap);const rs=rx.get(m.id);if(rs&&rs.length){const counts={};rs.forEach(r=>counts[r.emoji]=(counts[r.emoji]||0)+1);const line=el('div','rx');line.style.alignSelf=mine?'flex-start':'flex-end';line.innerHTML=Object.entries(counts).map(([e,n])=>`<span>${e}${n>1?' '+n:''}</span>`).join('');box.appendChild(line);}const isLastMine=mine&&!msgs.slice(i+1).some(x=>x.sender_id===me.id);if(isLastMine){const seen=peerReadAt&&new Date(peerReadAt)>=new Date(m.server_created_at);const meta=el('div','meta me');meta.innerHTML=seen?'<span class="seen">'+tr('تم القراءة ✓✓')+'</span>':'<span>'+tr('تم الإرسال ✓')+'</span>';box.appendChild(meta);}});}
let voiceRate=1;
function playVoice(btn,url){if(audioEl){audioEl.pause();audioEl=null;}audioEl=new Audio(url);audioEl.playbackRate=voiceRate;btn.textContent='⏸';audioEl.onended=()=>{btn.textContent='▶';};audioEl.play().catch(()=>toast('مش قادر أشغل الرسالة'));}
function reactPicker(mid){
const m=msgs.find(x=>x.id===mid); if(!m) return;
const mine=m.sender_id===me.id;
const RX1=['❤️','😆','😮','😢','😡','👍'];
const RX2=['😍','🔥','👏','🙏','💯','😂','🎉','🤍'];
const sheet=el('div','sheet');
sheet.style.alignItems='center';
const btn=(e)=>`<button data-e="${e}" style="border:0;background:transparent;font-size:27px;line-height:1;padding:2px 4px">${e}</button>`;
const row=(arr)=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;background:#fff;border-radius:26px;padding:8px 10px;box-shadow:0 12px 28px rgba(0,0,0,.18);margin-bottom:10px;direction:ltr">${arr.map(btn).join('')}<button data-more style="border:0;background:#F1F1F7;border-radius:50%;width:34px;height:34px;font-size:17px;flex:none">＋</button></div>`;
const item=(act,label,icon)=>`<button data-act="${act}" style="display:flex;align-items:center;justify-content:space-between;width:100%;border:0;background:#fff;padding:14px 18px;font-family:inherit;font-size:15.5px;font-weight:700;color:#14141B;border-bottom:1px solid #F0F0F4"><span>${label}</span><span style="font-size:17px">${icon}</span></button>`;
sheet.innerHTML=`<div style="width:min(420px,92vw);padding:10px 8px">
<div id="rxRow">${row(RX1)}</div>
<div id="rxRow2" style="display:none">${row(RX2)}</div>
<div style="background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 12px 28px rgba(0,0,0,.18)">
${item('reply','رد','↩')}
${item('forward','إعادة توجيه','➦')}
${item('more','المزيد','⋯')}
</div>
</div>`;
const close=()=>sheet.remove();
sheet.querySelectorAll('[data-e]').forEach(b=>b.onclick=async()=>{ await react(mid,b.dataset.e); close(); });
const more=sheet.querySelector('[data-more]');
if(more) more.onclick=()=>{ const r2=sheet.querySelector('#rxRow2'); const r1=sheet.querySelector('#rxRow'); const show=r2.style.display==='none'; r2.style.display=show?'block':'none'; r1.style.display=show?'none':'block'; };
const act=(a)=>sheet.querySelector(`[data-act="${a}"]`);
act('reply').onclick=()=>{ close(); setReply(m); };
act('forward').onclick=()=>{ close(); forwardPicker(m); };
act('more').onclick=()=>{ close(); moreActions(m); };
sheet.onclick=(e)=>{ if(e.target===sheet) close(); };
document.getElementById('app').appendChild(sheet);
}
function forwardPicker(m){
const sheet=el('div','sheet');
const rows=(chats||[]).map(c=>`<div class="row" data-c="${c.conversation_id}" style="cursor:pointer"><div class="av sm" style="background:${esc(c.peer_color||'#EC1B6E')}">${esc(c.peer_emoji||'🙂')}</div><div class="row-main"><div class="row-name">${esc(c.peer_name||'إيلاف')}</div><div class="row-prev">${esc(c.is_group?'محادثة جماعية':'محادثة')}</div></div></div>`).join('');
sheet.innerHTML=`<div class="body"><h4>إعادة توجيه إلى</h4><div style="max-height:52vh;overflow:auto">${rows||'<div class="hint">مفيش محادثات</div>'}</div><button class="btn ghost" data-x>إلغاء</button></div>`;
sheet.querySelectorAll('[data-c]').forEach(r=>r.onclick=async()=>{
const cid=r.dataset.c;
sheet.remove();
const row={id:crypto.randomUUID(),conversation_id:cid,sender_id:me.id,kind:m.kind,body:m.body||null,media_url:m.media_url||null,duration_ms:m.duration_ms||null,reply_to_id:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};
const{error}=await sb.from('messages').insert(row);
if(error) return toast('مش قادر أحوّل الرسالة: '+error.message);
toast('الرسالة اتحوّلت ✅',2200);
if(current&&current.conversation_id===cid) loadMessages();
});
sheet.querySelector('[data-x]').onclick=()=>sheet.remove();
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
document.getElementById('app').appendChild(sheet);
}
async function loadStarsAndPin(cid){
try{ const{data}=await sb.from('message_stars').select('message_id').eq('user_id',me.id).eq('conversation_id',cid); starSet=new Set((data||[]).map(x=>x.message_id)); }catch(e){ starSet=new Set(); }
try{ const{data}=await sb.from('message_pins').select('message_id').eq('conversation_id',cid).maybeSingle(); pinnedMsgId=data?data.message_id:null; }catch(e){ pinnedMsgId=null; }
try{ const{data}=await sb.from('message_hides').select('message_id').eq('user_id',me.id).eq('conversation_id',cid); hiddenSet=new Set((data||[]).map(x=>x.message_id)); }catch(e){ hiddenSet=new Set(); }
try{ const{data}=await sb.from('conversation_settings').select('ttl_seconds').eq('conversation_id',cid).maybeSingle(); ttlSec=data?(data.ttl_seconds||0):0; }catch(e){ ttlSec=0; }
renderPinBar();
}
function renderPinBar(){
var ms=document.getElementById('msgs'); if(!ms||!ms.parentNode) return;
var bar=document.getElementById('pinBar');
if(!bar){ bar=document.createElement('div'); bar.id='pinBar'; ms.parentNode.insertBefore(bar, ms); }
if(!pinnedMsgId){ bar.style.display='none'; bar.innerHTML=''; return; }
var m=msgs.find(function(x){return x.id===pinnedMsgId;});
if(!m){ bar.style.display='none'; bar.innerHTML=''; return; }
bar.style.cssText='display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--card,#fff);border-bottom:1px solid var(--line);cursor:pointer';
bar.innerHTML='<span style="font-size:15px">📌</span><div style="flex:1;overflow:hidden"><div style="font-size:11px;font-weight:900;color:var(--pink)">'+tr('رسالة مثبتة')+'</div><div style="font-size:12.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink)">'+esc(replyQuote(m))+'</div></div><button id="pinClose" style="border:0;background:transparent;color:var(--muted);font-size:17px;cursor:pointer;padding:4px 6px">✕</button>';
bar.onclick=function(e){
if(e.target && e.target.id==='pinClose'){ unpinMessage(); return; }
var node=document.querySelector('[data-mid="'+pinnedMsgId+'"]'); if(node) node.scrollIntoView({block:'center',behavior:'smooth'});
};
}
async function toggleStar(m){
var on=starSet.has(m.id);
if(on){ starSet.delete(m.id); try{ await sb.from('message_stars').delete().eq('user_id',me.id).eq('message_id',m.id); }catch(e){} }
else { starSet.add(m.id); try{ await sb.from('message_stars').insert({user_id:me.id,message_id:m.id,conversation_id:current.conversation_id}); }catch(e){} }
renderMessages(); toast(on?tr('النجمة اتشالت'):tr('اتميزت بنجمة ⭐'),1500);
}
async function pinMessage(m){
if(!current) return;
pinnedMsgId=m.id; renderPinBar();
try{ await sb.from('message_pins').upsert({conversation_id:current.conversation_id,message_id:m.id,pinned_by:me.id,pinned_at:new Date().toISOString()},{onConflict:'conversation_id'}); }catch(e){}
toast(tr('اتثبتت في المحادثة 📌'),1500);
}
async function unpinMessage(){
var cid=current&&current.conversation_id;
pinnedMsgId=null; renderPinBar();
if(cid){ try{ await sb.from('message_pins').delete().eq('conversation_id',cid); }catch(e){} }
toast(tr('التثبيت اتشال'),1500);
}
async function openStarredSheet(){
if(!current) return;
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>⭐ '+tr('الرسائل المميزة')+'</h4><div id="starList"><div class="hint" style="padding:8px 0">'+tr('بحمّل...')+'</div></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var box=sh.querySelector('#starList');
var ids=[].concat(Array.from(starSet));
if(!ids.length){ box.innerHTML='<div class="hint" style="padding:10px 0">'+tr('مفيش رسائل مميزة لسه')+'</div>'; return; }
var res=null;
try{ res=await sb.from('messages').select('id,body,kind,sender_id,server_created_at').in('id',ids); }catch(e){}
var rows=((res&&res.data)||[]).slice().sort(function(a,b){return new Date(b.server_created_at)-new Date(a.server_created_at);});
if(!rows.length){ box.innerHTML='<div class="hint" style="padding:10px 0">'+tr('مفيش رسائل مميزة لسه')+'</div>'; return; }
box.innerHTML=rows.map(function(m){
var who=(m.sender_id===me.id)?tr('إنت'):((current&&current.peer_name)||'إيلاف');
var txt=(m.kind==='text')?(m.body||''):(m.kind==='photo'?'📷 '+tr('صورة'):(m.kind==='voice'?'🎤 '+tr('فويس'):(m.kind==='file'?'📄 '+tr('ملف'):tr('رسالة'))));
return '<div data-open="'+m.id+'" style="display:flex;gap:10px;align-items:center;padding:10px 6px;border-bottom:1px solid var(--line);cursor:pointer"><div style="flex:1;overflow:hidden"><div style="font-size:11px;font-weight:900;color:var(--pink)">'+esc(who)+' · '+esc(clockOf(m.server_created_at))+'</div><div style="font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink)">'+esc(String(txt).slice(0,120))+'</div></div><span style="color:var(--muted)">›</span></div>';
}).join('');
box.querySelectorAll('[data-open]').forEach(function(r){
r.onclick=function(){ var id=r.getAttribute('data-open'); sh.remove(); var node=document.querySelector('[data-mid="'+id+'"]'); if(node){ node.scrollIntoView({block:'center',behavior:'smooth'}); } };
});
}
async function hideForMe(m){
if(!current) return;
hiddenSet.add(m.id);
msgs=msgs.filter(function(x){return x.id!==m.id;});
renderMessages();
try{ await sb.from('message_hides').insert({user_id:me.id,message_id:m.id,conversation_id:current.conversation_id}); }catch(e){}
toast(tr('اتشالت من عندك'),1600);
}
function renderSelBar(){
var ms=document.getElementById('msgs'); if(!ms||!ms.parentNode) return;
var bar=document.getElementById('msgSelBar');
if(!bar){ bar=document.createElement('div'); bar.id='msgSelBar'; ms.parentNode.insertBefore(bar, ms); }
if(!msgSelMode){ bar.style.display='none'; bar.innerHTML=''; return; }
bar.style.cssText='display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--card,#fff);border-bottom:1px solid var(--line);overflow-x:auto';
bar.innerHTML='<div style="flex:1;font-size:13px;font-weight:900;color:var(--ink)">'+msgSelSet.size+' '+tr('محدد')+'</div>'
+'<button data-s="copy" style="border:0;background:#F5F5FA;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:#14141B">📋 '+tr('نسخ')+'</button>'
+'<button data-s="fwd" style="border:0;background:#F5F5FA;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:#14141B">↪️ '+tr('توجيه')+'</button>'
+'<button data-s="star" style="border:0;background:#F5F5FA;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:#14141B">⭐ '+tr('نجمة')+'</button>'
+'<button data-s="del" style="border:0;background:#FFF0F4;border-radius:12px;padding:8px 10px;flex:0 0 auto;white-space:nowrap;font-family:inherit;font-size:12.5px;font-weight:800;color:var(--pink)">🗑 '+tr('حذف من عندي')+'</button>'
+'<button data-s="x" style="border:0;background:transparent;color:var(--muted);font-size:17px;padding:4px 6px">✕</button>';
bar.querySelector('[data-s="copy"]').onclick=selCopy;
bar.querySelector('[data-s="fwd"]').onclick=openForwardPicker;
bar.querySelector('[data-s="star"]').onclick=selStar;
bar.querySelector('[data-s="del"]').onclick=selDelete;
bar.querySelector('[data-s="x"]').onclick=endSel;
}
function startSel(m){
msgSelMode=true; msgSelSet=new Set([m.id]);
renderSelBar(); renderMessages();
}
function toggleSelMsg(id){
if(msgSelSet.has(id)) msgSelSet.delete(id); else msgSelSet.add(id);
if(!msgSelSet.size){ endSel(); return; }
renderSelBar();
var box=document.getElementById('msgs'); var y=box?box.scrollTop:0;
renderMessages();
if(box) box.scrollTop=y;
}
function endSel(){
msgSelMode=false; msgSelSet.clear();
renderSelBar(); renderMessages();
}
async function selCopy(){
var txt=msgs.filter(function(m){return msgSelSet.has(m.id);}).map(function(m){return (m.kind==='text')?(m.body||''):'';}).filter(Boolean).join('\n');
try{ await navigator.clipboard.writeText(txt); toast(tr('اتنسخوا ✅'),1600); }catch(e){ toast(tr('مش قادر أنسخ')); }
endSel();
}
async function selStar(){
var ids=[].concat(Array.from(msgSelSet));
for(var i=0;i<ids.length;i++){
var id=ids[i];
if(starSet.has(id)) continue;
starSet.add(id);
try{ await sb.from('message_stars').insert({user_id:me.id,message_id:id,conversation_id:current.conversation_id}); }catch(e){}
}
toast(tr('اتميزوا بنجمة ⭐'),1600);
endSel();
}
async function selDelete(){
var ids=[].concat(Array.from(msgSelSet));
var cid=current&&current.conversation_id;
for(var i=0;i<ids.length;i++){
var id=ids[i];
hiddenSet.add(id);
try{ await sb.from('message_hides').insert({user_id:me.id,message_id:id,conversation_id:cid}); }catch(e){}
}
msgs=msgs.filter(function(m){return !hiddenSet.has(m.id);});
toast(tr('اتشالوا من عندك'),1600);
endSel();
}
function openForwardPicker(){
var sh=el('div','sheet');
var list=(chats||[]);
sh.innerHTML='<div class="body"><h4>↪️ '+tr('توجيه لـ')+'</h4><div class="search" style="margin:0 0 8px"><span>🔎</span><input id="fwQ" placeholder="'+tr('اكتب اسم')+'"></div><div id="fwList" style="max-height:48vh;overflow:auto"></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:#14141B">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
var box=sh.querySelector('#fwList');
function paint(q){
q=(q||'').trim().toLowerCase();
var rows=list.filter(function(c){return !q||((c.peer_name||'').toLowerCase().indexOf(q)>=0);}).slice(0,40);
if(!rows.length){ box.innerHTML='<div class="hint" style="padding:10px 0">'+tr('مفيش نتايج')+'</div>'; return; }
box.innerHTML=rows.map(function(c){
return '<div data-cid="'+c.conversation_id+'" style="display:flex;gap:10px;align-items:center;padding:9px 4px;border-bottom:1px solid var(--line);cursor:pointer"><div style="width:34px;height:34px">'+avaHTML({avatar_emoji:c.avatar_url||c.peer_emoji,avatar_color:c.peer_color},'av sm')+'</div><div style="flex:1;font-size:14px;font-weight:800;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(c.peer_name||'إيلاف')+(c.is_group?' 👥':'')+'</div></div>';
}).join('');
box.querySelectorAll('[data-cid]').forEach(function(r){
r.onclick=function(){ var cid=r.getAttribute('data-cid'); sh.remove(); forwardMsgs(cid); };
});
}
paint('');
sh.querySelector('#fwQ').oninput=function(e){ paint(e.target.value); };
}
async function forwardMsgs(targetCid){
var items=msgs.filter(function(m){return msgSelSet.has(m.id);});
var ok=0;
for(var i=0;i<items.length;i++){
var m=items[i];
var row={id:crypto.randomUUID(),conversation_id:targetCid,sender_id:me.id,kind:m.kind,body:m.body,media_url:m.media_url,duration_ms:m.duration_ms||null,reply_to_id:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced',fwd:true};
try{ var r=await sb.from('messages').insert(row); if(!r.error) ok++; }catch(e){}
}
endSel();
toast(ok?(tr('اتوجهت ✅')+' ('+ok+')'):tr('مش قادر أوجّه'),1800);
try{ loadChats(); }catch(e){}
}
function ttlLabel(v){
if(!v) return tr('مقفلة');
if(v>=7776000) return tr('90 يوم');
if(v>=604800) return tr('7 أيام');
return tr('24 ساعة');
}
function openDisappearSheet(){
if(!current) return;
var opts=[[0,'مقفلة'],[86400,'24 ساعة'],[604800,'7 أيام'],[7776000,'90 يوم']];
var sh=el('div','sheet');
var rows=opts.map(function(o){
var on=(ttlSec===o[0]);
return '<div data-ttl="'+o[0]+'" style="display:flex;align-items:center;gap:10px;padding:13px 6px;border-bottom:1px solid var(--line);cursor:pointer"><div style="flex:1;font-size:14.5px;font-weight:800;color:var(--ink)">'+tr(o[1])+'</div>'+(on?'<span style="color:var(--pink);font-weight:900">✓</span>':'')+'</div>';
}).join('');
sh.innerHTML='<div class="body"><h4>⏳ '+tr('الرسائل المؤقتة')+'</h4><div class="hint" style="margin-bottom:8px">'+tr('الرسائل الجديدة في المحادثة دي هتتشال بعد المدة اللي تختارها.')+'</div>'+rows+'<button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:#14141B">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-ttl]').forEach(function(r){
r.onclick=async function(){
var v=parseInt(r.getAttribute('data-ttl'),10)||0;
ttlSec=v;
sh.remove();
try{ await sb.from('conversation_settings').upsert({conversation_id:current.conversation_id,ttl_seconds:v,set_by:me.id,set_at:new Date().toISOString()},{onConflict:'conversation_id'}); }catch(e){}
toast(v?tr('الرسائل المؤقتة اتفعّلت'):tr('الرسائل المؤقتة اتقفلت'),1800);
};
});
}
function moreActions(m){
const when=new Date(m.server_created_at||m.client_created_at||Date.now()).toLocaleString('ar-EG');
const mine=m.sender_id===me.id;
const canEdit=mine&&m.kind==='text';
const sheet=el('div','sheet');
sheet.innerHTML=`<div class="body"><h4>المزيد</h4>
<div style="background:#fff;border-radius:16px;overflow:hidden;margin-bottom:10px">
${canEdit?'<button data-edit style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4">تعديل الرسالة</button>':''}
${mine?'<button data-del style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;color:#D3163B;border-bottom:1px solid #F0F0F4">حذف الرسالة</button>':''}
<button data-hide style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;color:#B08900;border-bottom:1px solid #F0F0F4"></button><button data-sel style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4"></button><button data-copy style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4">نسخ النص</button><button data-star style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4"></button><button data-pin style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700;border-bottom:1px solid #F0F0F4"></button>
<button data-info style="width:100%;border:0;background:#fff;padding:14px;font-family:inherit;font-size:15px;font-weight:700">معلومات الرسالة</button>
</div>
<div id="mAInfo" class="hint hidden" style="text-align:center;margin-bottom:10px">${esc(when)}</div>
<button class="btn ghost" data-x>إلغاء</button></div>`;
const eb=sheet.querySelector('[data-edit]');
if(eb) eb.onclick=async()=>{
sheet.remove();
const next=prompt('عدّل رسالتك:',m.body||'');
if(next===null) return;
const t=next.trim(); if(!t) return;
const{error}=await sb.from('messages').update({body:t,edited_at:new Date().toISOString()}).eq('id',m.id);
if(error) return toast('مش قادر أعدّل: '+error.message);
const row=msgs.find(x=>x.id===m.id); if(row){row.body=t;row.edited_at=new Date().toISOString();renderMessages();scrollBottom();}
toast('اتعدّلت ✅',1800);
};
const db=sheet.querySelector('[data-del]');
if(db) db.onclick=async()=>{
sheet.remove();
if(!confirm('تحذف الرسالة للطرفين؟')) return;
const{error}=await sb.from('messages').delete().eq('id',m.id);
if(error) return toast('مش قادر أحذف: '+error.message);
msgs=msgs.filter(x=>x.id!==m.id); renderMessages();
toast('اتحذفت',1800);
};
var slb=sheet.querySelector('[data-sel]');
if(slb){ slb.textContent='☑️ '+tr('تحديد رسائل'); slb.onclick=()=>{ sheet.remove(); startSel(m); }; }
var hb=sheet.querySelector('[data-hide]');
if(hb){ hb.textContent='🗑 '+tr('حذف من عندي'); hb.onclick=async()=>{ sheet.remove(); await hideForMe(m); }; }
var stb=sheet.querySelector('[data-star]');
if(stb){ stb.textContent='⭐ '+(starSet.has(m.id)?tr('شيل النجمة'):tr('تمييز بنجمة')); stb.onclick=async()=>{ sheet.remove(); await toggleStar(m); }; }
var pnb=sheet.querySelector('[data-pin]');
if(pnb){ pnb.textContent='📌 '+(pinnedMsgId===m.id?tr('إلغاء التثبيت'):tr('تثبيت في المحادثة')); pnb.onclick=async()=>{ sheet.remove(); if(pinnedMsgId===m.id) await unpinMessage(); else await pinMessage(m); }; }
sheet.querySelector('[data-copy]').onclick=async()=>{
try{ await navigator.clipboard.writeText(replyQuote(m)); toast('اتنسخ ✅',1800); }catch(e){ toast('مش قادر أنسخ'); }
sheet.remove();
};
sheet.querySelector('[data-info]').onclick=()=>{ const i=sheet.querySelector('#mAInfo'); i.classList.toggle('hidden'); };
sheet.querySelector('[data-x]').onclick=()=>sheet.remove();
sheet.onclick=(e)=>{ if(e.target===sheet) sheet.remove(); };
document.getElementById('app').appendChild(sheet);
}
async function react(mid,emoji){const mine=(rx.get(mid)||[]).find(r=>r.user_id===me.id);if(mine&&mine.emoji===emoji){await sb.from('reactions').delete().eq('message_id',mid).eq('user_id',me.id);}else{await sb.from('reactions').upsert({message_id:mid,user_id:me.id,emoji});}}
const inp=$('#msgInput');
let draftTimer=null;
inp.addEventListener('input',()=>{
inp.style.height='auto';inp.style.height=Math.min(120,inp.scrollHeight)+'px';
const has=inp.value.trim().length>0;
$('#sendBtn').classList.toggle('hidden',!has);
$('#micBtn').classList.toggle('hidden',has);
sendTyping();
if(current&&current.conversation_id){
clearTimeout(draftTimer);
const cid=current.conversation_id, val=inp.value;
draftTimer=setTimeout(()=>setDraft(cid,val),250);
}
});
inp.addEventListener('keydown',(e)=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendText();}});
document.getElementById('replyCancel')&&(document.getElementById('replyCancel').onclick=()=>setReply(null));
$('#sendBtn').onclick=sendText;
$('#plusBtn').onclick=()=>openAttach();
try{ watchSheets(); }catch(e){}
$('#camInput').onchange=async(e)=>{const f=e.target.files[0];if(f)await sendPhoto(f);e.target.value='';};
$('#fileInput').onchange=async(e)=>{const f=e.target.files[0];if(f)await sendFile(f);e.target.value='';};
$('#photoInput').onchange=async(e)=>{const f=e.target.files[0];if(!f)return;if((f.type||'').indexOf('video/')===0)await sendVideo(f);else await sendPhoto(f);e.target.value='';};
async function sendText(){const body=inp.value.trim();if(!body||!current)return;try{setDraft(current.conversation_id,'');}catch(e){}const rt=replyTarget?replyTarget.id:null;inp.value='';inp.style.height='auto';$('#sendBtn').classList.add('hidden');$('#micBtn').classList.remove('hidden');setReply(null);await pushMessage({kind:'text',body,reply_to_id:rt});}
async function pushMessage(fields){if(fields&&fields.body){try{var cb=await sb.rpc('check_banned',{p_text:fields.body}); if(cb&&cb.data){toast(tr('الرسالة فيها كلام ممنوع، عدّلها قبل الإرسال'),4500);return;}}catch(e){}}const row={id:crypto.randomUUID(),conversation_id:current.conversation_id,sender_id:me.id,kind:fields.kind,body:fields.body||null,media_url:fields.media_url||null,duration_ms:fields.duration_ms||null,reply_to_id:fields.reply_to_id||null,once:!!fields.once,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};const{data,error}=await sb.from('messages').insert(row).select().single();if(error){toast('مش اتبعتت: '+error.message);return;}if(data.media_url)data.media_url=await signMedia(data.media_url);if(!msgs.some(m=>m.id===data.id)){msgs.push(data);renderMessages();scrollBottom();}}
async function compress(file){const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file);});const max=1280;const r=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return await new Promise(res=>c.toBlob(res,'image/jpeg',0.82));}
async function sendVideo(file){
if(!current)return;
const MAX=24*1024*1024;
if(file.size>MAX)return toast('الفيديو كبير. أقصى حجم ٢٤ ميجا.',4500);
toast('بنرفع الفيديو... ممكن ياخد شوية',2500);
try{
const ext=(file.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'');
const path=current.conversation_id+'/'+crypto.randomUUID()+'.'+ext;
const{error}=await sb.storage.from('media').upload(path,file,{contentType:file.type||'video/mp4'});
if(error)throw error;
const{data:pub}=sb.storage.from('media').getPublicUrl(path);
await pushMessage({kind:'text',body:'🎥 فيديو',media_url:'media/'+path});
}catch(e){toast('الفيديو مش اترفع: '+((e&&e.message)||''),4500);}
}
async function sendFile(file){
if(!current)return;
toast('بنرفع الملف...',1500);
try{
const safe=(file.name||'file').replace(/[^\w.\-\u0600-\u06FF]+/g,'_').slice(-60);
const path=current.conversation_id+'/'+crypto.randomUUID()+'-'+safe;
const{error}=await sb.storage.from('media').upload(path,file,{contentType:file.type||'application/octet-stream'});
if(error)throw error;
const{data:pub}=sb.storage.from('media').getPublicUrl(path);
await pushMessage({kind:'file',media_url:'media/'+path,body:file.name||safe});
}catch(e){toast('الملف مش اترفع: '+(e.message||''));}
}
async function sendPhoto(file){if(!current)return;toast('بنرفع الصورة...',1500);try{const blob=await compress(file);const path=current.conversation_id+'/'+crypto.randomUUID()+'.jpg';const{error}=await sb.storage.from('media').upload(path,blob,{contentType:'image/jpeg'});if(error)throw error;const{data:pub}=sb.storage.from('media').getPublicUrl(path);await pushMessage({kind:'image',media_url:'media/'+path,once:pendingOnce});pendingOnce=false;}catch(e){toast('الصورة مش اترفعت: '+(e.message||''));}}
$('#locBtn')&&($('#locBtn').onclick=()=>{
if(!navigator.geolocation) return toast('الجهاز ده مش بيدعم تحديد الموقع');
toast('بنجيب موقعك...',2000);
navigator.geolocation.getCurrentPosition(async(pos)=>{
const la=pos.coords.latitude, lo=pos.coords.longitude;
const url='https://maps.google.com/?q='+la.toFixed(5)+','+lo.toFixed(5);
try{ await pushMessage({kind:'text', body:'📍 موقعي: '+url}); toast('اتبعت موقعك 📍',2000); }
catch(e){ toast('مش قادر أبعت الموقع'); }
},()=>toast('مش قادر أجيب موقعك. اسمح بالموقع وجرب تاني.'),{enableHighAccuracy:true,timeout:10000,maximumAge:0});
});
let recHold=false, recCancel=false, recTick=null, recStartX=0;
function recBarShow(){
let b=document.getElementById('recBar');
if(!b){ b=document.createElement('div'); b.id='recBar'; b.className='recbar'; document.getElementById('app').appendChild(b); }
b.innerHTML='<span class="dot"></span><b id="recSec">0:00</b><span id="recHint" style="flex:1;text-align:end;font-size:12.5px;color:var(--muted)">'+tr('اسحب عشان تلغي')+'</span><button id="recX" style="border:0;background:#FDE7EF;color:#C2175B;border-radius:12px;padding:7px 12px;font-family:inherit;font-weight:900">'+tr('إلغاء')+'</button>';
b.classList.remove('hidden');
var x=b.querySelector('#recX');
if(x) x.onclick=function(){ recCancel=true; if(recorder&&recorder.state==='recording') recorder.stop(); };
clearInterval(recTick);
recTick=setInterval(function(){
var el=document.getElementById('recSec');
if(el&&recStartAt) el.textContent=fmtDur(Date.now()-recStartAt);
},200);
}
function recBarHide(){
clearInterval(recTick); recTick=null;
var b=document.getElementById('recBar'); if(b) b.classList.add('hidden');
}
async function startHoldRec(){
if(recorder&&recorder.state==='recording') return;
try{
const stream=await navigator.mediaDevices.getUserMedia({audio:true});
recChunks=[]; recStartAt=Date.now();
recorder=new MediaRecorder(stream,{mimeType:MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?'audio/webm;codecs=opus':'audio/webm'});
recorder.ondataavailable=(e)=>{ if(e.data.size) recChunks.push(e.data); };
recorder.onstop=async()=>{
stream.getTracks().forEach(t=>t.stop());
recBarHide();
const dur=Date.now()-recStartAt;
const cancelled=recCancel;
const blob=new Blob(recChunks,{type:'audio/webm'});
if(cancelled){ toast(tr('اتلغى التسجيل'),1600); return; }
if(dur<700){ toast(tr('التسجيل قصير جدًا'),2000); return; }
try{
const path=current.conversation_id+'/'+crypto.randomUUID()+'.webm';
const{error}=await sb.storage.from('media').upload(path,blob,{contentType:'audio/webm'});
if(error) throw error;
await pushMessage({kind:'voice',media_url:'media/'+path,duration_ms:dur});
}catch(e){ toast(tr('الفويس مش اترفع')+': '+(e.message||'')); }
};
recorder.start();
recBarShow();
if(!recHold){ setTimeout(function(){ if(recorder&&recorder.state==='recording') recorder.stop(); },150); }
}catch(e){ toast(tr('محتاج إذن المايك'),3000); }
}
$('#micBtn').addEventListener('pointerdown',(e)=>{ e.preventDefault(); recCancel=false; recStartX=e.clientX; recHold=true; startHoldRec(); });
$('#micBtn').addEventListener('contextmenu',(e)=>e.preventDefault());
window.addEventListener('pointermove',(e)=>{
if(!recHold) return;
const dx=e.clientX-recStartX;
if(dx<-60 && !recCancel){ recCancel=true; const h=document.getElementById('recHint'); if(h){ h.textContent=tr('سيب عشان تلغي'); h.style.color='#E00050'; } }
if(dx>-40 && recCancel){ recCancel=false; const h=document.getElementById('recHint'); if(h){ h.textContent=tr('اسحب عشان تلغي'); h.style.color=''; } }
},{passive:true});
window.addEventListener('pointerup',()=>{ if(!recHold) return; recHold=false; if(recorder&&recorder.state==='recording') recorder.stop(); });
window.addEventListener('pointercancel',()=>{ if(!recHold) return; recHold=false; recCancel=true; if(recorder&&recorder.state==='recording') recorder.stop(); });
function sendTyping(){if(!current||!typingChannel)return;if(typingStop)return;typingChannel.send({type:'broadcast',event:'typing',payload:{name:myProfile.display_name,id:me.id}});typingStop=setTimeout(()=>{typingStop=null;},2200);}
function joinTyping(){if(typingChannel){sb.removeChannel(typingChannel);typingChannel=null;}typingChannel=sb.channel('typing:'+current.conversation_id,{config:{broadcast:{self:false}}});typingChannel.on('broadcast',{event:'typing'},({payload})=>{if(!payload||payload.id===me.id)return;$('#chatStatus').innerHTML='<span class="typing-dot">يكتب...</span>';clearTimeout(typingTimer);typingTimer=setTimeout(()=>{$('#chatStatus').textContent='';},2600);});typingChannel.subscribe();}
function subscribeAll(){if(dbChannel)sb.removeChannel(dbChannel);dbChannel=sb.channel('elaf-db').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},async({new:row})=>{if(row.sender_id===me.id)return;if(current&&row.conversation_id===current.conversation_id){if(row.media_url)row.media_url=await signMedia(row.media_url);if(!msgs.some(m=>m.id===row.id)){msgs.push(row);renderMessages();scrollBottom();markRead();try{beep('msg');}catch(e){}}}else{const c=chats.find(x=>x.conversation_id===row.conversation_id);notify(row,c);}loadChats();}).on('postgres_changes',{event:'*',schema:'public',table:'reactions'},async({new:row})=>{if(!current)return;const mid=row&&row.message_id;if(!mid||!msgs.some(m=>m.id===mid))return;const{data}=await sb.from('reactions').select('*').eq('message_id',mid);rx.set(mid,data||[]);renderMessages();scrollBottom();}).subscribe((st)=>{try{setNet(st);}catch(e){}});}
let AC=null;
function audioUnlock(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){}}
['touchstart','click','keydown'].forEach(ev=>document.addEventListener(ev,audioUnlock,{passive:true}));
let ringAC=null, ringTimer=null, ringOn=false;
function startRingTone(){
if(ringOn) return; ringOn=true;
try{ if(!ringAC) ringAC=new (window.AudioContext||window.webkitAudioContext)(); if(ringAC.state==='suspended') ringAC.resume(); }catch(e){ return; }
const burst=()=>{
try{
const t0=ringAC.currentTime+0.02;
[0,0.55].forEach(function(off){
const o=ringAC.createOscillator(), g=ringAC.createGain();
o.type='sine'; o.frequency.value = off?470:425;
g.gain.setValueAtTime(0.0001,t0+off);
g.gain.exponentialRampToValueAtTime(0.2,t0+off+0.05);
g.gain.setValueAtTime(0.2,t0+off+0.42);
g.gain.exponentialRampToValueAtTime(0.0001,t0+off+0.5);
o.connect(g); g.connect(ringAC.destination); o.start(t0+off); o.stop(t0+off+0.52);
});
}catch(e){}
try{ if(navigator.vibrate) navigator.vibrate([420,180,420]); }catch(e){}
};
burst();
ringTimer=setInterval(function(){ if(ringOn) burst(); }, 3200);
}
function stopRingTone(){
ringOn=false;
if(ringTimer){ clearInterval(ringTimer); ringTimer=null; }
try{ if(navigator.vibrate) navigator.vibrate(0); }catch(e){}
}
function beep(kind){
try{
if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
if(AC.state==='suspended')AC.resume();
const t0=AC.currentTime+0.01;
const notes=kind==='call'?[880,1180,880]:[880,1320];
notes.forEach((f,i)=>{
const o=AC.createOscillator(),g=AC.createGain();
o.type='sine';o.frequency.value=f;
const at=t0+i*0.15;
g.gain.setValueAtTime(0.0001,at);
g.gain.exponentialRampToValueAtTime(0.16,at+0.02);
g.gain.exponentialRampToValueAtTime(0.0001,at+0.14);
o.connect(g);g.connect(AC.destination);o.start(at);o.stop(at+0.16);
});
}catch(e){}
try{if(navigator.vibrate)navigator.vibrate(kind==='call'?[200,120,200]:90);}catch(e){}
}
function notify(row,chat){try{beep('msg');}catch(e){}const who=(chat&&chat.peer_name)||'رسالة جديدة';const text=row.kind==='text'?row.body:row.kind==='image'?'📷 صورة':'🎤 فويس';toast(who+': '+text,4000);try{if('Notification'in window&&Notification.permission==='granted'&&document.hidden){new Notification('إيلاف شات — '+who,{body:text,icon:'icon-512.png'});}}catch(e){}}
window.addEventListener('focus',()=>{if(current){markRead().then(renderMessages);}});
window.addEventListener('online',()=>{$('#offlineBar').classList.add('hidden');loadChats();});
window.addEventListener('offline',()=>{$('#offlineBar').classList.remove('hidden');});
const RTC_CFG={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
let callIncomingT=null;
let callCh=null,callTx=null,callTxPeer=null,callTxState='none',callPc=null,callLocal=null,callPeer=null,callConv=null,callId=null,callState='idle',callKind='audio',callStart=0,callTimerIv=null,callRingT=null,callOffer=null,callPeerInfo=null,spkOn=true,preMuted=false,callReRingIv=null,callRingIv=null;
function joinCallChannel(){
if(!me)return;
if(callCh){try{sb.removeChannel(callCh);}catch(e){}}
callCh=sb.channel('callu:'+me.id,{config:{broadcast:{self:false}}});
callCh.on('broadcast',{event:'call'},({payload})=>{try{onCallSignal(payload);}catch(e){console.warn('call',e);}}).subscribe();
}
function openTx(peerId){
return new Promise(res=>{
if(callTx&&callTxPeer===peerId&&callTxState==='joined')return res();
if(callTx){try{sb.removeChannel(callTx);}catch(e){}}
callTxPeer=peerId;callTxState='joining';
let done=false;const fin=()=>{if(!done){done=true;res();}};
callTx=sb.channel('callu:'+peerId,{config:{broadcast:{self:false}}});
callTx.subscribe((st)=>{if(st==='SUBSCRIBED'){callTxState='joined';fin();}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){callTxState='error';fin();}});
setTimeout(fin,4000);
});
}
function sendSig(type,extra){
if(!callTx||!callPeer)return;
const payload=Object.assign({type:type,from:me.id,to:callPeer,callId:callId,conv:callConv,kind:callKind},extra||{});
try{callTx.send({type:'broadcast',event:'call',payload:payload});}catch(e){console.warn('sig',e);}
}
function fmtCall(sec){sec=Math.max(0,sec|0);const m=Math.floor(sec/60),s=sec%60;return m+':'+(s<10?'0':'')+s;}
function mediaFor(kind){
return {audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},
video:kind==='video'?{facingMode:'user',width:{ideal:1280},height:{ideal:720},frameRate:{ideal:24}}:false};
}
function callBtnHTML(kind,noHang){
const mute='<div class="cact"><button class="cbtn mute'+(preMuted?' off':'')+'" data-mute>'+(preMuted?'🔇':'🎙')+'</button><span class="clabel" data-mlabel>'+(preMuted?'الصوت مقفول':'كتم الصوت')+'</span></div>';
const cam=kind==='video'?'<div class="cact"><button class="cbtn mute" data-cam>📷</button><span class="clabel" data-clabel>الكاميرا</span></div>':'';
const spk='<div class="cact"><button class="cbtn spk" data-spk>🔊</button><span class="clabel" data-slabel>سماعة</span></div>';
const hang='<div class="cact"><button class="cbtn no" data-hang>✕</button><span class="clabel">إقفال</span></div>';
return mute+cam+spk+(noHang?'':hang);
}
function drawCall(mode){
const ov=$('#callOverlay');ov.classList.remove('hidden');
const vid=(callKind==='video'&&(mode==='active'||mode==='connecting'));
ov.classList.toggle('video',vid);
$('#remoteVideo').classList.toggle('hidden',!vid);
$('#localVideo').classList.toggle('hidden',!(vid&&mode==='active'));
const info=callPeerInfo||{};
$('#callAva').style.background=info.color||'#EC1B6E';
if(/^https?:\/\//.test(info.emoji||'')){$('#callAva').textContent='';$('#callAva').style.backgroundImage="url('"+info.emoji+"')";$('#callAva').style.backgroundSize='cover';$('#callAva').style.backgroundPosition='center';}
else{$('#callAva').textContent=info.emoji||'🙂';}
$('#callName').textContent=info.name||'إيلاف';
$('#callTimer').textContent='';
const acts=$('#callActions');
acts.classList.toggle('multi',mode==='incoming');
if(mode==='incoming'){
$('#callState').textContent=callKind==='video'?'مكالمة فيديو داخلة...':'مكالمة صوتية داخلة...';
acts.innerHTML='<div class="row"><button class="cbtn ok" data-accept>📞</button><button class="cbtn no" data-decline>✕</button></div>'
+'<div class="row">'+callBtnHTML(callKind,true)+'</div>';
}else if(mode==='calling'){
$('#callState').textContent=callKind==='video'?'بيتصل (فيديو)...':'بيتصل...';
acts.innerHTML=callBtnHTML(callKind);
}else if(mode==='connecting'){
$('#callState').textContent='بيوصل...';
acts.innerHTML=callBtnHTML(callKind);
}else{
$('#callState').textContent=callKind==='video'?'مكالمة فيديو شغالة':'المكالمة شغالة';
$('#callTimer').textContent='0:00';
acts.innerHTML=callBtnHTML(callKind);
}
}
async function makePc(){
callPc=new RTCPeerConnection(RTC_CFG);
if(callLocal)callLocal.getTracks().forEach(t=>callPc.addTrack(t,callLocal));
callPc.onicecandidate=(e)=>{if(e.candidate)sendSig('ice',{candidate:e.candidate});};
callPc.ontrack=(e)=>{
if(!e.streams||!e.streams[0])return;
const st=e.streams[0];
if(callKind==='video'){const v=$('#remoteVideo');if(v){v.srcObject=st;v.play().catch(()=>{});}const a=$('#remoteAudio');if(a)a.srcObject=null;}
else{const a=$('#remoteAudio');if(a){a.srcObject=st;a.play().catch(()=>{});}}
};
callPc.onconnectionstatechange=()=>{
if(!callPc)return;const s=callPc.connectionState;
if(s==='connected')onConnected();
else if(s==='failed')finishCall('failed');
};
if(callKind==='video'&&callLocal){const lv=$('#localVideo');if(lv){lv.srcObject=callLocal;lv.play().catch(()=>{});}}
}
function onConnected(){
if(callState==='active')return;
callState='active';clearTimeout(callRingT);clearTimeout(callIncomingT);stopRingTone();callStart=Date.now();
drawCall('active');
clearInterval(callTimerIv);
callTimerIv=setInterval(()=>{$('#callTimer').textContent=fmtCall(Math.round((Date.now()-callStart)/1000));},1000);
}
const PUSH_FN = 'https://uzzxgotfvnhwltdgutzr.supabase.co/functions/v1/push-send';
function ringPush(){
try{
fetch(PUSH_FN,{method:'POST',headers:{'Content-Type':'application/json',apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY},
body:JSON.stringify({type:'call',to:callPeer,from:me&&me.id,name:(myProfile&&myProfile.display_name)||'إيلاف شات',conv:callConv,kind:callKind})}).catch(()=>{});
}catch(e){}
}
async function startCall(kind){
callKind=kind==='video'?'video':'audio';
if(callState!=='idle')return toast('فيه مكالمة شغالة دلوقتي');
if(!current||current.is_group||!current.peer_id)return toast('المكالمات في المحادثات الفردية بس');
callPeer=current.peer_id;callConv=current.conversation_id;callId=crypto.randomUUID();
try{
const sc=await sb.rpc('start_call',{p_callee:callPeer,p_kind:callKind});
if(sc&&sc.error){ toast(sc.error.message,3500); return; }
if(sc&&sc.data) callId=sc.data;
}catch(e){ toast(tr('المكالمة مش متاحة دلوقتي'),3000); return; }
callPeerInfo={name:current.peer_name,emoji:current.peer_emoji,color:current.peer_color};
callState='calling';drawCall('calling');
startRingTone();
ringPush();
clearInterval(callReRingIv);
callReRingIv=setInterval(()=>{
if(callState!=='calling'){clearInterval(callReRingIv);callReRingIv=null;return;}
try{sendSig('ring',{sdp:callPc?callPc.localDescription:null,info:myProfile?{name:myProfile.display_name,emoji:myProfile.avatar_emoji,color:myProfile.avatar_color}:null});}catch(e){}
},3500);
await openTx(callPeer);
try{callLocal=await navigator.mediaDevices.getUserMedia(mediaFor(callKind));}
catch(e){
if(callKind==='video'){
try{callKind='audio';callLocal=await navigator.mediaDevices.getUserMedia(mediaFor('audio'));toast('الكاميرا مش متاحة، هنكلم صوت بس.',3500);}
catch(e2){callState='idle';$('#callOverlay').classList.add('hidden');return toast('محتاج إذن المايك عشان تعمل مكالمة.');}
}else{callState='idle';$('#callOverlay').classList.add('hidden');return toast('محتاج إذن المايك عشان تعمل مكالمة. اسمح للموقع بالمايك وجرب تاني.');}
}
if(preMuted&&callLocal)callLocal.getAudioTracks().forEach(t=>{t.enabled=false;});
await makePc();
const offer=await callPc.createOffer();await callPc.setLocalDescription(offer);
sendSig('ring',{sdp:callPc.localDescription,info:myProfile?{name:myProfile.display_name,emoji:myProfile.avatar_emoji,color:myProfile.avatar_color}:null});
callRingT=setTimeout(()=>{if(callState==='calling')finishCall('no-answer');},40000);
}
async function acceptCall(){
if(callState!=='incoming'||!callOffer)return;
stopRing();
callState='connecting';drawCall('connecting');
try{callLocal=await navigator.mediaDevices.getUserMedia(mediaFor(callKind));}
catch(e){
if(callKind==='video'){
try{callKind='audio';callLocal=await navigator.mediaDevices.getUserMedia(mediaFor('audio'));toast('الكاميرا مش متاحة، هترد صوت بس.',3500);}
catch(e2){sendSig('decline');return finishCall('no-mic');}
}else{sendSig('decline');return finishCall('no-mic');}
}
if(preMuted&&callLocal)callLocal.getAudioTracks().forEach(t=>{t.enabled=false;});
if(callConv&&(!current||current.conversation_id!==callConv)){
const c=chats.find(x=>x.conversation_id===callConv)||{conversation_id:callConv,peer_id:callPeer,peer_name:(callPeerInfo||{}).name,peer_emoji:(callPeerInfo||{}).emoji,peer_color:(callPeerInfo||{}).color};
openChat(c);
}
await makePc();
await callPc.setRemoteDescription(callOffer);
const ans=await callPc.createAnswer();await callPc.setLocalDescription(ans);
await openTx(callPeer);
try{sb.rpc('answer_call',{p_call:callId,p_accept:true});}catch(e){}
sendSig('accept',{sdp:callPc.localDescription});
}
function toggleMute(btn){
const track=callLocal?callLocal.getAudioTracks()[0]:null;
if(track){track.enabled=!track.enabled;preMuted=!track.enabled;}
else{preMuted=!preMuted;}
const on=!preMuted;
const buttons=document.querySelectorAll('[data-mute]');
buttons.forEach(b=>{b.classList.toggle('off',!on);b.textContent=on?'🎙':'🔇';});
const l=document.querySelector('[data-mlabel]');if(l)l.textContent=on?'كتم الصوت':'الصوت مقفول';
}
function toggleCam(btn){
if(!callLocal)return;
const t=callLocal.getVideoTracks()[0];
if(!t)return toast('مفيش كاميرا في المكالمة دي.');
t.enabled=!t.enabled;btn.classList.toggle('off',!t.enabled);
btn.textContent=t.enabled?'📷':'🚫';
const l=document.querySelector('[data-clabel]');if(l)l.textContent=t.enabled?'الكاميرا':'الكاميرا مقفولة';
const lv=$('#localVideo');if(lv)lv.style.opacity=t.enabled?'1':'.25';
}
async function toggleSpeaker(btn){
const a=$('#remoteAudio');if(!a)return;
const label=document.querySelector('[data-slabel]');
if(!('setSinkId' in HTMLMediaElement.prototype)){toast('جهازك مش بيسمح بالتبديل من المتصفح. استخدم زرار الصوت في التليفون.',4200);return;}
try{
if(spkOn){
const outs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audiooutput');
const pick=outs.find(d=>/speaker|سماعة|haut-parleur|loud/i.test(d.label||''))||outs.find(d=>d.deviceId!=='default'&&d.deviceId!=='')||null;
if(!pick){toast('مفيش مخرج صوت تاني متاح على الجهاز ده.',3800);return;}
await a.setSinkId(pick.deviceId);
spkOn=false;btn.classList.add('off');btn.textContent='🔈';if(label)label.textContent='أذن';
}else{
await a.setSinkId('');
spkOn=true;btn.classList.remove('off');btn.textContent='🔊';if(label)label.textContent='سماعة';
}
}catch(e){toast('مش قادر أبدل مخرج الصوت على المتصفح ده.');}
}
async function logCall(convId,text){
if(!me||!convId)return;
const row={id:crypto.randomUUID(),conversation_id:convId,sender_id:me.id,kind:'text',body:text,media_url:null,duration_ms:null,client_created_at:new Date().toISOString(),transport:'net',device_id:DEVICE_ID,sync_state:'synced'};
const{data,error}=await sb.from('messages').insert(row).select().single();
if(error)return;
if(current&&current.conversation_id===convId&&!msgs.some(m=>m.id===data.id)){msgs.push(data);renderMessages();scrollBottom();}
}
function finishCall(reason){
const dur=callStart?Math.round((Date.now()-callStart)/1000):0;
const wasActive=callState==='active';
const prev=callState;
const conv=callConv;
const kind=callKind;
try{if(callTx)sendSig('bye');}catch(e){}
clearTimeout(callRingT);clearInterval(callTimerIv);callTimerIv=null;clearInterval(callReRingIv);callReRingIv=null;stopRingTone();stopRing();
if(callPc){try{callPc.onicecandidate=null;callPc.ontrack=null;callPc.onconnectionstatechange=null;callPc.close();}catch(e){}callPc=null;}
if(callLocal){callLocal.getTracks().forEach(t=>t.stop());callLocal=null;}
const a=$('#remoteAudio');if(a)a.srcObject=null;
const rv=$('#remoteVideo');if(rv){rv.srcObject=null;rv.classList.add('hidden');}
const lv=$('#localVideo');if(lv){lv.srcObject=null;lv.classList.add('hidden');lv.style.opacity='1';}
$('#callOverlay').classList.remove('video');
callState='idle';callStart=0;callOffer=null;callId=null;preMuted=false;stopRingTone();stopRing();clearTimeout(callIncomingT);
$('#callOverlay').classList.add('hidden');
const label=kind==='video'?'📹 مكالمة فيديو':'📞 مكالمة صوتية';
if(wasActive&&conv)logCall(conv,label+' · '+fmtCall(dur));
else if(prev==='calling'&&conv&&reason!=='declined-by-me')logCall(conv,'📞 مكالمة فايتة');
else if(prev==='incoming'&&conv&&reason==='no-answer')logCall(conv,'📞 مكالمة فايتة');
}
function startRing(){
try{beep('call');}catch(e){}
clearInterval(callRingIv);
callRingIv=setInterval(()=>{ if(callState!=='incoming'){clearInterval(callRingIv);callRingIv=null;} },2200);
}
function stopRing(){clearInterval(callRingIv);callRingIv=null;try{if(navigator.vibrate)navigator.vibrate(0);}catch(e){}}
async function onCallSignal(p){
if(!p||!p.type||p.from===me.id)return;
if(p.to&&p.to!==me.id)return;
if(p.type==='ring'){
if(!p.callId) return;
try{ const v=await sb.rpc('call_is_valid',{p_call:p.callId}); if(!v||!v.data) return; }catch(e){ return; }
if(callState!=='idle'){const sP=callPeer,sC=callConv,sI=callId,sK=callKind;callPeer=p.from;callConv=p.conv;callId=p.callId;callKind=p.kind||'audio';await openTx(p.from);sendSig('busy');callPeer=sP;callConv=sC;callId=sI;callKind=sK;return;}
callPeer=p.from;callConv=p.conv;callId=p.callId;callOffer=p.sdp;callKind=p.kind||'audio';callPeerInfo=p.info||{name:'إيلاف'};
callState='incoming';drawCall('incoming');
startRing();
clearTimeout(callIncomingT);
callIncomingT=setTimeout(()=>{ if(callState==='incoming'){ stopRingTone(); stopRing(); finishCall('missed'); } },40000);
startRingTone();
return;
}
if(p.callId&&callId&&p.callId!==callId)return;
if(p.type==='busy'){if(callState==='calling')finishCall('busy');return;}
if(p.type==='decline'){if(callState==='calling')finishCall('declined');return;}
if(p.type==='accept'){if(!callPc)return;try{await callPc.setRemoteDescription(p.sdp);callState='connecting';drawCall('connecting');}catch(e){}return;}
if(p.type==='ice'){if(callPc&&p.candidate){try{await callPc.addIceCandidate(p.candidate);}catch(e){}}return;}
if(p.type==='bye'){if(callState!=='idle')finishCall('peer-bye');return;}
}
function wireCallUI(){
const b1=$('#callBtn');if(b1)b1.onclick=()=>startCall('audio');
const b2=$('#callVideoBtn');if(b2)b2.onclick=()=>startCall('video');
const acts=$('#callActions');
if(acts)acts.addEventListener('click',(e)=>{
const t=e.target.closest('button');if(!t)return;
if('accept' in t.dataset)acceptCall();
else if('decline' in t.dataset){try{sb.rpc('answer_call',{p_call:callId,p_accept:false});}catch(e){}sendSig('decline');finishCall('declined-by-me');}
else if('hang' in t.dataset)finishCall('hangup');
else if('mute' in t.dataset)toggleMute(t);
else if('cam' in t.dataset)toggleCam(t);
else if('spk' in t.dataset)toggleSpeaker(t);
});
}
wireCallUI();
function setNet(st){
const d=document.getElementById('netDot');if(!d)return;
const on=(st==='SUBSCRIBED');
d.classList.toggle('off',!on);
d.title=on?'متصل مباشر':'الشبكة مش بتوصل مباشر — بنحدّث كل ١٠ ثواني';
}
setInterval(async()=>{
try{
if(!me||document.hidden)return;
await loadChats();
if(!current)return;
const row=chats.find(x=>x.conversation_id===current.conversation_id);
if(!row)return;
const stamp=row.last_message_at||row.last_at||row.last_msg_at||row.updated_at||null;
const lastMine=msgs.length?msgs[msgs.length-1].server_created_at:null;
if(stamp&&(!lastMine||new Date(stamp)>new Date(lastMine))){
await loadMessages();scrollBottom();
}
}catch(e){}
},10000);
function applyTheme(t){
const dark=(t!=='light');
document.body.classList.toggle('dark',dark);
try{localStorage.setItem('elaf_theme',dark?'dark':'light');}catch(e){}
const b=document.getElementById('themeBtn');
if(b)b.textContent=dark?'🌙 الوضع الليلي: شغال':'☀️ الوضع النهاري: شغال';
}
function wireTheme(){
const b=document.getElementById('themeBtn');
if(b)b.onclick=()=>applyTheme(document.body.classList.contains('dark')?'light':'dark');
let t='dark';
try{t=localStorage.getItem('elaf_theme')||'dark';}catch(e){}
applyTheme(t);
}
wireTheme();
function showAvatarBig(p){
const box=document.getElementById('avView'),big=document.getElementById('avBig');
if(!box||!big)return;
const em=(p&&p.avatar_emoji)||'🙂';
if(/^https?:\/\//.test(em)){big.textContent='';big.style.backgroundImage="url('"+em+"')";big.style.backgroundSize='cover';big.style.backgroundPosition='center';}
else{big.style.backgroundImage='none';big.style.background=(p&&p.avatar_color)||'#EC1B6E';big.textContent=em;}
box.classList.remove('hidden');
}
document.addEventListener('click',(e)=>{
try{
const v=document.getElementById('avView');
if(e.target.closest('#chatAv')){showAvatarBig({avatar_emoji:(current||{}).peer_emoji,avatar_color:(current||{}).peer_color});return;}
if(e.target.closest('#meAv')){showAvatarBig(myProfile);return;}
if(e.target.closest('#avView')){v.classList.add('hidden');}
}catch(err){}
});
const VAPID_PUBLIC='BN9jFDaTyaRlnUA0RMNhRAlp5QSyYwtAyfi00ZWcto7rNak5Fjn05mQa8cyzu99fKGat985UebelMJSX7Rrz6hg';
function b64ToU8(str){
const pad='='.repeat((4-str.length%4)%4);
const b=(str+pad).replace(/-/g,'+').replace(/_/g,'/');
const raw=atob(b);const out=new Uint8Array(raw.length);
for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
return out;
}
function updatePushBtn(on){
const b=document.getElementById('pushBtn');
if(!b)return;
if(on){b.textContent='🔔 الإشعارات شغالة على الجهاز ده';return;}
if(iosNeedsInstall()){b.textContent='📲 ثبّت إيلاف شات على الشاشة الرئيسية';return;}
b.textContent='🔔 تشغيل الإشعارات';
}
function isIOS(){return /iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function isStandalone(){return (window.navigator.standalone===true)||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);}
function iosNeedsInstall(){return isIOS()&&!isStandalone();}
function iosInstallHint(){
let m=document.getElementById('iosHint');
if(!m){
m=document.createElement('div');
m.id='iosHint';
m.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(10,10,20,.55);display:flex;align-items:flex-end;justify-content:center;padding:16px';
m.innerHTML='<div style="background:#fff;color:#14141B;border-radius:24px;padding:20px;max-width:420px;width:100%;font-family:inherit;direction:rtl;box-shadow:0 20px 50px rgba(0,0,0,.3)">'
+'<div style="font-size:19px;font-weight:900;margin-bottom:10px">عشان الإشعارات تشتغل على الآيفون 📲</div>'
+'<div style="font-size:14.5px;line-height:2;color:#3a3a48">الآيفون مش بيسمح بالإشعارات من داخل سفاري. لازم تضيف إيلاف شات على الشاشة الرئيسية:<br>'
+'1) دوس على زرار المشاركة <b>⬆️</b> تحت في سفاري.<br>'
+'2) اختار <b>«إضافة إلى الشاشة الرئيسية»</b>.<br>'
+'3) افتح إيلاف شات من الأيقونة اللي على الشاشة، وبعدها من «حسابي» دوس «تشغيل الإشعارات».</div>'
+'<button id="iosHintOk" style="margin-top:16px;width:100%;padding:14px;border:0;border-radius:16px;color:#fff;font-weight:800;font-size:16px;background:linear-gradient(95deg,#EC1B6E,#E00050)">تمام، فهمت</button></div>';
document.body.appendChild(m);
m.querySelector('#iosHintOk').onclick=()=>m.remove();
m.onclick=(e)=>{if(e.target===m)m.remove();};
}
m.style.display='flex';
}
async function pushState(){
try{
if(!('serviceWorker' in navigator)||!('PushManager' in window))return false;
const reg=await navigator.serviceWorker.getRegistration();
if(!reg)return false;
const sub=await reg.pushManager.getSubscription();
return !!sub;
}catch(e){return false;}
}
async function enablePush(){
if(!me)return;
if(iosNeedsInstall())return iosInstallHint();
if(!('serviceWorker' in navigator)||!('PushManager' in window))return toast('المتصفح ده مش بيدعم إشعارات الخلفية. جرّب كروم أو سفاري على الآيفون بعد ما تضيف التطبيق للشاشة الرئيسية.',5000);
try{
const perm=await Notification.requestPermission();
if(perm!=='granted')return toast('لازم تسمح بالإشعارات من إعدادات المتصفح.',4500);
const reg=await navigator.serviceWorker.register('sw.js');
await navigator.serviceWorker.ready;
let sub=await reg.pushManager.getSubscription();
if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToU8(VAPID_PUBLIC)});
const j=sub.toJSON();
const{error}=await sb.from('push_subs').upsert({user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});
if(error)throw error;
updatePushBtn(true);
toast('تم ✅ الإشعارات شغالة على الجهاز ده. هتوصلك الرسايل والمكالمات حتى لو التطبيق مقفول.',4500);
}catch(e){
const msg=(e&&e.message)||String(e);
if(/denied|notallowed/i.test(msg))toast('الإشعارات مرفوضة من إعدادات المتصفح. افتح إعدادات الموقع واسمح بالإشعارات.',5000);
else toast('مش قادر أفعّل الإشعارات: '+msg,5000);
}
}
function wireAccountSafety(){
try{
var pane=document.getElementById('tabMe');
if(!pane||document.getElementById('accSafety'))return;
var wrap=document.createElement('div');
wrap.id='accSafety';
wrap.style.cssText='margin-top:10px;display:flex;flex-direction:column;gap:8px';
wrap.innerHTML=''
+'<a href="privacy.html" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:800;font-size:14px">🔒 <span style="flex:1">'+tr('سياسة الخصوصية')+'</span><span style="color:var(--muted)">›</span></a>'
+'<a href="mailto:support@elafkids.com" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:800;font-size:14px">✉️ <span style="flex:1">'+tr('تواصل معنا')+'</span><span style="color:var(--muted);font-size:12px;font-weight:700">support@elafkids.com</span></a>'
+'<button id="modBtn" class="hidden" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:var(--ink);font-family:inherit;font-weight:900;font-size:14px">🛡 <span style="flex:1;text-align:right">'+tr('بلاغات المستخدمين')+'</span><span style="color:var(--muted);font-size:12px;font-weight:700" id="modCount"></span></button>'
+'<button id="delAccBtn" style="display:flex;align-items:center;gap:10px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);color:#D22;font-family:inherit;font-weight:900;font-size:14px">🗑 <span style="flex:1;text-align:right">'+tr('حذف حسابي')+'</span></button>';
(document.getElementById('accSafetyHost')||pane).appendChild(wrap);
document.getElementById('delAccBtn').onclick=openDeleteAccount;
var mb=document.getElementById('modBtn');
if(mb){ mb.onclick=openModeration;
try{ sb.rpc('is_admin').then(function(r){ if(r&&r.data===true){ mb.classList.remove('hidden'); } }); }catch(e){}
}
}catch(e){}
}
async function purgeMyFiles(uid){
var byBucket={};
function add(b,pp){ if(!pp)return; (byBucket[b]=byBucket[b]||[]).push(pp); }
try{ var l1=await sb.storage.from(STATUS_BUCKET).list(uid,{limit:1000}); (l1.data||[]).forEach(function(f){ if(f.name) add(STATUS_BUCKET, uid+'/'+f.name); }); }catch(e){}
try{ var l2=await sb.storage.from('media').list('user_stickers/'+uid,{limit:1000}); (l2.data||[]).forEach(function(f){ if(f.name) add('media','user_stickers/'+uid+'/'+f.name); }); }catch(e){}
try{ var l3=await sb.storage.from('avatars').list('',{limit:1000}); (l3.data||[]).forEach(function(f){ if(f.name&&f.name.indexOf(uid)===0) add('avatars',f.name); }); }catch(e){}
try{
var q=await sb.from('messages').select('media_url').eq('sender_id',uid).not('media_url','is',null).limit(1000);
(q.data||[]).forEach(function(m){ var u=m.media_url||'';
if(u.indexOf('status_media/')===0) add(STATUS_BUCKET,u.slice(13));
else if(u.indexOf('media/')===0) add('media',u.slice(6));
else { var mm=u.match(/\/media\/(.+)$/); if(mm) add('media',decodeURIComponent(mm[1])); }
});
}catch(e){}
var failed=0;
for(var b in byBucket){ var arr=byBucket[b];
for(var i=0;i<arr.length;i+=40){ try{ var rr=await sb.storage.from(b).remove(arr.slice(i,i+40)); if(rr&&rr.error) failed++; }catch(e){ failed++; } }
}
return failed;
}
async function openModeration(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('بلاغات المستخدمين')+'</h4><div id="modList" style="font-size:13.5px;color:var(--muted);max-height:60vh;overflow-y:auto">'+tr('بنحمّل...')+'</div><button id="modClose" style="width:100%;margin-top:10px;border:0;background:transparent;color:var(--muted);font-family:inherit;font-weight:800;padding:10px">'+tr('إغلاق')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
document.getElementById('modClose').onclick=function(){sh.remove();};
var box=document.getElementById('modList');
try{
var tw=document.createElement('div');
tw.style.cssText='margin-bottom:10px';
tw.innerHTML='<div style="font-size:12.5px;font-weight:900;margin-bottom:6px;color:var(--ink)">'+tr('كلمات ممنوعة')+'</div>'
+'<div style="display:flex;gap:6px"><input id="termIn" placeholder="'+tr('كلمة أو عبارة')+'" style="flex:1;border:1px solid var(--line);border-radius:10px;padding:8px;font-family:inherit;font-size:13px;background:transparent;color:var(--ink)">'
+'<button id="termAdd" style="border:0;border-radius:10px;padding:8px 12px;font-family:inherit;font-weight:900;font-size:12.5px;background:var(--pink);color:#fff">'+tr('أضف')+'</button></div>'
+'<div id="termList" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:12px;color:var(--muted)"></div>';
box.parentNode.insertBefore(tw, box);
var paintTerms=async function(){
var tr1=await sb.rpc('admin_terms'); var arr=(tr1&&tr1.data)||[]; var tl=document.getElementById('termList');
if(!tl)return; tl.innerHTML='';
if(!arr.length){ tl.textContent=tr('مفيش كلمات ممنوعة'); return; }
arr.forEach(function(t){
var c=document.createElement('span');
c.style.cssText='border:1px solid var(--line);border-radius:999px;padding:4px 8px;color:var(--ink);background:var(--card,#fff)';
c.textContent=t+' ✕';
c.onclick=async function(){ await sb.rpc('admin_del_term',{p_term:t}); paintTerms(); };
tl.appendChild(c);
});
};
document.getElementById('termAdd').onclick=async function(){
var inp=document.getElementById('termIn'); var v=(inp.value||'').trim(); if(v.length<2)return toast(tr('اكتب كلمة من حرفين على الأقل'));
var rr=await sb.rpc('admin_add_term',{p_term:v});
if(rr.error)return toast(rr.error.message,4000);
inp.value=''; paintTerms();
};
paintTerms();
}catch(e){}
var r=await sb.rpc('admin_reports');
if(r.error){ box.textContent=r.error.message; return; }
var rows=r.data||[];
if(!rows.length){ box.textContent=tr('مفيش بلاغات مفتوحة'); return; }
box.innerHTML='';
rows.forEach(function(x){
var c=document.createElement('div');
c.style.cssText='border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:10px;color:var(--ink)';
var body=(x.message_body||'').slice(0,220);
var bst='border:1px solid var(--line);background:transparent;color:var(--ink);font-family:inherit;font-weight:800;font-size:12.5px;padding:8px 10px;border-radius:10px';
c.innerHTML='<div style="font-weight:900;font-size:13.5px">'+esc(x.reporter_name||'—')+' ← '+esc(x.reported_name||'—')+'</div>'
+'<div style="font-size:12.5px;color:var(--ink);opacity:.8;margin:4px 0">'+esc(x.reason||'')+(x.note?' · '+esc(x.note):'')+'</div>'
+(body?'<div style="background:rgba(127,127,127,.12);border-radius:10px;padding:8px;font-size:13px;margin:6px 0">'+esc(body)+'</div>':'<div style="font-size:12px;color:var(--muted);margin:6px 0">'+tr('مفيش رسالة مرفقة')+'</div>')
+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">'
+'<button data-act="dismiss" style="'+bst+'">'+tr('تجاهل')+'</button>'
+(x.message_id?'<button data-act="delete_message" style="'+bst+';color:#D22">'+tr('امسح الرسالة')+'</button>':'')
+(x.reported_id?'<button data-act="block_reported" style="'+bst+'">'+tr('احظر المُبلَّغ عنه')+'</button>':'')
+'</div>';
c.querySelectorAll('button').forEach(function(b){ b.onclick=function(){ actOnReport(x.id,b.getAttribute('data-act'),b); }; });
box.appendChild(c);
});
}
async function actOnReport(id,action,btn){
if(btn&&btn.dataset.busy)return; if(btn){ btn.dataset.busy='1'; btn.textContent=tr('بننفذ...'); }
var r=await sb.rpc('admin_report_action',{p_report:id,p_action:action});
if(r.error){ toast(r.error.message,5000); if(btn){ btn.dataset.busy=''; } return; }
toast(tr('تم ✅'),2200);
var sh=document.querySelector('.sheet'); if(sh) sh.remove();
openModeration();
}
function openDeleteAccount(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('حذف حسابي نهائيًا')+'</h4>'
+'<div style="font-size:13.5px;line-height:1.9;color:var(--muted);margin-bottom:12px">'+tr('هيتشال حسابك ورسايلك وحالاتك واستيكراتك واشتراك الإشعارات. الخطوة دي مفيش رجوع فيها.')+'</div>'
+'<input id="delAccWord" placeholder="'+tr('اكتب كلمة حذف للتأكيد')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:14px;background:transparent;color:var(--ink)">'
+'<button id="delAccGo" class="btn" style="margin-top:12px;background:#D22">'+tr('احذف حسابي')+'</button>'
+'<button id="delAccNo" style="width:100%;margin-top:8px;border:0;background:transparent;color:var(--muted);font-family:inherit;font-weight:800;font-size:13.5px;padding:10px">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
document.getElementById('delAccNo').onclick=function(){sh.remove();};
document.getElementById('delAccGo').onclick=async function(){
var w=(document.getElementById('delAccWord').value||'').trim();
if(w!=='حذف'&&w.toLowerCase()!=='delete')return toast(tr('اكتب كلمة حذف للتأكيد'));
var btn=document.getElementById('delAccGo');
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنحذف...');
btn.textContent=tr('بنشيل ملفاتك...');
var failed=await purgeMyFiles(me.id);
if(failed) toast(tr('في ملفات مش اتمسحت، بنكمل حذف الحساب'),3000);
btn.textContent=tr('بنحذف...');
var r=await sb.rpc('delete_my_account');
if(r.error){btn.dataset.busy='';btn.textContent=tr('احذف حسابي');return toast(r.error.message,5000);}
try{await sb.auth.signOut();}catch(e){}
sh.remove();
toast(tr('اتحذف حسابك. شكراً إنك كنت معانا.'),5000);
setTimeout(function(){location.reload();},1200);
};
}
setTimeout(wireAccountSafety,1600);
function wireIosInstallBar(){
try{
if(!iosNeedsInstall())return;
var bar=document.getElementById('iosInstallBar');
if(!bar)return;
var last=Number(localStorage.getItem('elaf_ios_bar')||0);
if(Date.now()-last<7*24*3600*1000)return;
bar.style.display='flex';
bar.onclick=function(){try{localStorage.setItem('elaf_ios_bar',String(Date.now()));}catch(x){}iosInstallHint();};
}catch(e){}
}
setTimeout(wireIosInstallBar,1200);
function wirePushUI(){
const b=document.getElementById('pushBtn');
if(b)b.onclick=()=>enablePush();
pushState().then(updatePushBtn);
if('serviceWorker' in navigator){
try{navigator.serviceWorker.register('sw.js').catch(()=>{});}catch(e){}
}
}
wirePushUI();
if(location.search.indexOf('dev')>=0){window.__elaf={drawCall:drawCall,state:()=>callState,setKind:(k)=>{callKind=k;}};}
function bioKey(uid){return 'elaf_bio_'+(uid||(me&&me.id)||'anon');}
function b64u(buf){let s2='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i++)s2+=String.fromCharCode(a[i]);return btoa(s2).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function unb64u(str){const p2=str.replace(/-/g,'+').replace(/_/g,'/');const b=atob(p2+'='.repeat((4-p2.length%4)%4));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function bioState(uid){try{return JSON.parse(localStorage.getItem(bioKey(uid))||'null');}catch(e){return null;}}
function bioSupported(){return !!(window.PublicKeyCredential&&navigator.credentials&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable);}
async function bioAvailable(){try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();}catch(e){return false;}}
function updateBioBtn(){
const b=$('#bioBtn');if(!b)return;
const on=!!bioState();
b.textContent=on?'🔐 قفل بالبصمة: شغال (دوس للإلغاء)':'🔐 قفل بالبصمة: مقفول (دوس للتفعيل)';
}
async function enableBio(){
if(!me)return;
if(!bioSupported())return toast('المتصفح ده مش بيدعم البصمة.');
if(!(await bioAvailable()))return toast('الجهاز ده مفيهوش بصمة أو وش متاح للمتصفح.');
try{
const cred=await navigator.credentials.create({publicKey:{
challenge:crypto.getRandomValues(new Uint8Array(32)),
rp:{name:'إيلاف',id:location.hostname},
user:{id:unb64u('elaf'+me.id.replace(/-/g,'').slice(0,24)),name:(myProfile&&myProfile.username)||'elaf',displayName:(myProfile&&myProfile.display_name)||'إيلاف'},
pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred',requireResidentKey:false},
timeout:60000,attestation:'none'
}});
if(!cred)return;
localStorage.setItem(bioKey(),JSON.stringify({id:b64u(cred.rawId),at:Date.now()}));
updateBioBtn();toast('تمام، البصمة اتفعّلت 🔐');
}catch(e){
toast('مش قادر أفعّل البصمة هنا ('+((e&&e.name)||'خطأ')+').');
}
}
function disableBio(){localStorage.removeItem(bioKey());updateBioBtn();toast('البصمة اتقفلت.');}
function showLock(uid){
const st=bioState(uid);
if(!st){boot();return;}
$('#lockScreen').classList.remove('hidden');
$('#unlockBtn').onclick=()=>unlockBio(uid,true);
$('#lockPwBtn').onclick=async()=>{
$('#lockScreen').classList.add('hidden');
try{await sb.auth.signOut();}catch(e){}
showAuth();
};
setTimeout(()=>unlockBio(uid,false),500);
}
async function unlockBio(uid,manual){
const st=bioState(uid);
if(!st)return boot();
try{
const ok=await navigator.credentials.get({publicKey:{
challenge:crypto.getRandomValues(new Uint8Array(32)),
allowCredentials:[{type:'public-key',id:unb64u(st.id)}],
userVerification:'required',timeout:60000
}});
if(ok){$('#lockScreen').classList.add('hidden');await boot();}
else if(manual)toast('ماحصلش تأكيد، جرب تاني.');
}catch(e){
if(manual)toast('البصمة مامشيتش. جرب تاني أو استخدم كلمة السر.');
}
}
function wireBioUI(){
const b=$('#bioBtn');
if(b)b.onclick=()=>{ if(bioState())disableBio(); else enableBio(); };
updateBioBtn();
}
wireBioUI();
async function changeAvatar(file){
if(!me)return;
toast('بنرفع صورتك...',2500);
try{
const bmp=await createImageBitmap(file);
const S=512;
const cv=document.createElement('canvas');cv.width=S;cv.height=S;
const ctx=cv.getContext('2d');
const scale=Math.max(S/bmp.width,S/bmp.height);
const w=bmp.width*scale,h=bmp.height*scale;
ctx.drawImage(bmp,(S-w)/2,(S-h)/2,w,h);
const blob=await new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(new Error('toBlob')),'image/jpeg',0.85));
const path=me.id+'-'+Date.now()+'.jpg';
const up=await Promise.race([
sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg'}),
new Promise(r=>setTimeout(()=>r({error:new Error('timeout')}),20000))
]);
if(up&&up.error)throw up.error;
const{data:pub}=sb.storage.from('avatars').getPublicUrl(path);
const upd=await Promise.race([
sb.from('profiles').update({avatar_emoji:pub.publicUrl}).eq('id',me.id),
new Promise(r=>setTimeout(()=>r({error:new Error('timeout')}),20000))
]);
if(upd&&upd.error)throw upd.error;
myProfile.avatar_emoji=pub.publicUrl;
profiles.set(myProfile.id,myProfile);
const a=$('#meAv');
if(a){a.textContent='';a.style.backgroundImage="url('"+pub.publicUrl+"')";a.style.backgroundSize='cover';a.style.backgroundPosition='center';}
await loadChats();
toast('صورتك اتغيرت ✅',3000);
}catch(e){toast('مش قادر أرفع الصورة: '+((e&&e.message)||e),4500);}
}
function wireAvatarUI(){
const b=$('#avaBtn'),i=$('#avaInput');
if(b&&i){b.onclick=()=>i.click();i.onchange=async(e)=>{const f=e.target.files[0];if(f)await changeAvatar(f);e.target.value='';};}
}
wireAvatarUI();
init();
var groupMembers=new Map();
function tr(s){try{return window.elafT?window.elafT(s):s;}catch(e){return s;}}
function ncRow(p,onTap,extra){var row=el('div','row');row.innerHTML=avaHTML(p)+'<div class="row-main"><div class="row-name">'+esc(p.display_name||'')+'</div><div class="row-prev">@'+esc(p.username||'')+'</div></div>'+(extra||'');row.onclick=onTap;return row;}
async function loadGroupMembers(conv){
var r=await sb.rpc('group_members',{p_conv:conv});
groupMembers=new Map();
(r.data||[]).forEach(function(g){groupMembers.set(g.user_id,g);});
if(current&&current.conversation_id===conv&&current.is_group){var st=$('#chatStatus');if(st)st.textContent=(r.data||[]).length+' '+tr('أعضاء');}
try{renderMessages();}catch(e){}
}
function openCallPicker(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('مكالمة جديدة')+'</h4>'
+'<div class="search" style="margin-bottom:10px"><span>🔎</span><input id="cpQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div>'
+'<div id="cpRes" style="max-height:52vh;overflow:auto"></div></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var run=async function(){
var q=($('#cpQ').value||'').trim();
var r=await sb.rpc('search_users',{q:q});
var data=(r.data||[]).filter(function(p){return p.id!==me.id;});
var box=$('#cpRes'); box.innerHTML='';
if(!data.length){box.innerHTML='<div class="empty">'+tr('مفيش حد بالاسم ده')+'</div>';return;}
data.forEach(function(p){
var row=document.createElement('div');
row.style.cssText='display:flex;align-items:center;gap:9px;padding:8px 2px;border-bottom:1px solid var(--line)';
row.innerHTML=avaHTML(p,'av')+'<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14.5px">'+esc(p.display_name||p.username||'')+'</div><div style="font-size:11.5px;color:var(--muted)">@'+esc(p.username||'')+'</div></div>'
+'<button data-k="audio" style="width:40px;height:40px;border-radius:50%;border:0;background:var(--pink-soft);color:var(--pink);font-size:17px">📞</button>'
+'<button data-k="video" style="width:40px;height:40px;border-radius:50%;border:0;background:var(--pink-soft);color:var(--pink);font-size:17px">📹</button>';
row.querySelectorAll('button[data-k]').forEach(function(btn){
btn.onclick=async function(){
var kind=btn.getAttribute('data-k');
sh.remove();
var c2=await sb.rpc('start_direct_chat',{other:p.id});
if(c2.error)return toast(c2.error.message);
await loadChats();
var c=chats.find(function(x){return x.conversation_id===c2.data;});
if(!c)c={conversation_id:c2.data,peer_id:p.id,peer_name:p.display_name,peer_emoji:p.avatar_emoji,peer_color:p.avatar_color};
await openChat(c);
setTimeout(function(){ try{startCall(kind);}catch(e){toast('المكالمة مش متاحة دلوقتي');} },350);
};
});
box.appendChild(row);
});
};
var t;$('#cpQ').oninput=function(){clearTimeout(t);t=setTimeout(run,320);};
run();
setTimeout(function(){$('#cpQ').focus();},150);
}
function openNewChat(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('محادثة جديدة')+'</h4>'+
'<div class="search" style="margin-bottom:10px"><span>🔎</span><input id="ncQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div>'+
'<button id="ncGroup" style="width:100%;border:0;border-radius:16px;height:50px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">👥 '+tr('مجموعة جديدة')+'</button>'+
'<div id="ncRes" style="max-height:45vh;overflow:auto;margin-top:8px"></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var run=async function(){var q=$('#ncQ').value.trim();var box=$('#ncRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});var data=(r.data||[]).filter(function(p){return p.id!==me.id;});
if(!data.length){box.innerHTML='<div class="empty">'+tr('مفيش حد بالاسم ده')+'</div>';return;}
data.forEach(function(p){box.appendChild(ncRow(p,async function(){sh.remove();var c2=await sb.rpc('start_direct_chat',{other:p.id});if(c2.error)return toast(c2.error.message);await loadChats();var c=chats.find(function(x){return x.conversation_id===c2.data;});if(!c)c={conversation_id:c2.data,peer_id:p.id,peer_name:p.display_name,peer_emoji:p.avatar_emoji,peer_color:p.avatar_color};openChat(c);}));});};
var t;$('#ncQ').oninput=function(){clearTimeout(t);t=setTimeout(run,320);};
$('#ncGroup').onclick=function(){sh.remove();openGroupCreate();};
setTimeout(function(){$('#ncQ').focus();},150);
}
function openGroupCreate(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('مجموعة جديدة')+'</h4>'+
'<div id="gcChips" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"></div>'+
'<div class="search" style="margin-bottom:8px"><span>🔎</span><input id="gcQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div>'+
'<div id="gcRes" style="max-height:30vh;overflow:auto"></div>'+
'<input id="gcName" placeholder="'+tr('اسم المجموعة')+'" style="width:100%;margin-top:10px;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:transparent;color:var(--ink)">'+
'<button id="gcGo" style="width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:900;font-size:16px;background:linear-gradient(95deg,var(--pink),var(--pink2));color:#fff">'+tr('إنشاء')+'</button></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var picked=new Map();
var paint=function(){var keys=Array.from(picked.keys());$('#gcChips').innerHTML=keys.map(function(k){return '<span style="background:#FDE7EF;color:#C2175B;border-radius:999px;padding:5px 10px;font-size:13px;font-weight:800">'+esc(picked.get(k).display_name)+' ✕</span>';}).join('');
Array.prototype.forEach.call($('#gcChips').children,function(sp,i){sp.onclick=function(){picked.delete(keys[i]);paint();run();};});};
var run=async function(){var q=$('#gcQ').value.trim();var box=$('#gcRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});
(r.data||[]).filter(function(p){return p.id!==me.id&&!picked.has(p.id);}).forEach(function(p){box.appendChild(ncRow(p,function(){picked.set(p.id,p);paint();run();},'<div class="badge" style="background:#FDE7EF;color:#C2175B">＋</div>'));});};
var t2;$('#gcQ').oninput=function(){clearTimeout(t2);t2=setTimeout(run,320);};
$('#gcGo').onclick=async function(){var name=$('#gcName').value.trim();
if(!name)return toast(tr('اسم المجموعة'));
if(!picked.size)return toast(tr('اختار الأعضاء'));
var btn=$('#gcGo');btn.textContent='...';
var r=await sb.rpc('create_group',{p_title:name,p_members:Array.from(picked.keys())});
if(r.error){toast(r.error.message);btn.textContent=tr('إنشاء');return;}
sh.remove();await loadChats();
var c=chats.find(function(x){return x.conversation_id===r.data;});if(!c)c={conversation_id:r.data,is_group:true,peer_name:name,peer_emoji:'👥',peer_color:'#EC1B6E'};
openChat(c);};
}
async function openAddMembers(){
if(!current||!current.is_group)return;
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('إضافة أعضاء')+'</h4><div class="search" style="margin-bottom:8px"><span>🔎</span><input id="gaQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div><div id="gaRes" style="max-height:50vh;overflow:auto"></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var picked=new Map();
var run=async function(){var q=$('#gaQ').value.trim();var box=$('#gaRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});
(r.data||[]).filter(function(p){return p.id!==me.id&&!groupMembers.has(p.id)&&!picked.has(p.id);}).forEach(function(p){box.appendChild(ncRow(p,function(){picked.set(p.id,p);var b=document.createElement('div');b.className='badge';b.textContent='✓';},'<div class="badge" style="background:#FDE7EF;color:#C2175B">＋</div>'));});};
var t3;$('#gaQ').oninput=function(){clearTimeout(t3);t3=setTimeout(run,320);};
var go=el('button','');go.textContent=tr('إضافة أعضاء');go.style.cssText='width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:900;background:linear-gradient(95deg,var(--pink),var(--pink2));color:#fff';
sh.querySelector('.body').appendChild(go);
go.onclick=async function(){if(!picked.size)return toast(tr('اختار الأعضاء'));
var r=await sb.rpc('group_add_members',{p_conv:current.conversation_id,p_ids:Array.from(picked.keys())});
if(r.error)return toast(r.error.message);
sh.remove();toast(tr('إضافة أعضاء'));loadGroupMembers(current.conversation_id);};
}
let blockedPeers=new Set();
async function loadBlocks(){
try{
var r=await sb.from('blocks').select('blocked').eq('blocker',me.id);
blockedPeers=new Set((r.data||[]).map(function(x){return x.blocked;}));
}catch(e){}
}
function isBlockedPeer(pid){return !!(pid&&blockedPeers.has(pid));}
function applyBlockUI(){
try{
var comp=document.querySelector('#chatScreen .composer');
var bar=document.getElementById('blockedBar');
var blocked=!!(current&&!current.is_group&&isBlockedPeer(current.peer_id));
if(blocked){
if(comp)comp.style.display='none';
if(!bar){
bar=document.createElement('div');
bar.id='blockedBar';
bar.style.cssText='padding:12px 16px calc(12px + var(--safe-b));text-align:center;font-weight:900;font-size:13px;color:var(--muted);background:var(--bg)';
bar.innerHTML='<div style="margin-bottom:8px">'+tr('إنت حاظر الشخص ده، مش هتقدر تتبادلوا رسايل')+'</div>';
var un=document.createElement('button');
un.textContent=tr('إلغاء الحظر');
un.style.cssText='border:0;border-radius:14px;padding:10px 16px;font-family:inherit;font-weight:900;font-size:13px;background:var(--pink-soft);color:var(--pink)';
un.onclick=async function(){await setBlock(current.peer_id,false);};
bar.appendChild(un);
var scr=document.getElementById('chatScreen');
if(scr)scr.appendChild(bar);
}
bar.style.display='';
}else{
if(comp)comp.style.display='';
if(bar)bar.remove();
}
}catch(e){}
}
async function setBlock(pid,on){
if(!pid)return;
try{
if(on){
var r1=await sb.from('blocks').upsert({blocker:me.id,blocked:pid},{onConflict:'blocker,blocked'});
if(r1.error)throw r1.error;
blockedPeers.add(pid);
toast(tr('تم الحظر'));
}else{
var r2=await sb.from('blocks').delete().eq('blocker',me.id).eq('blocked',pid);
if(r2.error)throw r2.error;
blockedPeers.delete(pid);
toast(tr('تم إلغاء الحظر'));
}
}catch(e){toast((e&&e.message)||tr('حصلت مشكلة'));}
applyBlockUI();
var b2=document.getElementById('ciBlockVal'); if(b2)b2.textContent=isBlockedPeer(pid)?tr('محظور'):tr('مسموح');
}
function chatMuteKey(){return 'elaf_mute_'+(current?current.conversation_id:'');}
function openReportSheet(peer){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('إبلاغ عن الشخص ده')+'</h4>'
+'<div id="rpOpts" style="display:flex;flex-direction:column;gap:8px"></div>'
+'<textarea id="rpNote" rows="3" placeholder="'+tr('تفاصيل إضافية (اختياري)')+'" style="width:100%;margin-top:10px;border:1px solid var(--line);border-radius:14px;padding:10px;font-family:inherit;font-size:14px;background:transparent;color:var(--ink)"></textarea>'
+'<button id="rpSend" class="btn" style="margin-top:12px">'+tr('إرسال الإبلاغ')+'</button></div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var reason=tr('محتوى غير مناسب');
var opts=[tr('محتوى غير مناسب'),tr('إزعاج أو تحرش'),tr('سبام'),tr('حساب مزيف')];
var box=document.getElementById('rpOpts');
function paint(){
box.innerHTML='';
opts.forEach(function(o){
var b3=document.createElement('button');
var on=(reason===o);
b3.style.cssText='width:100%;text-align:right;border:0;border-radius:14px;padding:12px 14px;font-family:inherit;font-weight:900;font-size:14px;background:'+(on?'var(--pink-soft)':'rgba(127,127,127,.14)')+';color:'+(on?'var(--pink)':'var(--ink)');
b3.textContent=(on?'\u2713 ':'')+o;
b3.onclick=function(){reason=o;paint();};
box.appendChild(b3);
});
}
paint();
document.getElementById('rpSend').onclick=async function(){
var btn=document.getElementById('rpSend');
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنرسل...');
var note=(document.getElementById('rpNote').value||'').trim();
var r=await sb.from('reports').insert({reporter:me.id,reported:peer.id,conversation_id:current?current.conversation_id:null,reason:reason,note:note});
if(r.error){btn.dataset.busy='';btn.textContent=tr('إرسال الإبلاغ');return toast(r.error.message);}
sh.remove();
toast(tr('تم الإبلاغ، شكراً. هنراجع البلاغ'),4200);
};
}
function askText(title,value,okText){
return new Promise(function(res){
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+esc(title)+'</h4><input id="askIn" value="'+esc(value||'')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;font-weight:800;background:var(--card);color:var(--ink);margin-bottom:12px"><div style="background:#F5F5FA;border-radius:16px;overflow:hidden"><button data-a="ok" style="width:100%;border:0;background:transparent;padding:15px;font-family:inherit;font-size:15px;font-weight:900;color:var(--pink)">'+esc(okText||'حفظ')+'</button></div><button data-a="no" style="width:100%;margin-top:10px;border:0;background:#F5F5FA;border-radius:16px;padding:15px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
var inp=sh.querySelector('#askIn'); setTimeout(function(){try{inp.focus();inp.select();}catch(e){}},150);
sh.onclick=function(e){ if(e.target===sh){ sh.remove(); res(null); } };
sh.querySelector('[data-a=ok]').onclick=function(){ var v=inp.value; sh.remove(); res(v); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); res(null); };
});
}
function refreshChatHeader(){
if(!current) return;
try{ $('#chatName').textContent=nickMap.get(current.conversation_id)||current.peer_name||'إيلاف'; }catch(e){}
try{
var holder=$('#chatAv');
if(holder){
var html=avaHTML({avatar_emoji:current.avatar_url||current.peer_emoji,avatar_color:current.peer_color},'av sm');
var tmp=document.createElement('div'); tmp.innerHTML=html;
var nw=tmp.firstElementChild; if(nw){ nw.id='chatAv'; holder.replaceWith(nw); }
}
}catch(e){}
}
function openWallpaperPicker(){
if(!current) return;
var opts=[['','بدون'],['sunset','غروب'],['rose','وردي'],['mint','نعناع'],['sand','رملي'],['sky','سماوي'],['night','ليلي']];
var cur=wallMap.get(current.conversation_id)||'';
var sh=el('div','sheet');
var cells=opts.map(function(o){
var on=(o[0]===cur);
var bg=o[0]?'background:linear-gradient(160deg,#FFE3EE,#F3E9FF)':'background:#F5F5FA';
if(o[0]==='night') bg='background:linear-gradient(160deg,#1B1230,#0E0B16)';
if(o[0]==='mint') bg='background:linear-gradient(160deg,#E4FBF2,#F4FFF9)';
if(o[0]==='sand') bg='background:linear-gradient(160deg,#FFF3DF,#FFFBF3)';
if(o[0]==='sky') bg='background:linear-gradient(160deg,#E3F0FF,#F6FBFF)';
if(o[0]==='rose') bg='background:linear-gradient(160deg,#FFDDE6,#FFEEF4)';
return '<button data-w="'+o[0]+'" style="border:2px solid '+(on?'var(--pink)':'transparent')+';border-radius:16px;padding:0;overflow:hidden;background:transparent;font-family:inherit;cursor:pointer"><div style="height:64px;'+bg+'"></div><div style="font-size:12px;font-weight:800;color:var(--ink);padding:6px 0">'+esc(o[1])+'</div></button>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('خلفية المحادثة')+'</h4><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">'+cells+'</div><button data-a="no" style="width:100%;margin-top:12px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-w]').forEach(function(b){
b.onclick=async function(){
var v=b.getAttribute('data-w');
if(v) wallMap.set(current.conversation_id,v); else wallMap.delete(current.conversation_id);
applyWallpaper(current.conversation_id);
sh.remove();
try{ await sb.rpc('set_wallpaper',{p_conv:current.conversation_id,p_value:v}); }catch(e){}
toast(v?tr('الخلفية اتغيرت'):tr('الخلفية اتشالت'),1600);
};
});
}
var THEME_LABEL={'':'الافتراضي',blue:'أزرق',green:'أخضر',purple:'بنفسجي',orange:'برتقالي',teal:'تركواز'};
var THEME_SWATCH={'':'linear-gradient(135deg,#EC1B6E,#E00050)',blue:'linear-gradient(135deg,#2F8FF0,#0B63B8)',green:'linear-gradient(135deg,#43C06D,#1E9A4B)',purple:'linear-gradient(135deg,#9B51E8,#6A1FC4)',orange:'linear-gradient(135deg,#FF9A4D,#E85D04)',teal:'linear-gradient(135deg,#18BCAC,#0A8C80)'};
function openThemePicker(){
if(!current) return;
var opts=[['','الافتراضي'],['blue','أزرق'],['green','أخضر'],['purple','بنفسجي'],['orange','برتقالي'],['teal','تركواز']];
var cur=themeMap.get(current.conversation_id)||'';
var sh=el('div','sheet');
var cells=opts.map(function(o){
var on=(o[0]===cur);
return '<button data-t="'+o[0]+'" style="border:2px solid '+(on?'var(--pink)':'transparent')+';border-radius:16px;padding:0;overflow:hidden;background:transparent;font-family:inherit;cursor:pointer"><div style="height:56px;background:'+THEME_SWATCH[o[0]]+'"></div><div style="font-size:12px;font-weight:800;color:var(--ink);padding:6px 0">'+tr(o[1])+'</div></button>';
}).join('');
sh.innerHTML='<div class="body"><h4>'+tr('ثيم المحادثة')+'</h4><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+cells+'</div>'
+'<button data-reset style="width:100%;margin-top:12px;border:0;background:#FFF0F4;border-radius:16px;padding:13px;font-family:inherit;font-size:14.5px;font-weight:900;color:var(--pink)">'+tr('رجّع الشكل الافتراضي')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelectorAll('[data-t]').forEach(function(b){
b.onclick=async function(){
var v=b.getAttribute('data-t');
if(v) themeMap.set(current.conversation_id,v); else themeMap.delete(current.conversation_id);
applyWallpaper(current.conversation_id);
sh.remove();
try{ await sb.rpc('set_chat_look',{p_conv:current.conversation_id,p_theme:v}); }catch(e){}
toast(tr('الثيم اتغير'),1600);
};
});
sh.querySelector('[data-reset]').onclick=async function(){ sh.remove(); await resetChatLook(); };
}
async function resetChatLook(){
if(!current) return;
var id=current.conversation_id;
wallMap.delete(id); themeMap.delete(id); nickMap.delete(id);
applyWallpaper(id);
try{ await sb.rpc('set_chat_look',{p_conv:id,p_wallpaper:'',p_theme:'',p_nickname:''}); }catch(e){}
renderChats();
try{ refreshChatHeader(); }catch(e){}
toast(tr('الشكل رجع زي الأول'),1800);
}
function openNickSheet(){
if(!current) return;
var cur=nickMap.get(current.conversation_id)||'';
var sh=el('div','sheet');
sh.innerHTML='<div class="body"><h4>'+tr('اسم مخصص')+'</h4><div class="hint" style="margin-bottom:10px">'+tr('الاسم ده يظهر لك انت بس')+'</div>'
+'<input id="nkIn" maxlength="40" value="'+esc(cur)+'" placeholder="'+tr('اكتب الاسم')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:13px;font-family:inherit;font-size:15px;background:#fff;color:var(--ink)">'
+'<button id="nkSave" class="btn" style="margin-top:12px">'+tr('حفظ')+'</button>'
+'<button data-a="no" style="width:100%;margin-top:8px;border:0;background:#F5F5FA;border-radius:16px;padding:14px;font-family:inherit;font-size:15px;font-weight:800;color:var(--ink)">'+tr('إلغاء')+'</button></div>';
document.body.appendChild(sh);
sh.onclick=function(e){ if(e.target===sh) sh.remove(); };
sh.querySelector('[data-a=no]').onclick=function(){ sh.remove(); };
sh.querySelector('#nkSave').onclick=async function(){
var v=(sh.querySelector('#nkIn').value||'').trim();
var id=current.conversation_id;
if(v) nickMap.set(id,v); else nickMap.delete(id);
renderChats(); try{ refreshChatHeader(); }catch(e){}
sh.remove();
try{ await sb.rpc('set_chat_look',{p_conv:id,p_nickname:v}); }catch(e){}
toast(v?tr('الاسم اتحفظ ✅'):tr('الاسم اتشال'),1800);
};
}
function openChatInfo(){
if(!current)return;
var peer={display_name:(nickMap.get(current.conversation_id)||current.peer_name),username:current.peer_username,avatar_emoji:current.peer_emoji,avatar_color:current.peer_color,avatar_url:current.peer_avatar};
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink);max-height:88vh;overflow:auto">'
+'<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0 14px">'
+'<div style="width:78px;height:78px">'+avaHTML(peer,'av')+'</div>'
+'<div style="font-weight:900;font-size:17px">'+esc(peer.display_name||'')+'</div>'
+(peer.username?'<div style="font-size:12px;color:var(--muted)">@'+esc(peer.username)+'</div>':'')+'</div>'
+'<div id="ciBlock" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🚫</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('حظر الشخص ده')+'</div><div id="ciBlockVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciReport" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">⚠️</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('إبلاغ عن الشخص ده')+'</div><div style="font-size:12.5px;color:var(--muted);font-weight:900">›</div></div>'
+'<div id="ciMute" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🔇</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('كتم إشعارات المحادثة')+'</div><div id="ciMuteVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciWall" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🎨</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('خلفية المحادثة')+'</div><span style="color:var(--muted)">›</span></div>'
+'<div id="ciTheme" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">🌈</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('ثيم المحادثة')+'</div><div id="ciThemeVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciStars" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">⭐</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('الرسائل المميزة')+'</div><div id="ciStarsVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciTtl" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">⏳</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('الرسائل المؤقتة')+'</div><div id="ciTtlVal" style="font-size:12.5px;color:var(--pink);font-weight:900"></div></div>'
+'<div id="ciNick" style="display:flex;align-items:center;gap:10px;padding:13px 4px;border-top:1px solid var(--line);cursor:pointer"><span style="font-size:17px">✏️</span><div style="flex:1;font-weight:800;font-size:14.5px">'+tr('اسم مخصص')+'</div><div id="ciNickVal" style="font-size:12.5px;color:var(--muted);font-weight:900;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div></div>'
+'<div style="padding:13px 4px;border-top:1px solid var(--line)"><div style="font-weight:800;font-size:14.5px;margin-bottom:8px">🔎 '+tr('بحث في المحادثة')+'</div><div class="search" style="margin:0"><span>🔎</span><input id="ciQ" placeholder="'+tr('اكتب كلمة')+'"></div><div id="ciRes" style="margin-top:8px"></div></div>'
+'<div style="padding:13px 4px;border-top:1px solid var(--line)"><div style="font-weight:800;font-size:14.5px;margin-bottom:8px">🖼 '+tr('الوسائط والملفات')+'</div><div id="ciMedia" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px"></div><div id="ciFiles" style="margin-top:8px"></div></div>'
+'</div>';
document.body.appendChild(sh); sh.onclick=function(e){if(e.target===sh)sh.remove();};
var ciW=sh.querySelector('#ciWall');
if(ciW) ciW.onclick=function(){ sh.remove(); openWallpaperPicker(); };
var ciT=sh.querySelector('#ciTheme');
var tv=sh.querySelector('#ciThemeVal');
if(tv){ var tk=themeMap.get(current.conversation_id)||''; tv.textContent=tk?tr(THEME_LABEL[tk]||tk):tr('الافتراضي'); }
if(ciT) ciT.onclick=function(){ sh.remove(); openThemePicker(); };
var ciS=sh.querySelector('#ciStars');
var sv=sh.querySelector('#ciStarsVal');
if(sv){ sv.textContent=starSet.size?String(starSet.size):''; }
if(ciS) ciS.onclick=function(){ sh.remove(); openStarredSheet(); };
var ciT2=sh.querySelector('#ciTtl');
var tv2=sh.querySelector('#ciTtlVal');
if(tv2){ tv2.textContent=ttlLabel(ttlSec); }
if(ciT2) ciT2.onclick=function(){ sh.remove(); openDisappearSheet(); };
var ciN=sh.querySelector('#ciNick');
var nv=sh.querySelector('#ciNickVal');
if(nv){ var nk=nickMap.get(current.conversation_id)||''; nv.textContent=nk||tr('بدون'); }
if(ciN) ciN.onclick=function(){ sh.remove(); openNickSheet(); };
function paintMute(){
var on=localStorage.getItem(chatMuteKey())==='1';
var v=document.getElementById('ciMuteVal'); if(v)v.textContent=on?tr('مكتوم'):tr('شغال');
}
document.getElementById('ciMute').onclick=function(){
var on=localStorage.getItem(chatMuteKey())==='1';
if(on)localStorage.removeItem(chatMuteKey()); else localStorage.setItem(chatMuteKey(),'1');
paintMute(); toast(on?tr('الإشعارات رجعت'):tr('تم كتم المحادثة'));
};
paintMute();
var cbv=document.getElementById('ciBlockVal'); if(cbv)cbv.textContent=isBlockedPeer(peer.id)?tr('محظور'):tr('مسموح');
document.getElementById('ciBlock').onclick=function(){ setBlock(peer.id,!isBlockedPeer(peer.id)); };
document.getElementById('ciReport').onclick=function(){ openReportSheet(peer); };
var q=document.getElementById('ciQ');
q.oninput=function(){
var term=(q.value||'').trim();
var box=document.getElementById('ciRes'); box.innerHTML='';
if(term.length<1)return;
var hits=(msgs||[]).filter(function(m){return (m.body||'').toLowerCase().indexOf(term.toLowerCase())>=0;}).slice(-30).reverse();
box.onclick=function(ev){
var t=ev.target.closest?ev.target.closest('[data-jump]'):null;
if(!t)return;
var mid=t.getAttribute('data-jump');
sh.remove();
var el2=document.querySelector('[data-mid="'+mid+'"]');
if(el2){ el2.scrollIntoView({block:'center',behavior:'smooth'}); var oldbg=el2.style.background; el2.style.background='var(--pink-soft)'; setTimeout(function(){el2.style.background=oldbg;},1200); }
};
if(!hits.length){box.innerHTML='<div class="empty" style="padding:8px 0">'+tr('مفيش نتايج')+'</div>';return;}
hits.forEach(function(m){
var r=document.createElement('div');
r.style.cssText='display:flex;gap:8px;align-items:center;padding:8px 2px;border-bottom:1px solid var(--line);cursor:pointer';
r.setAttribute('data-jump',m.id);
r.innerHTML='<div style="flex:1;min-width:0;font-size:13px">'+esc((m.body||'').slice(0,80))+'</div><div style="font-size:11px;color:var(--muted)">'+clockOf(m.server_created_at)+'</div>';
box.appendChild(r);
});
};
(function paintMedia(){
var grid=document.getElementById('ciMedia'), files=document.getElementById('ciFiles');
var media=(msgs||[]).filter(function(m){return m.kind==='image'||m.kind==='video'||m.kind==='sticker';}).slice(-24).reverse();
if(!media.length){grid.innerHTML='<div style="grid-column:1/-1;color:var(--muted);font-size:12.5px">'+tr('لسه مفيش وسائط')+'</div>';}
media.forEach(function(m){
var d=document.createElement('div');
d.style.cssText='aspect-ratio:1;border-radius:10px;overflow:hidden;background:rgba(127,127,127,.14)';
d.innerHTML=(m.kind==='video')?'<video src="'+esc(m.media_url||'')+'" muted playsinline style="width:100%;height:100%;object-fit:cover"></video>':'<img src="'+esc(m.media_url||'')+'" style="width:100%;height:100%;object-fit:cover" alt="">';
d.onclick=function(){ if(m.media_url) window.open(m.media_url,'_blank'); };
grid.appendChild(d);
});
var docs=(msgs||[]).filter(function(m){return m.kind==='file'||m.kind==='document';}).slice(-10).reverse();
docs.forEach(function(m){
var r=document.createElement('div');
r.style.cssText='display:flex;gap:8px;align-items:center;padding:8px 2px;cursor:pointer;font-size:13px';
r.innerHTML='<span>📄</span><div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(m.body||tr('ملف'))+'</div>';
r.onclick=function(){ if(m.media_url) window.open(m.media_url,'_blank'); };
files.appendChild(r);
});
})();
}
async function openGroupInfo(){
if(!current||!current.is_group)return;
var r=await sb.rpc('group_members',{p_conv:current.conversation_id});
var mem=r.data||[];var mineRow=mem.filter(function(x){return x.user_id===me.id;})[0]||{};var isAdmin=mineRow.role==='admin';
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+esc(current.peer_name||'')+'</h4><div style="display:flex;align-items:center;gap:10px;margin:2px 0 10px"><div style="width:58px;height:58px">'+avaHTML({avatar_emoji:current.avatar_url||'👥',avatar_color:'#EC1B6E'},'av')+'</div><div style="flex:1;font-size:12px;color:var(--muted)">'+mem.length+' '+tr('أعضاء')+'</div></div>'+(isAdmin?'<button id="giPhoto" style="width:100%;margin-bottom:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">🖼 '+tr('تغيير صورة المجموعة')+'</button><button id="giRename" style="width:100%;margin-bottom:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">✏️ '+tr('تغيير اسم المجموعة')+'</button>':'')+'<button id="giWall" style="width:100%;margin-bottom:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:#F5F5FA;color:var(--ink)">🎨 '+tr('خلفية المحادثة')+'</button>'+ '<div id="giList" style="max-height:42vh;overflow:auto;background:transparent"></div>'+
(isAdmin?'<button id="giAdd" style="width:100%;margin-top:10px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:var(--pink-soft);color:var(--pink)">＋ '+tr('إضافة أعضاء')+'</button>':'')+
'<button id="giLeave" style="width:100%;margin-top:8px;border:0;border-radius:16px;padding:13px;font-family:inherit;font-weight:900;font-size:15px;background:#FDE7EF;color:#C2175B">'+tr('خروج من المجموعة')+'</button></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var giW=sh.querySelector('#giWall'); if(giW) giW.onclick=function(){ sh.remove(); openWallpaperPicker(); };
var giR=sh.querySelector('#giRename'); if(giR) giR.onclick=async function(){
var v=await askText(tr('اسم المجموعة'),current.peer_name||'',tr('حفظ'));
if(v===null) return;
v=v.trim(); if(!v) return toast(tr('الاسم فاضي'),2000);
var rr=await sb.rpc('group_rename',{p_conv:current.conversation_id,p_title:v});
if(rr.error) return toast(rr.error.message,4000);
current.peer_name=v; sh.remove(); await loadChats(); refreshChatHeader(); toast(tr('الاسم اتغير'),1800);
};
var giP=sh.querySelector('#giPhoto'); if(giP) giP.onclick=function(){
var inp=document.createElement('input'); inp.type='file'; inp.accept='image/*';
inp.onchange=async function(){
var f=inp.files&&inp.files[0]; if(!f) return;
toast(tr('بنرفع الصورة...'),2500);
try{
var bmp=await createImageBitmap(f); var S=512;
var cv=document.createElement('canvas'); cv.width=S; cv.height=S;
var ctx=cv.getContext('2d'); var sc=Math.max(S/bmp.width,S/bmp.height);
var w=bmp.width*sc,h=bmp.height*sc; ctx.drawImage(bmp,(S-w)/2,(S-h)/2,w,h);
var blob=await new Promise(function(res,rej){cv.toBlob(function(b){b?res(b):rej(new Error('toBlob'));},'image/jpeg',0.85);});
var path='group-'+current.conversation_id+'-'+Date.now()+'.jpg';
var up=await sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg'});
if(up&&up.error) throw up.error;
var pub=sb.storage.from('avatars').getPublicUrl(path);
var url=pub.data.publicUrl;
var r2=await sb.rpc('group_set_avatar',{p_conv:current.conversation_id,p_url:url});
if(r2.error) throw r2.error;
current.avatar_url=url; sh.remove(); await loadChats(); refreshChatHeader(); toast(tr('صورة المجموعة اتغيرت'),1800);
}catch(e){ toast(tr('مش قادر أرفع الصورة')+': '+((e&&e.message)||e),4000); }
};
inp.click();
};
var list=$('#giList');
mem.forEach(function(g){
var row=el('div','row');row.style.background='transparent';
var roleTxt=g.is_creator?'👑':(g.role==='admin'?tr('مشرف'):'');
row.innerHTML=avaHTML({avatar_emoji:g.avatar_emoji,avatar_color:g.avatar_color})+'<div class="row-main"><div class="row-name">'+esc(g.display_name)+(g.user_id===me.id?' (إنت)':'')+'</div><div class="row-prev">@'+esc(g.username||'')+' '+roleTxt+'</div></div>'+((isAdmin&&!g.is_creator&&g.user_id!==me.id)?'<button style="border:0;background:#FDE7EF;color:#C2175B;border-radius:12px;padding:7px 11px;font-weight:900">✕</button>':'');
var rm=row.querySelector('button');
if(rm)rm.onclick=async function(){var x=await sb.rpc('group_remove_member',{p_conv:current.conversation_id,p_user:g.user_id});if(x.error)return toast(x.error.message);row.remove();toast(tr('إزالة'));loadGroupMembers(current.conversation_id);};
list.appendChild(row);
});
if(isAdmin&&$('#giAdd'))$('#giAdd').onclick=function(){sh.remove();openAddMembers();};
$('#giLeave').onclick=async function(){var x=await sb.rpc('leave_group',{p_conv:current.conversation_id});if(x.error)return toast(x.error.message);sh.remove();current=null;$('#chatScreen').classList.add('hidden');$('#mainScreen').classList.remove('hidden');await loadChats();toast(tr('خروج من المجموعة'));};
}
async function gifSearch(){
if(!GIPHY_KEY)return;
var q=($('#gifQ').value||'').trim()||'مصر';
var box=$('#gifRes'); if(!box)return;
box.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:10px">...</div>';
try{
var u='https://api.giphy.com/v1/gifs/search?api_key='+encodeURIComponent(GIPHY_KEY)+'&q='+encodeURIComponent(q)+'&limit=24&rating=pg-13&lang=ar';
var r=await fetch(u); var j=await r.json();
var items=(j&&j.data)||[];
box.innerHTML='';
if(!items.length){box.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:10px">'+tr('مفيش نتايج')+'</div>';return;}
items.forEach(function(it){
var mp4=((it.images&&it.images.fixed_width&&it.images.fixed_width.mp4)||(it.images&&it.images.original&&it.images.original.mp4)||'');
if(!mp4)return;
var c=document.createElement('div');
c.style.cssText='border-radius:14px;overflow:hidden;background:var(--pink-soft);cursor:pointer';
c.innerHTML='<video src="'+mp4+'" autoplay loop muted playsinline style="width:100%;height:92px;object-fit:cover;display:block"></video>';
c.onclick=async function(){var sh=document.querySelector('.sheet');if(sh)sh.remove();await pushMessage({kind:'gif',media_url:mp4,body:(it.title||'GIF').slice(0,80)});};
box.appendChild(c);
});
}catch(e){box.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:10px">'+tr('مفيش نتايج')+'</div>';}
}
function enhanceSheet(sh){
try{
if(!sh || sh.dataset && sh.dataset.enh==='1') return;
var body=sh.querySelector('.body');
if(!body) return;
sh.dataset.enh='1';
var bar=document.createElement('div');
bar.className='sheetgrab';
bar.innerHTML='<button type="button" data-sheetclose>✕ '+tr('رجوع')+'</button><div class="grab"><i></i></div><span style="width:52px"></span>';
body.insertBefore(bar, body.firstChild);
bar.querySelector('[data-sheetclose]').onclick=function(e){ e.stopPropagation(); try{ sh.remove(); }catch(e){} };
var startY=null, dy=0, dragging=false;
body.addEventListener('touchstart',function(e){
if(!e.touches || !e.touches.length) return;
if(body.scrollTop>0){ startY=null; return; }
startY=e.touches[0].clientY; dy=0; dragging=false;
},{passive:true});
body.addEventListener('touchmove',function(e){
if(startY===null || !e.touches || !e.touches.length) return;
dy=e.touches[0].clientY-startY;
if(dy>0){ dragging=true; body.style.transition='none'; body.style.transform='translateY('+dy+'px)'; }
},{passive:true});
body.addEventListener('touchend',function(){
if(startY===null) return;
body.style.transition='transform .18s ease';
if(dragging && dy>110){ body.style.transform='translateY(110%)'; setTimeout(function(){ try{ sh.remove(); }catch(e){} },180); }
else { body.style.transform=''; }
startY=null; dy=0; dragging=false;
});
body.addEventListener('touchcancel',function(){ body.style.transform=''; startY=null; dy=0; dragging=false; });
}catch(e){}
}
function watchSheets(){
try{
document.querySelectorAll('.sheet').forEach(enhanceSheet);
new MutationObserver(function(muts){
muts.forEach(function(m){
if(!m.addedNodes) return;
for(var i=0;i<m.addedNodes.length;i++){
var n=m.addedNodes[i];
if(n.nodeType===1){
if(n.classList && n.classList.contains('sheet')) enhanceSheet(n);
else if(n.querySelectorAll) n.querySelectorAll('.sheet').forEach(enhanceSheet);
}
}
});
}).observe(document.body,{childList:true,subtree:true});
}catch(e){}
}
function openOnceViewer(m){
var ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;background:#000;z-index:120;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px';
ov.innerHTML='<img src="'+esc(m.media_url)+'" style="max-width:94vw;max-height:76vh;border-radius:14px;object-fit:contain" alt=""><button style="border:0;background:rgba(255,255,255,.18);color:#fff;font-family:inherit;font-weight:900;font-size:14px;padding:11px 20px;border-radius:14px">'+tr('إغلاق')+'</button>';
document.body.appendChild(ov);
var closed=false;
function close(){ if(closed) return; closed=true; try{ ov.remove(); }catch(e){} markOnceOpened(m); }
ov.querySelector('button').onclick=close;
ov.onclick=function(e){ if(e.target===ov) close(); };
}
async function markOnceOpened(m){
var nowIso=new Date().toISOString();
m.once_opened_at=nowIso; m.media_url=null;
try{ await sb.rpc('open_once_message',{p_id:m.id}); }catch(e){}
try{ renderMessages(); }catch(e){}
}
function openAttach(){
var sh=el('div','sheet');
var tile=function(id,emo,label){return '<button data-a="'+id+'" style="display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:transparent;font-family:inherit;color:var(--ink)"><span style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;font-size:24px;background:var(--pink-soft)">'+emo+'</span><span style="font-size:12px;font-weight:800">'+tr(label)+'</span></button>';};
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('المرفقات')+'</h4><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;padding:4px 0 8px">'+
tile('photos','🖼','صور')+tile('camera','📸','كاميرا')+tile('once','👁','مرة واحدة')+tile('loc','📍','الموقع')+tile('contact','👤','جهة اتصال')+tile('doc','📄','مستند')+tile('wa','🟢','واتساب')+'</div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
sh.querySelectorAll('[data-a]').forEach(function(b){
b.onclick=function(){
var k=b.getAttribute('data-a');sh.remove();
if(k==='once'){ pendingOnce=true; $('#photoInput').click(); }
else if(k==='photos')$('#photoInput').click();
else if(k==='camera')$('#camInput').click();
else if(k==='doc')$('#fileInput').click();
else if(k==='loc'){var lb=$('#locBtn');if(lb)lb.click();}
else if(k==='contact')openContactPicker();
else if(k==='wa')openWaSheet();
};
});
}
function openWaSheet(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('واتساب')+'</h4>'+
'<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">'+tr('اكتب الرسالة وهتفتح في واتساب، إنت اللي بتدوس إرسال')+'</div>'+
'<textarea id="waText" rows="3" placeholder="'+tr('اكتب الرسالة')+'" style="width:100%;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:transparent;color:var(--ink);resize:vertical"></textarea>'+
'<input id="waNum" inputmode="tel" placeholder="'+tr('رقم واتساب (اختياري)')+'" style="width:100%;margin-top:8px;border:1px solid var(--line);border-radius:14px;padding:12px;font-family:inherit;font-size:15px;background:transparent;color:var(--ink)">'+
'<button id="waGo" style="width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:900;font-size:16px;background:#25D366;color:#fff">'+tr('افتح واتساب')+'</button></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
$('#waGo').onclick=function(){
var t=($('#waText').value||'').trim();
if(!t)return toast(tr('اكتب الرسالة'));
var num=($('#waNum').value||'').replace(/[^0-9]/g,'');
var url='https://wa.me/'+(num||'')+'?text='+encodeURIComponent(t);
window.open(url,'_blank');
sh.remove();
};
setTimeout(function(){$('#waText').focus();},150);
}
function openContactPicker(){
var sh=el('div','sheet');
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('جهة اتصال')+'</h4><div class="search" style="margin-bottom:8px"><span>🔎</span><input id="cpQ" placeholder="'+tr('ابحث بالاسم أو @المستخدم')+'"></div><div id="cpRes" style="max-height:45vh;overflow:auto"></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
var run=async function(){var q=$('#cpQ').value.trim();var box=$('#cpRes');box.innerHTML='';if(!q)return;
var r=await sb.rpc('search_users',{q:q});
(r.data||[]).filter(function(p){return p.id!==me.id;}).forEach(function(p){
box.appendChild(ncRow(p,async function(){sh.remove();await pushMessage({kind:'contact',body:JSON.stringify({id:p.id,name:p.display_name,username:p.username,emoji:p.avatar_emoji,color:p.avatar_color})});}));
});};
var t;$('#cpQ').oninput=function(){clearTimeout(t);t=setTimeout(run,320);};
setTimeout(function(){$('#cpQ').focus();},150);
}
var STICKER_NAMES=['audio-1','audio-2','audio-3','audio-4','audio-5','audio-6','text-1','text-2','text-3','text-4','text-5','text-6','hop','tilt','spin','slide','wiggle','bounce'];
var STICKERS=STICKER_NAMES.map(function(n){return 'https://uzzxgotfvnhwltdgutzr.supabase.co/storage/v1/object/public/media/stickers/'+n+'.mp4';});
var GIPHY_KEY='';   // free beta key from developers.giphy.com - GIF tab shows only when set
function openStickers(){
var sh=el('div','sheet');
var tabs = GIPHY_KEY ? ('<div style="display:flex;gap:8px;margin-bottom:10px">'+
'<button id="stkTabOwn" style="flex:1;border:0;border-radius:12px;padding:9px;font-family:inherit;font-weight:900;background:var(--pink-soft);color:var(--pink)">'+tr('ملصقاتنا')+'</button>'+
'<button id="stkTabGif" style="flex:1;border:0;border-radius:12px;padding:9px;font-family:inherit;font-weight:900;background:transparent;color:var(--muted)">GIF</button></div>') : '';
sh.innerHTML='<div class="body" style="background:var(--bg,#fff);color:var(--ink)"><h4>'+tr('الملصقات')+'</h4>'+tabs+
'<div id="stkOwn"><div id="stkGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-height:46vh;overflow:auto"></div></div>'+
'<div id="stkGif" style="display:none"><div class="search" style="margin:0 0 8px"><span>🔎</span><input id="gifQ" placeholder="'+tr('دور على GIF')+'"></div><div id="gifRes" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-height:40vh;overflow:auto"></div><div style="text-align:center;font-size:11px;color:var(--muted);margin-top:8px">Powered by GIPHY</div></div></div>';
document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
if(GIPHY_KEY){
$('#stkTabOwn').onclick=function(){$('#stkOwn').style.display='';$('#stkGif').style.display='none';$('#stkTabOwn').style.background='var(--pink-soft)';$('#stkTabOwn').style.color='var(--pink)';$('#stkTabGif').style.background='transparent';$('#stkTabGif').style.color='var(--muted)';};
$('#stkTabGif').onclick=function(){$('#stkOwn').style.display='none';$('#stkGif').style.display='';$('#stkTabGif').style.background='var(--pink-soft)';$('#stkTabGif').style.color='var(--pink)';$('#stkTabOwn').style.background='transparent';$('#stkTabOwn').style.color='var(--muted)';$('#gifQ').focus();};
var gt;$('#gifQ').oninput=function(){clearTimeout(gt);gt=setTimeout(gifSearch,420);};
$('#gifQ').onkeydown=function(e){if(e.key==='Enter'){clearTimeout(gt);gifSearch();}};
}
var mineBox=document.createElement('div');
mineBox.id='myStk';
mineBox.style.cssText='margin-bottom:10px';
var head=document.createElement('div');
head.style.cssText='display:flex;align-items:center;justify-content:space-between;margin-bottom:6px';
head.innerHTML='<span style="font-size:12.5px;font-weight:900;color:var(--muted)">'+tr('استيكراتي')+'</span>';
async function uploadStickerBlob(blob,kind,ext){
toast(tr('بنحفظ الاستيكر...'),1800);
var obj=me.id+'/stk_'+crypto.randomUUID()+'.'+ext;
var up=await sb.storage.from('status_media').upload(obj,blob,{contentType:blob.type||'application/octet-stream'});
if(up.error)throw up.error;
var ins=await sb.from('user_stickers').insert({user_id:me.id,url:'status_media/'+obj,kind:kind});
if(ins.error)throw ins.error;
try{sh.remove();}catch(e){}
openStickers();
}
async function recordClip(video,start,dur,muted){
var vw=video.videoWidth||480, vh=video.videoHeight||480;
var w=Math.min(vw,512), h=Math.max(1,Math.round(w*vh/vw));
var cv=document.createElement('canvas'); cv.width=w; cv.height=h;
var ctx=cv.getContext('2d');
var stream=cv.captureStream(25);
if(!muted){try{var vs=video.captureStream();vs.getAudioTracks().forEach(function(t){stream.addTrack(t);});}catch(e){}}
var mime='video/webm;codecs=vp9';
if(!window.MediaRecorder)throw new Error('no recorder');
if(!MediaRecorder.isTypeSupported(mime))mime='video/webm';
var rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:1400000});
var chunks=[]; rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
var stopped=new Promise(function(res){rec.onstop=res;});
video.muted=true;
await new Promise(function(res){
if(Math.abs(video.currentTime-start)<0.06)return res();
video.onseeked=function(){video.onseeked=null;res();};
video.currentTime=start;
});
rec.start();
try{await video.play();}catch(e){}
var t0=performance.now();
var drawing=true;
(function draw(){ if(!drawing)return; try{ctx.drawImage(video,0,0,w,h);}catch(e){} requestAnimationFrame(draw); })();
await new Promise(function(res){
(function tick(){ if(performance.now()-t0>=dur*1000||video.ended){return res();} requestAnimationFrame(tick); })();
});
drawing=false; try{video.pause();}catch(e){}
rec.stop(); await stopped;
return new Blob(chunks,{type:'video/webm'});
}
function createStickerFlow(f){
var isVid=(f.type||'').indexOf('video/')===0;
var src=URL.createObjectURL(f);
var wrap=document.createElement('div');
wrap.style.cssText='position:fixed;inset:0;z-index:99998;background:#0b0b0d;color:#fff;display:flex;flex-direction:column;font-family:inherit';
var head=document.createElement('div');
head.style.cssText='display:flex;align-items:center;gap:10px;padding:14px 14px 8px';
head.innerHTML='<button id="skCancel" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:17px">&#10005;</button>'
+'<div style="flex:1;text-align:center"><div style="font-weight:900;font-size:15px">'+tr('قص')+'</div>'
+'<div style="font-size:11.5px;color:#b9b9c0;margin-top:2px">'+tr('من ١ لـ ٥ ثواني')+'</div></div>'
+'<button id="skNext" style="border:0;border-radius:20px;padding:9px 16px;background:#fff;color:#111;font-family:inherit;font-weight:900;font-size:13.5px">'+tr('التالي')+'</button>';
wrap.appendChild(head);
var stage=document.createElement('div');
stage.style.cssText='flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;min-height:0';
wrap.appendChild(stage);
document.body.appendChild(wrap);
function close(){ try{URL.revokeObjectURL(src);}catch(e){} wrap.remove(); }
if(!isVid){
if(f.size>2*1024*1024){toast(tr('الصورة كبيرة'));close();return;}
var img=document.createElement('img');
img.src=src; img.style.cssText='max-width:86%;max-height:80%;border-radius:16px;object-fit:contain';
stage.appendChild(img);
head.querySelector('#skNext').textContent=tr('حفظ');
head.querySelector('#skNext').onclick=async function(){
try{await uploadStickerBlob(f,'image',(f.type.indexOf('png')>=0)?'png':'jpg');close();}
catch(e){toast('مش اترفع: '+(e.message||''));}
};
head.querySelector('#skCancel').onclick=close;
return;
}
if(f.size>60*1024*1024){toast(tr('الفيديو كبير'));close();return;}
var video=document.createElement('video');
video.src=src; video.playsInline=true; video.preload='auto';
video.style.cssText='max-width:100%;max-height:100%;object-fit:contain';
stage.appendChild(video);
var muteBtn=document.createElement('button');
muteBtn.style.cssText='position:absolute;bottom:14px;left:14px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:17px;z-index:3';
var muted=false;
function paintMute(){muteBtn.textContent=muted?'\u{1F507}':'\u{1F50A}';}
paintMute();
muteBtn.onclick=function(ev){ev.stopPropagation();muted=!muted;paintMute();};
stage.appendChild(muteBtn);
var stripWrap=document.createElement('div');
stripWrap.style.cssText='position:relative;margin:0 14px 14px;height:56px;border-radius:8px;overflow:hidden;background:#1b1b20;flex:0 0 auto';
var strip=document.createElement('div');
strip.style.cssText='position:absolute;inset:0;display:flex';
stripWrap.appendChild(strip);
var sel=document.createElement('div');
sel.style.cssText='position:absolute;top:0;bottom:0;border:3px solid #F5C242;border-radius:8px;box-sizing:border-box;pointer-events:none';
var hl=document.createElement('div'), hr=document.createElement('div');
[hl,hr].forEach(function(hd){
hd.style.cssText='position:absolute;top:50%;transform:translateY(-50%);width:14px;height:26px;background:#F5C242;border-radius:3px;pointer-events:auto;cursor:ew-resize';
});
hl.style.left='-2px'; hr.style.right='-2px';
sel.appendChild(hl); sel.appendChild(hr);
stripWrap.appendChild(sel);
wrap.appendChild(stripWrap);
var total=0, start=0, dur=1;
function layout(){
var W=stripWrap.clientWidth||280;
var w=Math.max(12,(dur/Math.max(total,0.1))*W);
sel.style.width=w+'px';
sel.style.left=Math.max(0,Math.min(W-w,(start/Math.max(total,0.1))*W))+'px';
try{video.currentTime=start;}catch(e){}
}
video.onloadedmetadata=async function(){
total=video.duration||5;
if(!isFinite(total)||total<=0)total=5;
dur=Math.min(5,Math.max(1,total));
start=0;
layout();
var N=8;
for(var i=0;i<N;i++){
var t=Math.min(total-0.05,(i/(N-1))*total);
await new Promise(function(res){
var done=false;
video.onseeked=function(){if(done)return;done=true;video.onseeked=null;res();};
setTimeout(function(){if(!done){done=true;res();}},700);
try{video.currentTime=t;}catch(e){res();}
});
var c=document.createElement('canvas'); c.width=44; c.height=56;
try{c.getContext('2d').drawImage(video,0,0,44,56);}catch(e){}
var im=new Image(); im.src=c.toDataURL('image/jpeg',0.6);
im.style.cssText='width:'+(100/N)+'%;height:100%;object-fit:cover;flex:0 0 auto;opacity:.9';
strip.appendChild(im);
}
try{video.currentTime=0;}catch(e){}
};
var drag=null;
function bindDrag(hd,mode){
hd.addEventListener('pointerdown',function(ev){
ev.preventDefault(); ev.stopPropagation();
var W=stripWrap.clientWidth||280;
drag={mode:mode,x0:ev.clientX,s0:start,d0:dur,W:W};
hd.setPointerCapture&&hd.setPointerCapture(ev.pointerId);
});
}
bindDrag(hl,'start'); bindDrag(hr,'end');
sel.addEventListener('pointerdown',function(ev){
if(ev.target===hl||ev.target===hr)return;
var W=stripWrap.clientWidth||280;
drag={mode:'move',x0:ev.clientX,s0:start,d0:dur,W:W};
});
window.addEventListener('pointermove',function(ev){
if(!drag)return;
var dt=((ev.clientX-drag.x0)/drag.W)*total;
if(drag.mode==='start'){
var ns=Math.max(0,Math.min(drag.s0+dt,total-1));
var ne=Math.min(total,drag.s0+drag.d0);
if(ne-ns>5){ns=ne-5;}
start=ns; dur=Math.max(1,Math.min(5,ne-ns));
}else if(drag.mode==='end'){
var ne2=Math.min(total,Math.max(drag.s0+drag.d0+dt,drag.s0+1));
dur=Math.max(1,Math.min(5,ne2-drag.s0));
}else{
start=Math.max(0,Math.min(drag.s0+dt,total-dur));
}
layout();
});
window.addEventListener('pointerup',function(){drag=null;});
head.querySelector('#skCancel').onclick=close;
head.querySelector('#skNext').onclick=async function(){
var btn=head.querySelector('#skNext');
if(btn.dataset.busy)return;
btn.dataset.busy='1'; btn.textContent=tr('بنجهز...');
try{
var blob=await recordClip(video,start,dur,muted);
if(!blob||!blob.size)throw new Error('empty');
stage.innerHTML='';
var pv=document.createElement('video');
pv.src=URL.createObjectURL(blob); pv.autoplay=true; pv.loop=true; pv.muted=true; pv.playsInline=true;
pv.style.cssText='max-width:86%;max-height:80%;border-radius:16px;object-fit:contain';
stage.appendChild(pv);
btn.textContent=tr('حفظ');
btn.dataset.busy='';
btn.onclick=async function(){
if(btn.dataset.busy)return; btn.dataset.busy='1'; btn.textContent=tr('بنجهز...');
try{await uploadStickerBlob(blob,'video','webm');close();}
catch(e){toast('مش اترفع: '+(e.message||''));btn.dataset.busy='';btn.textContent=tr('حفظ');}
};
}catch(e){
btn.dataset.busy=''; btn.textContent=tr('التالي');
toast('مش عرفنا نقص الفيديو، جرّب تاني');
}
};
}
var addBtn=document.createElement('button');
addBtn.textContent='+ '+tr('ضيف استيكر');
addBtn.style.cssText='border:0;border-radius:12px;padding:7px 12px;font-family:inherit;font-weight:900;font-size:12.5px;background:var(--pink-soft);color:var(--pink)';
var inp=document.createElement('input');
inp.type='file'; inp.accept='image/*,video/mp4,video/webm'; inp.style.display='none';
addBtn.onclick=function(){inp.click();};
inp.onchange=async function(){
var f=inp.files[0]; if(!f)return; inp.value='';
createStickerFlow(f);
};
head.appendChild(addBtn);
mineBox.appendChild(head);
var myGrid=document.createElement('div');
myGrid.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:8px';
mineBox.appendChild(myGrid);
mineBox.appendChild(inp);
sh.querySelector('.body').insertBefore(mineBox, sh.querySelector('.body').firstChild.nextSibling);
(async function(){
try{
var r=await sb.from('user_stickers').select('id,url,kind').eq('user_id',me.id).order('created_at',{ascending:false}).limit(40);
var rows=r.data||[];
for(var ri=0;ri<rows.length;ri++){
var rowS=rows[ri];
if(rowS.url.indexOf('status_media/')===0){
try{var sg=await sb.storage.from('status_media').createSignedUrl(rowS.url.slice(13),3600); if(sg.data&&sg.data.signedUrl) rowS.play=sg.data.signedUrl;}catch(e){}
} else { rowS.play=rowS.url; }
}
rows.forEach(function(row){
var cell=document.createElement('div');
cell.style.cssText='position:relative;border-radius:14px;overflow:hidden;background:var(--pink-soft);cursor:pointer;height:64px';
var inner = row.kind==='video'
? '<video src="'+(row.play||'')+'" autoplay loop muted playsinline style="width:100%;height:64px;object-fit:cover;display:block"></video>'
: '<img src="'+(row.play||'')+'" style="width:100%;height:64px;object-fit:cover;display:block" alt="">';
cell.innerHTML=inner;
cell.onclick=async function(){
sh.remove();
try{
var url=row.url;
if(url.indexOf('status_media/')===0){
var sg2=await sb.storage.from('status_media').createSignedUrl(url.slice(13),600);
if(!sg2.data||!sg2.data.signedUrl)throw new Error('sign');
var blob=await (await fetch(sg2.data.signedUrl)).blob();
var ext2=(url.split('.').pop()||'png');
var p2=current.conversation_id+'/stk_'+crypto.randomUUID()+'.'+ext2;
var u2=await sb.storage.from('media').upload(p2,blob,{contentType:blob.type||'application/octet-stream'});
if(u2.error)throw u2.error;
url='media/'+p2;
}
await pushMessage({kind:'sticker',media_url:url});
}catch(e){toast('مش اتبعت: '+(e.message||''));}
};
var del=document.createElement('button');
del.textContent='✕';
del.style.cssText='position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:10px;line-height:1;padding:0';
del.onclick=async function(ev){
ev.stopPropagation();
var d=await sb.from('user_stickers').delete().eq('id',row.id);
if(d.error)return toast(d.error.message);
try{
if(row.url.indexOf('status_media/')===0){ await sb.storage.from('status_media').remove([row.url.slice(13)]); }
else { var p=new URL(row.url).pathname.split('/media/')[1]; if(p) await sb.storage.from('media').remove([p]); }
}catch(e){}
cell.remove();
};
cell.appendChild(del);
myGrid.appendChild(cell);
});
if(!(r.data||[]).length){
myGrid.innerHTML='<div style="grid-column:1/-1;font-size:12px;color:var(--muted);padding:4px 0">'+tr('لسه مفيش استيكرات من عندك')+'</div>';
}
}catch(e){}
})();
var g=$('#stkGrid');
STICKERS.forEach(function(u){
var c=document.createElement('div');
c.style.cssText='border-radius:18px;overflow:hidden;background:var(--pink-soft);cursor:pointer';
c.innerHTML='<div style="position:relative"><video src="'+u+'" autoplay loop muted playsinline style="width:100%;height:104px;object-fit:cover;display:block"></video>'+(u.indexOf('audio-')>=0?'<span style="position:absolute;bottom:4px;right:6px;font-size:12px;background:rgba(0,0,0,.5);color:#fff;border-radius:8px;padding:1px 5px">🔊</span>':'')+'</div>';
c.onclick=async function(){sh.remove();await pushMessage({kind:'sticker',media_url:u});};
g.appendChild(c);
});
}
try{$('#stickerBtn').onclick=openStickers;}catch(e){}
try{$('#chatInfo')&&($('#chatInfo').onclick=function(){ if(!current) return; if(current.is_group){openGroupInfo();} else {openChatInfo();} });$('#chatName').onclick=function(){if(current&&current.is_group)openGroupInfo();};$('#chatStatus').onclick=function(){if(current&&current.is_group)openGroupInfo();};}catch(e){}
