(() => {
  'use strict';
  const apiBase = 'https://portal.jlsolutions.info/api/website-chat/conversations';
  const storageKey = 'jl-website-chat-v1';
  const lang = document.documentElement.lang.slice(0,2);
  const translations = {
    de: {title:'Schreib uns',intro:'Wie können wir dir helfen?',hint:'Bitte gib deinen Namen und deine E-Mail-Adresse an, damit wir dir auch antworten können, wenn du die Seite verlässt.',name:'Dein Name',email:'Deine E-Mail-Adresse',message:'Deine Nachricht',send:'Nachricht senden',reply:'Antwort senden',close:'Chat schließen',open:'Chat öffnen',privacy:'Datenschutz',waiting:'Danke! Wir melden uns hier im Chat. Du kannst die Seite geöffnet lassen oder später in diesem Browser zurückkommen.',offline:'Der Chat ist gerade nicht erreichbar. Bitte erneut versuchen oder an jonyngo@jlsolutions.info schreiben.',saved:'Gespräch wiederhergestellt.',newReply:'Neue Antwort',sending:'Wird gesendet …',sent:'Nachricht gesendet.',footer:'Antworten erscheinen hier. Wenn du die Seite verlässt, können wir dich über deine E-Mail-Adresse erreichen.',restart:'Neues Gespräch',confirm:'Neues Gespräch starten? Der bisherige Chat wird auf diesem Gerät nicht mehr angezeigt.',storage:'Dieser Browser speichert den Gesprächszugang nicht. Bitte lasse die Seite geöffnet.',invalid:'Bitte prüfe Name, E-Mail und Nachricht.'},
    en: {title:'Chat with us',intro:'How can we help?',hint:'Please enter your name and email so we can also reply after you leave the website.',name:'Your name',email:'Your email address',message:'Your message',send:'Send message',reply:'Send reply',close:'Close chat',open:'Open chat',privacy:'Privacy',waiting:'Thank you! We will reply here. Keep this page open or return later using this browser.',offline:'Chat is currently unavailable. Please retry or email jonyngo@jlsolutions.info.',saved:'Conversation restored.',newReply:'New reply',sending:'Sending …',sent:'Message sent.',footer:'Replies appear here. If you leave, we can contact you using your email address.',restart:'New conversation',confirm:'Start a new conversation? This device will no longer show the previous chat.',storage:'This browser cannot save your conversation access. Please keep this page open.',invalid:'Please check your name, email and message.'},
    vi: {title:'Nhắn tin cho chúng tôi',intro:'Chúng tôi có thể giúp gì cho bạn?',hint:'Vui lòng nhập tên và email để chúng tôi có thể trả lời sau khi bạn rời trang.',name:'Tên của bạn',email:'Địa chỉ email',message:'Tin nhắn của bạn',send:'Gửi tin nhắn',reply:'Gửi trả lời',close:'Đóng trò chuyện',open:'Mở trò chuyện',privacy:'Quyền riêng tư',waiting:'Cảm ơn bạn! Chúng tôi sẽ trả lời tại đây. Hãy giữ trang mở hoặc quay lại bằng trình duyệt này.',offline:'Hiện không thể kết nối. Vui lòng thử lại hoặc gửi email đến jonyngo@jlsolutions.info.',saved:'Đã khôi phục cuộc trò chuyện.',newReply:'Có trả lời mới',sending:'Đang gửi …',sent:'Đã gửi tin nhắn.',footer:'Câu trả lời xuất hiện tại đây. Chúng tôi cũng có thể liên hệ qua email khi bạn rời trang.',restart:'Cuộc trò chuyện mới',confirm:'Bắt đầu cuộc trò chuyện mới? Cuộc trò chuyện cũ sẽ không còn hiển thị trên thiết bị này.',storage:'Trình duyệt không lưu được cuộc trò chuyện. Vui lòng giữ trang mở.',invalid:'Vui lòng kiểm tra tên, email và tin nhắn.'}
  };
  const t=translations[lang]||translations.de;
  const services={'photo-film':({en:'Photo & video shoot',vi:'Chụp ảnh & quay video'})[lang]||'Foto & Video Shooting', gravur:({en:'Laser engraving',vi:'Khắc laser'})[lang]||'Lasergravur', 'smart-qr':'Smart QR', 'growth-ai':'Growth AI', 'events':'JL Events & Decor', 'digital':'JL Digital'};
  const enquiryText=({de:{label:'Ihre Anfrage: ',clear:'Leistungsauswahl aufheben',prefill:'Ich interessiere mich für '},en:{label:'Your enquiry: ',clear:'Clear service selection',prefill:'I am interested in '},vi:{label:'Yêu cầu của bạn: ',clear:'Bỏ chọn dịch vụ',prefill:'Tôi muốn tìm hiểu về '}})[lang]||{label:'Ihre Anfrage: ',clear:'Leistungsauswahl aufheben',prefill:'Ich interessiere mich für '};
  let selectedService='';
  const host=document.createElement('div');host.id='jl-contact-chat';document.body.append(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
  :host{all:initial;position:fixed;z-index:99999;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));font:14px/1.5 Inter,system-ui,sans-serif;color:#29251f}*{box-sizing:border-box}button,input,textarea{font:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #b28a45;outline-offset:3px}[hidden]{display:none!important}.launcher{border:1px solid #b28a45;background:#1c1b19;color:#edcf96;border-radius:50%;width:60px;height:60px;box-shadow:0 8px 30px #0003;display:grid;place-items:center;margin-left:auto;position:relative}.launcher svg{width:27px;height:27px}.badge{position:absolute;top:-5px;right:-5px;background:#a63b26;color:#fff;border:2px solid #fff;border-radius:20px;min-width:22px;padding:0 5px;font-size:11px}.panel{background:#fffdf9;border:1px solid #e1d7c6;border-radius:20px;box-shadow:0 18px 65px #0003;width:min(380px,calc(100vw - 32px));height:min(610px,calc(100dvh - 110px));margin-bottom:12px;display:flex;flex-direction:column;overflow:hidden}header{background:#1c1b19;color:#fff;padding:20px;display:flex;gap:15px;align-items:center;justify-content:space-between}header strong{font:26px Georgia,serif;color:#e6c68b}header small{display:block;font-size:12px;color:#c8c0b2;margin-top:4px}.close{border:0;background:transparent;color:#fff;font-size:26px;line-height:1;padding:8px}.scroll{flex:1;min-height:0;overflow:auto;padding:18px}.hint{font-size:12px;color:#766e62;margin:0 0 14px}label{display:block;font-size:12px;font-weight:600;margin-bottom:12px}input,textarea{display:block;width:100%;margin-top:5px;padding:11px 12px;border:1px solid #dcd4c7;border-radius:10px;background:#fff;color:#29251f;font-size:16px}input:focus,textarea:focus{outline:2px solid #c5a361;outline-offset:1px}textarea{min-height:75px;max-height:150px;resize:vertical}.send{width:100%;border:0;border-radius:10px;background:#1c1b19;color:#fff;padding:12px;font-weight:600}.send:disabled{opacity:.6;cursor:wait}.composer{padding:0 18px 12px}.composer label{margin-bottom:8px}.message{white-space:pre-wrap;overflow-wrap:anywhere;background:#eee9df;border-radius:13px;padding:11px 13px;margin:10px 0;width:fit-content;max-width:90%}.message.visitor{background:#222;color:#fff;margin-left:auto}.message small{display:block;font-size:10px;opacity:.7;margin-top:5px}.status{font-size:12px;color:#76531c;padding:0 18px;margin:6px 0;min-height:18px}footer{border-top:1px solid #e8e1d5;padding:10px 18px;color:#766e62;font-size:10px}footer a{color:#6f5125}footer p{margin:0 0 5px}.reset{background:transparent;border:0;color:#6f5125;font-size:10px;text-decoration:underline;padding:0;margin-left:12px}.service-hint{margin:0;padding:10px 18px;background:#f2ebdf;border-bottom:1px solid #e1d7c6;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px}.service-clear{background:transparent;border:0;font-size:22px;color:#6f5125;padding:2px 6px;line-height:1}.trap{position:absolute;left:-10000px;height:1px;width:1px;overflow:hidden}@media(max-width:480px){:host{right:16px;bottom:max(16px,env(safe-area-inset-bottom))}.panel{height:min(610px,calc(100dvh - 102px))}.launcher{width:54px;height:54px}}@media(prefers-reduced-motion:no-preference){.launcher:hover{transform:translateY(-2px)}}
  </style><section class="panel" id="panel" role="dialog" aria-label="${t.title}" hidden><header><div><strong>${t.title}</strong><small>${t.intro}</small></div><button class="close" aria-label="${t.close}">×</button></header><p class="service-hint" hidden><span></span><button class="service-clear" type="button" aria-label="${enquiryText.clear}">×</button></p><div class="scroll"><form id="start"><p class="hint">${t.hint}</p><label>${t.name}<input name="name" autocomplete="name" required minlength="2" maxlength="100"></label><label>${t.email}<input name="email" type="email" autocomplete="email" required maxlength="254"></label><label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><label>${t.message}<textarea name="message" required maxlength="4000"></textarea></label><button class="send">${t.send}</button></form><div id="messages" role="log" aria-live="polite" aria-label="${t.title}" hidden></div></div><form class="composer" id="reply" hidden><label>${t.message}<textarea name="message" required maxlength="4000"></textarea></label><button class="send">${t.reply}</button></form><p class="status" role="status"></p><footer><p>${t.footer}</p><a href="/datenschutz.html" target="_blank" rel="noopener">${t.privacy}</a><button class="reset" hidden>${t.restart}</button></footer></section><button class="launcher" aria-label="${t.open}" aria-expanded="false" aria-controls="panel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5a8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg><span class="badge" hidden></span></button>`;
  const $=s=>root.querySelector(s), start=$('#start'), reply=$('#reply'), panel=$('#panel'), launcher=$('.launcher');
  let state=null, cursor=0, opened=false, sending=false, refreshing=false, pending=null, unread=0;
  function randomToken(){return [...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,'0')).join('');}
  try{const saved=JSON.parse(localStorage.getItem(storageKey));if(saved&&/^[a-f0-9]{64}$/.test(saved.token)){state={token:saved.token,started:saved.started===true};}}catch{}
  function status(text){$('.status').textContent=text;}
  function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{status(t.storage);}}
  function active(){start.hidden=true;reply.hidden=false;$('#messages').hidden=false;$('.reset').hidden=false;}
  function toggle(value){opened=value;panel.hidden=!value;launcher.setAttribute('aria-expanded',String(value));launcher.setAttribute('aria-label',value?t.close:t.open);if(value){unread=0;$('.badge').hidden=true;poll();setTimeout(()=>{(state?.started?reply:start).querySelector('textarea, input')?.focus();},50);}else launcher.focus();}
  function chooseService(key,show=false,note=''){
    selectedService=Object.hasOwn(services,key)?key:'';
    const hint=$('.service-hint');hint.hidden=!selectedService;hint.querySelector('span').textContent=selectedService?enquiryText.label+services[selectedService]:'';
    const prefix=selectedService?'['+services[selectedService]+']\n':'';
    [start,reply].forEach(form=>form.querySelector('textarea').maxLength=4000-prefix.length);
    if(show){
      const field=(state?.started?reply:start).querySelector('textarea');
      const extra=typeof note==='string'?note.trim():'';
      if(!field.value.trim()){
        const base=selectedService?enquiryText.prefill+services[selectedService]+'. ':'';
        field.value=(base+(extra?(base?'\n':'')+extra:'')).slice(0,field.maxLength);
      }
      toggle(true);field.focus();
    }
  }
  document.addEventListener('jl:enquiry',event=>chooseService(event.detail?.service,true,event.detail?.note));
  $('.service-clear').onclick=()=>chooseService('');
  chooseService(document.body.dataset.product||'');
  launcher.onclick=()=>{if(!opened&&!selectedService&&!state?.started)chooseService('photo-film');toggle(!opened);};$('.close').onclick=()=>toggle(false);root.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);});
  async function api(path='',data){
    const response=await fetch(apiBase+path,{method:data?'POST':'GET',credentials:'omit',headers:{Authorization:'Bearer '+state.token,...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined});
    let result;try{result=await response.json();}catch{throw new Error(t.offline);}
    if(!response.ok){const error=new Error(response.status===400?t.invalid:t.offline);error.status=response.status;throw error;}
    return result;
  }
  async function poll(){
    if(!state?.started||refreshing||sending||(!opened&&document.hidden))return;
    refreshing=true;
    try{let page;do{const result=await api('/current?after='+cursor);page=result.messages;const scroll=$('.scroll'),nearBottom=scroll.scrollHeight-scroll.scrollTop-scroll.clientHeight<90;
      for(const m of page){if(m.id<=cursor)continue;const p=document.createElement('div');p.className='message '+m.sender;p.textContent=m.body;const time=document.createElement('small');time.textContent=(m.sender==='team'?'JL Solutions':state.name||'')+' · '+new Date(m.createdAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});p.append(time);$('#messages').append(p);if(m.sender==='team'&&!opened&&cursor>0){unread++;$('.badge').textContent=String(unread);$('.badge').hidden=false;launcher.setAttribute('aria-label',t.newReply);}cursor=m.id;}
      if(nearBottom)scroll.scrollTop=scroll.scrollHeight;
    }while(page.length===100);status('');}
    catch(e){if(e.status===404){state.started=false;save();start.hidden=false;reply.hidden=true;$('#messages').hidden=true;}status(e.message||t.offline);}finally{refreshing=false;}
  }
  async function submit(event,isStart){
    event.preventDefault();const form=event.currentTarget;if(sending||!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form));data.message=data.message.trim();if(!data.message)return;
    if(selectedService)data.message='['+services[selectedService]+']\n'+data.message;
    if(data.message.length>4000){status(t.invalid);return;}
    if(!state){state={token:randomToken(),started:false};save();}
    const payloadKey=JSON.stringify(data);if(!pending||pending.key!==payloadKey)pending={key:payloadKey,data:{...data,clientId:crypto.randomUUID()}};
    sending=true;const button=form.querySelector('button');button.disabled=true;button.textContent=t.sending;status('');
    try{await api(isStart?'':'/current',pending.data);pending=null;state.started=true;save();active();form.reset();status(isStart?t.waiting:t.sent);}
    catch(e){status(e.message||t.offline);}finally{sending=false;button.disabled=false;button.textContent=isStart?t.send:t.reply;}
    if(state.started)await poll();
  }
  start.addEventListener('submit',e=>submit(e,true));reply.addEventListener('submit',e=>submit(e,false));
  $('.reset').onclick=()=>{if(sending||refreshing||!confirm(t.confirm))return;state=null;pending=null;cursor=0;$('#messages').replaceChildren();start.hidden=false;reply.hidden=true;$('#messages').hidden=true;$('.reset').hidden=true;try{localStorage.removeItem(storageKey);}catch{}status('');start.querySelector('input').focus();};
  if(state?.started){active();status(t.saved);}
  setInterval(()=>{if(!document.hidden)poll();},6000);document.addEventListener('visibilitychange',()=>{if(opened&&!document.hidden)poll();});window.addEventListener('online',()=>{if(opened)poll();});
})();
