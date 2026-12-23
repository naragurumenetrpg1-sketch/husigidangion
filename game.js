const W=40,H=30,T=34;let VW=11,VH=12;
const UI_ICO={i_staff:'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2264%22%20height%3D%2264%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22w%22%20x1%3D%220%22%20x2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23b9824a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236b4220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M30%2014%20L34%2014%20L36%2060%20L28%2060z%22%20fill%3D%22url%28%23w%29%22%20stroke%3D%22%233a2210%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M33%2020%20L55%2020%20L60%2026%20L55%2032%20L33%2032z%22%20fill%3D%22%23e9cf8e%22%20stroke%3D%22%235a3a10%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M38%2026%20h14%20M48%2022.5%20l4%203.5%20-4%203.5%22%20fill%3D%22none%22%20stroke%3D%22%23a02a2a%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%229%22%20r%3D%227%22%20fill%3D%22%237fe0ff%22%20stroke%3D%22%231d5f80%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%2229.5%22%20cy%3D%226.5%22%20r%3D%222.2%22%20fill%3D%22%23fff%22%20opacity%3D%22.85%22%2F%3E%3Cpath%20d%3D%22M26%2016%20h12%20l-2%204%20h-8z%22%20fill%3D%22%23d6a32e%22%20stroke%3D%22%235a3a08%22%20stroke-width%3D%221.5%22%2F%3E%3C%2Fsvg%3E',i_ring:'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2264%22%20height%3D%2264%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff0a8%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23e2ac32%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238a5a12%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2238%22%20rx%3D%2222%22%20ry%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22%235a3a08%22%20stroke-width%3D%2212%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2238%22%20rx%3D%2222%22%20ry%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22url%28%23g%29%22%20stroke-width%3D%229%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2238%22%20rx%3D%2222%22%20ry%3D%2217%22%20fill%3D%22none%22%20stroke%3D%22%23fff6c4%22%20stroke-opacity%3D%22.5%22%20stroke-width%3D%222%22%20stroke-dasharray%3D%2214%2040%22%2F%3E%3Cpath%20d%3D%22M32%208%20l7%208%20-7%209%20-7%20-9z%22%20fill%3D%22%23e0344a%22%20stroke%3D%22%235a0f1a%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M32%2010%20l3.5%206%20-3.5%203%20-3.5%20-3z%22%20fill%3D%22%23ff9aa8%22%2F%3E%3C%2Fsvg%3E',i_charm:'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2264%22%20height%3D%2264%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20d%3D%22M26%206%20q6%20-6%2012%200%20l0%206%20-12%200z%22%20fill%3D%22%23d6a32e%22%20stroke%3D%22%235a3a08%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2210%22%20width%3D%2236%22%20height%3D%2248%22%20rx%3D%226%22%20fill%3D%22%236a2c91%22%20stroke%3D%22%232c0e44%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2210%22%20width%3D%2236%22%20height%3D%2214%22%20rx%3D%225%22%20fill%3D%22%23d6a32e%22%20stroke%3D%22%235a3a08%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M18%2030%20h28%20M18%2036%20h28%20M18%2042%20h28%20M18%2048%20h28%22%20stroke%3D%22%239a5cc4%22%20stroke-width%3D%222%22%20opacity%3D%22.7%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2238%22%20r%3D%229%22%20fill%3D%22%23fff4cf%22%20stroke%3D%22%23d6a32e%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M32%2031%20v14%20M25%2038%20h14%22%20stroke%3D%22%23c9302c%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E',i_fire:'images/ui_i_fire.png',i_rice:'images/ui_i_rice.png',i_riceL:'images/ui_i_ricel.png',i_herb:'images/ui_i_herb.png',dun:'images/ui_dun.png',fuse:'images/ui_fuse.png',bag:'images/ui_bag.png',dex:'images/ui_dex.png',pt:'images/ui_pt.png'};
Object.assign(UI_ICO,{"i_yorb":"images/ui_i_yorb.png","i_smoke":"images/ui_i_smoke.png","i_pouch":"images/ui_i_pouch.png","i_staff":"images/ui_i_staff.png","i_para":"images/ui_i_para.png","i_bomb":"images/ui_i_bomb.png"});
const FLOOR_SCROLLS=['fire','sConf','sBlind','sSleep','sWarp','dispel'];
const floorKey=k=>FLOOR_SCROLLS.includes(k)?'fire':(ITEMS[k]&&ITEMS[k].orb)?'smoke':k; // 床では同じジャンルは同じ見た目（拾うまで中身は分からない）
const UI_IMG={};Object.keys(UI_ICO).forEach(k=>{const im=new Image();im.src=UI_ICO[k];UI_IMG[k]=im});
const uic=(k,h)=>`<img class="uic" src="${UI_ICO[k]}" style="height:${h}px" alt="">`;
const cv=document.getElementById('c'),g=cv.getContext('2d');
cv.width=VW*T;cv.height=VH*T;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* ===== 和風BGM・SE（WebAudioで合成。外部ファイルなし） ===== */
let VOLB=1,VOLS=1;try{const a=localStorage.getItem('yokaiVolB'),b=localStorage.getItem('yokaiVolS');if(a!==null)VOLB=Math.max(0,Math.min(1,+a));if(b!==null)VOLS=Math.max(0,Math.min(1,+b))}catch(e){}
const AU={ctx:null,m:null,bgm:null,se:null,noise:null,muted:false,scene:null,timer:null,step:0,next:0,drone:null,pat:null};
try{AU.muted=localStorage.getItem('yokaiMute')==='1'}catch(e){}
let PADSWAP=false;try{PADSWAP=localStorage.getItem('yokaiPadSwap')==='1'}catch(e){}
const PADDEF={ok:1,cancel:0,menu:3,rice:2,turn:4,diag:5,map:8};
let PADMAP={...PADDEF};try{Object.assign(PADMAP,JSON.parse(localStorage.getItem('yokaiPadMap2')||'{}'))}catch(e){}
let PADLEARN=null;
function padHelpHTML(){const n=k=>PADBN[PADMAP[k]]||('#'+PADMAP[k]);
  return `<div class="ht">コントローラーを認識しました</div><div class="hl"><b>${n('turn')}</b>押しながら十字キー：向きを変える（ターンを使わない）</div><div class="hl"><b>${n('diag')}</b>押している間：斜め移動だけできる</div><div class="hl"><b>${n('turn')}</b>で向きを決めて<b>${n('diag')}</b>：装備中の玉などを投げる</div><div class="hl"><b>${n('ok')}</b>決定／向いている方向を攻撃</div><div class="hl"><b>${n('cancel')}</b>足踏み（長押しで連続）／もどる</div><div class="hl"><b>${n('menu')}</b>メニュー</div><div class="hl"><b>${n('rice')}</b>2回押しでおにぎりを食べる</div><div class="hs">どれかボタンを押すと閉じます。設定の「操作説明」でもう一度見られます。</div>`}
function showPadHelp(){let o=document.getElementById('padhelp');if(o)o.remove();o=document.createElement('div');o.id='padhelp';o.innerHTML='<div class="hb">'+padHelpHTML()+'<button type="button" class="hx">閉じる</button></div>';o.onclick=()=>o.remove();document.body.appendChild(o)}
const PADBN=['B','A','Y','X','L','R','ZL','ZR','−','＋','Lスティック押込','Rスティック押込','↑','↓','←','→','HOME'];
const PADACT=[['ok','決定・攻撃'],['cancel','足踏み・もどる'],['menu','メニュー'],['rice','おにぎり（2回押し）'],['turn','向き（押しながら十字）'],['diag','斜め専用／Lと同時で投げる'],['map','マップ']];
function padSetRender(){
  const box=document.getElementById('gpmap');if(!box)return;
  const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(g=>g&&g.connected);
  const st=document.getElementById('gpst');if(st)st.textContent=gp?'接続中：'+String(gp.id).slice(0,40):'未接続（コントローラーのボタンを押すと認識されます）';
  box.innerHTML='';
  PADACT.forEach(([k,n])=>{const r=document.createElement('div');r.className='gprow';const sp=document.createElement('span');sp.textContent=n;const b=document.createElement('button');b.type='button';
    const lrn=PADLEARN&&PADLEARN.k===k;b.textContent=lrn?'ボタンを押して…':(PADBN[PADMAP[k]]||'#'+PADMAP[k]);b.className=lrn?'ln':'';
    b.onclick=()=>{PADLEARN={k,cb:i=>{PADMAP[k]=i;try{localStorage.setItem('yokaiPadMap2',JSON.stringify(PADMAP))}catch(e){}PADLEARN=null;padSetRender()}};padSetRender()};
    r.appendChild(sp);r.appendChild(b);box.appendChild(r)})}
function applySwap(){padSetRender();const c=document.getElementById('ctrl');if(c)c.classList.toggle('swap',PADSWAP);const pv=document.getElementById('setpv');if(pv)pv.classList.toggle('swap',PADSWAP);document.querySelectorAll('#setov [data-sw]').forEach(b=>b.classList.toggle('on',(b.dataset.sw==='1')===PADSWAP))}
function initSettings(){const ov=document.getElementById('setov');{const hb=document.getElementById('gphelp');if(hb)hb.onclick=showPadHelp;const rs=document.getElementById('gpreset');if(rs)rs.onclick=()=>{PADMAP={...PADDEF};PADLEARN=null;try{localStorage.removeItem('yokaiPadMap2')}catch(e){}padSetRender()}}addEventListener('gamepadconnected',padSetRender);addEventListener('gamepaddisconnected',padSetRender);document.getElementById('setbtn').onclick=()=>{ov.hidden=false;applySwap()};document.getElementById('setclose').onclick=()=>{PADLEARN=null;ov.hidden=true};ov.onclick=e=>{if(e.target===ov)ov.hidden=true};[['vb','yokaiVolB',v=>{VOLB=v;if(AU.bgm)AU.bgm.gain.value=v}],['vs','yokaiVolS',v=>{VOLS=v;if(AU.se)AU.se.gain.value=0.36*v}]].forEach(([id,k,fn])=>{const r=document.getElementById(id);if(!r)return;r.value=Math.round((id==='vb'?VOLB:VOLS)*100);r.oninput=()=>{const v=r.value/100;fn(v);try{localStorage.setItem(k,String(v))}catch(e){}};if(id==='vs')r.onchange=()=>{if(auInit())sfx('pick')}});ov.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{PADSWAP=b.dataset.sw==='1';try{localStorage.setItem('yokaiPadSwap',PADSWAP?'1':'0')}catch(e){}applySwap()});applySwap()}
setInterval(()=>{try{const gv=document.getElementById('v-game');if(S&&gv&&!gv.hidden&&!document.hidden&&!rafP&&!fxLoop)renderLite()}catch(e){}},50);
window.addEventListener('DOMContentLoaded',initSettings);if(document.readyState!=='loading')initSettings();
const SCALES={yo:[293.66,329.63,392,440,493.88],in:[293.66,311.13,392,440,466.16],sw:[261.63,277.18,369.99,392,415.3],mt:[329.63,392,440,493.88,587.33]};
const STG_P={1:{},2:{bpm:104,sc:'yo'},3:{bpm:50,sc:'sw'},4:{bpm:66,sc:'mt'},5:{bpm:112,sc:'in'}};
const SC_PARAM={
  menu:{bpm:60,sc:'yo'},home:{bpm:52,sc:'yo'},dungeon:{bpm:76,sc:'in'},boss:{bpm:108,sc:'in'}
};
function auInit(){
  if(AU.ctx)return true;
  const C=(typeof window!=='undefined')&&(window.AudioContext||window.webkitAudioContext);if(!C)return false;
  try{
    const c=AU.ctx=new C();
    const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=6;comp.connect(c.destination);
    AU.m=c.createGain();AU.m.gain.value=AU.muted?0:0.9;AU.m.connect(comp);
    AU.bgm=c.createGain();AU.bgm.gain.value=VOLB;AU.bgm.connect(AU.m);
    AU.se=c.createGain();AU.se.gain.value=0.36*VOLS;AU.se.connect(AU.m);
    const len=c.sampleRate*2,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=Math.random()*2-1;AU.noise=buf;
    return true;
  }catch(e){AU.ctx=null;return false}
}
const aT=()=>AU.ctx.currentTime;
function env(g,t,a,peak,dur,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+dur)}
function osc(type,f,t,dur,vol,dest,{a=0.005,f2=null,det=0}={}){
  const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);o.detune.value=det;
  env(g,t,a,vol,dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+0.05);return o;
}
function nz(t,dur,vol,dest,{type='bandpass',f=1000,q=1,f2=null,a=0.003}={}){
  const c=AU.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();
  s.buffer=AU.noise;s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
  env(g,t,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random());s.stop(t+dur+0.05);
}
function koto(t,f,vol,dest){ // 琴：撥弦の減衰音
  osc('triangle',f*1.006,t,1.1,vol,dest,{f2:f});
  osc('sine',f*2,t,0.5,vol*0.35,dest);
  osc('square',f*3,t,0.08,vol*0.12,dest);
  nz(t,0.05,vol*0.5,dest,{f:f*4,q:2});
}
function shaku(t,f,dur,vol,dest){ // 尺八：息混じりの笛
  const c=AU.ctx,o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();
  o.type='sine';o.frequency.setValueAtTime(f*0.985,t);o.frequency.linearRampToValueAtTime(f,t+0.18);
  l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*0.012,t+dur*0.7);l.connect(lg);lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.16);g.gain.setValueAtTime(vol,t+dur*0.7);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(dest);o.start(t);l.start(t);o.stop(t+dur+0.05);l.stop(t+dur+0.05);
  osc('sine',f*2,t,dur,vol*0.18,dest,{a:0.2});
  nz(t,dur,vol*0.5,dest,{f:f*2.2,q:3,a:0.12});
}
function taiko(t,vol,dest,pitch=1){ // 太鼓
  osc('sine',120*pitch,t,0.42,vol,dest,{f2:48*pitch});
  nz(t,0.09,vol*0.6,dest,{type:'lowpass',f:700,q:0.7});
}
function tsuzumi(t,vol,dest){osc('sine',420,t,0.1,vol,dest,{f2:240});nz(t,0.04,vol*0.5,dest,{f:2400,q:2})}
function bell(t,f,vol,dest,len=1.4){[1,2.76,5.4].forEach((m,i)=>osc('sine',f*m,t,len/(1+i),vol/(1+i*1.4),dest))}
function gong(t,vol,dest){[1,1.51,2.2,3.1].forEach((m,i)=>osc('sine',110*m,t,2.4/(1+i*.4),vol/(1+i),dest,{det:i*3}));nz(t,0.3,vol*0.4,dest,{f:600,q:0.6})}
const SC=(sc,i,oct=1)=>SCALES[sc][((i%5)+5)%5]*Math.pow(2,Math.floor(i/5))*oct;
function auStep(){
  const c=AU.ctx;if(!c||!AU.scene||AU.muted)return;
  const sn=AU.scene.indexOf('dungeon')===0?'dungeon':AU.scene,stg=sn==='dungeon'?(+AU.scene.slice(7)||1):0;
  const P=Object.assign({},SC_PARAM[sn],stg?STG_P[stg]:{}),dur=60/P.bpm/2;
  if(AU.next<c.currentTime-1)AU.next=c.currentTime+0.05;
  while(AU.next<c.currentTime+0.25){
    const t=Math.max(AU.next,c.currentTime+0.02),st=AU.step,bar=st%16,sc=P.sc;
    if(st%16===0)AU.pat=AU.pat||[0,-1,2,-1,3,-1,2,-1];
    if(sn==='menu'){
      if(st%2===0&&Math.random()<0.8){AU.idx=Math.max(-3,Math.min(7,(AU.idx||2)+[-2,-1,-1,0,1,1,2][rnd(0,6)]));koto(t,SC(sc,AU.idx,0.5),0.16,AU.bgm)}
      if(bar===0&&Math.random()<0.7)shaku(t,SC(sc,rnd(2,5),1),dur*7,0.10,AU.bgm);
      if(bar===8&&Math.random()<0.4)shaku(t,SC(sc,rnd(1,4),1),dur*5,0.08,AU.bgm);
    }else if(sn==='home'){
      if(st%4===0&&Math.random()<0.7){AU.idx=Math.max(-3,Math.min(6,(AU.idx||1)+[-2,-1,0,1,2][rnd(0,4)]));koto(t,SC(sc,AU.idx,0.5),0.15,AU.bgm)}
      if(bar===0&&Math.random()<0.45)shaku(t,SC(sc,rnd(1,4),1),dur*8,0.08,AU.bgm);
      if(bar===8&&Math.random()<0.5)bell(t,SC(sc,rnd(5,8),1),0.03,AU.bgm,2.2);
    }else if(sn==='dungeon'&&stg===2){ // 竹林：軽やかな琴のアルペジオ＋鈴
      const ar=[0,2,4,2,5,4,2,3][(st>>1)%8]+(st%32>=16?2:0);
      if(st%2===0)koto(t,SC(sc,ar,0.5),0.17,AU.bgm);
      if(bar%4===2)tsuzumi(t,0.07,AU.bgm);
      if(bar===0)koto(t,SC(sc,0,0.25),0.2,AU.bgm);
      if(bar%8===4&&Math.random()<0.6)bell(t,SC(sc,rnd(5,9),1),0.045,AU.bgm,2);
      if(bar===8&&Math.random()<0.5)shaku(t,SC(sc,rnd(3,6),1),dur*5,0.07,AU.bgm);
    }else if(sn==='dungeon'&&stg===3){ // 沼：低く不気味、まばら
      if(bar===0&&Math.random()<0.8)koto(t,SC(sc,rnd(-5,-2),0.5),0.26,AU.bgm);
      if(bar===6&&Math.random()<0.4)koto(t,SC(sc,rnd(-3,1),0.5),0.2,AU.bgm);
      if(bar===0)nz(t,dur*12,0.05,AU.bgm,{f:220,q:0.5,f2:620,a:1.2});
      if(bar===8&&Math.random()<0.5)shaku(t,SC(sc,rnd(0,2),0.5),dur*6,0.08,AU.bgm);
      if(st%64===0)gong(t,0.1,AU.bgm);
      if(bar%4===0)osc('sine',55,t,dur*3,0.05,AU.bgm,{f2:48});
    }else if(sn==='dungeon'&&stg===4){ // 山頂：澄んだ笛と鈴、広がり
      if(bar===0)shaku(t,SC(sc,rnd(3,5),1),dur*10,0.1,AU.bgm);
      if(bar===8)shaku(t,SC(sc,rnd(1,4),1),dur*6,0.08,AU.bgm);
      if(bar%4===0)bell(t,SC(sc,rnd(2,7),1),0.05,AU.bgm,2.6);
      if(bar%8===0)koto(t,SC(sc,[0,2,4,2][(st>>4)%4],0.5),0.18,AU.bgm);
      if(bar===12&&Math.random()<0.5)taiko(t,0.14,AU.bgm,0.8);
    }else if(sn==='dungeon'&&stg===5){ // 社：重い太鼓と緊迫
      if(bar%4===0)taiko(t,bar===0?0.4:0.28,AU.bgm,bar===0?0.85:1);
      if(bar%8===6)taiko(t,0.18,AU.bgm,1.2);
      if(bar%2===0){const m=[0,-1,2,-1,3,2,0,-1][(bar/2)%8];if(m>=0)koto(t,SC(sc,m,0.5),0.17,AU.bgm)}
      if(bar===0&&st%32===0)gong(t,0.09,AU.bgm);
      if(bar===8&&Math.random()<0.6)shaku(t,SC(sc,rnd(3,6),1),dur*5,0.07,AU.bgm);
    }else if(sn==='dungeon'){
      if(bar===0&&st%32===0&&Math.random()<0.5)AU.pat=AU.pat.map(v=>Math.random()<0.25?(Math.random()<0.4?-1:rnd(-2,4)):v);
      const n=AU.pat[bar%8];
      if(bar%2===0){const k=AU.pat[(bar/2)%8];if(k!==-1)koto(t,SC(sc,k,0.5),0.2,AU.bgm)}
      if(bar===0||bar===8)koto(t,SC(sc,bar?3:0,0.25),0.22,AU.bgm);
      if(bar%8===0)taiko(t,0.3,AU.bgm,0.9);
      if(bar===4||bar===12)tsuzumi(t,0.1,AU.bgm);
      if(bar===6&&Math.random()<0.5)tsuzumi(t,0.07,AU.bgm);
      if(bar===0&&Math.random()<0.7)shaku(t,SC(sc,rnd(2,5),1),dur*7,0.09,AU.bgm);
      if(bar===8&&Math.random()<0.4)shaku(t,SC(sc,rnd(1,4),1),dur*4,0.07,AU.bgm);
      if(stg===2&&bar%8===4&&Math.random()<0.5)bell(t,SC(sc,rnd(6,9),1),0.035,AU.bgm,2);
      if(stg===3&&bar===0)nz(t,dur*10,0.035,AU.bgm,{f:260,q:0.6,f2:700,a:0.8});
      if(stg===4&&bar===4&&Math.random()<0.6)shaku(t,SC(sc,rnd(3,6),1),dur*5,0.06,AU.bgm);
      if(stg===5&&(bar===4||bar===12))taiko(t,0.22,AU.bgm,1.05);
    }else if(sn==='boss'){
      taiko(t,bar%4===0?0.36:0.14,AU.bgm,bar%4===0?0.9:1.15);
      if(bar%2===0){const r=[0,2,3,4,3,2,0,-1][(bar/2)%8];if(r>=0)koto(t,SC(sc,r+(Math.random()<0.3?5:0),0.5),0.15,AU.bgm)}
      if(bar===0&&st%32===0)gong(t,0.07,AU.bgm);
      if(bar===8&&Math.random()<0.5)shaku(t,SC(sc,rnd(3,6),1),dur*4,0.06,AU.bgm);
    }
    AU.next+=dur;AU.step++;
  }
}
function setScene(n){
  if(AU.scene===n)return;AU.scene=n;
  if(!AU.ctx)return;
  AU.step=0;AU.next=aT()+0.1;AU.pat=null;
  if(AU.drone){try{const g=AU.drone.g;g.gain.cancelScheduledValues(aT());g.gain.setValueAtTime(g.gain.value,aT());g.gain.linearRampToValueAtTime(0.0001,aT()+1.2);AU.drone.o.forEach(o=>o.stop(aT()+1.3))}catch(e){}AU.drone=null}
  if(n){
    const c=AU.ctx,g=c.createGain(),DR={dungeon2:[87.31,130.81],dungeon3:[61.74,87.31],dungeon4:[73.42,110],dungeon5:[58.27,87.31]}[n]||[65.41,98.0],o=DR.map((f,i)=>{const x=c.createOscillator();x.type=i?'sine':'triangle';x.frequency.value=f*(n==='boss'?1.06:1);x.connect(g);x.start();return x});
    g.gain.setValueAtTime(0.0001,aT());g.gain.linearRampToValueAtTime(n==='boss'?0.09:0.05,aT()+2);
    const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=400;g.connect(lp);lp.connect(AU.bgm);
    AU.drone={g,o};
  }
  if(!AU.timer)AU.timer=setInterval(auStep,60);
}
function sceneNow(){
  if(typeof S==='undefined'||!S)return curView==='menu'?'menu':null;
  if(curView==='menu')return 'menu';
  if(curView!=='game')return 'home';
  return S.home?'home':S.boss?'boss':'dungeon'+(S.hyaki?Math.min(5,Math.max(2,Math.ceil(S.floor/20))):Math.min(5,Math.max(1,S.dun||1)));
}
function syncScene(){setScene(sceneNow())}
function sfx(n,v=1){
  if(!AU.ctx||AU.muted||AU.ctx.state==='suspended'&&false)return;
  try{
    const t=aT()+0.005+((n==='hit'||n==='hurt')?0.06:0),d=AU.se,V=0.5*v;
    switch(n){
      case 'swing':nz(t,0.16,0.22*v,d,{type:'bandpass',f:500,q:0.9,f2:2600});break;
      case 'ui':osc('triangle',900,t,0.06,0.18*v,d,{f2:600});break;
      case 'stepw':nz(t,0.04,0.16*v,d,{f:1000+Math.random()*250,q:3.2});osc('square',150,t,0.04,0.05*v,d);break;
      case 'stepd':nz(t,0.08,0.11*v,d,{f:330+Math.random()*80,q:1.4});break;
      case 'step':nz(t,0.05,0.12*v,d,{f:520+Math.random()*120,q:2.5});osc('sine',170,t,0.05,0.08*v,d);break;
      case 'hit':nz(t,0.12,0.45*v,d,{type:'bandpass',f:1800,q:0.8,f2:500});osc('sine',150,t,0.14,0.4*v,d,{f2:60});break;
      case 'hurt':nz(t,0.18,0.5*v,d,{f:900,q:0.7,f2:300});osc('sawtooth',190,t,0.22,0.22*v,d,{f2:70});break;
      case 'kill':koto(t,392,0.2*v,d);koto(t+0.07,294,0.2*v,d);nz(t,0.08,0.2*v,d,{f:2500,q:1});break;
      case 'pick':koto(t,SC('yo',5,1),0.22*v,d);koto(t+0.07,SC('yo',7,1),0.2*v,d);break;
      case 'heal':[0,2,4,6].forEach((k,i)=>bell(t+i*0.07,SC('yo',k+3,1),0.11*v,d,1.1));break;
      case 'eat':for(let i=0;i<3;i++)nz(t+i*0.11,0.06,0.2*v,d,{f:700,q:1.5});bell(t+0.4,880,0.07*v,d,0.8);break;
      case 'fire':nz(t,0.9,0.5*v,d,{type:'bandpass',f:400,q:0.8,f2:3000});nz(t+0.2,0.7,0.3*v,d,{type:'highpass',f:1500,q:0.5});osc('sawtooth',90,t,0.8,0.15*v,d,{f2:200});break;
      case 'lvup':[0,2,3,5,7].forEach((k,i)=>koto(t+i*0.09,SC('yo',k,1),0.2*v,d));bell(t+0.5,SC('yo',10,1),0.1*v,d,1.6);break;
      case 'recruit':[0,2,4,7,9].forEach((k,i)=>koto(t+i*0.08,SC('yo',k+2,1),0.2*v,d));bell(t+0.45,SC('yo',12,1),0.14*v,d,2);shaku(t+0.1,SC('yo',5,1),0.8,0.07*v,d);break;
      case 'equip':bell(t,1320,0.12*v,d,0.7);nz(t,0.05,0.2*v,d,{f:4000,q:2});break;
      case 'trap':nz(t,0.7,0.5*v,d,{type:'lowpass',f:3200,q:0.5,f2:250});osc('sine',90,t,0.3,0.25*v,d,{f2:50});break;
      case 'snare':nz(t,0.12,0.35*v,d,{f:2500,q:3});osc('triangle',220,t,0.5,0.22*v,d,{f2:140});osc('triangle',185,t+0.05,0.4,0.15*v,d,{f2:120});break;
      case 'growl':osc('sawtooth',62,t,0.9,0.25*v,d,{f2:38});osc('sawtooth',70,t+0.25,0.7,0.18*v,d,{f2:40});nz(t,0.8,0.2*v,d,{type:'lowpass',f:300,q:1});break;
      case 'ambush':taiko(t,0.55*v,d,0.8);taiko(t+0.18,0.45*v,d,0.9);gong(t+0.05,0.18*v,d);break;
      case 'stairs':[0,-2,-4].forEach((k,i)=>koto(t+i*0.13,SC('yo',k+6,1),0.2*v,d));break;
      case 'staff':bell(t,SC('yo',9,1),0.15*v,d,2.2);[0,2,4,6,9].forEach((k,i)=>shaku(t+i*0.1,SC('yo',k+3,1),0.5,0.05*v,d));break;
      case 'revive':gong(t,0.22*v,d);[0,2,4,7].forEach((k,i)=>koto(t+0.15+i*0.07,SC('yo',k+4,1),0.22*v,d));bell(t+0.4,1318,0.16*v,d,2);break;
      case 'die':gong(t,0.3*v,d);osc('sine',220,t,1.6,0.2*v,d,{f2:70});break;
      case 'clear':taiko(t,0.4*v,d);[0,2,4,7,9,11].forEach((k,i)=>koto(t+0.2+i*0.12,SC('yo',k+2,1),0.22*v,d));shaku(t+0.3,SC('yo',9,1),1.6,0.08*v,d);bell(t+1,SC('yo',14,1),0.12*v,d,2.5);break;
      case 'boss':gong(t,0.3*v,d);taiko(t,0.6*v,d,0.7);taiko(t+0.3,0.5*v,d,0.8);taiko(t+0.6,0.6*v,d,0.7);break;
      case 'warp':osc('sine',1400,t,0.35,0.16*v,d,{f2:300});bell(t+0.05,SC('yo',12,1),0.1*v,d,1.2);nz(t,0.3,0.12*v,d,{f:3000,q:1.5,f2:800});break;
      case 'fuse':[0,3,5,3,7].forEach((k,i)=>bell(t+i*0.1,SC('yo',k+4,1),0.12*v,d,1.2));nz(t,0.5,0.15*v,d,{f:800,q:1,f2:3000});break;
    }
  }catch(e){}
}
function auToggle(){
  if(!auInit())return;AU.muted=!AU.muted;
  try{localStorage.setItem('yokaiMute',AU.muted?'1':'0')}catch(e){}
  AU.m.gain.setTargetAtTime(AU.muted?0:0.9,aT(),0.05);
  if(!AU.muted){AU.ctx.resume();AU.next=aT()+0.1;syncScene()}
  auBtn();
}
function auBtn(){document.querySelectorAll('.mutebtn').forEach(b=>{b.innerHTML=AU.muted?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';+(b.dataset.lbl?'<span>音</span>':'');b.setAttribute('aria-label',AU.muted?'音を出す':'音を消す')})}
(function(){
  if(typeof document==='undefined'||!document.addEventListener)return;
  const unlock=()=>{if(auInit()){if(AU.ctx.state!=='running'&&!AU.muted)AU.ctx.resume();if(!AU.timer){AU.scene=null}syncScene()}};
  ['pointerdown','keydown','touchend'].forEach(e=>document.addEventListener(e,unlock,{passive:true}));
  document.addEventListener('pointerdown',e=>{const t=e.target&&e.target.closest&&e.target.closest('.mbtn,#menubar button,#itemact button,.back,#bag button,#again,.card button,#stairq button,#lvq button,#setov button,#setbtn');if(t)sfx('ui')},true);
  document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend();else if(!AU.muted)AU.ctx.resume()});
  document.querySelectorAll('.mutebtn').forEach(b=>b.onclick=auToggle);auBtn();
})();

const ITEMS={herb:{n:'薬草',ch:'薬'},rice:{n:'おにぎり（小）',s:'飯・小',ch:'飯'},fire:{n:'火炎の巻物',ch:'巻'},bag:{n:'カバン',ch:'鞄'},staff:{n:'道標の杖',s:'道標の杖',ch:'杖'},ring:{n:'飯好きの腕輪',s:'腕輪',ch:'輪',eq:1},charm:{n:'復活の護符',s:'護符',ch:'護',eq:1},riceL:{n:'おにぎり（大）',s:'飯・大',ch:'飯'},smoke:{n:'煙玉',s:'煙玉',ch:'煙',orb:1},para:{n:'麻痺玉',s:'麻痺玉',ch:'痺',orb:1},bomb:{n:'爆裂玉',s:'爆裂玉',ch:'爆',orb:1},pouch:{n:'巾着',s:'巾着',ch:'巾'},dispel:{n:'解呪の巻物',s:'解呪の巻物',ch:'解'},sConf:{n:'混乱の巻物',s:'混乱の巻物',ch:'巻'},sBlind:{n:'盲目の巻物',s:'盲目の巻物',ch:'巻'},sSleep:{n:'睡眠の巻物',s:'睡眠の巻物',ch:'巻'},sWarp:{n:'転送の巻物',s:'転送の巻物',ch:'巻'},riceBad:{n:'腐ったおにぎり',s:'腐飯',ch:'腐'}};
const TIER=['弱','ちょい弱','中','ちょい強','強'],RATE=[0.2,0.12,0.08,0.05,0.02],MINF=[1,2,3,4,99],WEIGHT=[5,4,3,1,0];
const MON=[
  {n:'鬼',ch:'鬼',hp:10,atk:6,t:0,spd:0.5},
  {n:'河童',ch:'河',hp:7,atk:2,t:0},
  {n:'天狗',ch:'天',hp:8,atk:2,t:1,spd:2},
  {n:'猫又',ch:'猫',hp:7,atk:2,t:1,hits:2,crit:0.15},
  {n:'雪女',ch:'雪',hp:8,atk:3,t:1,freeze:0.3},
  {n:'からかさ小僧',ch:'傘',hp:6,atk:2,t:1,range:3},
  {n:'ぬりかべ',ch:'壁',hp:18,atk:2,t:2,armor:1,wall:true},
  {n:'一つ目小僧',ch:'目',hp:8,atk:1,t:2},
  {n:'鎌鼬',ch:'鎌',hp:9,atk:2,t:2,spd:2,bleed:0.4},
  {n:'座敷童子',ch:'座',hp:8,atk:2,t:2},
  {n:'ぬらりひょん',ch:'ぬ',hp:18,atk:5,t:3,conf:0.3},
  {n:'枕返し',ch:'枕',hp:7,atk:2,t:1,dmin:2,inf:{sleep:0.3}},
  {n:'雨降り小僧',ch:'雨',hp:7,atk:2,t:1,dmin:2,inf:{slow:0.35}},
  {n:'濡れ女',ch:'濡',hp:8,atk:2,t:1,dmin:2,inf:{rot:0.4}},
  {n:'ろくろ首',ch:'轆',hp:9,atk:3,t:2,dmin:2,range:2,rn:'首',rv:'が伸びてきた！'},
  {n:'邪魅',ch:'邪',hp:8,atk:2,t:2,dmin:2,inf:{blind:0.35}},
  {n:'橋姫',ch:'橋',hp:9,atk:3,t:2,dmin:3,inf:{conf:0.4}},
  {n:'霧隠れの貉',ch:'貉',hp:9,atk:2,t:2,dmin:3,inf:{steal:0.4}},
  {n:'貧乏神',ch:'貧',hp:9,atk:2,t:2,dmin:3,inf:{gsteal:0.45}},
  {n:'絡新婦',ch:'絡',hp:12,atk:4,t:3,dmin:3,inf:{para:0.3}},
  {n:'海坊主',ch:'海',hp:16,atk:4,t:3,dmin:3,inf:{knock:0.4}},
  {n:'狐火の提灯持ち',ch:'提',hp:9,atk:2,t:3,dmin:3,breath:6,fixd:4},
  {n:'大蛇の怪',ch:'蛇',hp:14,atk:4,t:3,dmin:4,inf:{hungry:0.4}},
  {n:'付喪神',ch:'付',hp:10,atk:3,t:3,dmin:4,inf:{seal:0.35}},
  {n:'九尾の狐',ch:'狐',hp:30,atk:8,t:4}
];
const DUNGEONS=[{n:1,floors:3},{n:2,floors:8},{n:3,floors:12},{n:4,floors:15},{n:5,floors:19,boss:true}];
let CLEAR=0;try{CLEAR=+localStorage.getItem('yokaiClear')||0}catch(e){}
const DEBUG_UNLOCK_ALL=false; // チェック用：全ステージを解放。本番ではfalseにする
if(DEBUG_UNLOCK_ALL)CLEAR=Math.max(CLEAR,DUNGEONS.length);
const VAR=[null,{tag:'強',hp:1.5,atk:1.8,exp:1.5,col:'#ff9f1c',k:1.12},{tag:'激',hp:2.2,atk:2.5,exp:2.2,col:'#ff1744',k:1.24},{tag:'BOSS',hp:1,atk:1,exp:8,col:'#ff1744',k:1.35}];
const PLK='yokaiPlayer';
function PL(){let q=null;try{q=JSON.parse(localStorage.getItem(PLK))}catch(e){}
  const lv=Math.max(1,(q&&q.lv)|0||1);return {lv,exp:(q&&q.exp)||0,max:30+5*(lv-1)}}
function tutor(key,title,pages){
  try{if(localStorage.getItem(key)==='1')return;localStorage.setItem(key,'1')}catch(e){}
  if(S&&!S.ask)S.ask='tut';let i=0;
  const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:24px';
  o.innerHTML='<div class="sq-box" style="min-width:78%"><div style="font-size:13px;color:#9fb4d8;margin-bottom:6px"></div><div class="sq-t" style="text-align:left"></div><div class="sq-b"><button type="button"></button></div></div>';
  const [tt,tx,bt]=[o.children[0].children[0],o.children[0].children[1],o.children[0].children[2].firstChild];
  const draw=()=>{tt.textContent=`${title}（${i+1}/${pages.length}）`;tx.textContent=pages[i];bt.textContent=i<pages.length-1?'次へ':'閉じる'};
  bt.onclick=()=>{i++;if(i>=pages.length){o.remove();if(S&&S.ask==='tut'){S.ask=false;render()}}else draw()};
  draw();document.body.appendChild(o)}
const GK='yokaiGold';
const getGold=()=>{try{return Math.max(0,+localStorage.getItem(GK)||0)}catch(e){return 0}};
const addGold=n=>{try{localStorage.setItem(GK,String(getGold()+n))}catch(e){}};
const SHOP=[['herb',30],['rice',40],['staff',100]];
const SHOPD={herb:'HPを25回復',rice:'満腹度を60回復',riceL:'満腹度を全回復',fire:'見える敵全員を炎で焼く（レベルで強化）',staff:'ダンジョンから脱出（持ち物は無事）',ring:'敵がおにぎりを落とす',charm:'やられた時に一度だけ復活',smoke:'使うと自分がワープ。投げると当たった相手がワープ',para:'投げて当てた相手を3〜10ターン動けなくする',bomb:'投げて爆発。当たった所と周り8マスにダメージ',pouch:'中にアイテムを3つ入れて持ち歩ける（持ち物の枠を使わない）',bag:'持ち物の上限が増える'};
function shopOpen(){
  if(S&&!S.ask)S.ask='shop';
  let o=document.getElementById('shopov');if(o)o.remove();
  o=document.createElement('div');o.id='shopov';o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
  const draw=()=>{
    const bag=bagUsed(S.p.bag),mx=bagMax(),g=getGold();
    o.innerHTML=`<div class="sq-box" style="width:100%;max-width:360px;max-height:86vh;overflow:auto"><div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px"><b>お店</b><span>所持金 ${g}両 ／ 持ち物 ${bag}/${mx}</span></div><div id="shl"></div><div class="sq-b"><button type="button" id="shx">閉じる</button></div></div>`;
    const l=o.querySelector('#shl');
    SHOP.forEach(([k,pr])=>{const r=document.createElement('div');r.style.cssText='display:flex;align-items:center;gap:8px;margin:6px 0;text-align:left';
      r.innerHTML=`${UI_ICO['i_'+k]?uic('i_'+k,30):''}<div style="flex:1;font-size:14px">${ITEMS[k].n}<div style="font-size:11px;opacity:.7">${SHOPD[k]}</div></div><span style="font-size:13px">${pr}両</span>`;
      const b=document.createElement('button');b.type='button';b.textContent='買う';b.style.cssText='padding:6px 12px';
      b.onclick=()=>{if(getGold()<pr){sfx('ui');b.textContent='足りない';return}
        if(!canAdd(k)){sfx('ui');b.textContent='いっぱい';return}
        addGold(-pr);S.p.bag.push(k);sfx('pick');draw()};
      r.appendChild(b);l.appendChild(r)});
    o.querySelector('#shx').onclick=()=>{o.remove();if(S&&S.ask==='shop'){S.ask=false}render()}};
  draw();document.body.appendChild(o)}
function savePL(){if(!S||S.shrine||S.hyaki||S.home)return;try{localStorage.setItem(PLK,JSON.stringify({lv:S.p.lv,exp:Math.floor(S.p.exp||0)}))}catch(e){}}
const CUM=[0,3,11,23,38];
function stageScale(dun,floor){
  if(dun===6){const EL=Math.max(1,1+0.5*(0.7*floor)),f=1;return {h:1+(EL-1)*0.15,a:1+(EL-1)*0.07}}
  if(!dun||dun<2)return {h:1,a:1};
  const g=CUM[dun-1]+Math.min(floor,DUNGEONS[dun-1].floors),EL=Math.max(1,1+0.5*(g-3));
  return {h:1+(EL-1)*0.15,a:1+(EL-1)*0.07}}
function mkMon(b,floor,x,y,gf){
  const e=mkMon0(b,S&&S.hyaki?Math.min(floor,19):floor,x,y),sc=stageScale(S&&S.dun,gf||floor);
  if(sc.h>1){e.hp=Math.ceil(e.hp*sc.h);e.atk=Math.ceil(e.atk*sc.a)}
  return e}
function mkMon0(b,floor,x,y){
  let v=0;const r=Math.random();
  if(floor>=10)v=r<0.3?2:r<0.6?1:0;else if(floor>=5)v=r<0.4?1:0;
  const hp0=b.hp+floor-1;
  if(!v)return {...b,x,y,base:b.hp,hp:hp0,atk:b.atk+1,sk:b.n,var:0};
  const V=VAR[v];
  return {...b,n:`${b.n}・${V.tag}`,sk:b.n,var:v,x,y,base:b.hp,hp:Math.ceil(hp0*V.hp),atk:Math.ceil(b.atk*V.atk)+1};
}
const TRAPS={snare:{n:'くくり罠',ch:'罠',col:'#d9b36a'},growl:{n:'腹の音',ch:'腹',col:'#ffd166'},ambush:{n:'奇襲',ch:'襲',col:'#ff6b81'},bomb:{n:'爆裂の罠',ch:'爆',col:'#ff7a45'},smoke:{n:'煙の罠',ch:'煙',col:'#b8c4d6'},bell:{n:'妖の大鈴',ch:'鈴',col:'#ffd166'},conf:{n:'混乱の罠',ch:'乱',col:'#f5a623'},blind:{n:'盲目の罠',ch:'闇',col:'#8a8f99'},slow:{n:'鈍足の罠',ch:'鈍',col:'#7fd1a8'}};
function mkTraps(floor,rooms,free){
  const n=2+(floor>=4?1:0)+(floor>=10?1:0),ks=Object.keys(TRAPS).filter(k=>!(S&&!S.hyaki&&(S.dun||1)===1&&['ambush','bell','bomb','conf','blind','slow'].includes(k))),out=[]; // ステージ1は、急に敵が湧く罠・大ダメージ・状態異常の罠を出さない
 
  for(let i=0;i<n;i++){const s=free(rooms[rnd(0,rooms.length-1)]);out.push({x:s.x,y:s.y,k:ks[rnd(0,ks.length-1)],rev:false})}
  return out;
}
const FXD={spark:340,burst:720,lvup:900,dmg:950,fire:1100,warp:700,sl:520,slr:520,slc:620};
const LC=document.createElement('canvas');LC.width=VW*T;LC.height=VH*T;const lg=LC.getContext('2d');
function drawLight(p,ox,oy){
  const cor=!S.home&&!!S.rooms&&!S.rooms.some(r=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h);
  lg.globalCompositeOperation='source-over';lg.clearRect(0,0,LC.width,LC.height);
  const _tc=(S.home&&isTown())?townClock():null;
  lg.fillStyle=_tc?`rgba(${_tc.r},${_tc.g},${_tc.b},${_tc.a})`:`rgba(${THEMES[themeIdx()].dark.join(',')},${S.home?.45:((S.dun||1)===1?.32:.58)})`;lg.fillRect(0,0,LC.width,LC.height);
  lg.globalCompositeOperation='destination-out';
  const spot=(x,y,r,a,e)=>{const sl=e?slide(e):[0,0],cx=(x-ox+.5+sl[0])*T+CAMX,cy=(y-oy+.5+sl[1])*T+CAMY;if(cx<-r||cy<-r||cx>LC.width+r||cy>LC.height+r)return;const gr=lg.createRadialGradient(cx,cy,r*.1,cx,cy,r);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(.55,`rgba(0,0,0,${a*.72})`);gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.fillRect(cx-r,cy-r,2*r,2*r)};
  const fl=(b)=>b*(0.96+Math.random()*.08);
  (S.torches||[]).forEach(t=>{if(S.seen[t.y]&&S.seen[t.y][t.x])spot(t.x,t.y,fl(T*3.8),.95)});
  if(S.stairs&&S.stairs.x>=0&&S.seen[S.stairs.y][S.stairs.x])spot(S.stairs.x,S.stairs.y,T*2.4,.75);
  S.allies.forEach(a=>spot(a.x,a.y,T*2.2,.6,a));
  if(_tc&&_tc.night>.1&&S.art){S.art.deco.forEach(d=>{if(d.k==='stoneL'||d.k==='andon')spot(d.x,d.y,T*2.6,.9*_tc.night);else if(d.glow)spot(d.x,d.y,T*2.2,.8*_tc.night)});(S.objs||[]).forEach(o=>{if(o.kind==='door')spot(o.x,o.y,T*2.3,.8*_tc.night)})}
  spot(p.x,p.y,fl(T*(p.blind>0?1.9:cor?3.8:6.2)),1,p);
  lg.globalCompositeOperation='source-over';
  g.drawImage(LC,0,0);
}
const PTC=[
 {c:'200,220,255',n:7,vy:[-5,-1],vx:[-3,3],r:[.8,1.4],a:.18,k:'dust'},
 {c:'255,214,150',n:10,vy:[-4,2],vx:[-5,5],r:[.8,1.5],a:.2,k:'dust'},
 {c:'190,255,110',n:12,vy:[-5,5],vx:[-9,9],r:[1.3,2.2],a:.65,k:'fly'},
 {c:'200,150,255',n:10,vy:[-16,-6],vx:[-4,4],r:[1,2],a:.28,k:'rise'},
 {c:'236,246,255',n:12,vy:[6,16],vx:[-8,8],r:[.9,1.7],a:.28,k:'snow'},
 {c:'255,120,64',n:12,vy:[-28,-10],vx:[-6,6],r:[.9,1.6],a:.5,k:'ember'},
 {c:'255,196,214',n:12,vy:[8,16],vx:[-12,-3],r:[1.2,2.2],a:.5,k:'snow'},
 {c:'255,244,170',n:8,vy:[-5,5],vx:[-9,9],r:[1.1,1.9],a:.5,k:'fly'}];
let PT=[],PTI=-1,PTL=0;
const VIG=document.createElement('canvas');
function mkVIG(){const c=VIG;c.width=VW*T;c.height=VH*T;const x=c.getContext('2d');const gr=x.createRadialGradient(c.width/2,c.height/2,c.height*.38,c.width/2,c.height/2,c.height*.82);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height)}mkVIG();
function drawParticles(){
  const ti=themeIdx(),cf=PTC[ti],W2=VW*T,H2=VH*T,n=performance.now(),dt=Math.min(.06,PTL?(n-PTL)/1000:.016);PTL=n;
  const rr=(a,b)=>a+Math.random()*(b-a);
  if(PTI!==ti){PTI=ti;PT=[];for(let i=0;i<cf.n;i++)PT.push({x:rr(0,W2),y:rr(0,H2),vx:rr(...cf.vx),vy:rr(...cf.vy),r:rr(...cf.r),ph:rr(0,6.28),sp:rr(.6,1.6)})}
  g.save();g.globalCompositeOperation='lighter';
  for(const q of PT){
    q.ph+=dt*q.sp;
    let ax=0,ay=0;
    if(cf.k==='fly'){q.vx+=Math.sin(q.ph*2.3)*dt*30;q.vy+=Math.cos(q.ph*1.9)*dt*30;q.vx=Math.max(-12,Math.min(12,q.vx));q.vy=Math.max(-10,Math.min(10,q.vy))}
    else ax=Math.sin(q.ph)*6;
    q.x+=(q.vx+ax)*dt;q.y+=(q.vy+ay)*dt;
    if(q.x<-6)q.x=W2+4;else if(q.x>W2+6)q.x=-4;
    if(q.y<-6){q.y=H2+4;q.x=rr(0,W2)}else if(q.y>H2+6){q.y=-4;q.x=rr(0,W2)}
    let al=cf.a;
    if(cf.k==='fly')al*=.35+.65*Math.max(0,Math.sin(q.ph*2.2));
    else if(cf.k==='ember')al*=.5+.5*Math.sin(q.ph*5);
    else al*=.6+.4*Math.sin(q.ph*1.7);
    if(cf.k==='fly'||cf.k==='ember'){const gr=g.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*4);gr.addColorStop(0,`rgba(${cf.c},${al})`);gr.addColorStop(1,`rgba(${cf.c},0)`);g.fillStyle=gr;g.fillRect(q.x-q.r*4,q.y-q.r*4,q.r*8,q.r*8)}
    else{g.fillStyle=`rgba(${cf.c},${al})`;g.beginPath();g.arc(q.x,q.y,q.r,0,6.283);g.fill()}
  }
  g.restore();
  g.drawImage(VIG,0,0);
}
function screenHit(k){
  const cvs=document.getElementById('c'),fx=document.getElementById('sfx');if(!cvs||!cvs.animate)return;
  k=Math.min(2,Math.max(.6,k));
  cvs.animate([{transform:'translate(0,0)'},{transform:`translate(${-7*k}px,${3*k}px)`},{transform:`translate(${6*k}px,${-3*k}px)`},{transform:`translate(${-4*k}px,${2*k}px)`},{transform:`translate(${2*k}px,0)`},{transform:'translate(0,0)'}],{duration:300,easing:'ease-out'});
  fx.animate([{opacity:Math.min(.95,.35+k*.3)},{opacity:0}],{duration:420,easing:'ease-out'});
}
function floorTitle(kind){
  {const cv0=document.getElementById('c');if(cv0&&cv0.animate&&!S.home)cv0.animate([{opacity:0,filter:'brightness(.2)'},{opacity:1,filter:'brightness(1)'}],{duration:600,easing:'ease-out'})}
  const ft=document.getElementById('ftitle'),inn=ft.querySelector('.ft-in');if(!ft.animate||S.home)return;
  ft.getAnimations().forEach(a=>a.cancel());ft.classList.toggle('boss',kind==='boss');
  if(kind==='boss'){const sp=SPR['九尾母'],im=sp&&sp.d&&sp.d.src?`<img src="${sp.d.src}" alt="">`:'';inn.innerHTML=`${im}<div class="ft-l"></div><div class="ft-2">母なる大妖怪</div><div class="ft-1">九尾の狐</div><div class="ft-l"></div>`}
  else inn.innerHTML=`<div class="ft-l"></div><div class="ft-2">${S.hyaki?'百鬼夜行':'ステージ'+(S.dun||1)}</div><div class="ft-1">${S.floor}F</div><div class="ft-l"></div>`;
  const dur=kind==='boss'?1900:1150;
  ft.animate([{opacity:1},{opacity:1,offset:kind==='boss'?.72:.55},{opacity:0}],{duration:dur,easing:'ease-out'});
  const s0=S;s0.busy=true;setTimeout(()=>{if(S===s0)s0.busy=false},Math.min(dur-300,900));
}
let RLITE=false;function renderLite(){RLITE=true;try{render()}finally{RLITE=false}}
let ANIM_UNTIL=0,rafP=false,CAMX=0,CAMY=0;const MOVE_MS=120,LUNGE_MS=200;
function slideCur(e,n){if(!e._st)return[0,0];const k=(n-e._st)/MOVE_MS;if(k>=1){e._st=0;return[0,0]}const f=(1-k)*(1-k);return[e._sx*f,e._sy*f]}
function slide(e){const n=performance.now();
  if(e._lx===undefined){e._lx=e.x;e._ly=e.y;e._st=0}
  else if(e._lx!==e.x||e._ly!==e.y){const c=slideCur(e,n),d=Math.max(Math.abs(e.x-e._lx),Math.abs(e.y-e._ly));
    if(d<=1){e._sx=Math.max(-1.5,Math.min(1.5,c[0]+e._lx-e.x));e._sy=Math.max(-1.5,Math.min(1.5,c[1]+e._ly-e.y));e._st=n;ANIM_UNTIL=Math.max(ANIM_UNTIL,n+MOVE_MS+30)}else e._st=0;
    e._lx=e.x;e._ly=e.y}
  const c=slideCur(e,n);let dx=c[0],dy=c[1];
  if(e._lg){const k=(n-e._lg.t)/LUNGE_MS;if(k>=1)e._lg=null;else{const ez=u=>1-(1-u)*(1-u);const a=k<.3?ez(k/.3):k<.55?1:1-ez((k-.55)/.45);dx+=e._lg.x*.4*a;dy+=e._lg.y*.4*a}}
  return[dx,dy]}
function lunge(a,t){if(!a||!t)return;const sx=Math.sign(t.x-a.x),sy=Math.sign(t.y-a.y);if(!sx&&!sy)return;const n=performance.now();a._lg={x:sx,y:sy,t:n};sfx('swing',.8);ANIM_UNTIL=Math.max(ANIM_UNTIL,n+LUNGE_MS+40);render()}
const HITDL=60;
function hitShake(big){const cvs=document.getElementById('c');if(!cvs||!cvs.animate)return;const k=big?1.2:.45;
  cvs.animate(big?[{transform:'translate(0,0) scale(1)'},{transform:`translate(${-5*k}px,${2*k}px) scale(1.04)`},{transform:`translate(${4*k}px,${-2*k}px) scale(1.025)`},{transform:`translate(${-2*k}px,${1*k}px) scale(1.01)`},{transform:'translate(0,0) scale(1)'}]:[{transform:'translate(0,0)'},{transform:`translate(${-4*k}px,${1.5*k}px)`},{transform:`translate(${3*k}px,${-1*k}px)`},{transform:'translate(0,0)'}],{duration:big?260:170,easing:'ease-out'});
  if(big){const fx=document.getElementById('sfx');if(fx&&fx.animate)fx.animate([{opacity:.0},{opacity:.0}],{duration:1})}}
const FLI=new WeakMap();
function flashImg(im){let c=FLI.get(im);if(c)return c;c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);FLI.set(im,c);return c}
function dmg(e,v,tp,dl){dl=dl||0;if(tp==='d'||tp==='p'||tp==='pc'||tp==='c')dl+=HITDL;addFx(e.x,e.y,'dmg',dl,{v,tp});
  if(tp==='d'||tp==='c'){addFx(e.x,e.y,'spark',dl,{big:tp==='c'});if(e!==S.p)setTimeout(()=>hitShake(tp==='c'),dl)}if(tp!=='h'&&tp!=='m')e.hitT=performance.now()+dl;if(e===S.p&&(tp==='p'||tp==='pc'))setTimeout(()=>screenHit(.7+(+v||0)/8+(tp==='pc'?.5:0)),dl)}
function addFx(x,y,k,dl,ex){if(!dl&&(k==='sl'||k==='slr'||k==='slc'))dl=HITDL;S.fx=S.fx||[];S.fx.push({x,y,k,t:performance.now()+(dl||0),...(ex||{})});if(!fxLoop){fxLoop=true;const f=()=>{renderLite();if(S.fx&&S.fx.length)requestAnimationFrame(f);else fxLoop=false};requestAnimationFrame(f)}}
let fxLoop=false;
function drawFx(ox,oy){
  if(!S.fx)return;const now=performance.now();S.fx=S.fx.filter(q=>now-q.t<(q.dur||FXD[q.k]||900));
  S.fx.forEach(q=>{
    if(now<q.t)return;
    const i=q.x-ox,j=q.y-oy;if(i<-6||j<-6||i>=VW+6||j>=VH+6)return;
    const D=q.dur||FXD[q.k]||900,u=(now-q.t)/D,cx=i*T+T/2,cy=(j+1)*T-6;
    if(q.k==='thr'){
      const e=Math.min(1,u),px=(q.x+(q.x2-q.x)*e-ox)*T+T/2,py=(q.y+(q.y2-q.y)*e-oy)*T+T/2-8-Math.sin(e*Math.PI)*10;
      g.save();
      for(let n=1;n<=3;n++){const e2=Math.max(0,e-n*.05);g.globalAlpha=.28/n;g.fillStyle=q.col;g.beginPath();g.arc((q.x+(q.x2-q.x)*e2-ox)*T+T/2,(q.y+(q.y2-q.y)*e2-oy)*T+T/2-8-Math.sin(e2*Math.PI)*10,7-n,0,Math.PI*2);g.fill()}
      g.globalAlpha=1;g.translate(px,py);
      const tim=q.ic&&UI_IMG[q.ic];
      if(tim&&tim.complete&&tim.naturalWidth){g.rotate(e*10);const sc=24/Math.max(tim.naturalWidth,tim.naturalHeight);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=4;g.drawImage(tim,-tim.naturalWidth*sc/2,-tim.naturalHeight*sc/2,tim.naturalWidth*sc,tim.naturalHeight*sc)}
      else{g.rotate(e*14);g.fillStyle=q.col;g.strokeStyle='#1a1208';g.lineWidth=2;g.beginPath();g.arc(0,0,9,0,Math.PI*2);g.fill();g.stroke();
      g.rotate(-e*14);g.fillStyle='#1a1208';g.font='bold 11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(q.ch||'',0,1)}
      g.restore();return;
    }
    if(q.k==='fire'){
      const R=u*T*5.2;
      g.save();g.globalAlpha=Math.max(0,(1-u)*.9);
      g.lineWidth=7*(1-u)+2;g.strokeStyle='rgb(255,150,40)';g.beginPath();g.arc(cx,cy-T/2,R,0,Math.PI*2);g.stroke();
      g.lineWidth=3;g.strokeStyle='rgb(255,235,150)';g.beginPath();g.arc(cx,cy-T/2,R*.88,0,Math.PI*2);g.stroke();
      for(let n=0;n<22;n++){
        const a=n*2.399,rr=R*(.55+(n%5)*.1),fx=cx+Math.cos(a)*rr,fy=cy-T/2+Math.sin(a)*rr*.85-u*10;
        const sz=(5+(n%3)*3)*(1-u*.6);
        g.globalAlpha=Math.max(0,(1-u)*.85);
        g.fillStyle=n%3===0?'rgb(255,220,90)':n%3===1?'rgb(255,140,40)':'rgb(230,70,30)';
        g.beginPath();g.moveTo(fx,fy-sz*1.8);g.quadraticCurveTo(fx+sz,fy,fx,fy+sz*.6);g.quadraticCurveTo(fx-sz,fy,fx,fy-sz*1.8);g.fill();
      }
      if(u<.25){g.globalAlpha=(1-u/.25)*.35;g.fillStyle='rgb(255,170,60)';g.fillRect(0,0,VW*T,VH*T)}
      g.restore();return;
    }
    if(q.k==='spark'){
      const big=q.big,N=big?12:8,R0=T*(big?.15:.1),R1=T*(big?1.0:.62),e1=1-Math.pow(1-Math.min(1,u*1.6),3),cyy=cy-T*.55;
      g.save();g.globalAlpha=Math.max(0,1-u*1.1);g.lineCap='round';
      for(let n=0;n<N;n++){const a=n*(Math.PI*2/N)+((q.x*3+q.y)%5)*.3,r0=R0+(R1-R0)*e1*.35,r1=R0+(R1-R0)*e1;g.strokeStyle=n%2?(big?'#ffd54a':'#fff6c8'):'#fff';g.lineWidth=(big?3.2:2.2)*(1-u*.6);g.beginPath();g.moveTo(cx+Math.cos(a)*r0,cyy+Math.sin(a)*r0*.9);g.lineTo(cx+Math.cos(a)*r1,cyy+Math.sin(a)*r1*.9);g.stroke()}
      if(u<.35){g.globalAlpha=(1-u/.35)*.8;const gr=g.createRadialGradient(cx,cyy,1,cx,cyy,T*(big?.9:.55));gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,230,140,0)');g.fillStyle=gr;g.fillRect(cx-T,cyy-T,T*2,T*2)}
      g.restore();return;
    }
    if(q.k==='burst'){
      const big=q.big,N=big?34:18,e1=1-Math.pow(1-u,2.2),cyy=cy-T*.5;
      g.save();
      if(u<.3){g.globalAlpha=(1-u/.3)*.7;const gr=g.createRadialGradient(cx,cyy,1,cx,cyy,T*(big?2:.95));gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=gr;g.fillRect(cx-T*2.2,cyy-T*2.2,T*4.4,T*4.4)}
      for(let n=0;n<N;n++){const a=n*2.399+q.x,sp=(.35+((n*37)%10)/10*.75)*T*(big?2:1),px=cx+Math.cos(a)*sp*e1,py=cyy+Math.sin(a)*sp*e1*.8-e1*T*.9-((n%4))*u*4;
        g.globalAlpha=Math.max(0,1-u)*.95;g.fillStyle=n%3===0?'#fff':n%3===1?'#ffe9a8':'#bfe6ff';const r=(2.6+(n%3))*(1-u*.7);g.beginPath();g.arc(px,py,r,0,Math.PI*2);g.fill()}
      g.restore();return;
    }
    if(q.k==='lvup'){
      const e1=1-Math.pow(1-u,3),R2=e1*T*1.5;g.save();g.globalAlpha=Math.max(0,1-u);g.strokeStyle='#ffd54a';g.lineWidth=3*(1-u)+1;g.beginPath();g.ellipse(cx,cy-T*.4,R2,R2*.45,0,0,Math.PI*2);g.stroke();
      g.fillStyle='#fff3b0';for(let n=0;n<10;n++){const a=n*2.399,rr=T*.3+e1*T*.7;g.beginPath();g.arc(cx+Math.cos(a)*rr*.9,cy-T*.4-e1*T*.9+Math.sin(a)*rr*.35,2.4*(1-u*.6),0,Math.PI*2);g.fill()}
      g.globalAlpha=Math.max(0,(1-u*1.4))*.5;const gr=g.createLinearGradient(0,cy-T*2,0,cy);gr.addColorStop(0,'rgba(255,230,120,0)');gr.addColorStop(1,'rgba(255,230,120,.8)');g.fillStyle=gr;g.fillRect(cx-T*.4,cy-T*2,T*.8,T*2);g.restore();return;
    }
    if(q.k==='dmg'){
      const tp=q.tp,big=tp==='c'||tp==='pc',col={d:'#ffffff',c:'#ffd54a',p:'#ff6b5e',pc:'#ff3b30',h:'#7be0a0',m:'#cfd6e3'}[tp]||'#fff';
      const txt=tp==='h'?'+'+q.v:String(q.v),e2=1-Math.pow(1-Math.min(1,u*2.2),3),sc=1+.55*Math.max(0,1-u/.18),al=u<.6?1:Math.max(0,(1-u)/.4);
      const fx0=cx+((q.x*13+q.y*7)%9-4),fy0=j*T+4-e2*(big?30:24);
      g.save();g.globalAlpha=al;g.textAlign='center';g.textBaseline='middle';g.font=`900 ${Math.round((tp==='m'?13:big?24:18)*sc)}px sans-serif`;g.lineJoin='round';g.lineWidth=4;g.strokeStyle='rgba(10,10,20,.92)';g.strokeText(txt,fx0,fy0);g.fillStyle=col;g.fillText(txt,fx0,fy0);g.restore();return;
    }
    if(q.k==='sl'||q.k==='slr'||q.k==='slc'){
      const big=q.k==='slc',col=q.k==='slr'?[255,90,80]:big?[255,214,80]:[255,255,255],R=(big?T*.7:T*.52),cy2=cy-T/2,e=Math.min(1,u*2.4),fa=u<.5?1:Math.max(0,1-(u-.5)/.5);
      const dir=((q.x*7+q.y*3)%2)?1:-1,rgb=`${col[0]},${col[1]},${col[2]}`;
      g.save();g.lineCap='round';g.lineJoin='round';
      // 筆の一画: 始点から終点へ、太さが 入り(細)→止め(太)→払い(細) と変化する
      const stroke=(ox2,oy2,wmax,alpha,sh)=>{
        const x0=cx-dir*R+ox2,y0=cy2-R+oy2,x1=cx+dir*R+ox2,y1=cy2+R*.9+oy2,bx=cx+dir*R*.35+ox2-dir*R*.5,by=cy2-R*.15+oy2+R*.25;
        const N=14,n=Math.max(2,Math.round(N*e)),L=[],Rr=[];
        for(let i=0;i<=n;i++){const t=i/N,m=1-t;const X=m*m*x0+2*m*t*bx+t*t*x1,Y=m*m*y0+2*m*t*by+t*t*y1;
          const w=wmax*(Math.sin(Math.PI*Math.pow(t,.7))*.9+.1)*(1-u*.5);
          const tx=2*m*(bx-x0)+2*t*(x1-bx),ty=2*m*(by-y0)+2*t*(y1-by),tl=Math.hypot(tx,ty)||1,nx=-ty/tl,ny=tx/tl;
          L.push([X+nx*w/2,Y+ny*w/2]);Rr.push([X-nx*w/2,Y-ny*w/2])}
        g.globalAlpha=fa*alpha;g.fillStyle=sh?'rgb(20,10,10)':`rgb(${rgb})`;
        g.beginPath();g.moveTo(L[0][0],L[0][1]);L.forEach(p=>g.lineTo(p[0],p[1]));for(let i=Rr.length-1;i>=0;i--)g.lineTo(Rr[i][0],Rr[i][1]);g.closePath();g.fill();
      };
      stroke(1.5,2,big?12:8.5,.45,true);   // 墨の影
      stroke(0,0,big?11:7.5,.95,false);
      // かすれ（毛先）
      for(let k=-2;k<=2;k++)if(k)stroke(k*2.2,k*1.3,2,.55,false);
      if(big){stroke(9,5,7,.9,false)}
      // 墨のしぶき
      g.fillStyle=`rgb(${rgb})`;
      for(let n=0;n<(big?10:7);n++){const aa=n*2.399+q.x+q.y,rr=T*.2+u*T*(big?.75:.55);g.globalAlpha=fa*.85;g.beginPath();g.arc(cx+Math.cos(aa)*rr,cy2+Math.sin(aa)*rr,(n%3?1.6:3)*(big?1.3:1)*(1-u*.7),0,Math.PI*2);g.fill()}
      if(u<.15){g.globalAlpha=(1-u/.15)*.4;g.fillStyle='#fff';g.beginPath();g.arc(cx,cy2,T*.34,0,Math.PI*2);g.fill()}
      g.restore();return;
    }
    if(q.k==='flame'){
      g.save();const sz=10+Math.sin(u*9)*2;
      for(let n=0;n<4;n++){
        const fx=cx+(n-1.5)*7,fy=cy-T*.35-u*14-(n%2)*5;
        g.globalAlpha=Math.max(0,(1-u)*.95);g.fillStyle=n%2?'rgb(255,200,70)':'rgb(255,110,30)';
        g.beginPath();g.moveTo(fx,fy-sz*1.5);g.quadraticCurveTo(fx+sz*.7,fy,fx,fy+sz*.5);g.quadraticCurveTo(fx-sz*.7,fy,fx,fy-sz*1.5);g.fill();
      }
      g.restore();return;
    }
    if(q.k==='warp'){
      g.save();const cy2=cy-T/2;
      g.globalAlpha=Math.max(0,(1-u)*.9);
      g.strokeStyle='rgb(190,170,255)';g.lineWidth=3;
      g.beginPath();g.ellipse(cx,cy2,T*.5*(1-u*.5)+4,T*.7*(1-u*.4)+4,0,0,Math.PI*2);g.stroke();
      for(let n=0;n<8;n++){
        const a=n*.785+u*5,r=T*.55*(1-u);
        g.fillStyle=n%2?'rgb(255,240,200)':'rgb(150,200,255)';
        g.beginPath();g.arc(cx+Math.cos(a)*r,cy2+Math.sin(a)*r*1.2-u*12,3.5*(1-u)+1,0,Math.PI*2);g.fill();
      }
      g.restore();return;
    }
    if(i<0||j<0||i>=VW||j>=VH)return;
    const tint=q.k==='ambush'?[170,140,200]:q.k==='growl'?[240,225,170]:[225,225,230];
    for(let n=0;n<9;n++){
      const a=n*2.399+q.x*1.7,r=(4+u*(14+(n%3)*5)),dx=Math.cos(a)*r*1.1,dy=-u*(18+(n%4)*7)+Math.sin(a)*r*.5;
      g.globalAlpha=Math.max(0,(1-u)*.75);g.fillStyle=`rgb(${tint[0]},${tint[1]},${tint[2]})`;
      g.beginPath();g.arc(cx+dx,cy+dy,5+u*9+(n%3)*2,0,Math.PI*2);g.fill();
    }
    g.globalAlpha=1;
  });
}
function springTrap(t){
  const p=S.p;t.rev=true;S.traps=(S.traps||[]).filter(q=>q!==t);stopHold();
  addFx(t.x,t.y,({bomb:'fire',smoke:'warp',bell:'ambush',conf:'ambush',blind:'warp',slow:'ambush'})[t.k]||t.k);sfx('trap');sfx(t.k==='snare'?'snare':t.k==='growl'?'growl':t.k==='bomb'?'fire':t.k==='smoke'?'warp':'ambush');
  if(t.k==='snare'){say('くくり罠にかかった！5ターン動けない…');p.snare=5;autoSnare()}
  else if(t.k==='growl'){p.food=Math.max(0,p.food-15);say('腹の音の罠！お腹が鳴って、満腹度が15下がった。')}
  else if(t.k==='bomb'){
    const v=10+2*p.lv;p.hp-=v;dmg(p,v,'p');
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(S.m[p.y+dy]&&S.m[p.y+dy][p.x+dx])addFx(p.x+dx,p.y+dy,'flame',120);
    for(const o of [...S.mon]){if(Math.max(Math.abs(o.x-p.x),Math.abs(o.y-p.y))>1)continue;o.hp-=v;dmg(o,v,'d',150);if(o.hp<=0)kill(o)}
    for(const a of [...S.allies]){if(Math.max(Math.abs(a.x-p.x),Math.abs(a.y-p.y))>1)continue;a.hp-=v;dmg(a,v,'d',150);if(a.hp<=0)allyDie(a)}
    say(`爆裂の罠！爆発して${v}のダメージ。周りも巻き込まれた！`)}
  else if(t.k==='smoke'){if(warpTo(p)){markWalk();say('煙の罠！煙に巻かれて、どこかへ飛ばされた。')}else say('煙の罠！しかし何も起こらなかった。')}
  else if(t.k==='conf'){p.conf=Math.max(p.conf||0,3);say('混乱の罠！頭がぐらぐらして、足がもつれる…')}
  else if(t.k==='blind'){p.blind=rnd(10,16);say('盲目の罠！目の前が真っ暗になった！')}
  else if(t.k==='slow'){p.slow=rnd(8,12);say('鈍足の罠！体が重くなって、動きが鈍くなった！')}
  else if(t.k==='bell'){S.mon.forEach(o=>{o.bell=40});say('妖の大鈴の罠！鈴の音が響き、妖怪たちが集まってくる…！')}
  else{
    const c=[];for(let r=1;r<=3&&c.length<3;r++){c.length=0;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=p.x+dx,y=p.y+dy;if((dx||dy)&&S.m[y]&&S.m[y][x]&&!occ(x,y)&&!(x===S.stairs.x&&y===S.stairs.y))c.push([x,y])}}
    let n=0;while(n<3&&c.length){const [x,y]=c.splice(rnd(0,c.length-1),1)[0];const e=mkMon(pickYokai(S.floor),S.floor,x,y);S.mon.push(e);addFx(x,y,'ambush');n++}
    say(`奇襲の罠！妖怪が${n}体、周りに現れた！`);
  }
}
function autoSnare(){
  S.lock=true;
  const step=()=>{
    if(S.over||!S.p.snare||S.p.snare<=0){S.lock=false;render();return}
    act(0,0,true);setTimeout(step,300);
  };
  setTimeout(step,450);
}
function newBossFloor(p,floor){
  const m=Array.from({length:H},()=>Array(W).fill(0));
  const X1=13,X2=26,Y1=8,Y2=20;
  for(let y=Y1;y<=Y2;y++)for(let x=X1;x<=X2;x++)m[y][x]=1;
  p.x=19;p.y=19;
  const used=[{x:19,y:19},{x:19,y:10},{x:19,y:12}];
  const free=()=>{let s;do{s={x:rnd(X1,X2),y:rnd(11,17)}}while(used.some(u=>Math.abs(u.x-s.x)<1&&Math.abs(u.y-s.y)<1));used.push(s);return s};
  const kyu=MON.find(q=>q.n==='九尾の狐');
  const mon=[{...kyu,hits:2,atk:S.shrine?10:S.hyaki?16:11,crit:0.1,x:19,y:12,base:kyu.hp,hp:S.shrine?170:S.hyaki?900:450,sk:kyu.n,spk:'九尾母',var:3,boss:true}];
  for(let i=0;i<4;i++){const b=pickYokai(12),s=free();const e=mkMon(b,12,s.x,s.y,19);if(!e.var){const V=VAR[1];e.n=`${b.n}・${V.tag}`;e.var=1;const sc=S.shrine?{h:1,a:1}:S.hyaki?stageScale(6,98):stageScale(5,19);e.hp=Math.ceil(e.hp*V.hp*sc.h);e.atk=Math.ceil((Math.ceil(b.atk*V.atk)+1)*sc.a)}mon.push(e)}
  const items=[{...free(),k:'herb'},{...free(),k:'herb'},{...free(),k:'rice'}];
  const torches=[{x:15,y:Y1-1},{x:23,y:Y1-1},{x:X1-1,y:14},{x:X2+1,y:14}];
  const seen=Array.from({length:H},()=>Array(W).fill(false));
  for(let y=Y1-1;y<=Y2+1;y++)for(let x=X1-1;x<=X2+1;x++)seen[y][x]=true;
  return {m,stairs:{x:-1,y:-1},bossStairs:{x:19,y:9},boss:true,mon,items,walls:[],torches,seen,traps:[],rooms:[{x:X1,y:Y1,w:X2-X1+1,h:Y2-Y1+1}],walk:null,_vk:null};
}
function pickYokai(floor){
  const dd=S&&S.hyaki?9:((S&&S.dun)||1),pool=MON.filter(m=>MINF[m.t]<=floor&&WEIGHT[m.t]>0&&(m.dmin||1)<=dd);
  let r=Math.random()*pool.reduce((a,m)=>a+WEIGHT[m.t],0);
  for(const m of pool){r-=WEIGHT[m.t];if(r<0)return m}
  return pool[0];
}
let S;

const respawnGap=d=>Math.max(8,36-5*(d-1)); // ステージ2以降の妖怪リポップ間隔（ターン）。ステージが進むほど短い
function respawnTick(){
  if(!S||S.over||S.home||S.shrine||S.boss||!S.rooms||(S.dun||1)<2)return;
  if(S.turn%respawnGap(S.dun)!==0||S.mon.length>=20)return;
  const p=S.p;
  for(let n=0;n<60;n++){
    const x=rnd(1,W-2),y=rnd(1,H-2);
    if(!S.m[y][x]||occ(x,y)||(S.stairs&&S.stairs.x===x&&S.stairs.y===y))continue;
    if(Math.max(Math.abs(x-p.x),Math.abs(y-p.y))<7||seeing(x,y))continue;
    S.mon.push(mkMon(pickYokai(S.floor),S.floor,x,y));return
  }
}
const POOL_RATE=0.08,POOL_STEPS=3; // 妖気溜まり：発生率と、部屋に入ってから起こるまでの歩数
function poolCheck(){
  const q=S.pool;if(!q||q.done||q.rooms!==S.rooms||S.over||S.home||S.shrine||S.boss)return;
  const r=S.rooms[q.ri],p=S.p;
  if(!(p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h)){q.steps=0;return}
  if(++q.steps<POOL_STEPS)return;
  q.done=true;
  const occ=(x,y)=>(p.x===x&&p.y===y)||S.allies.some(a=>a.x===x&&a.y===y)||S.mon.some(o=>o.x===x&&o.y===y)||(S.stairs&&S.stairs.x===x&&S.stairs.y===y);
  const cells=[];for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)if(!occ(x,y))cells.push({x,y});
  const n=Math.min(rnd(5,10),cells.length);
  for(let i=0;i<n;i++){const c=cells.splice(rnd(0,cells.length-1),1)[0],b=pickYokai(S.floor),e=mkMon(b,S.floor,c.x,c.y);S.mon.push(e);try{mark('seen',b.n)}catch(_){}}
  say('妖気溜まりだ！妖怪が次々と湧き出した！');try{sfx('trap')}catch(_){}
  S._lockUntil=performance.now()+460;
}
function newFloor(floor,p,tries=0){
  const m=Array.from({length:H},()=>Array(W).fill(0)),rooms=[];
  for(let i=0;i<80&&rooms.length<9;i++){
    const w=rnd(4,8),h=rnd(3,6),x=rnd(1,W-w-2),y=rnd(1,H-h-2);
    if(rooms.some(r=>x<r.x+r.w+2&&x+w+2>r.x&&y<r.y+r.h+2&&y+h+2>r.y))continue;
    rooms.push({x,y,w,h});
    for(let j=y;j<y+h;j++)for(let k=x;k<x+w;k++)m[j][k]=1;
  }
  if(rooms.length<3)return newFloor(floor,p);
  const mid=r=>[r.x+(r.w>>1),r.y+(r.h>>1)];
  const inRm=(x,y)=>rooms.some(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h);
  const wide=()=>{for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++)if(m[y][x]&&m[y][x+1]&&m[y+1][x]&&m[y+1][x+1]&&!(inRm(x,y)&&inRm(x+1,y)&&inRm(x,y+1)&&inRm(x+1,y+1)))return true;return false};
  const carve=(ax,ay,bx,by,hf)=>{const ch=[],set=(x,y)=>{if(!m[y][x]){m[y][x]=1;ch.push([x,y])}};
    if(hf){while(ax!==bx){set(ax,ay);ax+=Math.sign(bx-ax)}while(ay!==by){set(ax,ay);ay+=Math.sign(by-ay)}}
    else{while(ay!==by){set(ax,ay);ay+=Math.sign(by-ay)}while(ax!==bx){set(ax,ay);ax+=Math.sign(bx-ax)}}
    set(ax,ay);return ch};
  for(let i=1;i<rooms.length;i++){
    // 通路は幅1マス：2マス幅ができない道を探す（始点・終点・曲がり方を変えて試す）
    let ok=false;
    for(let t=0;t<40&&!ok;t++){
      const A=rooms[i-1],B=rooms[i];
      const [ax,ay]=t===0?mid(A):[rnd(A.x,A.x+A.w-1),rnd(A.y,A.y+A.h-1)],[bx,by]=t===0?mid(B):[rnd(B.x,B.x+B.w-1),rnd(B.y,B.y+B.h-1)];
      const ch=carve(ax,ay,bx,by,Math.random()<0.5);
      if(!wide())ok=true;else ch.forEach(([x,y])=>{m[y][x]=0});
    }
    if(!ok){const [ax,ay]=mid(rooms[i-1]),[bx,by]=mid(rooms[i]);carve(ax,ay,bx,by,true)}
  }
  if(tries<80){
    const inR=(x,y)=>rooms.some(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h);
    for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++)
      if(m[y][x]&&m[y][x+1]&&m[y+1][x]&&m[y+1][x+1]&&!(inR(x,y)&&inR(x+1,y)&&inR(x,y+1)&&inR(x+1,y+1)))return newFloor(floor,p,tries+1);
  }
  if(tries<300){let n=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y][x])n++;if(n<300||n>370)return newFloor(floor,p,tries+1)}
  const spot=r=>({x:rnd(r.x,r.x+r.w-1),y:rnd(r.y,r.y+r.h-1)});
  const used=[];
  const free=r=>{let s;do{s=spot(r)}while(used.some(u=>u.x===s.x&&u.y===s.y));used.push(s);return s};
  const [px,py]=mid(rooms[0]);
  p.x=px;p.y=py;used.push({x:px,y:py});
  const stairs=free(rooms[rooms.length-1]);
  const mon=[],items=[];
  for(let i=0;i<Math.min(3+floor,12);i++){
    const b=pickYokai(floor),s=free(rooms[rnd(1,rooms.length-1)]);
    mon.push(mkMon(b,floor,s.x,s.y));
  }
  const kinds=Object.keys(ITEMS);
  const dnR=(S&&S.hyaki)?1:Math.max(1,(S&&S.dun)||1); // ステージが進むごとにおにぎりが減る（百鬼夜行は据え置き）
  for(let i=0;i<4+(floor>=6?1:0)+(S&&S.allies&&S.allies.some(a=>a.n==='座敷童子')?2:0);i++){const s=free(rooms[rnd(0,rooms.length-1)]);{const r=Math.random(),pr=Math.max(0.01,0.18-0.02*(dnR-1));items.push({...s,k:r<pr?'rice':(r-pr)/(1-pr)<0.512?'herb':'fire'})}}
  if(Math.random()<Math.max(0.01,0.08-0.02*(dnR-1))){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k:'riceL'})}
  if((S&&S.hyaki||(S&&S.dun||1)>=2)&&Math.random()<0.07){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k:'staff'})}
  if(Math.random()<0.05){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k:'ring'})}
  if(Math.random()<0.05){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k:'charm'})}
  ['smoke','para','bomb','pouch'].forEach(k=>{if(Math.random()<0.12){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k})}});
  ['sConf','sBlind','sSleep','sWarp'].forEach(k=>{if(Math.random()<0.1){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k})}});
  if((S&&S.hyaki||(S&&S.dun||1)>=2)&&Math.random()<0.2){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k:'dispel'})}
  if(!(S&&S.gotBag)&&Math.random()<0.4){const s=free(rooms[rnd(0,rooms.length-1)]);items.push({...s,k:'bag'})}
  const cand=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!m[y][x]&&m[y+1][x])cand.push({x,y});
  const torches=[];for(let i=0;i<5&&cand.length;i++)torches.push(cand.splice(rnd(0,cand.length-1),1)[0]);
  const traps=mkTraps(floor,rooms,free);
  const pool=(S&&(S.dun||1)>=2&&Math.random()<POOL_RATE)?{ri:rnd(0,rooms.length-1),steps:0,done:false,rooms}:null;
  return {m,stairs,mon,items,walls:[],torches,traps,rooms,pool,walk:null,_vk:null,seen:Array.from({length:H},()=>Array(W).fill(false))};
}

const spdOf=n=>(MON.find(m=>m.n===n)||{}).spd||1;
const armorOf=e=>e.armor||((MON.find(m=>m.n===e.n)||{}).armor)||0;
const spdTag=n=>{const m=MON.find(x=>x.n===n)||{};return ({0.5:'・鈍足',2:'・高速'}[spdOf(n)]||'')+(m.hits>1?'・2回攻撃':'')+(m.freeze?'・凍結':'')+(m.bleed?'・出血':'')+(m.range?'・遠距離':'')+(m.conf?'・混乱':'')+(m.armor?'・硬い':'')+(m.wall?'・壁立て':'')+Object.keys(m.inf||{}).map(k=>INFN[k]?'・'+INFN[k]:'').join('')+(m.breath?'・火吐き':'')};
const INFN={para:'麻痺',sleep:'睡眠',slow:'鈍足',blind:'盲目',hungry:'腹減り',steal:'道具盗み',gsteal:'金盗み',rot:'腐敗',knock:'吹き飛ばし',seal:'封印',conf:'混乱'};
const ROLE={'鬼':'物理アタッカー','河童':'水・補助','天狗':'風・高速型','猫又':'クリティカル型','雪女':'氷・魔法型','からかさ小僧':'道具・トリッキー','ぬりかべ':'タンク','一つ目小僧':'探索・索敵','鎌鼬':'斬撃・高速型','座敷童子':'幸運・支援','ぬらりひょん':'妨害・特殊','九尾の狐':'最終級・万能型'};
Object.assign(ROLE,{'枕返し':'睡眠・妨害','雨降り小僧':'鈍足・妨害','濡れ女':'腐敗・妨害','ろくろ首':'長射程','邪魅':'盲目・妨害','橋姫':'混乱・妨害','霧隠れの貉':'盗賊（道具）','貧乏神':'盗賊（お金）','絡新婦':'麻痺・妨害','海坊主':'吹き飛ばし','狐火の提灯持ち':'火吹き・遠距離','大蛇の怪':'腹減らし','付喪神':'封印・妨害'});
let DEX={seen:{},ally:{}};
try{DEX=JSON.parse(localStorage.getItem('yokaiDex'))||DEX}catch(e){}
DEX.seen=DEX.seen||{};DEX.ally=DEX.ally||{};
function mark(kind,n){
  if(DEX[kind][n])return;
  DEX[kind][n]=1;if(kind==='ally')DEX.seen[n]=1;
  try{localStorage.setItem('yokaiDex',JSON.stringify(DEX))}catch(e){}
  renderDex();
}
const DEX_OPEN_ALL=false; // チェック用：図鑑を常に完成表示。本番ではfalseにする
function renderDex(){
  const dx=m=>DEX_OPEN_ALL||DEX.seen[m.n],da=m=>DEX_OPEN_ALL||DEX.ally[m.n];
  const got=MON.filter(da).length,seen=MON.filter(dx).length;
  document.getElementById('dexsum').textContent=`図鑑 ${seen}/${MON.length}（仲間にした ${got}）`;
  document.getElementById('dexlist').innerHTML=MON.map(m=>dx(m)
    ?`<div class="card${da(m)?' got':''}" data-n="${m.n}" style="cursor:pointer"><b>${m.ch}</b><span>${m.n}</span><small>${TIER[m.t]}・${ROLE[m.n]}${spdTag(m.n)}</small>${da(m)?'<i>仲間</i>':''}</div>`
    :`<div class="card unk"><b>？</b><span>？？？</span></div>`).join('');
  document.querySelectorAll('#dexlist .card[data-n]').forEach(c=>c.onclick=()=>showTrait(c.dataset.n,null));
}
const dn=e=>(e&&(e.dn||e.n))||'';
// ---- 妖怪玉：玉1個＝妖怪1匹。YORB[id]={n,hp,reg,wf}。reg＝倉庫に登録済み
let YORB={};try{YORB=JSON.parse(localStorage.getItem('yokaiOrbs'))||{}}catch(e){}
const saveOrbs=()=>{try{localStorage.setItem('yokaiOrbs',JSON.stringify(YORB))}catch(e){}};
const curLv=()=>(S&&S.p?S.p.lv:PL().lv);
const orbMax=n=>{const m=MON.find(q=>q.n===n);return m.hp+5*(curLv()-1)};
const orbAtk=n=>{const m=MON.find(q=>q.n===n);return m.atk+(curLv()-1)};
function regOrbItem(id){const o=YORB[id],m=MON.find(q=>q.n===o.n);if(m){ITEMS['yg'+id]={n:`妖怪玉（${o.n}）`,s:`${o.n}玉`,ch:m.ch,yg:id};UI_ICO['i_yg'+id]=UI_ICO.i_yorb;UI_IMG['i_yg'+id]=UI_IMG.i_yorb}}
let ORBSEQ=0;
function newOrb(n,opt){let id;do{id=Date.now().toString(36)+Math.floor(Math.random()*46656).toString(36)+(ORBSEQ++).toString(36)}while(YORB[id]);YORB[id]={n,hp:orbMax(n),reg:!!(opt&&opt.reg),wf:!!(opt&&opt.wf)};regOrbItem(id);saveOrbs();return 'yg'+id}
const HOME0=()=>[{x:17,y:12,k:'herb'},{x:18,y:12,k:'herb'},{x:20,y:12,k:'rice'}];
function loadHome(){try{const raw=localStorage.getItem('yokaiHome');return raw?JSON.parse(raw):HOME0()}catch(e){return HOME0()}}
function sendToStorage(k){const it=loadHome();it.push({x:0,y:0,k});try{localStorage.setItem('yokaiHome',JSON.stringify(it))}catch(e){}}
Object.keys(YORB).forEach(regOrbItem);
// 旧「仲間一覧」の仲間を、倉庫の妖怪玉1個ずつに変換（1回だけ）
let ROSTER=[];
(function(){
  let done=false;try{done=localStorage.getItem('yokaiOrbMig')==='1'}catch(e){}
  if(!done){
    try{ROSTER=JSON.parse(localStorage.getItem('yokaiRoster'))||[]}catch(e){}
    ROSTER.forEach(r=>{if(MON.some(m=>m.n===r.n)){const k=newOrb(r.n,{reg:true,wf:!!r.wf});sendToStorage(k)}});
    try{localStorage.setItem('yokaiOrbMig','1');localStorage.removeItem('yokaiRoster')}catch(e){}
    ROSTER=[];
  }
  // セッションをまたいで残っていない玉の整理：倉庫にない玉は、登録済みなら倉庫へ、未登録なら消える
  const home=loadHome(),inH=new Set(home.map(q=>q.k));let ch=false;
  Object.keys(YORB).forEach(id=>{if(!inH.has('yg'+id)&&!YORB[id].rn){if(YORB[id].reg){home.push({x:0,y:0,k:'yg'+id});ch=true}else delete YORB[id]}});
  if(ch){try{localStorage.setItem('yokaiHome',JSON.stringify(home))}catch(e){}}
  saveOrbs();
})();

const baseHp=n=>MON.find(m=>m.n===n).hp;
const inRun=()=>!!S&&!S.home&&!S.over&&!(S.floor===1&&S.turn===0);
function placeOne(a){
  const p=S.p;
  for(let r=1;r<=3;r++){
    const c=[];
    for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=p.x+dx,y=p.y+dy;if(S.m[y]&&S.m[y][x]&&!occ(x,y))c.push([x,y])}
    if(c.length){const [x,y]=c[rnd(0,c.length-1)];a.x=x;a.y=y;return}
  }
}
const whiteFoxGot=()=>{try{return localStorage.getItem('yokaiWhiteFox')==='1'}catch(e){return true}};
const skey=r=>r&&r.wf?'白狐':r.n;
function ico(n,ch,h){const sp=SPR[n];return sp&&sp.d&&sp.d.src?`<img class="ico" src="${sp.d.src}" style="height:${h}px" alt="${n}">`:`<b>${ch}</b>`}
function card(r,extra){
  const d=document.createElement('div');d.className='card'+(r.go?' got':'')+(extra||'');
  d.innerHTML=`${ico(skey(r),r.ch,44)}<span>${dn(r)}</span><small>${TIER[r.t]}・Lv${r.lv} 攻${r.atk} HP${r.max}${spdTag(r.n)}</small>`;
  return d;
}

const TRAIT={'鬼':'力自慢のアタッカー。動きは遅い（2ターンに1回）が、攻撃力が高い。','河童':'特別な能力はない、扱いやすい基本の妖怪。','天狗':'素早く、1ターンに2回行動する。','猫又':'1回の攻撃で2回殴る。たまに会心の一撃が出る。','雪女':'攻撃が当たると、30%の確率で相手を凍らせる。','からかさ小僧':'3マス先まで攻撃できる。連れていると、持ち物の枠が2つ増える。','ぬりかべ':'体力が高く、受けるダメージが1減る。壁のように立ちはだかる。','一つ目小僧':'連れていると、12マス以内の敵が壁ごしにも見える。','鎌鼬':'素早く、攻撃が当たると40%の確率で相手が出血する。','座敷童子':'連れていると、床のアイテムが増え、敵が仲間になる確率が1.5倍になる。','ぬらりひょん':'連れていると、周り7マスの敵を、毎ターン25%の確率で混乱させる。','九尾の狐':'主人公から離れても、ワープで追いついてくる。すべての妖怪と絆を結んだ証。'};
Object.assign(TRAIT,{'枕返し':'攻撃が当たると、30%の確率で相手を2〜4ターン眠らせる。','雨降り小僧':'攻撃が当たると、35%の確率で相手を鈍足にする（動きが半分になる）。','濡れ女':'攻撃が当たると、40%の確率で持ち物のおにぎりを1つ腐らせる。仲間のときは、敵を鈍足にする。','ろくろ首':'首を伸ばして、2マス先まで攻撃できる。','邪魅':'攻撃が当たると、35%の確率で目をくらませ、視界が狭くなる。仲間のときは、敵を混乱させる。','橋姫':'攻撃が当たると、40%の確率で相手を混乱させる。','霧隠れの貉':'攻撃が当たると、40%の確率で道具を1つ盗んで逃げる。倒せば取り返せる。仲間のときは、敵を眠らせる。','貧乏神':'攻撃が当たると、45%の確率でお金を盗んで逃げる。倒せば取り返せる。仲間のときは、敵を麻痺させる。','絡新婦':'攻撃が当たると、30%の確率で相手を麻痺させる。','海坊主':'攻撃が当たると、40%の確率で相手を3マス吹き飛ばす。','狐火の提灯持ち':'2〜6マス先まで火を吐く。ダメージは4で固定。','大蛇の怪':'攻撃が当たると、40%の確率で満腹度が15減る。仲間のときは、敵を鈍足にする。','付喪神':'攻撃が当たると、35%の確率で道具を封印する。解呪の巻物を読むまで道具が使えない。倒すと解呪の巻物を落とす。仲間のときは、敵を混乱させる。'});
function showTrait(n,r){
  const m=MON.find(q=>q.n===n);if(!m)return;
  let o=document.getElementById('traitov');if(o)o.remove();
  o=document.createElement('div');o.id='traitov';o.style.cssText='position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
  const sk=r?skey(r):n;
  o.innerHTML=`<div class="sq-box" style="width:100%;max-width:340px;text-align:center"><div style="margin:4px 0">${ico(sk,m.ch,84)}</div><div style="font-size:18px;font-weight:700">${r?dn(r):n}</div><div style="font-size:12px;opacity:.75;margin:2px 0 8px">${TIER[m.t]}・${ROLE[n]||''}${r?`　Lv${r.lv}　攻${r.atk}　HP${r.max}`:''}</div><div style="font-size:14px;line-height:1.7;text-align:left;background:rgba(0,0,0,.25);border-radius:8px;padding:10px">${TRAIT[n]||''}</div><div class="sq-b"><button type="button">閉じる</button></div></div>`;
  o.querySelector('button').onclick=()=>o.remove();
  o.onclick=e=>{if(e.target===o)o.remove()};
  document.body.appendChild(o)}
function checkKyubi(){
  if(whiteFoxGot()||CLEAR<5)return false;
  if(!MON.filter(m=>m.n!=='九尾の狐').every(m=>DEX.ally[m.n]))return false;
  const k=newOrb('九尾の狐',{reg:true,wf:true});sendToStorage(k);
  try{localStorage.setItem('yokaiWhiteFox','1')}catch(e){}
  mark('ally','九尾の狐');return true}

const STORY_BG="images/story_bg.jpg";
const HERO={"kyubi3":"images/hero_kyubi3.png","kyubi2":"images/hero_kyubi2.png","kyubi":"images/hero_kyubi.png","old":"images/hero_old.png","full": "images/hero_full.png", "smile": "images/hero_smile.jpg", "worry": "images/hero_worry.jpg", "shock": "images/hero_shock.jpg"};
const STORY_BG2="images/story_bg2.jpg";
const INTRO=[
"深い山々に囲まれた、ひとつの小さな村。",
"そこでは、人と妖怪が手を取り合い、長い年月を共に暮らしていた。",
"畑を耕す者。\n店を営む者。\n人々の暮らしを陰から支える、ちょっと不思議な妖怪たち。",
"姿かたちは違っても、互いを恐れることなく、穏やかな日々を送っていた。",
"そして、この村にはもうひとつ、古くから伝わる言い伝えがあった。",
"「山の奥には、すべての妖怪を見守る母なる大妖怪が眠っている」",
"人々はその妖怪を、九尾と呼んでいた。",
"これは、そんな不思議な村で起こった事件の物語です。"
];
const STORY_BG3="images/story_bg3.jpg";
const CH2=[
"不思議なダンジョンへと足を踏み入れた主人公。\n\nそこには、見たこともない妖怪たちが潜んでいた。",
"しかし、何かがおかしい。",
"本来なら人を避けるはずの妖怪までもが、主人公の姿を見るなり襲いかかってくる。",
"「どうして、いきなり襲ってくるんだ……？」|t|worry",
"妖怪たちは、まるで理性を失ってしまったかのように、ただ目の前のものを攻撃し続けていた。",
"主人公は襲いかかる妖怪たちを退けながら、ダンジョンの奥へと進んでいく。",
"この異変には、何か理由がある。\n\nその確信だけを胸に、主人公は歩みを止めなかった。",
"幾多の妖怪たちを退け、ダンジョンを抜けた先。\n\nそこには、木々に囲まれた静かな開け地が広がっていた。",
"中央にひっそりと佇む、小さな祠。\n\n長い年月、誰にも触れられていないようだったが、不思議と荒れた様子はなかった。",
"「……こんな場所に、祠が？」|t|shock",
"主人公は何かに導かれるように祠の前へ進み、そっと手を合わせた。",
"その瞬間、祠が淡い光を放ち始めた。\n\n温かな光が主人公を包み込み、身体の奥底から、不思議な力が湧き上がってくる。",
"「これは……一体……？」|t|shock",
"やがて光は静かに消え、辺りには再び静寂が戻った。\n\n何が起きたのか、主人公には分からない。",
"ただひとつ、はっきりと感じていた。\n\nこの力は、妖怪たちと自分をつなぐ、何か特別なものなのだと。",
"主人公はまだ知らなかった。\n\nこの祠との出会いが、やがて村を救うための大きな鍵になることを。"
];
const STORY_BG4="images/story_bg4.jpg";
const CH3=[
"祠で不思議な力に目覚めた主人公は、再びダンジョンの奥へと歩みを進めた。",
"行く手を阻む妖怪たちは、相変わらず我を忘れたように襲いかかってくる。",
"やがて、長い道のりを抜けた先で、主人公は一人の老人と出会った。",
"「……おぬし、あの祠に立ち寄ったのか」|o",
"老人は主人公を見つめ、何かを察したように目を細めた。",
"「ならば、知っておかねばならぬことがある」|o",
"「この山で起きている異変は、ただの妖怪の暴走ではない」|o",
"老人は、静かに語り始めた。",
"「人の心には、悪意や憎しみが生まれることがある。それらが積もり、形を持ったもの……わしらはそれを『穢れ』と呼んでおる」|o",
"「穢れは、心あるものを蝕む。妖怪とて例外ではない」|o",
"「本来は穏やかな妖怪であっても、穢れに侵されれば理性を失い、己の心さえ見失ってしまうのじゃ」|o",
"主人公は、これまで襲いかかってきた妖怪たちの姿を思い返した。\n\nもし、彼らが自分の意思で暴れていたのではないのなら。",
"救う方法が、どこかにあるのかもしれない。",
"「……それなら、九尾も？」|t|worry",
"主人公の問いに、老人はしばらく黙り込んだ。",
"「…それは、己が目で確認するのだ。」|o",
"その言葉に、主人公の胸に不安が広がった。",
"すべての妖怪を見守るという、母なる大妖怪・九尾。\n\nもし九尾までもが穢れに侵されていたら、この異変を止められる者はいなくなってしまうのだろうか。",
"「確かめるには、進むしかないか…。」|t|worry",
"主人公は決意を胸に、さらに深い闇の中へと足を踏み入れた。"
];
const STORY_BG5="images/story_bg5.jpg";
const CH4=[
"老人と別れしばらく経ち、さらに山奥へと進む主人公。",
"進めば進むほど、周囲の景色は不気味なものへと変わっていった。",
"木々は枯れ、地面には黒い靄が立ち込めている。",
"そして、行く手を阻む妖怪たちも、これまでとは比べものにならないほど凶暴になっていた。",
"「くっ……！　奥に進むほど、穢れが濃くなっているのか……？」|t|worry",
"妖怪たちを退けながら、主人公は山頂を見上げた。",
"この先に、すべての妖怪を見守る母なる大妖怪・九尾がいる。",
"もし、あの九尾までもが穢れに侵されているのなら……。",
"胸に不安を抱きながらも、主人公は歩みを止めなかった。",
"その時だった。",
"――グルルルル……。",
"山の奥から、地を震わせるような低い唸り声が響いた。\n\n主人公は思わず足を止める。",
"「……今の声は？」|t|shock",
"風が吹き抜け、木々がざわめく。\n\n山頂の方角から、ただならぬ気配が伝わってくる。",
"間違いない。\n\nこの先に、何かがいる。",
"主人公は一度深く息を吸い、握った拳に力を込めた。",
"「……さぁ、もう一踏ん張りだ！」|t|smile",
"決意を胸に、主人公は山頂へと続く道を駆け出した。"
];
const CH5=[
"険しい山道を越え、主人公はついに山頂へと続く最後の道へたどり着いた。",
"その先からは、これまでにないほど強い穢れの気配が漂っている。",
"「……この奥に、九尾がいるのか」|t|worry",
"主人公は、これまで出会った妖怪たちの姿を思い返した。",
"穢れに侵され、理性を失ってしまった妖怪たち。",
"そして、その穢れが九尾にまで及んでいるのだとしたら……。",
"不安が胸をよぎる。",
"それでも、ここまで来た理由は変わらない。",
"「絶対に、みんなを助けるんだ！」|t|smile",
"主人公は拳を握りしめ、山頂の奥へと歩みを進めた。",
"その先に待ち受けるものが何であろうと、もう引き返すつもりはなかった。"
];
const STORY_BG6="images/story_bg6.jpg";
const STORY_BG7="images/story_bg7.jpg";
const CH6=[
"洞穴の最奥。",
"そこには、九本の尾を揺らし、黒い穢れに包まれた巨大な妖狐の姿があった。|k",
"「……あれが、九尾……！」|t|shock",
"かつて、すべての妖怪を見守っていたという母なる大妖怪。|k",
"しかし、今のその姿からは、優しさも理性も感じられない。|k",
"九尾は主人公を見据えると、低く唸り、凄まじい咆哮を上げた。|k",
"「くっ……！　やっぱり、九尾まで穢れに……！」|t|worry",
"九尾は容赦なく襲いかかってくる。|k",
"それでも、主人公は退かなかった。",
"「絶対に、お前を救ってみせる！」|t|smile",
"主人公は覚悟を決め、狂乱した九尾との戦いに挑んだ。"
];
const CH7=[
"激しい戦いの末、ついに九尾はその場に崩れ落ちた。|f",
"身体を覆っていた黒い穢れが、ゆっくりと剥がれ落ちていく。|f",
"やがて、九尾の瞳に穏やかな光が戻った。",
"「……わしは、一体……」|k",
"九尾は自らの姿を見つめ、静かに目を閉じた。",
"「すまなかった……。おぬしにも、妖怪たちにも、つらい思いをさせてしまった」|k",
"九尾の声には、深い悔恨がにじんでいた。",
"「村の妖怪たちは、もう正気を取り戻しておる。おぬしが戦ってくれたおかげじゃ」|k",
"主人公は、ほっと胸をなで下ろした。",
"しかし、九尾の表情は晴れなかった。",
"「じゃが……穢れに抗い続けたわしは、あまりにも力を失いすぎた」|k",
"「すべてを元通りにするには、もはや力が足りぬ。このままでは、いつか再び穢れが広がるやもしれぬ……」|k",
"九尾は主人公を見つめ、そっと一つの宝玉を差し出した。",
"「……おぬしなら、気づいておると思うが」|k",
"九尾は、主人公の内に宿る不思議な力を見つめた。",
"「おぬしには、妖怪たちと心を通わせる不思議な力がある。その力で、すべての妖怪と絆を結ぶのじゃ」|k",
"「この宝玉には、わしの魂の欠片が宿っておる」|k",
"「すべての妖怪と絆が結ばれたとき、この宝玉が真なる九尾を呼び覚ますはずじゃ」|k",
"主人公は、手渡された宝玉を強く握りしめた。",
"九尾を救うことはできた。\n\nけれど、まだすべてが終わったわけではない。",
"「……分かりました。必ず、新たな九尾を目覚めさせてみせます！」|t|smile",
"九尾は静かにうなずいた。",
"「頼んだぞ、調教師よ……」|k",
"その言葉を最後に、九尾は深い眠りについた。",
"主人公は宝玉を大切にしまい、決意を新たにする。\n\n妖怪たちを救い、この世界を本当の平穏へと導くために。",
"新たな冒険が、ここから始まるのだった。"
];
const STORY_BG8="images/story_bg8.jpg";
const CH8=[
"九尾から託された宝玉を手に、主人公は絆の儀に臨んだ。",
"これまで仲間にしてきた妖怪たちの力を重ね合わせ、宝玉に秘められた魂の欠片へと祈りを捧げる。",
"すると、宝玉がまばゆい光を放ち始めた。",
"光は次第に大きくなり、あたり一面を優しく包み込んでいく。\n\nそして――。",
"光の中から、小さな白い狐の妖怪が姿を現した。|w",
"「キュ！　キュ！」|w",
"白い狐は、つぶらな瞳で主人公を見上げ、嬉しそうに鳴いた。|w",
"その姿には、かつての九尾のような威厳はない。|w",
"ただ純真無垢で、こちらを疑うことも知らないような、小さな命だった。|w",
"「ははっ……お前が、新しい九尾なのか？」|t|smile",
"主人公がそっと手を差し伸べると、白い狐は嬉しそうに駆け寄り、その手に頬をすり寄せた。|w",
"「キュ！」|w",
"その愛らしい姿に、主人公の頬も自然と緩んだ。",
"かつて、穢れに苦しんだ母なる大妖怪。\n\nその魂の欠片から生まれた、新たな命。",
"この小さな狐が、いつか再び九尾として大きく成長する日が来るのだろうか。",
"今はまだ、誰にも分からない。",
"主人公は、白い狐をそっと抱き上げた。",
"山里には、少しずつ穏やかな日々が戻り始めている。",
"けれど、世界から穢れが完全に消えたわけではない。",
"これから先も、妖怪たちを救うために、幾度となく困難が待ち受けているだろう。",
"それでも、もう不安はなかった。",
"隣には、共に歩む仲間たちがいる。\n\nそして腕の中には、新たな未来を感じさせる小さな命がいる。",
"「さあ、行こう。これからも、みんなを守るために！」|t|smile",
"「キュ！　キュ！」|w",
"白い狐は元気よく鳴き、主人公の腕の中で尻尾を揺らした。|w",
"こうして、調教師と小さな白狐の新たな旅が始まった。",
"その小さな命が、いつか再び母なる大妖怪・九尾となる日を夢見て。",
"――物語は、ここでひとつの結末を迎える。",
"けれど、冒険はまだ終わらない。"
];
const STORY_BG9="images/story_bg9.jpg";
const SHRINE=[
"祠に触れると、懐かしい光があたりを包み込んだ。",
"光の中から現れたのは、母なる大妖怪・九尾。",
"九尾は主人公の姿を見ると、穏やかに微笑んだ。",
"「また会いに来てくれたのじゃな」|k",
"「ふふ……おぬしの成長ぶり、楽しみにしておったぞ」|k",
"九尾は静かに身構える。",
"「さあ、今のおぬしの力を、わしに見せてみるがよい！」|k"
];
const SHRINE2=[
"「むむむ……！　やるではないか！」|k|pop",
"戦いを終えた九尾は、目を輝かせながら主人公を見つめた。||pop",
"「すごい！　すごいぞ、おぬし！」|k|hop",
"九尾は嬉しそうにぴょんと跳ね、九本の尻尾をぶんぶんと振った。||hop",
"「初めて会った頃とは大違いじゃ！　仲間たちも、みーんな立派に成長しておるのう！」|k|wag",
"「いやぁ、これはわしもうかうかしておれぬな！　次に会うときは、もっともっと強くなっておるのじゃろう？」|k|wag",
"九尾は満面の笑みを浮かべ、主人公に向かって胸を張った。||proud",
"「よーし！　わしも楽しみにしておるぞ！」|k|hop",
"「いつでも挑みに来るがよい！　わしとおぬしの勝負、まだまだ終わらぬからの！」|k|proud",
"九尾は最後に、いたずらっぽくウインクした。||wink",
"「次こそは、わしの勝ちじゃからなー！」|k|hop"
];
const STORY_BGK="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='4' fill='%23000'/%3E%3C/svg%3E";
const STORY=[
"その日、主人公は村から遠く離れた山の奥にいた。\n\n病に伏せった村人のために、薬草を摘みに来ていたのだ。",
"「よし、これだけあれば足りるはずだ」|t|smile",
"かごいっぱいの薬草を背負い、日が傾く前に、急いで村へと引き返す。",
"ところが、山がざわついている。\n\n鳥の声も、風の音も消え、森の奥から不気味な気配だけが近づいてくる。",
"「……何かがおかしい。急いで帰らないと」|t|worry",
"その時、背後の茂みが大きく揺れた。\n\n赤く目を光らせた妖が、牙をむいて飛びかかってくる。",
"いつもなら人を避けるはずの山の妖たちが、見境なく襲いかかってくる。\n\nまるで、何かに心を支配されてしまったかのように。",
"「くっ……！　やめろ、僕だ！　分からないのか！」|t|shock",
"呼びかけは届かない。\n\n見慣れたはずの山道は、いつのまにか迷路のように姿を変えていた。",
"「それでも、村に帰らなきゃ。みんなが待っているんだ」|t|worry",
"こうして調教師は、妖怪たちが待ち受ける不思議な道へと足を踏み入れるのだった。\n\n村に帰るための、長い道のりが始まる。"
];
let storyDone=null,storyI=0,storyCur=null;
function storyPlayed(){try{return localStorage.getItem('yokaiPrologue')==='1'}catch(e){return false}}
let storyHideT=0;
function playStory(cb,k){
  clearTimeout(storyHideT);{const e0=document.getElementById('story');e0.style.transition='';e0.style.opacity='';e0.style.pointerEvents=''}
  k=k||'pro';const SC={ret:{pg:RETURN,bg:STORY_BG2,ti:'帰還',key:'yokaiReturn'},intro:{pg:INTRO,bg:STORY_BG2,ti:'回想',key:'yokaiIntro'},pro:{pg:STORY,bg:STORY_BG,ti:'一章「山里に訪れた異変」',key:'yokaiPrologue'},ch2:{pg:CH2,bg:STORY_BG3,ti:'二章',key:'yokaiCh2'},ch3:{pg:CH3,bg:STORY_BG4,ti:'三章「穢れの気配」',key:'yokaiCh3'},ch4:{pg:CH4,bg:STORY_BG5,ti:'四章「山頂に響く声」',key:'yokaiCh4'},ch5:{pg:CH5,bg:STORY_BG6,ti:'五章「決戦！母なる大妖怪九尾」',key:'yokaiCh5'},ch6:{pg:CH6,bg:STORY_BG7,ti:'六章',key:'yokaiCh6'},ch7:{pg:CH7,bg:STORY_BG8,ti:'七章',key:'yokaiCh7'},ch8:{pg:CH8,bg:STORY_BG9,ti:'最終章',key:'yokaiCh8'},shrine:{pg:SHRINE,bg:STORY_BGK,ti:'隠された祠',key:'yokaiShrine'},shrine2:{pg:SHRINE2,bg:STORY_BGK,ti:'隠された祠',key:'yokaiShrine2'}}[k];storyCur=SC;document.querySelector('#story .st-title').textContent=SC.ti;
  const el=document.getElementById('story'),bx=document.getElementById('stbox');
  storyI=0;storyDone=cb;el.style.backgroundImage=`url("${SC.bg}")`;el.hidden=false;
  const hero=document.getElementById('sthero');hero.src=HERO.full;
  const draw=()=>{let [t,f,fc]=SC.pg[storyI].split('|');const per=SC.key==='yokaiShrine'||SC.key==='yokaiShrine2';if(per&&!f)f='k';bx.textContent='';bx.classList.toggle('talk',f==='t'||f==='v'||f==='o');
    if(f==='t'){const im=document.createElement('img');im.className='st-face';im.src=HERO[fc||'smile'];bx.appendChild(im)}
    const tx=document.createElement('div');tx.className='st-tx';if(f==='t'||f==='v'||f==='o'){const nm=document.createElement('span');nm.className='st-nm';nm.textContent=f==='t'?'主人公':f==='o'?'老人':'村人';tx.appendChild(nm)}
    tx.appendChild(document.createTextNode(t));bx.appendChild(tx);
    const n=document.createElement('span');n.className='st-nx';n.textContent='▼';bx.appendChild(n);if(f==='o'&&hero.getAttribute('src')!==HERO.old)hero.src=HERO.old;if(f==='t'&&hero.getAttribute('src')!==HERO.full)hero.src=HERO.full;if(f==='o'||f==='t')hero.classList.toggle('lf',f==='o');if(f==='k'||f==='f'||f==='w'){hero.classList.remove('lf');{const kk=f==='w'?HERO.kyubi3:f==='f'?HERO.kyubi:storyCur&&(storyCur.key==='yokaiCh7'||storyCur.key==='yokaiShrine'||storyCur.key==='yokaiShrine2')?HERO.kyubi2:HERO.kyubi;if(hero.getAttribute('src')!==kk)hero.src=kk;hero.classList.toggle('kt',kk===HERO.kyubi2||kk===HERO.kyubi3);hero.classList.toggle('kw',kk===HERO.kyubi3)}hero.classList.add('kc')}else if(f==='t'||f==='o')hero.classList.remove('kc');hero.classList.toggle('on',f==='t'||f==='o'||f==='k'||f==='f'||f==='w');hero.classList.remove('m-hop','m-wag','m-pop','m-wink','m-proud');if(per&&fc){void hero.offsetWidth;hero.classList.add('m-'+fc)}};
  const end=()=>{el.onclick=null;el.style.transition='opacity .9s ease';el.style.opacity='0';el.style.pointerEvents='none';storyHideT=setTimeout(()=>{el.hidden=true;el.style.transition='';el.style.opacity='';el.style.pointerEvents=''},950);try{localStorage.setItem(SC.key,'1')}catch(e){};const f=storyDone;storyDone=null;if(f)f()};
  el.onclick=e=>{if(e.target.classList.contains('st-skip')){end();return}sfx('ui',.6);storyI++;if(storyI>=SC.pg.length)end();else draw()};
  draw();
}
function introPlayed(){try{return localStorage.getItem('yokaiIntro')==='1'}catch(e){return true}}
let menuSel=false,memSel=false;
const RETURN=[
"妖たちをかいくぐり、主人公はようやく山道の出口の光を見つけた。",
"「やっと……帰ってこれた……」|t|smile",
"木々の向こうに、見慣れた村の屋根が見える。\n\n傷ついた体を引きずりながら、主人公は村へと足を踏み入れた。",
"けれど、村はひどく静まり返っていた。\n\n荒れた畑、壊れた戸。ここでも、何かが起きている。",
"「薬草は……なんとか無事だ。まずは、ここで体を休めよう」|t|worry",
"山で出会った妖たちと同じ異変が、村にも広がっているのかもしれない。",
"「九尾に会いに行こう。みんなを、元に戻すために」|t|worry"
];
const MEMS=[{k:'intro',n:'回想',key:'yokaiIntro'},{k:'pro',n:'一章「山里に訪れた異変」',key:'yokaiPrologue'},{k:'ret',n:'帰還',key:'yokaiReturn'},{k:'ch2',n:'二章',key:'yokaiCh2'},{k:'ch3',n:'三章「穢れの気配」',key:'yokaiCh3'},{k:'ch4',n:'四章「山頂に響く声」',key:'yokaiCh4'},{k:'ch5',n:'五章「決戦！母なる大妖怪九尾」',key:'yokaiCh5'},{k:'ch6',n:'六章',key:'yokaiCh6'},{k:'ch7',n:'七章',key:'yokaiCh7'},{k:'ch8',n:'最終章',key:'yokaiCh8'}];
const MEM_OPEN_ALL=false; // チェック用：物語の記憶を全て開放。本番ではfalseにする
function memSeen(key){try{return localStorage.getItem(key)==='1'}catch(e){return false}}
function startStage(n){
  const go=()=>{menuSel=false;start(BAG.slice(),n);BAG=[];show('game')};
  const ck={1:'pro',2:'ch2',3:'ch3',4:'ch4',5:'ch5'}[n],kk={pro:'yokaiPrologue',ch2:'yokaiCh2',ch3:'yokaiCh3',ch4:'yokaiCh4',ch5:'yokaiCh5'}[ck];
  if(ck&&!memSeen(kk))playStory(go,ck);else go()}
let RET=null,SAFE_DUN=0;
function confirmBox(msg,yes,no,onYes){
  let o=document.getElementById('cfov');if(o)o.remove();
  o=document.createElement('div');o.id='cfov';o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px';
  o.innerHTML='<div class="sq-box"><div class="sq-t"></div><div class="sq-b"><button type="button" class="y"></button><button type="button" class="n"></button></div></div>';
  o.querySelector('.sq-t').innerHTML=msg;const by=o.querySelector('.y'),bn=o.querySelector('.n');by.textContent=yes;bn.textContent=no;
  by.onclick=()=>{o.remove();onYes()};bn.onclick=()=>o.remove();
  document.body.appendChild(o)}

// ---- セーブ：オート（階の移動ごと）と手動の2枠。進行データ(localStorage)と今の場面をまとめて保存する
const SAVE_AUTO='yokaiSaveAuto',SAVE_MAN='yokaiSaveManual',SAVE_HY='yokaiSaveHyaki',SAVEKEYS=['yokaiClear','yokaiHome','yokaiWhiteFox','yokaiPlayer','yokaiGold','yokaiOrbs'];
function saveInfo(slot){try{const d=JSON.parse(localStorage.getItem(slot));return d&&d.v===1?d:null}catch(e){return null}}
const hasSave=()=>!!(saveInfo(SAVE_AUTO)||saveInfo(SAVE_MAN));
function saveLabel(d){
  const t=new Date(d.t),pad=n=>String(n).padStart(2,'0');
  return `${d.where}　Lv${d.lv}　${t.getMonth()+1}/${t.getDate()} ${pad(t.getHours())}:${pad(t.getMinutes())}`}
function saveGame(slot){
  if(!S||S.over||S.shrine||!S.p)return false;
  const g={};SAVEKEYS.forEach(k=>{try{g[k]=localStorage.getItem(k)}catch(e){}});
  const d={v:1,t:Date.now(),g,lv:S.p.lv,pch:PCH,safe:SAFE_DUN};
  if(S.hyaki){d.hy=1;d.g={};d.orbs={};Object.keys(YORB).forEach(id=>{if(!YORB[id].reg)d.orbs[id]=YORB[id]})} // 百鬼夜行は本編の進行に触れない
  if(S.home){
    const rm=['town','ranch','safe'].includes(S.room)?S.room:'town';
    d.mode='home';d.room=rm;d.bag=S.p.bag.slice();
    d.where=({town:'町',ranch:'妖怪の牧場',safe:'休憩所'})[rm];
  }else{
    d.mode='dun';d.where=S.hyaki?`百鬼夜行　${S.floor}階`:`ステージ${S.dun}　${S.floor}階`;
    try{d.S=JSON.parse(JSON.stringify(S,(k,v)=>(k[0]==='_'||k==='walk'||k==='busy'||k==='bleedBy'||k==='src'||k==='gm'||k==='ask'||typeof v==='function')?undefined:v))}catch(e){return false}
  }
  try{localStorage.setItem(slot,JSON.stringify(d));return true}catch(e){return false}
}
function autoSave(){try{
  if(S&&S.hyaki){if(!S.over&&!S.home&&S.floor%5===0)saveGame(SAVE_HY);return} // 百鬼夜行：5階ごとに専用枠へ
  if(S&&!S.over&&!S.shrine&&S.p&&(!S.home||['town','ranch','safe'].includes(S.room)))saveGame(SAVE_AUTO)}catch(e){}}
function loadGame(slot){
  const d=saveInfo(slot);if(!d)return false;
  if(d.hy){Object.keys(YORB).forEach(id=>{if(!YORB[id].reg)delete YORB[id]});Object.assign(YORB,d.orbs||{});saveOrbs();Object.keys(YORB).forEach(regOrbItem);PCH=d.pch||[];RET=null;menuSel=false}
  else{
  try{SAVEKEYS.forEach(k=>{if(d.g[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,d.g[k])})}catch(e){}
  CLEAR=+localStorage.getItem('yokaiClear')||0;
  try{YORB=JSON.parse(localStorage.getItem('yokaiOrbs'))||{}}catch(e){YORB={}}
  Object.keys(YORB).forEach(regOrbItem);
  PCH=d.pch||[];SAFE_DUN=d.safe||0;RET=null;menuSel=false}
  if(d.mode==='home'){BAG=d.bag||[];goHome(BAG,d.room);BAG=[];show('game');return true}
  S=d.S;S.busy=false;S.ask=false;S.gm=null;S.logHide=false;S.logT=performance.now();S.walk=null;S._vk=null;
  PCH=PCH.length?PCH:[];
  document.getElementById('again').style.display='none';
  ['stairq','lvq'].forEach(id=>{const e=document.getElementById(id);if(e)e.hidden=true});
  show('game');render();say('セーブしたところから再開した。');render();return true}
function pickSave(){
  const a=saveInfo(SAVE_AUTO),m=saveInfo(SAVE_MAN);
  let o=document.getElementById('cfov');if(o)o.remove();
  o=document.createElement('div');o.id='cfov';o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px';
  o.innerHTML='<div class="sq-box" style="width:100%;max-width:340px"><div class="sq-t">どのセーブから始めますか？</div><div class="sq-b" style="flex-direction:column;gap:8px"></div></div>';
  const bx=o.querySelector('.sq-b');
  const add=(t,d,slot)=>{const b=document.createElement('button');b.type='button';b.style.cssText='width:100%;text-align:left;line-height:1.4';
    b.innerHTML=`<b>${t}</b><br><small>${d?saveLabel(d):'データなし'}</small>`;if(d)b.onclick=()=>{o.remove();loadGame(slot)};else{b.disabled=true;b.style.opacity='.5'}bx.appendChild(b)};
  add('オートセーブ',a,SAVE_AUTO);add('じぶんのセーブ',m,SAVE_MAN);
  const c=document.createElement('button');c.type='button';c.textContent='やめる';c.onclick=()=>o.remove();bx.appendChild(c);
  document.body.appendChild(o)}
function hasProgress(){return CLEAR>=1||Object.keys(YORB).length>0}
function storyMenu(){
  const canCont=CLEAR>=1||memSeen('yokaiPrologue')||hasSave();
  if(!canCont){newGame();return}
  let o=document.getElementById('cfov');if(o)o.remove();
  o=document.createElement('div');o.id='cfov';o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px';
  o.innerHTML='<div class="sq-box" style="width:100%;max-width:340px"><div class="sq-t">ストーリー</div><div class="sq-b" style="flex-direction:column;gap:8px"></div></div>';
  const bx=o.querySelector('.sq-b');
  const add=(t,f)=>{const b=document.createElement('button');b.type='button';b.style.cssText='width:100%';b.textContent=t;b.onclick=()=>{o.remove();f()};bx.appendChild(b)};
  add('つづきから',continueGame);add('はじめから',newGame);
  const c=document.createElement('button');c.type='button';c.textContent='やめる';c.onclick=()=>o.remove();bx.appendChild(c);
  document.body.appendChild(o)}
function startHyaki0(){menuSel=false;memSel=false;BAG=[];PCH=[];RET=null;start([],6);show('game')}
function startHyaki(){
  const d=saveInfo(SAVE_HY);if(!d){startHyaki0();return}
  let o=document.getElementById('cfov');if(o)o.remove();
  o=document.createElement('div');o.id='cfov';o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px';
  o.innerHTML='<div class="sq-box" style="width:100%;max-width:340px"><div class="sq-t">百鬼夜行ダンジョン</div><div class="sq-b" style="flex-direction:column;gap:8px"></div></div>';
  const bx=o.querySelector('.sq-b');
  const add=(h,sm,f)=>{const b=document.createElement('button');b.type='button';b.style.cssText='width:100%;text-align:left;line-height:1.4';b.innerHTML=`<b>${h}</b>${sm?'<br><small>'+sm+'</small>':''}`;b.onclick=()=>{o.remove();f()};bx.appendChild(b)};
  add('セーブから再開',saveLabel(d),()=>loadGame(SAVE_HY));
  add('はじめから','Lv1・1階から。セーブは新しく上書きされます',startHyaki0);
  const c=document.createElement('button');c.type='button';c.textContent='やめる';c.onclick=()=>o.remove();bx.appendChild(c);
  document.body.appendChild(o)}
function newGame(){
  const run=()=>{
    CLEAR=0;YORB={};BAG=[];PCH=[];RET=null;SAFE_DUN=0;
    try{['yokaiClear','yokaiRoster','yokaiHome','yokaiWhiteFox','yokaiPlayer','yokaiGold','yokaiOrbs'].forEach(k=>localStorage.removeItem(k))}catch(e){}
    try{[SAVE_AUTO,SAVE_MAN].forEach(k=>localStorage.removeItem(k))}catch(e){}
    startStage(1)};
  if(hasProgress())confirmBox('はじめから始めると、<br>ステージの進行・仲間・倉庫・<br>セーブデータがリセットされます。<br>（図鑑とギャラリーは残ります）','はじめから','やめる',run);else run()}
function continueGame(){
  if(hasSave()){pickSave();return}
  if(CLEAR>=1){RET=null;goHome(BAG,'town');show('game')}else startStage(1)}
function diveFirst(){
  const go=()=>{menuSel=true;memSel=false;renderMenu();const b1=document.querySelector('#menubox .mbtn.sel');if(b1)b1.click()};
  if(!introPlayed())playStory(go,'intro');else go()}
function renderMenu(){
  const box=document.getElementById('menubox');box.innerHTML='';
  if(memSel){
    MEMS.forEach(m=>{const ok=MEM_OPEN_ALL||memSeen(m.key),b=document.createElement('button');b.className='mbtn sel';b.innerHTML=`<span class="ic">${ok?'📖':'🔒'}</span>${ok?m.n:'？？？　未読'}`;if(ok)b.onclick=()=>playStory(null,m.k);else{b.disabled=true;b.style.opacity='.55'}box.appendChild(b)});
    const bk=document.createElement('button');bk.className='mbtn';bk.innerHTML='<span class="ic"></span>戻る';bk.onclick=()=>{memSel=false;renderMenu()};box.appendChild(bk);
    return;
  }
  if(menuSel){
    DUNGEONS.forEach(d=>{
      const ok=d.n===1||CLEAR>=d.n-1,b=document.createElement('button');b.className='mbtn sel'+(d.n===1?' primary':'');
      b.innerHTML=`<span class="ic">${ok?uic('dun',d.n===1?30:26):'🔒'}</span>ステージ${d.n}${ok?'':'　未解放'}`;
      if(ok)b.onclick=()=>startStage(d.n);else{b.disabled=true;b.style.opacity='.55'}
      box.appendChild(b);
    });
    const bk=document.createElement('button');bk.className='mbtn';bk.innerHTML='<span class="ic"></span>戻る';bk.onclick=()=>{menuSel=false;renderMenu()};box.appendChild(bk);
    return;
  }
  const canCont=CLEAR>=1||memSeen('yokaiPrologue')||hasSave();
  const list=[
    ['📖','ストーリー',storyMenu,true],
    ['<dun>','百鬼夜行ダンジョン',startHyaki],
    ['<dex>','妖怪図鑑',()=>{RET='menu';goHome(BAG,'dex');show('game')}],
    ['🖼️','ギャラリー',()=>{memSel=true;renderMenu()}],
    ['⚙️','設定',()=>{document.getElementById('setov').hidden=false;applySwap()}]
  ];
  list.forEach(([ic,t,f,pr])=>{const b=document.createElement('button');b.className='mbtn'+(pr?' primary':'');b.innerHTML=`<span class="ic">${ic[0]==='<'?uic(ic.slice(1,-1),ic==='<dun>'?28:24):ic}</span>${t}`;if(f)b.onclick=f;else{b.disabled=true;b.style.opacity='.55'}box.appendChild(b)});
}
let curView='menu',lastView='menu';
function show(v){
  setTimeout(syncScene,0);
  stopHold();
  const sub=['dex'];
  if(sub.includes(v)&&!sub.includes(curView))lastView=curView;
  curView=v;document.body.classList.toggle('vgame',v==='game');
  ['menu','game','dex'].forEach(k=>{document.getElementById('v-'+k).hidden=k!==v});
  if(v==='menu')renderMenu();
  if(v==='game'&&S)render();
  if(v==='dex')renderDex();
}
document.getElementById('gmbtn').onclick=()=>{if(!S||S.over||S.ask||curView!=='game'||S.gm==='trim')return;S.gm=S.gm?null:'main';S.selIdx=null;renderGMenu()};
let RICEARM=0,RICET=null;
const riceIdx=()=>{if(!S)return -1;const i=S.p.bag.indexOf('rice');return i>=0?i:S.p.bag.indexOf('riceL')};
document.addEventListener('pointerdown',e=>{if(RICEARM&&!(e.target.closest&&e.target.closest('#ricebtn'))){RICEARM=0;renderRice()}},true);
function orbLabel(k){const id=ITEMS[k].yg,o=YORB[id];if(!o)return ITEMS[k].n;const a=S&&S.allies&&S.allies.find(q=>q.oid===id);return `${ITEMS[k].n}　HP ${Math.floor(a?a.hp:o.hp)}/${orbMax(o.n)}${a?'　【召喚中】':''}`}
function orbCount(n){ // このダンジョンに存在する同名の妖怪玉の数（手持ち・巾着の中・床）
  const isN=k=>ITEMS[k]&&ITEMS[k].yg&&YORB[ITEMS[k].yg]&&YORB[ITEMS[k].yg].n===n;
  return S.p.bag.filter(isN).length+PCH.flat().filter(isN).length+(S.items||[]).filter(q=>isN(q.k)).length}
function orbLost(id){
  const k='yg'+id,o=YORB[id];if(!o)return;
  if(S&&S.allies)S.allies=S.allies.filter(a=>a.oid!==id);
  if(S&&S.p){const j=S.p.bag.indexOf(k);if(j>=0)S.p.bag.splice(j,1)}
  PCH.forEach(arr=>{const j=arr.indexOf(k);if(j>=0)arr.splice(j,1)});
  if(S&&S.shrine){o.hp=1;if(S.p)S.p.bag.push(k);saveOrbs();return}
  if(o.reg){o.hp=orbMax(o.n);sendToStorage(k);saveOrbs();say(`${o.n}の玉は倉庫に送られた。`)}
  else{delete YORB[id];saveOrbs();say(`${o.n}の玉は砕け散ってしまった…`)}
}
function useOrb(i){
  const p=S.p,k=p.bag[i],id=ITEMS[k].yg,o=YORB[id];if(!o)return;
  const out=S.allies.find(a=>a.oid===id);
  if(out){o.hp=Math.max(1,out.hp);S.allies=S.allies.filter(a=>a!==out);sfx('ui');say(`${o.n}を玉に戻した。`);saveOrbs();endTurn();return}
  if(S.home){say('ここでは呼び出せない。');render();return}
  if(S.allies.length>=3){say('フィールドに出せる妖怪は3体までだ。');render();return}
  const m=MON.find(q=>q.n===o.n),mx=orbMax(o.n);
  const a={id,oid:id,n:m.n,ch:m.ch,t:m.t,atk:orbAtk(o.n),max:mx,lv:p.lv,exp:0,hp:Math.max(1,Math.min(mx,Math.ceil(o.hp))),x:-9,y:-9,wf:!!o.wf};
  S.allies.push(a);placeOne(a);sfx('recruit');say(`${m.n}を呼び出した！`);
  endTurn()}
const ORB=['smoke','para','bomb'];
function renderThrow(){
  const b=document.getElementById('throwbtn');if(!b)return;
  if(S&&S.p&&S.p.thr&&!S.p.bag.includes(S.p.thr))S.p.thr=null;
  const k=S&&S.p?S.p.thr:null,n=k?S.p.bag.filter(q=>q===k).length:0;
  b.disabled=!k||!S||S.over||!!S.gm||!!S.home;
  document.getElementById('throwic').innerHTML=k&&UI_ICO['i_'+k]?uic('i_'+k,24):'投';
  document.getElementById('throwtx').textContent=k?`${ITEMS[k].n} ×${n}`:'未装備'}
function toggleThr(i){
  const p=S.p,k=p.bag[i];S.selIdx=null;if(!k||!ITEMS[k].orb)return;
  if(p.thr===k){p.thr=null;say(`${ITEMS[k].n}を外した。`)}else{p.thr=k;say(`${ITEMS[k].n}を装備した。投げるボタンで向いている方向に投げられる。`)}
  sfx('equip');render()}
function warpSpot(){
  const c=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(S.m[y][x]&&!occ(x,y))c.push({x,y});
  return c.length?c[rnd(0,c.length-1)]:null}
function warpTo(e,fx){const t=warpSpot();if(!t)return false;addFx(e.x,e.y,'warp');e.x=t.x;e.y=t.y;addFx(e.x,e.y,'warp');if(e.acc!==undefined)e.acc=0;return true}
function placeItem(x,y,k){
  const ok=(a,b)=>S.m[b]&&S.m[b][a]&&!S.items.some(q=>q.x===a&&q.y===b)&&!(S.traps||[]).some(q=>q.x===a&&q.y===b)&&!(S.stairs&&S.stairs.x===a&&S.stairs.y===b);
  for(let r=0;r<=2;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
    if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
    if(ok(x+dx,y+dy)){S.items.push({x:x+dx,y:y+dy,k});return true}
  }
  return false}
function throwOrb(){throwItem(S&&S.p?S.p.thr:null)}
function throwItem(k){
  if(ITEMS[k]&&ITEMS[k].yg)return;
  if(!S||S.over||S.busy||S.ask||S.gm||S.home||curView!=='game')return;
  if(performance.now()<(S._lockUntil||0))return;
  const p=S.p;if(!k||k==='pouch'||!p.bag.includes(k))return;
  if(p.seal){say('道具が封印されていて投げられない！解呪の巻物が必要だ。');render();return}
  if(immobile())return;
  const dv=p.fv||{r:[1,0],l:[-1,0],u:[0,-1],d:[0,1]}[p.dir||'d'];
  let last={x:p.x,y:p.y},hit=null;const missed=[];
  for(let i=1;i<=10;i++){
    const nx=p.x+dv[0]*i,ny=p.y+dv[1]*i;
    if(!S.m[ny]||!S.m[ny][nx]||S.walls.some(w=>w.x===nx&&w.y===ny))break;
    last={x:nx,y:ny};
    const t=S.mon.find(q=>q.x===nx&&q.y===ny)||S.allies.find(q=>q.x===nx&&q.y===ny);
    if(t){if(Math.random()<0.75&&!dodge()){hit=t;break}else missed.push(t)}
  }
  p.bag.splice(p.bag.indexOf(k),1);if(p.eq&&!p.bag.includes(k))p.eq[k]=false;
  const dist=Math.max(Math.abs(last.x-p.x),Math.abs(last.y-p.y)),ms=Math.max(140,dist*55);
  const col={smoke:'#c9d3e6',para:'#ffe14d',bomb:'#ff7a45'}[k]||'#f2e6c2';
  addFx(p.x,p.y,'thr',0,{x2:last.x,y2:last.y,dur:ms,ch:ITEMS[k].ch,col,ic:'i_'+k});
  sfx('ui');say(`${ITEMS[k].n}を投げた！`);
  S.busy=true;render();
  const SS=S;
  setTimeout(()=>{
    SS.busy=false;if(S!==SS||SS.over)return;
    const nm=t=>t.dn||t.n;
    missed.forEach(t=>say(`${nm(t)}には当たらなかった。`));
    let used=false;
    if(k==='smoke'){
      if(hit){sfx('warp');warpTo(hit);say(`煙玉が${nm(hit)}に当たった！${nm(hit)}はどこかへ消えた。`)}
      else say('煙玉は地面に落ちて、煙が散った。');used=true
    }else if(k==='para'){
      if(hit){hit.para=rnd(3,10);sfx('equip');addFx(hit.x,hit.y,'warp');say(`麻痺玉が${nm(hit)}に当たった！${nm(hit)}は痺れて動けない。`)}
      else say('麻痺玉は地面に落ちて、はじけた。');used=true
    }else if(k==='bomb'){
      const cx=last.x,cy=last.y,big=15+3*p.lv,small=10+2*p.lv;
      sfx('fire');addFx(cx,cy,'fire');
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(S.m[cy+dy]&&S.m[cy+dy][cx+dx])addFx(cx+dx,cy+dy,'flame',120);
      say(hit?`爆裂玉が${nm(hit)}に当たって爆発した！`:'爆裂玉が爆発した！');
      for(const o of [...S.mon]){const d=Math.max(Math.abs(o.x-cx),Math.abs(o.y-cy));if(d>1)continue;const v=d===0?big:small;o.hp-=v;dmg(o,v,'d',150);if(o.hp<=0)kill(o)}
      for(const a of [...S.allies]){const d=Math.max(Math.abs(a.x-cx),Math.abs(a.y-cy));if(d>1)continue;const v=d===0?big:small;a.hp-=v;dmg(a,v,'d',150);if(a.hp<=0)allyDie(a)}
      used=true
    }else if(hit){
      const isAlly=S.allies.includes(hit);
      if(k==='herb'&&isAlly){const b0=hit.hp;hit.hp=Math.min(hit.max,hit.hp+25);dmg(hit,Math.max(1,hit.hp-b0),'h');sfx('heal');say(`薬草が${nm(hit)}に当たった！${nm(hit)}のHPが回復した。`);used=true}
      else if(k==='fire'){const v=8+2*p.lv;sfx('fire');addFx(hit.x,hit.y,'flame',100);hit.hp-=v;dmg(hit,v,'d',120);say(`火炎の巻物が${nm(hit)}に当たって燃え上がった！`);used=true;if(hit.hp<=0){isAlly?allyDie(hit):kill(hit)}}
      else{hit.hp-=1;dmg(hit,1,'d');sfx('hit');say(`${ITEMS[k].n}が${nm(hit)}に当たった。`);if(hit.hp<=0){isAlly?allyDie(hit):kill(hit)}}
    }
    if(!used){const lost=!placeItem(last.x,last.y,k);if(!hit)say(lost?`${ITEMS[k].n}はどこかへ消えた。`:`${ITEMS[k].n}は地面に落ちた。`)}
    endTurn()
  },ms)}
document.getElementById('throwbtn').onclick=throwOrb;
function renderRice(){renderThrow();
  const b=document.getElementById('ricebtn');if(!b)return;
  const i=S&&!S.over?riceIdx():-1,n=i<0?0:S.p.bag.filter(k=>k==='rice'||k==='riceL').length;
  b.disabled=i<0||!!S.gm;if(i<0||S.gm)RICEARM=0;
  b.classList.toggle('arm',!!RICEARM);
  const rk=i>=0?S.p.bag[i]:'rice';document.getElementById('riceic').innerHTML=UI_ICO['i_'+rk]?uic('i_'+rk,24):'飯';
  document.getElementById('ricetx').textContent=RICEARM?'もう一度で食べる':`おにぎり ×${n}`}
document.getElementById('ricebtn').onclick=()=>{
  if(!S||S.over||S.busy||S.ask||S.gm||curView!=='game')return;
  const i=riceIdx();if(i<0)return;
  if(!RICEARM){RICEARM=1;sfx('ui');renderRice();return}
  RICEARM=0;clearTimeout(RICET);useItem(i)};
const BASEBAG=15;
function startTrim(cb){S.trimCb=cb;S.gm='trim';S.selIdx=null;say(`持ち物がいっぱいだ。${BASEBAG}個になるまで整理しよう。`);renderGMenu();render()}
function underFoot(){return S&&S.items.find(q=>q.x===S.p.x&&q.y===S.p.y)}
function renderGMenu(){
  const el=document.getElementById('gmenu');
  if(!S||S.over||curView!=='game')if(S)S.gm=null;
  el.hidden=!S||!S.gm;if(el.hidden)return;
  const p=S.p;el.innerHTML='';
  const hd=(t,back)=>{const d=document.createElement('div');d.className='gt';d.innerHTML=`<span>${t}</span>`;const b=document.createElement('button');b.className='gx';b.textContent=back?'← もどる':'閉じる';b.onclick=()=>{S.gm=back?'main':null;S.selIdx=null;renderGMenu();if(!back)render()};d.appendChild(b);el.appendChild(d)};
  const row=(ic,t,sm,f,cls)=>{const b=document.createElement('button');b.className='gb'+(cls?' '+cls:'');b.innerHTML=`<span style="width:24px;display:inline-flex;justify-content:center">${ic}</span>${t}<small>${sm||''}</small>`;b.onclick=f;el.appendChild(b)};
  if(S.gm==='main'){
    hd('メニュー');
    row(uic('bag',22),'持ち物',`${bagUsed(p.bag)}/${bagMax()}`,()=>{S.gm='bag';renderGMenu()});
    if(!S.home)row(uic('pt',22),'仲間',`${S.allies.length}/3`,()=>{S.gm='ally';renderGMenu()});
    if(S.hyaki)row('💾','セーブ','（5階ごとに自動）',()=>{S.gm=null;renderGMenu();say('百鬼夜行は、5階ごとに自動でセーブされる。');render()});
    else{const ok=!S.shrine;
     row('💾','セーブ',ok?'':'（祠では不可）',()=>{if(!ok){say('祠では、セーブできない。');S.gm=null;renderGMenu();render();return}const r=saveGame(SAVE_MAN);S.gm=null;sfx('ui');say(r?'セーブした。':'セーブに失敗した。');renderGMenu();render()});
     row('🚪','セーブして終了','',()=>{if(!ok){say('祠では、セーブできない。');S.gm=null;renderGMenu();render();return}const r=saveGame(SAVE_MAN);if(!r){say('セーブに失敗した。');S.gm=null;renderGMenu();render();return}S.gm=null;renderGMenu();stopHold();show('menu')})}
    row('⚙️','設定','',()=>{S.gm=null;renderGMenu();const ov=document.getElementById('setov');ov.hidden=false;applySwap()});
    const u=underFoot();if(u)row('⬇️','あしもと',ITEMS[u.k].n,()=>{S.gm='foot';renderGMenu()});
  }else if(S.gm==='bag'){
    hd(`持ち物 ${bagUsed(p.bag)}/${bagMax()}`,1);
    if(p.bag.length>1){const sb=document.createElement('button');sb.className='gx';sb.textContent='整頓';sb.onclick=()=>{
      const ord=['rice','riceL','herb','fire','smoke','para','bomb','staff','ring','charm','pouch'],w=k=>ITEMS[k].yg?-1:(ord.indexOf(k)<0?99:ord.indexOf(k));
      const seq=p.bag.map((k,i)=>({k,i}));seq.sort((x,y)=>(w(x.k)-w(y.k))||(ITEMS[x.k].yg?(ITEMS[x.k].n<ITEMS[y.k].n?-1:ITEMS[x.k].n>ITEMS[y.k].n?1:0):0)||x.i-y.i);
      p.bag=seq.map(q=>q.k);S.selIdx=null;sfx('ui');say('持ち物を整頓した。');renderGMenu()};const gt=el.querySelector('.gt'),gx=gt.querySelector('.gx'),wr=document.createElement('div');wr.style.cssText='display:flex;gap:6px';gt.insertBefore(wr,gx);wr.append(sb,gx)}
    const g=document.createElement('div');g.className='itl';
    const slots=[],seenO={};
    p.bag.forEach((k,i)=>{if(ITEMS[k].orb){if(seenO[k]!==undefined){slots[seenO[k]].n++;return}seenO[k]=slots.length}slots.push({k,i,n:1})});
    const PER=7,NP=Math.max(1,Math.ceil(slots.length/PER));S.bagPage=Math.min(Math.max(0,S.bagPage||0),NP-1);
    slots.slice(S.bagPage*PER,S.bagPage*PER+PER).forEach(sl=>{
      const k=sl.k,i=sl.i,b=document.createElement('button');
      const on=(ITEMS[k].yg&&S.allies.some(q=>q.oid===ITEMS[k].yg))||(ITEMS[k].eq&&eqOn(k))||(ITEMS[k].orb&&p.thr===k);
      b.className='itr'+(S.selIdx===i?' sel':'')+(on?' on':'');
      let t=ITEMS[k].yg?orbLabel(k):ITEMS[k].n;
      if(k==='pouch')t+=`　${(pcs()[pouchNth(i)]||[]).length}/3`;
      if(ITEMS[k].orb)t+=`　×${sl.n}`;
      if((ITEMS[k].eq&&eqOn(k))||(ITEMS[k].orb&&p.thr===k))t+='　【装備中】';
      b.textContent=t;
      b.onclick=()=>{S.selIdx=S.selIdx===i?null:i;renderGMenu()};
      g.appendChild(b)});
    if(!slots.length){const e=document.createElement('div');e.className='itr empty';e.textContent='（なにも持っていない）';g.appendChild(e)}
    el.appendChild(g);
    if(NP>1){const pg=document.createElement('div');pg.className='pg';
      const pv=document.createElement('button');pv.textContent='◀ 前';pv.disabled=S.bagPage<=0;pv.onclick=()=>{S.bagPage--;S.selIdx=null;renderGMenu()};
      const nx=document.createElement('button');nx.textContent='次 ▶';nx.disabled=S.bagPage>=NP-1;nx.onclick=()=>{S.bagPage++;S.selIdx=null;renderGMenu()};
      const lb=document.createElement('span');lb.textContent=`${S.bagPage+1} / ${NP}`;pg.append(pv,lb,nx);el.appendChild(pg)}
    if(S.selIdx!=null&&p.bag[S.selIdx]){
      const i=S.selIdx,kk=p.bag[i],pop=document.createElement('div');pop.className='itpop';const ia=document.createElement('div');ia.className='pc';pop.appendChild(ia);pop.onclick=e=>{if(e.target===pop){S.selIdx=null;renderGMenu()}};
      {const t=document.createElement('div');t.className='pt';t.textContent=ITEMS[kk].yg?orbLabel(kk):ITEMS[kk].n;if(UI_ICO['i_'+kk]){const im=document.createElement('div');im.style.cssText='text-align:center;line-height:0;margin-bottom:3px';im.innerHTML=uic('i_'+kk,34);ia.appendChild(im)}ia.appendChild(t)}
      const mk=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{S.gm=null;renderGMenu();f()};ia.appendChild(b)};
      const keep=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;ia.appendChild(b)};

      if(ITEMS[kk].yg){const out=S.allies.some(q=>q.oid===ITEMS[kk].yg);if(!S.home||out)mk(out?'玉に戻す':'呼び出す',()=>useItem(i));keep('特徴',()=>{const o=YORB[ITEMS[kk].yg];if(o)showTrait(o.n,{n:o.n,lv:S.p.lv,atk:orbAtk(o.n),max:orbMax(o.n),wf:o.wf})})}
      else if(kk==='pouch'){}else if(ITEMS[kk].orb){if(kk==='smoke')mk('使う',()=>useItem(i));mk(p.thr===kk?'装備を外す':'装備する',()=>toggleThr(i))}
      else if(ITEMS[kk].eq)mk(eqOn(kk)?'装備を外す':'装備する',()=>toggleEquip(i));else mk('使う',()=>useItem(i));
      if(kk!=='pouch'&&!ITEMS[kk].yg&&!S.home)mk('投げる',()=>throwItem(kk));
      mk('置く',()=>dropItem(i));
      {const u=underFoot();if(u&&!u.inf&&kk!==u.k)mk(`足元の${ITEMS[u.k].n}と交換`,()=>swapFoot(i))}
      if(kk==='pouch')keep('中を見る・入れる',()=>{S.pv=pouchNth(i);S.gm='pouch';S.selIdx=null;renderGMenu()});
      {const c=document.createElement('button');c.className='cl';c.textContent='閉じる';c.onclick=()=>{S.selIdx=null;renderGMenu()};ia.appendChild(c)}
      el.appendChild(pop);
    }
  }else if(S.gm==='pouch'){
    const PL=pcs()[S.pv]||(S.gm='bag',[]);
    hd(`巾着 ${PL.length}/3`,1);el.querySelector('.gx').onclick=()=>{S.gm='bag';S.selIdx=null;renderGMenu()};
    const g=document.createElement('div');g.className='itl';
    for(let i=0;i<3;i++){
      const k=PL[i],b=document.createElement('button');b.className='itr'+(k?'':' empty')+(k&&S.selIdx===i?' sel':'');
      if(k){b.textContent=ITEMS[k].yg?orbLabel(k):ITEMS[k].n;b.onclick=()=>{S.selIdx=S.selIdx===i?null:i;renderGMenu()}}else{b.textContent='（空き）';b.disabled=true}
      g.appendChild(b);
    }
    el.appendChild(g);
    if(S.selIdx!=null&&PL[S.selIdx]){
      const i=S.selIdx,k=PL[i],ia=document.createElement('div');ia.className='ga';ia.append(ITEMS[k].n+'：');
      const b=document.createElement('button');b.textContent='取り出す';b.onclick=()=>{
        if(!canAdd(k)){say('持ち物がいっぱいだ。');renderGMenu();render();return}
        PL.splice(i,1);p.bag.push(k);S.selIdx=null;sfx('ui');say(`${ITEMS[k].n}を巾着から出した。`);renderGMenu();render()};
      ia.appendChild(b);el.appendChild(ia)}
    {const cand=[];p.bag.forEach((k,i)=>{if(k!=='pouch'&&!ITEMS[k].yg)cand.push(i)});
     const t=document.createElement('div');t.style.cssText='font-size:12px;opacity:.85;margin-top:6px';t.textContent=PL.length>=3?'この巾着はいっぱいです':'入れるアイテムを選ぶ（タップで入れる）';el.appendChild(t);
     const g2=document.createElement('div');g2.className='itl';
     if(!cand.length){const e=document.createElement('div');e.style.cssText='font-size:12px;opacity:.6;padding:4px';e.textContent='入れられるアイテムがありません';g2.appendChild(e)}
     cand.forEach(i=>{const k=p.bag[i],b2=document.createElement('button');b2.className='itr';b2.textContent=ITEMS[k].n;b2.disabled=PL.length>=3;
       b2.onclick=()=>{if(PL.length>=3||p.bag[i]!==k)return;p.bag.splice(i,1);if(p.eq&&!p.bag.includes(k))p.eq[k]=false;PL.push(k);S.selIdx=null;sfx('ui');say(`${ITEMS[k].n}を巾着に入れた。`);renderGMenu();render()};
       g2.appendChild(b2)});
     el.appendChild(g2)}
  }else if(S.gm==='trim'){
    const over=bagUsed(p.bag)-BASEBAG;
    const d=document.createElement('div');d.className='gt';d.innerHTML=`<span>持ち物を整理（あと${over}個捨てる）</span>`;el.appendChild(d);
    const t=document.createElement('div');t.style.cssText='font-size:12px;opacity:.8';t.textContent=`脱出すると持ち物は${BASEBAG}個までになります。捨てるものを選んでください。`;el.appendChild(t);
    const g=document.createElement('div');g.className='itl';
    p.bag.forEach((k,i)=>{const b=document.createElement('button');b.className='itr'+(S.selIdx===i?' sel':'');
      b.textContent=ITEMS[k].yg?orbLabel(k):ITEMS[k].n;
      b.onclick=()=>{S.selIdx=S.selIdx===i?null:i;renderGMenu()};g.appendChild(b)});
    el.appendChild(g);
    if(S.selIdx!=null&&p.bag[S.selIdx]){
      const i=S.selIdx,k=p.bag[i],ia=document.createElement('div');ia.className='ga';ia.append(ITEMS[k].n+'：');
      const b=document.createElement('button');b.textContent='捨てる';b.onclick=()=>{
        if(pouchLocked(k,i)){renderGMenu();render();return}
        if(ITEMS[k].yg)orbLost(ITEMS[k].yg);else{p.bag.splice(i,1);if(p.eq&&!p.bag.includes(k))p.eq[k]=false;say(`${ITEMS[k].n}を捨てた。`)}S.selIdx=null;sfx('ui');
        if(bagUsed(p.bag)<=BASEBAG){S.gm=null;const f=S.trimCb;S.trimCb=null;renderGMenu();render();if(f)f()}else{renderGMenu();render()}};
      ia.appendChild(b);el.appendChild(ia)}
  }else if(S.gm==='ally'){
    hd('仲間',1);
    const list=S.allies,grid=document.createElement('div');grid.className='allygrid';
    for(let i=0;i<3;i++){
      const a=list[i],d=document.createElement('div');
      if(a){const hp=a.hp,r=hp/a.max;d.className='slot2 ally '+(hp>=a.max?'hp-full':r<=0.34?'hp-low':'hp-mid');d.innerHTML=`${ico(skey(a),a.ch,38)}<small>${dn(a)}</small>`;d.setAttribute('aria-label',`${dn(a)} HP ${hp}/${a.max}`);d.style.cursor='pointer';d.onclick=()=>showTrait(a.n,a)}
      else d.className='slot2 empty';
      grid.appendChild(d);
    }
    el.appendChild(grid);
  }else if(S.gm==='foot'){
    hd('あしもと',1);
    const u=underFoot();
    if(!u){S.gm='main';renderGMenu();return}
    row(UI_ICO['i_'+u.k]?uic('i_'+u.k,28):`<b>${ITEMS[u.k].ch}</b>`,ITEMS[u.k].n,'',()=>{
      if(!canAdd(u.k)){say('持ち物がいっぱいだ。');S.gm=null;renderGMenu();render();return}
      const it=u.inf?u:S.items.splice(S.items.indexOf(u),1)[0];p.bag.push(it.k);if(ITEMS[it.k].yg&&YORB[ITEMS[it.k].yg])(S.pending=S.pending||[]).push(YORB[ITEMS[it.k].yg].n);sfx('pick');say(`${ITEMS[it.k].n}を拾った。`);S.gm=null;renderGMenu();endTurn()});
    if(['herb','rice','riceL','fire'].includes(u.k)){
      const ub=document.createElement('button');ub.className='gb';ub.textContent='その場で使う';ub.style.cssText='margin-top:8px;width:100%';
      ub.onclick=()=>{
        if(S.over||S.busy||S.ask)return;
        const it=u.inf?u:S.items.splice(S.items.indexOf(u),1)[0];
        p.bag.push(it.k);S.gm=null;renderGMenu();useItem(p.bag.length-1)};
      el.appendChild(ub)}
    const t=document.createElement('div');t.style.cssText='font-size:12px;opacity:.75;margin-top:6px';t.textContent=['herb','rice','riceL','fire'].includes(u.k)?'タップで拾う／「その場で使う」で拾わずに使える':'タップで拾う（持ち物がいっぱいだと拾えない）';el.appendChild(t);
  }
}
function showCutin(lv){
  const c=document.getElementById('cutin');if(!c)return;
  document.getElementById('ciimg').src=HERO_IMG.d;document.getElementById('cilv').textContent='Lv '+lv;
  c.hidden=false;c.classList.remove('go');void c.offsetWidth;c.classList.add('go');
  clearTimeout(showCutin._t);showCutin._t=setTimeout(()=>{c.hidden=true;c.classList.remove('go')},1800)}
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show(lastView));

let BAG=[];let PCH=[]; // PCH：巾着ごとの中身（持ち物の中の巾着を、先頭から数えた順に対応）
const STACK=3; // 玉系は1枠に最大3個まで
function bagUsed(bag){const c={};let n=0;for(const k of bag){if(ITEMS[k]&&ITEMS[k].orb)c[k]=(c[k]||0)+1;else n++}for(const k in c)n+=Math.ceil(c[k]/STACK);return n}
const canAdd=k=>bagUsed([...S.p.bag,k])<=bagMax();
const pouchN=()=>S&&S.p?S.p.bag.filter(k=>k==='pouch').length:0;
function pcs(){const n=pouchN();while(PCH.length<n)PCH.push([]);while(PCH.length>n){const e=PCH.findIndex(a=>!a.length);if(e>=0)PCH.splice(e,1);else PCH.pop()}return PCH}
const pouchNth=i=>S.p.bag.slice(0,i).filter(k=>k==='pouch').length;
function pouchLocked(k,i){if(k!=='pouch')return false;const a=pcs()[pouchNth(i)];if(a&&a.length){say('巾着の中身を出してから手放そう。');return true}return false}
const isTown=()=>!!(S&&S.home&&(S.room==='town'||S.room==='ranch'));
const ROOMS={
  town:{name:'妖怪の町',x1:8,x2:32,y1:3,y2:27,spawn:[14,12],door:[22,27],tip:'建物の入口のマスに乗ると中に入れる。西と北の赤い門でダンジョンへ。南の「出」で牧場へ。'},
  ranch:{name:'妖怪の牧場',x1:12,x2:28,y1:7,y2:21,spawn:[20,9],door:[20,21],tip:'掲示板で預けた妖怪たちがのんびり暮らしている。エリアごとに地面の雰囲気がちがう。北の戸で町へ戻れる。'},
  storage:{name:'倉庫部屋',x1:15,x2:23,y1:12,y2:17,spawn:[19,16],door:[19,17],tip:'アイテムを預けたり取り出したりできる。「出」の扉で町へ戻る。'},
  safe:{name:'休憩所',x1:18,x2:22,y1:4,y2:27,spawn:[20,26],door:[20,27],tip:'右の箱で持ち物整理。奥の光に進むと次のステージへ。'},
  dex:{name:'図鑑部屋',x1:12,x2:26,y1:10,y2:17,spawn:[19,16],door:[19,17],tip:'仲間にした妖怪の像が並ぶ。像に触れると詳細が見られる。「出」で町へ戻る。'}
};
const STATUE_SLOTS=[[13,11],[15,11],[17,11],[19,11],[21,11],[23,11],[25,11],[15,14],[17,14],[19,14],[21,14],[23,14]];
// 牧場：9エリア（3×3）。登録した妖怪玉の数に応じて解放。解放1エリアにつき3体まで預けられる
const RAN_COLS=[[12,16],[18,22],[24,28]],RAN_ROWS=[[8,11],[13,15],[17,20]],RAN_SEPX=[17,23],RAN_SEPY=[12,16];
const RAN_ORDER=[[1,0],[1,1],[0,1],[2,1],[1,2],[0,0],[2,0],[0,2],[2,2]],RAN_NEED=[0,1,3,5,7,10,13,17,22];
const ranchAreaOf=(x,y)=>{const c=x<=17?0:x<=22?1:2,r=y<=12?0:y<=16?1:2;return RAN_ORDER.findIndex(q=>q[0]===c&&q[1]===r)};
// エリアごとの地面：[名前, 色(R,G,B,濃さ)]。エリアの中心からの距離で色をなめらかに混ぜる（境目なし）
const regCount=()=>Object.keys(YORB).filter(id=>YORB[id].reg).length;
function ranchOpen(){return 9}
const ranchCap=()=>3*ranchOpen();
const ranchResidents=()=>Object.keys(YORB).filter(id=>YORB[id].rn&&YORB[id].reg&&MON.some(q=>q.n===YORB[id].n));
function buildRanchNpcs(){
  const R=ROOMS.ranch,m=S.m,out=[];
  const blocked=(x,y)=>!m[y][x]||(x===R.spawn[0]&&y<=R.y1+1)||(x===R.door[0]&&y>=R.y2-1)||(x===R.spawn[0]&&y===R.spawn[1])||(S.objs||[]).some(o=>o.x===x&&o.y===y);
  ranchResidents().forEach(id=>{const o=YORB[id],b=MON.find(q=>q.n===o.n);let x,y,t=0;do{x=rnd(R.x1,R.x2);y=rnd(R.y1,R.y2);t++}while((blocked(x,y)||out.some(q=>q.x===x&&q.y===y))&&t<300);
    if(t<300)out.push({id,n:b.n,ch:b.ch,t:b.t,wf:!!o.wf,x,y,dir:['d','l','r','u'][rnd(0,3)],flip:false})});
  return out}
function boardOpen(){
  let o=document.getElementById('boardov');if(o)o.remove();
  const sel={r:null,b:null,s:null};
  o=document.createElement('div');o.id='boardov';document.body.appendChild(o);
  const home=()=>loadHome();
  const draw=()=>{
    const res=ranchResidents(),cap=ranchCap(),open=ranchOpen(),n=regCount();
    const nxt=open<9?`次のエリア解放：登録あと${RAN_NEED[open]-n}体`:'全エリア解放済み';
    const bag=S.p.bag.map((k,i)=>({k,i})).filter(q=>ITEMS[q.k]&&ITEMS[q.k].yg);
    const hm=home(),sto=hm.map((q,i)=>({k:q.k,i})).filter(q=>ITEMS[q.k]&&ITEMS[q.k].yg);
    if(sel.r&&!res.includes(sel.r))sel.r=null;if(sel.b!=null&&!bag.some(q=>q.i===sel.b))sel.b=null;if(sel.s!=null&&!sto.some(q=>q.i===sel.s))sel.s=null;
    const srcSel=sel.b!=null||sel.s!=null;
    let h=`<div class="bb"><div class="bt">牧場の掲示板</div><div class="bi">預かり ${res.length}/${cap}体（登録 ${n}体）</div>`;
    h+=`<div class="bh">牧場にいる妖怪</div>`;
    if(!res.length)h+='<div class="em">まだ誰もいません</div>';
    res.forEach(id=>{h+=`<button type="button" data-r="${id}" class="${sel.r===id?'on':''}">${orbLabel('yg'+id)}</button>`});
    h+=`<div class="bh">持ち物の妖怪玉</div>`;
    if(!bag.length)h+='<div class="em">持っていません</div>';
    bag.forEach(q=>{h+=`<button type="button" data-b="${q.i}" class="${sel.b===q.i?'on':''}">${orbLabel(q.k)}</button>`});
    h+=`<div class="bh">倉庫の妖怪玉</div>`;
    if(!sto.length)h+='<div class="em">ありません</div>';
    sto.forEach(q=>{h+=`<button type="button" data-s="${q.i}" class="${sel.s===q.i?'on':''}">${orbLabel(q.k)}</button>`});
    const canDep=srcSel&&!sel.r&&res.length<cap,canWd=!!sel.r&&!srcSel,canSw=!!sel.r&&srcSel;
    h+=`<div class="ba"><button type="button" id="bdDep" ${canDep?'':'disabled'}>預ける</button><button type="button" id="bdWd" ${canWd?'':'disabled'}>受け取る</button><button type="button" id="bdSw" ${canSw?'':'disabled'}>入れ替える</button></div>`;
    h+=`<div class="ba"><button type="button" id="bdX">閉じる</button></div></div>`;
    o.innerHTML=h;
    o.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{sel.r=sel.r===b.dataset.r?null:b.dataset.r;draw()});
    o.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const v=+b.dataset.b;sel.b=sel.b===v?null:v;sel.s=null;draw()});
    o.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const v=+b.dataset.s;sel.s=sel.s===v?null:v;sel.b=null;draw()});
    const done=msg=>{saveOrbs();S.npcs=buildRanchNpcs();sel.r=null;sel.b=null;sel.s=null;sfx('pick');say(msg);draw();render()};
    const srcKey=()=>sel.b!=null?S.p.bag[sel.b]:hm[sel.s].k;
    o.querySelector('#bdDep').onclick=()=>{if(!canDep)return;const k=srcKey(),id=ITEMS[k].yg;
      if(sel.b!=null)S.p.bag.splice(sel.b,1);else{hm.splice(sel.s,1);try{localStorage.setItem('yokaiHome',JSON.stringify(hm))}catch(e){}}
      YORB[id].rn=true;done(`${YORB[id].n}を牧場に預けた。`)};
    o.querySelector('#bdWd').onclick=()=>{if(!canWd)return;const id=sel.r,k='yg'+id;delete YORB[id].rn;YORB[id].hp=orbMax(YORB[id].n);
      if(canAdd(k)){S.p.bag.push(k);done(`${YORB[id].n}の妖怪玉を受け取った。牧場で元気になった。`)}else{sendToStorage(k);done(`持ち物がいっぱいなので、${YORB[id].n}の妖怪玉は倉庫に送った。`)}};
    o.querySelector('#bdSw').onclick=()=>{if(!canSw)return;const rid=sel.r,k=srcKey(),sid=ITEMS[k].yg;
      if(sel.b!=null)S.p.bag[sel.b]='yg'+rid;else{hm[sel.s].k='yg'+rid;try{localStorage.setItem('yokaiHome',JSON.stringify(hm))}catch(e){}}
      delete YORB[rid].rn;YORB[rid].hp=orbMax(YORB[rid].n);YORB[sid].rn=true;done(`${YORB[sid].n}と${YORB[rid].n}を入れ替えた。`)};
    o.querySelector('#bdX').onclick=()=>{o.remove();render()};
  };
  o.onclick=e=>{if(e.target===o){o.remove();render()}};
  draw()}
function roomMap(R){
  const m=Array.from({length:H},()=>Array(W).fill(0));
  for(let y=R.y1;y<=R.y2;y++)for(let x=R.x1;x<=R.x2;x++)m[y][x]=1;
  return m;
}
function roomObjs(room){
  if(room==='dex'){const L=MON.map((m,i)=>{
    const [x,y]=STATUE_SLOTS[i],got=DEX_OPEN_ALL||!!DEX.ally[m.n];
    return {x,y,ch:got?m.ch:'台',col:got?'--ally':'--floor',dim:!got,kind:got?'statue':'pedestal',m:got?m:null};
  });
  const wg=DEX_OPEN_ALL||whiteFoxGot(),km=MON.find(q=>q.n==='九尾の狐');
  L.push({x:25,y:14,ch:wg?'狐':'台',col:wg?'--ally':'--floor',dim:!wg,kind:wg?'statue':'pedestal',m:wg?{...km,sk:'白狐',wf:true}:null});
  return L}
  if(room==='safe'){const nx=SAFE_DUN+1;return [{x:22,y:23,ch:'箱',col:'--stair',kind:'chest'},{x:20,y:4,ch:'光',col:'--stair',kind:'next',n:nx}]}
  if(room==='storage'&&CLEAR>=5){const R=ROOMS.storage;return [{x:R.x1,y:R.y1,ch:'祠',col:'--stair',kind:'boss'}]}
  return [];
}
const stashCount=()=>{try{const r=localStorage.getItem('yokaiHome');return r?JSON.parse(r).length:3}catch(e){return 0}};
function saveHome(){if(S.room!=='storage')return;try{localStorage.setItem('yokaiHome',JSON.stringify(S.items.filter(q=>!q.inf)))}catch(e){}}
function interact(ob){
  if(ob.kind==='gate'){sfx('stairs');BAG=S.p.bag.slice();
    if(CLEAR>=1){menuSel=true;memSel=false;renderMenu()}
    if(CLEAR<1){diveFirst();return}
    show('menu');return}
  if(ob.kind==='door'){
    if(ob.to==='home'){sfx('ui');say('自宅だ。今は誰もいない。妖怪玉は倉庫に預けてある。');render();return}
    if(ob.to==='shop'){sfx('stairs');shopOpen();return}
    if(ob.to==='shrine'){if(CLEAR>=5)askBoss();else{say('祠の扉は固く閉ざされている。ステージ5をクリアすると開く。');sfx('ui');render()}return}
    if(FADING)return;sfx('stairs');fadeOut(()=>{RET=null;goHome(S.p.bag.slice(),ob.to,S.room)});return}
  if(ob.kind==='board'){sfx('ui');boardOpen();return}
  if(ob.kind==='npc'){sfx('ui');say(`${ob.n}：${ob.text[rnd(0,ob.text.length-1)]}`);render();return}
  if(ob.kind==='chest'){if(FADING)return;sfx('stairs');fadeOut(()=>{RET='safe';goHome(S.p.bag.slice(),'storage')});return}
  if(ob.kind==='next'){
    S.ask='next';render();const fin=ob.n>DUNGEONS.length;
    document.querySelector('#stairq .sq-t').innerHTML=fin?'奥に進むと、町へ戻ります。<br>進みますか？':`奥に進むと、ステージ${ob.n}が始まります。<br>進みますか？`;
    document.getElementById('stairYes').textContent='進む';document.getElementById('stairNo').textContent='まだ進まない';
    document.getElementById('stairq').hidden=false;return}
  if(ob.kind==='boss'){askBoss();return}
  if(ob.kind==='statue')say(`${ob.m.n}${ob.m.wf?'（白狐）':''}の像（${TIER[ob.m.t]}・${ROLE[ob.m.n]}）`);
  else say('空の台座。仲間にした妖怪の像が飾られる。');
  render();
}
function syncDex(){Object.values(YORB).forEach(o=>mark('ally',o.n))}
const ART_SRC={"ranchbg":"images/art_ranchbg.jpg","townbg":"images/art_townbg.jpg"};
Object.assign(ART_SRC,{"wood1":"images/art_wood1.png","wood2":"images/art_wood2.png","stoneT":"images/art_stonet.png","dirt1":"images/art_dirt1.png","dirt2":"images/art_dirt2.png","riverA":"images/art_rivera.png","riverB":"images/art_riverb.png","lilyA":"images/art_lilya.png","lilyB":"images/art_lilyb.png","stepT1":"images/art_stept1.png","stepT2":"images/art_stept2.png"});
const ART={};
Object.keys(ART_SRC).forEach(k=>{const im=new Image();im.onload=()=>{try{if(typeof S!=='undefined'&&S&&S.home&&curView==='game')render()}catch(e){}};im.src=ART_SRC[k];ART[k]=im});
const artOK=k=>{const im=ART[k];return !!(im&&im.complete&&im.naturalWidth)};
const DT_SRC={"sStair":"images/dt_sstair.png","wrim":"images/dt_wrim.png","wp2":"images/dt_wp2.png","wp4":"images/dt_wp4.png","wp5":"images/dt_wp5.png","sLan":"images/dt_slan.png","sTor":"images/dt_stor.png","sWisp":"images/dt_swisp.png","sWisp2":"images/dt_swisp2.png","sFern":"images/dt_sfern.png","sFlow":"images/dt_sflow.png","sMush":"images/dt_smush.png","dst1":"images/dt_dst1.png","dst2":"images/dt_dst2.png","dst3":"images/dt_dst3.png","dstP":"images/dt_dstp.png","dst6":"images/dt_dst6.png","dgr1":"images/dt_dgr1.png","dgr2":"images/dt_dgr2.png","dgr3":"images/dt_dgr3.png","dgr4":"images/dt_dgr4.png","dwlA":"images/dt_dwla.png","dwlB":"images/dt_dwlb.png"};
const DT={};let dtN=0,DT_READY=false;const RIMW=10;
function applyDungeonArt(){
  const mkc=()=>{const c=document.createElement('canvas');c.width=c.height=T;return c};
  const piece=(k,f,tint,ta,lite)=>{const c=mkc(),x=c.getContext('2d');x.imageSmoothingQuality='high';
    x.save();if(f&1){x.translate(T,0);x.scale(-1,1)}if(f&2){x.translate(0,T);x.scale(1,-1)}
    x.drawImage(DT[k],0,0,T,T);x.restore();
    if(tint){x.globalCompositeOperation='multiply';x.globalAlpha=ta;x.fillStyle=tint;x.fillRect(0,0,T,T);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
    if(lite){x.fillStyle='rgba(255,255,255,'+lite+')';x.fillRect(0,0,T,T)}
    return c};
  const crack=(c,gl,seedN)=>{const x=c.getContext('2d');let r=seedN;const rn=()=>{r=(r*1664525+1013904223)>>>0;return r/4294967296};
    x.save();x.shadowColor=gl;x.shadowBlur=7;x.strokeStyle=gl;x.globalAlpha=.65;x.lineWidth=1.3;x.beginPath();
    let cx=6+rn()*(T-12),cy=2+rn()*4;x.moveTo(cx,cy);for(let k=0;k<4;k++){cx+=(rn()-.5)*12;cy+=5+rn()*4;x.lineTo(cx,cy)}x.stroke();x.restore();return c};
  const rune=(c,gl)=>{const x=c.getContext('2d'),m=T/2;x.save();x.shadowColor=gl;x.shadowBlur=6;x.strokeStyle=gl;x.globalAlpha=.6;x.lineWidth=1.1;
    x.beginPath();x.moveTo(m,m-7);x.lineTo(m+7,m);x.lineTo(m,m+7);x.lineTo(m-7,m);x.closePath();x.stroke();x.beginPath();x.arc(m,m,2.2,0,7);x.stroke();x.restore();return c};
  const wline=(c,gl,y)=>{const x=c.getContext('2d');x.save();x.shadowColor=gl;x.shadowBlur=6;x.strokeStyle=gl;x.globalAlpha=.6;x.lineWidth=1.2;x.beginPath();x.moveTo(3,y);x.lineTo(T-3,y);x.stroke();x.restore();return c};
  const patch=(sk,sf,st,sa,gk,gf,gt,ga)=>{const c=piece(gk,gf,gt,ga),m=mkc(),mx=m.getContext('2d');mx.drawImage(piece(sk,sf,st,sa),0,0);mx.globalCompositeOperation='destination-in';
    const gr=mx.createRadialGradient(T/2,T/2,T*.16,T/2,T/2,T*.5);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.65,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');mx.fillStyle=gr;mx.fillRect(0,0,T,T);c.getContext('2d').drawImage(m,0,0);return c};
  const vine=(c,seed)=>{const x=c.getContext('2d');let r=seed*2654435761>>>0;const rn=()=>{r=(r*1664525+1013904223)>>>0;return r/4294967296};
    for(let k=0;k<4;k++){const px=rn()*T,rr=4+rn()*5,gr=x.createRadialGradient(px,0,1,px,0,rr);gr.addColorStop(0,'rgba(100,160,70,.8)');gr.addColorStop(1,'rgba(100,160,70,0)');x.fillStyle=gr;x.fillRect(px-rr,0,rr*2,rr)}
    const n=1+((rn()*2)|0);for(let k=0;k<n;k++){let px=4+rn()*(T-8),py=0;x.strokeStyle='rgba(38,78,34,.95)';x.lineWidth=1.3;x.beginPath();x.moveTo(px,0);const len=14+rn()*16;for(let q=0;q<len;q+=2){py=q;px+=Math.sin(q*.5+k)*.8;x.lineTo(px,py)}x.stroke();
      for(let q=4;q<len;q+=5){x.fillStyle=rn()<.5?'#5f9a45':'#3f7a38';x.beginPath();x.ellipse(px+(rn()-.5)*7,q,2.6,1.6,rn()*3,0,7);x.fill()}}
    for(let k=0;k<3;k++){const px=rn()*T,rr=3+rn()*4,gr=x.createRadialGradient(px,T,1,px,T,rr);gr.addColorStop(0,'rgba(90,150,64,.7)');gr.addColorStop(1,'rgba(90,150,64,0)');x.fillStyle=gr;x.fillRect(px-rr,T-rr,rr*2,rr)}
    return c};
  const decal=(c,seed,kind)=>{const x=c.getContext('2d');let r=seed*2246822519>>>0;const rn=()=>{r=(r*1664525+1013904223)>>>0;return r/4294967296};
    const n=1+((rn()*3)|0);for(let k=0;k<n;k++){const px=4+rn()*(T-8),py=4+rn()*(T-8),t=rn();
      if(t<.4){x.fillStyle='rgba(60,58,50,.5)';x.beginPath();x.ellipse(px+.6,py+1,2.8,1.8,0,0,7);x.fill();x.fillStyle='#8d8a7c';x.beginPath();x.ellipse(px,py,2.6,1.7,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(px-1.2,py-1,1.6,.9)}
      else if(kind==='flower'&&t<.8){const col=['#f4f0e6','#f0d85a','#ec9ab0'][(rn()*3)|0];x.fillStyle='#4a7a3a';x.fillRect(px,py,1,3);x.fillStyle=col;for(let q=0;q<5;q++){x.beginPath();x.arc(px+Math.cos(q*1.26)*1.7,py-1+Math.sin(q*1.26)*1.7,1.1,0,7);x.fill()}x.fillStyle='#e8b830';x.fillRect(px-.5,py-1.5,1.2,1.2)}
      else if(kind==='leaf'&&t<.8){x.fillStyle=['#7a5a2a','#8a6a30','#5c4a22'][(rn()*3)|0];x.beginPath();x.ellipse(px,py,2.8,1.4,rn()*3,0,7);x.fill()}
      else{x.fillStyle='#4f8a3c';for(let q=0;q<3;q++){x.beginPath();x.arc(px+q*1.8-1.8,py+(q%2),1.5,0,7);x.fill()}}}
    return c};
  const set=(arr,from,list)=>{list.forEach((c,i)=>{arr[from+i]=c})};
  // ステージ1：草原
  {const F=TEXS[7].floor;const l=[];for(let i=0;i<27;i++)l.push(i%5===4?patch('dst1',i%4,'#a9c98a',.5,'dgr1',(i+1)%4):(i%2===0?decal(piece('dgr1',i%4),i+5,'flower'):piece('dgr1',i%4)));l.push(piece('dgr2',0),piece('dgr3',0),piece('dgr4',0));F.length=0;l.forEach(c=>F.push(c))}
  // ステージ2：森（暗い緑にして、根・きのこ・シダの模様は残す）
  {const F=TEXS[2].floor;const l=[];for(let i=0;i<27;i++)l.push(i%5===4?patch('dst1',i%4,'#4f7a55',.6,'dgr1',(i*3)%4,'#3d6a42',.62):(i%2===0?decal(piece('dgr1',(i*3)%4,'#3d6a42',.62),i+9,'leaf'):piece('dgr1',(i*3)%4,'#3d6a42',.62)));set(F,0,l)}
  const rimOf=(t,ta,lite)=>{const p=piece('dst1',0,t,ta,lite),R=RIMW;
    const moss=(x,w,hh,vert)=>{for(let k=0;k<5;k++){const a=(k*37+w*3)%w,rr=3+((k*7)%4);const gr=vert?x.createRadialGradient(0,a,1,0,a,rr+2):x.createRadialGradient(a,0,1,a,0,rr+2);gr.addColorStop(0,'rgba(104,160,72,.75)');gr.addColorStop(1,'rgba(104,160,72,0)');x.fillStyle=gr;x.fillRect(vert?0:a-rr-2,vert?a-rr-2:0,(rr+2)*2,(rr+2)*2)}};
    const h=document.createElement('canvas');h.width=T;h.height=R;{const x=h.getContext('2d');x.drawImage(p,0,6,T,R,0,0,T,R);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,0,T,1);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,R-3,T,1);x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,R-1,T,1);x.fillStyle='rgba(0,0,0,.22)';for(let k=8;k<T;k+=17)x.fillRect(k,1,1,R-4);moss(x,T,R,false)}
    const vl=document.createElement('canvas');vl.width=R;vl.height=T;{const x=vl.getContext('2d');x.drawImage(p,6,0,R,T,0,0,R,T);x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,0,1,T);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(R-3,0,1,T);x.fillStyle='rgba(0,0,0,.6)';x.fillRect(R-1,0,1,T);x.fillStyle='rgba(0,0,0,.22)';for(let k=9;k<T;k+=17)x.fillRect(1,k,R-4,1)}
    const vr=document.createElement('canvas');vr.width=R;vr.height=T;{const x=vr.getContext('2d');x.save();x.translate(R,0);x.scale(-1,1);x.drawImage(vl,0,0);x.restore()}
    const cc=document.createElement('canvas');cc.width=cc.height=R;cc.getContext('2d').drawImage(h,0,0,R,R,0,0,R,R);
    const hb=document.createElement('canvas');hb.width=T;hb.height=R;{const x=hb.getContext('2d');x.save();x.translate(0,R);x.scale(1,-1);x.drawImage(h,0,0);x.restore()}
    const cr=document.createElement('canvas');cr.width=cr.height=R;{const x=cr.getContext('2d');x.save();x.translate(R,0);x.scale(-1,1);x.drawImage(cc,0,0);x.restore()}
    return {h,vl,vr,hb,c:cc,cr,w:R}};
  // 添付の石壁の絵から、石のふち（上・左右・角）と壁の正面を作る
  const rimArt=(t,ta,lt)=>{const R=RIMW,P2=DT.wp2,P4=DT.wp4,P5=DT.wp5;
    const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';return [c,x]};
    const tn=c=>{const [o,ox]=cv(c.width,c.height);ox.drawImage(c,0,0);const x=c.getContext('2d');
      x.globalCompositeOperation='multiply';x.globalAlpha=Math.min(.9,ta*.85);x.fillStyle=t;x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;
      x.globalCompositeOperation='destination-in';x.drawImage(o,0,0);x.globalCompositeOperation='source-over';
      if(lt){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,'+lt*.3+')';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over'}return c};
    const flipH=c=>{const [o,x]=cv(c.width,c.height);x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return o};
    const flipV=c=>{const [o,x]=cv(c.width,c.height);x.translate(0,c.height);x.scale(1,-1);x.drawImage(c,0,0);return o};
    const mk=(w,h,fn)=>{const [c,x]=cv(w,h);fn(x);return tn(c)};
    const WR=DT.wrim;
    const at=(n,dw,dh)=>{const P={h:[0, 0, 31, 15],vr:[32, 0, 13, 36],cr:[46, 0, 14, 15],c:[61, 0, 14, 15],jr:[76, 0, 13, 14]}[n];return mk(dw,dh,x=>x.drawImage(WR,P[0],P[1],P[2],P[3],0,0,dw,dh))};
    const soft=c=>{const [o,x]=cv(c.width,c.height);x.globalAlpha=.4;x.drawImage(c,0,0);x.globalAlpha=.075;[[1,0],[-1,0],[0,1],[0,-1],[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]].forEach(([dx,dy])=>x.drawImage(c,dx,dy));x.globalAlpha=.32;x.globalCompositeOperation='source-atop';x.fillStyle='rgba(150,165,150,1)';x.fillRect(0,0,o.width,o.height);x.globalAlpha=.3;x.fillStyle='rgba(200,214,198,1)';x.fillRect(0,0,o.width,o.height);x.globalAlpha=.32;x.globalCompositeOperation='source-over';x.globalAlpha=1;const [o2,y]=cv(o.width,o.height);y.globalAlpha=.9;y.drawImage(o,0,0);return o2};
    const rep2=(n,dw,dh,hz)=>{const P={h:[0,0,31,15],vr:[32,0,13,36]}[n],K=3;return mk(dw,dh,x=>{for(let k=0;k<K;k++){if(hz)x.drawImage(WR,P[0],P[1],P[2],P[3],k*dw/K,0,dw/K,dh);else x.drawImage(WR,P[0],P[1],P[2],P[3],0,k*dh/K,dw,dh/K)}})};
    const h=soft(rep2('h',T,R,true)),vr=soft(rep2('vr',R,T,false)),vl=flipH(vr),c=soft(at('c',R,R)),cr=soft(at('cr',R,R)),jr=soft(at('jr',R,R)),jl=flipH(jr);
    const hb=flipV(h);
    const brt=c=>{const x=c.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.2)';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over';return c};
    const build=(lp,l0,l1,cp,c0,c1,rp,r0,r1,dl,dr)=>brt(mk(T,T,x=>{
      [[22,115,R-2,T]].forEach(([sy,sy1,dy,dy1])=>{
        if(dl>0)x.drawImage(lp,l0,sy,l1-l0,sy1-sy,0,dy,dl,dy1-dy);
        x.drawImage(cp,c0,sy,c1-c0,sy1-sy,dl,dy,T-dl-dr,dy1-dy);
        if(dr>0)x.drawImage(rp,r0,sy,r1-r0,sy1-sy,T-dr,dy,dr,dy1-dy)})}));
    const N0=build(P2,0,0,P2,8,68,P2,0,0,0,0),N1=build(P2,0,0,P2,70,130,P2,0,0,0,0);
    const L0=build(P4,0,19,P4,19,80,P4,0,0,R,0),L1=build(P4,0,19,P4,81,142,P4,0,0,R,0);
    const R0=build(P5,0,0,P5,4,65,P5,127,146,0,R),R1=build(P5,0,0,P5,66,127,P5,127,146,0,R);
    const B0=build(P4,0,19,P4,30,90,P5,127,146,R,R),B1=build(P4,0,19,P4,64,124,P5,127,146,R,R);
    const face={N:[N0,N1,flipH(N0),flipH(N1)],L:[L0,L1,flipH(R0),flipH(R1)],R:[R0,R1,flipH(L0),flipH(L1)],B:[B0,B1,flipH(B0),flipH(B1)]};
    return {h,vl,vr,hb,c,cr,jl,jr,w:R,face}};
  [[7,'#a9c98a',.45,.12],[2,'#6f9a74',.5,.06],[1,'#cf9a6c',.45,.12],[3,'#a98ce6',.55,.14],[4,'#a8bbd8',.4,.12],[5,'#d9747f',.55,.12]].forEach(([i,t,ta,lt])=>{TEXS[i].rim=rimArt(t,ta,lt)});
  DT_READY=true;
  // ステージ1・2の壁も素材の苔むす石壁に（色味は草原／森に合わせる）
  [[7,'#a9c98a',.55,'#9fc57e'],[2,'#86ad8a',.5,'#5b8a5e']].forEach(([i,t,ta,ct])=>{const th=TEXS[i];
    const W=th.wall;W.length=0;for(let j=0;j<8;j++){const w=piece(j%2?'dwlB':'dwlA',(j>>1)%2,t,ta);if(j%2===0||j===5)vine(w,j*13+i);W.push(w)}
    const C=th.cap;C.length=0;for(let j=0;j<4;j++)C.push(piece('dgr1',j,ct,i===2?.7:.35));});
  // 石の階層
  const CFG={1:{t:'#cf9a6c',a:.5,gl:null,pat:['dst2','dst6','dstP']},3:{t:'#a98ce6',a:.62,gl:'#c58cff'},4:{t:'#a8bbd8',a:.45,gl:'#9fd0ff'},5:{t:'#d9747f',a:.62,gl:'#ff5a64'}};
  Object.keys(CFG).forEach(k=>{const q=CFG[k],th=TEXS[k],F=th.floor,l=[];
    for(let i=0;i<27;i++)l.push(piece('dst1',(i*5)%4,q.t,q.a));
    if(q.gl)l.push(crack(piece('dst1',1,q.t,q.a),q.gl,+k*77+1),rune(piece('dst1',2,q.t,q.a),q.gl),piece('dstP',0,q.t,q.a));
    else q.pat.forEach(n=>l.push(piece(n,0,q.t,q.a)));
    F.length=0;l.forEach(c=>F.push(c));
    const W=th.wall;W.length=0;for(let i=0;i<8;i++){const w=piece(i%2?'dwlB':'dwlA',(i>>1)%2,q.t,Math.min(.8,q.a+.15));if(q.gl&&i%3===1)wline(w,q.gl,12+(i*5)%16);if(!q.gl&&i%2===0)vine(w,i*7+3);W.push(w)}
    const C=th.cap;C.length=0;for(let i=0;i<4;i++)C.push(piece('dst1',i,q.t,q.a*.7,.1));
  });
}
function drawDungeonDecor(g,ox,oy,seeing,now){
  const fl=(x,y)=>S.m[y]&&S.m[y][x],ti=themeIdx();
  const hs=(x,y,k)=>{let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(k,83492791);h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)%1000};
  const plant=(ti===7)?['sFern','sFlow','sFern','sFlow']:(ti===2)?['sFern','sMush','sFern']:(ti===1)?['sFern','sMush']:null;
  for(let j=-1;j<=VH;j++)for(let i=-1;i<=VW;i++){
    const x=ox+i,y=oy+j;if(x<1||y<1||x>=W-1||y>=H-1||!S.seen[y][x])continue;
    g.globalAlpha=seeing(x,y)?1:.6;
    if(!fl(x,y)){
      if(!(fl(x,y+1)&&!fl(x,y-1)&&!fl(x-1,y)&&!fl(x+1,y)))continue;
      const r=hs(x,y,1),cx=i*T+T/2;
      if(r<50&&DT.sTor){ // 壁の松明
        const f=1+.06*Math.sin(now/80+x*3),ty=j*T+RIMW-3;
        g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,ty+10,2,cx,ty+10,T*1.7);gr.addColorStop(0,'rgba(255,170,70,'+(.26*f)+')');gr.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gr;g.fillRect(cx-T*2,ty-T,T*4,T*3);g.restore();
        g.drawImage(DT.sTor,cx-6,ty+2,12,Math.round(24*f))}
      else if(r<80&&DT.sLan&&fl(x-1,y+1)&&fl(x+1,y+1)&&fl(x,y+2)){ // 石灯籠
        g.drawImage(DT.sLan,cx-10,j*T+T-34,20,46);
        g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,j*T+T+2,1,cx,j*T+T+2,T*1.4);gr.addColorStop(0,'rgba(255,200,110,.2)');gr.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=gr;g.fillRect(cx-T*2,j*T,T*4,T*3);g.restore()}
    }else if(plant&&!fl(x,y-1)&&fl(x-1,y)&&fl(x+1,y)&&fl(x,y+1)){
      const r=hs(x,y,2);if(r<300){const k=plant[r%plant.length],im=DT[k];if(im){const w=k==='sFern'?26:20,h=Math.round(w*im.height/im.width);g.drawImage(im,i*T+T/2-w/2+((r%7)-3),j*T+T*.62-h,w,h)}}
    }else if(fl(x-1,y)&&fl(x+1,y)&&fl(x,y-1)&&fl(x,y+1)&&false&&DT.sWisp){ // 鬼火（非表示）
      const im=(hs(x,y,4)&1)?DT.sWisp:DT.sWisp2,bob=Math.sin(now/420+x*2+y)*3,cx=i*T+T/2,cy=j*T+T/2-8+bob;
      g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,cy+6,1,cx,cy+6,T*1.1);gr.addColorStop(0,'rgba(90,220,230,.28)');gr.addColorStop(1,'rgba(60,180,200,0)');g.fillStyle=gr;g.fillRect(cx-T,cy-T,T*2,T*2.4);g.restore();
      g.globalAlpha*=.92;g.drawImage(im,cx-8,cy-10,16,Math.round(16*im.height/im.width))}
  }
  {const col={7:'130,190,150',2:'110,170,130',1:'190,160,130',3:'170,140,220',4:'150,170,200',5:'220,130,140'}[ti]||'150,180,170';
   g.save();g.globalCompositeOperation='screen';
   for(let k=0;k<9;k++){const bx=ox*T+((k*211+now*.009*(1+k%3))%((VW+4)*T))-2*T,by=oy*T+((k*97)%(VH*T))+Math.sin(now/3000+k)*14,r=T*(3+k%3);const gr=g.createRadialGradient(bx,by,0,bx,by,r);gr.addColorStop(0,`rgba(${col},.15)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(bx-r,by-r,r*2,r*2)}
   g.restore()}
  g.globalAlpha=1;
}
Object.keys(DT_SRC).forEach(k=>{const im=new Image();im.onload=()=>{if(++dtN===Object.keys(DT_SRC).length){try{applyDungeonArt();if(typeof S!=='undefined'&&S&&curView==='game')render()}catch(e){console.error(e)}}};im.src=DT_SRC[k];DT[k]=im});

// 背景の絵に合わせた当たり判定（絵の1マスごとに 通れない場所を指定。x,y は絵の左上を0とした座標）
const COL_TOWN={x0:7,y0:2,w:27,h:27,
  rects:[[10,1,11,11],[5,6,9,9],[18,6,22,9],[5,18,11,22],[18,17,22,21],[22,23,24,24],[7,14,12,14],[6,15,13,16],[7,17,12,17]],
  cells:'1,1 1,2 1,3 1,4 1,5 1,8 1,9 3,1 8,1 4,3 9,3 1,10 2,9 2,10 3,11 5,11 6,11 8,11 9,11 8,10 9,10 12,10 12,13 1,13 2,13 1,12 14,1 24,1 18,1 22,1 19,1 19,2 21,1 21,2 15,2 16,2 23,2 24,2 25,4 25,6 25,7 25,10 25,12 25,13 21,10 22,10 18,10 16,10 17,10 15,10 23,11 22,11 17,13 18,13 14,14 14,16 13,17 6,14 3,15 5,16 2,17 1,14 1,15 1,16 1,17 2,14 3,14 4,14 5,14 1,20 1,21 3,19 4,19 3,20 4,20 1,22 1,23 1,24 2,23 4,25 1,25 2,25 5,23 6,23 7,23 9,23 12,22 14,24 14,25 17,24 17,14 18,14 19,14 20,14 21,14 22,14 24,14 25,14 19,22 21,22 21,24 25,24 24,17 25,15 25,16 25,18 25,19 25,21 25,22 25,23 24,22',
  water:[[10,1,11,11],[7,14,12,14],[6,15,13,16],[7,17,12,17]],bridge:[[10,12,11,13]]};
const COL_RANCH={x0:11,y0:6,w:19,h:16,
  rects:[[0,0,18,1],[12,5,17,8],[14,4,17,4],[13,9,17,9],[17,3,17,10]],
  cells:'1,2 6,2 12,2 17,2 5,2 13,2 2,2 2,3 2,4 5,3 3,3 6,3 5,4 5,5 1,5 2,5 3,5 2,6 3,7 2,8 5,7 5,8 1,9 2,10 1,10 4,9 4,10 6,8 5,9 6,9 8,11 1,11 2,11 6,11 4,13 8,12 10,12 10,13 11,14 14,13 15,11 16,11 16,14 16,9 16,10',
  water:[[12,6,17,8],[14,4,17,4],[12,5,17,5],[13,9,17,9]]};
function applyCol(m,C,open){
  const set=(x,y,v)=>{const X=C.x0+x,Y=C.y0+y;if(m[Y]&&m[Y][X]!==undefined)m[Y][X]=v};
  for(let y=0;y<C.h;y++)for(let x=0;x<C.w;x++)set(x,y,(x===0||y===0||x===C.w-1||y===C.h-1)?0:1);
  C.rects.forEach(([a,b,c,d])=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)set(x,y,0)});
  C.cells.split(' ').forEach(q=>{const [x,y]=q.split(',').map(Number);set(x,y,0)});
  (C.bridge||[]).forEach(([a,b,c,d])=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)set(x,y,1)});
  (open||[]).forEach(([X,Y])=>{if(m[Y])m[Y][X]=1})}
function townArtInit(m,B,OX,OY,objs,signs,torches,water,path){
  // 背景は一枚絵。ここでは灯り（夜の光）と足音の種類だけを持つ
  const A={bld:[],deco:[],cells:new Set(),mat:new Map(),stepOv:new Set(),river:new Set(),bridge:null};
  [[2,10],[12,10],[23,11],[2,13],[19,2],[21,2],[21,24],[25,24]].forEach(([x,y])=>A.deco.push({k:'stoneL',x:x+7,y:y+2}));
  [[8,15],[12,15],[10,4]].forEach(([x,y])=>A.deco.push({k:'lamp1',x:x+7,y:y+2,glow:1}));
  return {A,solid:new Set()}}
let _TC=null,_TCt=0;
function townClock(){const n=performance.now();if(_TC&&n-_TCt<15000)return _TC;_TCt=n;
  const d=new Date(),h=d.getHours()+d.getMinutes()/60;
  const K=[[0,15,25,70,.5],[5,25,35,85,.45],[6.5,230,150,120,.2],[8,150,170,120,.07],[11,0,0,0,.08],[15,0,0,0,.1],[17,240,130,60,.2],[18.5,150,60,70,.3],[20,20,30,80,.45],[24,15,25,70,.5]];
  let i=0;while(i<K.length-2&&h>=K[i+1][0])i++;const a=K[i],b=K[i+1],f=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));
  const L=(u,v)=>u+(v-u)*f,al=L(a[4],b[4]);
  const lean=Math.max(-1,Math.min(1,(h-12)/6))*.9,night=Math.max(0,Math.min(1,(al-.15)/.3)),dayF=h>=6&&h<=18?Math.sin((h-6)/12*Math.PI):0;
  return _TC={r:Math.round(L(a[1],b[1])),g:Math.round(L(a[2],b[2])),b:Math.round(L(a[3],b[3])),a:al,lean:.45,night,sh:.2}}
let DUST=[];
function townDust(x,y){DUST.push({x:x+.5,y:y+.82,t:performance.now()});if(DUST.length>10)DUST.shift()}
function drawDust(ox,oy){const n=performance.now();DUST=DUST.filter(d=>n-d.t<520);DUST.forEach((d,i)=>{const a=(n-d.t)/520;for(let k=0;k<3;k++){const dx=(k-1)*(3+a*6),dy=-a*7-k*1.2;g.fillStyle=`rgba(226,208,166,${.4*(1-a)})`;g.beginPath();g.arc((d.x-ox)*T+dx,(d.y-oy)*T+dy,2+a*4+(k===1?1:0),0,7);g.fill()}})}
let FADING=false;
function fadeEl(){let e=document.getElementById('fadefx');if(!e){e=document.createElement('div');e.id='fadefx';e.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:9999;transition:opacity .2s';document.body.appendChild(e)}return e}
function fadeIn(){try{const e=fadeEl();e.style.transition='none';e.style.opacity='1';void e.offsetWidth;e.style.transition='opacity .32s';e.style.opacity='0'}catch(er){}}
function fadeOut(cb){try{const e=fadeEl();FADING=true;e.style.transition='opacity .18s';e.style.opacity='1';setTimeout(()=>{FADING=false;try{cb()}catch(er){console.error(er)}},190)}catch(er){FADING=false;cb()}}
function townStepKind(x,y){const k=x+','+y;if(S.bridge&&S.bridge.has(k))return 'stepw';const A=S.art;if(A&&A.mat.get(k)==='wood')return 'stepw';if(S.path&&S.path.has(k)&&!(A&&A.stepOv&&A.stepOv.has(k)))return 'stepd';return 'step'}
function blitArt(k,cx,by,w,sh){const im=ART[k];if(!(im&&im.complete&&im.naturalWidth))return;const h=w*im.naturalHeight/im.naturalWidth;
  if(sh>0){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(cx,by-1,w*.34,Math.max(3,w*.07),0,0,7);g.fill()}
  g.drawImage(im,cx-w/2,by-h,w,h)}
let TBG=null;
function townBgCanvas(){if(TBG)return TBG;const im=ART.townbg;if(!(im&&im.complete&&im.naturalWidth))return null;const c=document.createElement('canvas');c.width=c.height=27*T;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return TBG=c}
const TBon=()=>!!(S&&S.home&&S.room==='town'&&townBgCanvas());
function bgLabel(t,cx,cy){g.save();g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+12,x=cx-w/2,y=cy-8;g.fillStyle='rgba(52,32,16,.9)';g.beginPath();if(g.roundRect)g.roundRect(x,y,w,16,4);else g.rect(x,y,w,16);g.fill();g.strokeStyle='rgba(236,204,140,.9)';g.lineWidth=1;g.stroke();g.fillStyle='#ffe9b0';g.fillText(t,cx,cy+.5);g.restore()}
let RBG=null,RFOG=null,RFOGK=-1;
function ranchBgCanvas(){if(RBG)return RBG;const im=ART.ranchbg;if(!(im&&im.complete&&im.naturalWidth))return null;const R=ROOMS.ranch,c=document.createElement('canvas');c.width=(R.x2-R.x1+3)*T;c.height=(R.y2-R.y1+2)*T;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return RBG=c}
const RBon=()=>!!(S&&S.home&&S.room==='ranch'&&ranchBgCanvas());
function ranchFog(open){if(RFOG&&RFOGK===open)return RFOG;const R=ROOMS.ranch,bg=ranchBgCanvas(),a=document.createElement('canvas');a.width=bg.width;a.height=bg.height;const x=a.getContext('2d');
  x.fillStyle='rgba(6,12,10,.86)';for(let yy=R.y1+1;yy<R.y2;yy++)for(let xx=R.x1;xx<=R.x2;xx++){if(xx===R.spawn[0])continue;if(ranchAreaOf(xx,yy)>=open)x.fillRect((xx-(R.x1-1))*T,(yy-(R.y1-1))*T,T,T)}
  const b=document.createElement('canvas');b.width=a.width;b.height=a.height;const y2=b.getContext('2d');y2.filter='blur(9px)';y2.drawImage(a,0,0);y2.filter='none';
  RFOGK=open;return RFOG=b}
function drawTownArt(ox,oy){
  if(RBon()){const R=ROOMS.ranch,X=(R.x1-1-ox)*T,Y=(R.y1-1-oy)*T;g.globalAlpha=1;g.drawImage(ranchBgCanvas(),X,Y);g.drawImage(ranchFog(S.openN==null?9:S.openN),X,Y);drawDust(ox,oy);return}
  if(TBon()){const R=ROOMS.town;g.globalAlpha=1;g.drawImage(townBgCanvas(),(R.x1-1-ox)*T,(R.y1-1-oy)*T);
    (S.objs||[]).forEach(o=>{if(o.kind==='door'&&o.step)bgLabel(o.n||'',(o.x-ox+.5)*T,(o.y-oy-.6)*T)});
    drawDust(ox,oy)}
}
function goHome(bag,room='storage',from){
  fadeIn();
  syncDex();
  const R=ROOMS[room];
  if(room==='town'){
    const OX=8,OY=3,m=roomMap(R),roofs=new Map(),signs=[],torches=[],objs=[],path=new Set();
    const B=[
      {x:4,y:5,w:5,h:4,dx:6,to:'home',n:'自宅',c:'#7b3a3a'},
      {x:17,y:5,w:5,h:4,dx:19,to:'dex',n:'民家',c:'#6e5a2c'},
      {x:4,y:17,w:7,h:5,dx:7,to:'storage',n:'倉庫',c:'#38566f'},
      {x:17,y:16,w:5,h:5,dx:19,to:'shop',n:'お店',c:'#2f6a58'},
      {x:21,y:22,w:3,h:2,dx:22,to:'shrine',n:'祠',c:'#7a2a3a'}];
    B.forEach(b=>{
      for(let yy=b.y;yy<b.y+b.h;yy++)for(let xx=b.x;xx<b.x+b.w;xx++){m[OY+yy][OX+xx]=0;if(yy<b.y+b.h-1)roofs.set((OX+xx)+','+(OY+yy),b.c)}
      const fy=b.y+b.h-1,wx=OX+b.dx,wy=OY+fy;m[wy][wx]=1;
      objs.push({x:wx,y:wy,ch:'扉',col:'--stair',kind:'door',to:b.to,n:b.n,step:true,locked:b.to==='shrine'&&CLEAR<5});
      signs.push({x:wx,y:wy-1,t:b.n});
      const tx=b.dx+1<b.x+b.w?b.dx+1:b.dx-1;torches.push({x:OX+tx,y:wy});
      b.door=[wx,wy]});
    const P=(x1,x2,y1,y2)=>{for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)path.add((OX+x)+','+(OY+y))};
    P(2,13,11,12);P(12,13,2,12);P(13,20,2,2);P(12,20,10,11);P(6,6,9,10);P(19,19,9,9);P(14,15,12,24);P(5,13,22,23);P(7,7,22,22);P(16,20,21,22);P(19,19,21,21);P(22,22,24,24);
    B.forEach(b=>{path.add(b.door[0]+','+b.door[1]);path.add(b.door[0]+','+(b.door[1]+1))});
    // 川と池と橋：自宅の東を南へ流れる川が、西の道をくぐって池にそそぐ（道の交点が橋）
    const water=new Set(),bridge=new Set();
    for(let yy=0;yy<=12;yy++)for(const xx of [9,10]){const wx=OX+xx,wy=OY+yy;water.add(wx+','+wy);if(yy>=11&&yy<=12)bridge.add(wx+','+wy);else m[wy][wx]=0}
    for(let yy=13;yy<=16;yy++)for(let xx=4;xx<=13;xx++)if(Math.pow((xx-8.5)/3.9,2)+Math.pow((yy-14.5)/2.3,2)<=1){water.add((OX+xx)+','+(OY+yy));m[OY+yy][OX+xx]=0}
    // 門（ダンジョンへ）：西と北
    objs.push({x:OX+1,y:OY+11,ch:'門',col:'--stair',kind:'gate'},{x:OX+19,y:OY+1,ch:'門',col:'--stair',kind:'gate'});
    torches.push({x:OX+1,y:OY+12},{x:OX+1,y:OY+10},{x:OX+18,y:OY+1},{x:OX+20,y:OY+1});
    const seen=Array.from({length:H},()=>Array(W).fill(false));
    for(let y=R.y1-1;y<=R.y2+1;y++)for(let x=R.x1-1;x<=R.x2+1;x++)seen[y][x]=true;
    let sp=R.spawn;const fb=B.find(q=>q.to===from);if(fb)sp=[fb.door[0],fb.door[1]+1];if(from==='ranch')sp=[R.door[0],R.door[1]-1];
    const TA=townArtInit(m,B,OX,OY,objs,signs,torches,water,path);
    applyCol(m,COL_TOWN,objs.filter(o=>o.kind==='door'||o.kind==='gate').map(o=>[o.x,o.y]));
    water.clear();bridge.clear();
    COL_TOWN.water.forEach(([a,b,c,d])=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)water.add((COL_TOWN.x0+x)+','+(COL_TOWN.y0+y))});
    COL_TOWN.bridge.forEach(([a,b,c,d])=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)bridge.add((COL_TOWN.x0+x)+','+(COL_TOWN.y0+y))});
    S={home:true,room,floor:0,turn:0,over:false,allies:[],mon:[],walls:[],m,stairs:{x:R.door[0],y:R.door[1]},seen,items:[],objs,torches,roofs,signs,path,
       water,bridge,art:TA.A,solid:TA.solid,log:[fb?`${fb.n}から出た。`:'妖怪の町に来た。',R.tip],
       p:{x:sp[0],y:sp[1],hp:PL().max,max:PL().max,lv:PL().lv,exp:PL().exp,food:100,bag:bag.slice()}};
    document.getElementById('again').style.display='none';
    render();return}
  if(room==='ranch'){
    const m=roomMap(R),path=new Set(),water=new Set(),objs=[],torches=[],signs=[];
    for(let y=R.y1;y<R.y2;y++)path.add(R.spawn[0]+','+y);
    const open=ranchOpen();
    // 北の戸（町へ）と、入口の横の掲示板
    objs.push({x:R.spawn[0],y:R.y1,ch:'戸',col:'--stair',kind:'door',to:'town',n:'町'});
    objs.push({x:R.spawn[0]+2,y:R.y1+1,ch:'板',col:'--stair',kind:'board'});
    signs.push({x:R.spawn[0],y:R.y1+1,t:'町'});
    torches.push({x:R.spawn[0]-2,y:R.y1},{x:R.spawn[0]+2,y:R.y1},{x:R.door[0]-2,y:R.y2},{x:R.door[0]+2,y:R.y2});
    applyCol(m,COL_RANCH,objs.map(o=>[o.x,o.y]));
    COL_RANCH.water.forEach(([a,b,c,d])=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)water.add((COL_RANCH.x0+x)+','+(COL_RANCH.y0+y))});
    const seen=Array.from({length:H},()=>Array(W).fill(false));
    for(let y=R.y1-1;y<=R.y2+1;y++)for(let x=R.x1-1;x<=R.x2+1;x++)seen[y][x]=true;
    S={home:true,room,floor:0,turn:0,over:false,allies:[],mon:[],walls:[],m,stairs:{x:-1,y:-1},seen,items:[],objs,torches,roofs:new Map(),signs,path,water,bridge:new Set(),npcs:[],
       log:[],
       p:{x:R.spawn[0],y:R.spawn[1],hp:PL().max,max:PL().max,lv:PL().lv,exp:PL().exp,food:100,bag:bag.slice()}};
    S.openN=open;
    S.npcs=buildRanchNpcs();
    S.log=[S.npcs.length?`妖怪の牧場に来た。妖怪が${S.npcs.length}体、のんびり過ごしている。`:`妖怪の牧場に来た。まだ妖怪を預けていない。`,'入口の横の掲示板で、妖怪玉を預けたり入れ替えたりできる。登録した妖怪が増えるとエリアが広がる。'];
    document.getElementById('again').style.display='none';
    render();return}
  let items=[];
  if(room==='storage'){
    items=[{x:17,y:12,k:'herb'},{x:18,y:12,k:'herb'},{x:20,y:12,k:'rice'}];
    try{const raw=localStorage.getItem('yokaiHome');if(raw)items=JSON.parse(raw)}catch(e){}
  }
  const objs=roomObjs(room);
  const infs=[];
  if(room==='storage'&&CLEAR>=5)['herb','rice','riceL','fire','staff','ring','charm','smoke','para','bomb','pouch'].forEach((k,i)=>infs.push({x:R.x1+2+i,y:R.y1,k,inf:true}));
  items=items.filter(q=>!q.inf&&ITEMS[q.k]);
  {const blocked=(x,y)=>objs.some(o=>o.x===x&&o.y===y)||infs.some(o=>o.x===x&&o.y===y)||(x===R.door[0]&&y===R.door[1])||(x===R.spawn[0]&&y===R.spawn[1]);
   const out=it=>it.x<R.x1||it.x>R.x2||it.y<R.y1||it.y>R.y2||blocked(it.x,it.y);
   const taken=(x,y)=>blocked(x,y)||items.some(q=>!out(q)&&q.x===x&&q.y===y);
   items.filter(out).forEach(it=>{for(let y=R.y1;y<=R.y2;y++)for(let x=R.x1;x<=R.x2;x++)if(!taken(x,y)){it.x=x;it.y=y;return}})}
  items=items.concat(infs);
  const seen=Array.from({length:H},()=>Array(W).fill(false));
  for(let y=R.y1-1;y<=R.y2+1;y++)for(let x=R.x1-1;x<=R.x2+1;x++)seen[y][x]=true;
  let head=`${R.name}に来た。`+(bag.length?'持ち物を持って来た。':'');
  if(room==='safe')head=`ステージ${SAFE_DUN}をクリアした。休憩所で一息つこう。`;
  if(room==='dex')head+=` 像 ${objs.filter(o=>o.kind==='statue').length}/${MON.length+1}`;
  S={home:true,room,floor:0,turn:0,over:false,allies:[],mon:[],walls:[],m:roomMap(R),stairs:{x:R.door[0],y:R.door[1]},seen,items,objs,torches:room==='safe'?[17,21,25].flatMap(y=>[{x:17,y},{x:23,y}]).concat([{x:19,y:3},{x:21,y:3}]):[{x:R.x1+2,y:R.y1-1},{x:R.x2-2,y:R.y1-1}],
     sdun:SAFE_DUN,log:[head,R.tip],
     p:{x:(room==='safe'&&from==='storage')?21:R.spawn[0],y:(room==='safe'&&from==='storage')?23:R.spawn[1],hp:PL().max,max:PL().max,lv:PL().lv,exp:PL().exp,food:100,bag:bag.slice()}};
  document.getElementById('again').style.display='none';
  render();
}
function backToMenu(){backToMenu0();if(checkKyubi()){say('すべての妖怪と絆が結ばれた！九尾の狐が仲間になった！');sfx('recruit');if(curView==='game'&&S)render();if(!memSeen('yokaiCh8'))playStory(null,'ch8')}}
function backToMenu0(){
  if(S&&S.hyaki){ // 百鬼夜行：この挑戦で手に入れた妖怪玉は持ち帰れない。レベルも持ち越さない
    Object.keys(YORB).forEach(id=>{if(!YORB[id].reg)delete YORB[id]});saveOrbs();BAG=[];PCH=[];RET=null;S.over=true;show('menu');return}
  if(S&&S.p&&!S.home){
    S.allies.forEach(a=>{if(a.oid&&YORB[a.oid])YORB[a.oid].hp=Math.max(1,a.hp)});
    const keys=[...S.p.bag,...PCH.flat()].filter(k=>ITEMS[k]&&ITEMS[k].yg),cl=!!(S.cleared&&!S.shrine),done=!!(S.cleared||S.escaped||S.shrine);
    if(cl)keys.forEach(k=>{const o=YORB[ITEMS[k].yg];if(o)o.reg=true});
    if(!done){
      Object.keys(YORB).forEach(id=>{const o=YORB[id];if(!o)return;const inBag=keys.includes('yg'+id)||S.allies.some(a=>a.oid===id);
        if(!inBag)return;
        if(o.reg){o.hp=orbMax(o.n);sendToStorage('yg'+id)}else delete YORB[id]});
      S.p.bag=S.p.bag.filter(k=>!(ITEMS[k]&&ITEMS[k].yg));PCH=PCH.map(a=>a.filter(k=>!(ITEMS[k]&&ITEMS[k].yg)));
    }
    if(!S.shrine){ // 床に置いたまま帰った玉：登録済みは倉庫へ、未登録は消える
      const have=new Set([...S.p.bag,...PCH.flat(),...loadHome().map(q=>q.k)]);
      Object.keys(YORB).forEach(id=>{const k='yg'+id;if(have.has(k)||YORB[id].rn||S.allies.some(a=>a.oid===id))return;if(YORB[id].reg){YORB[id].hp=orbMax(YORB[id].n);sendToStorage(k)}else delete YORB[id]})}
    saveOrbs();
  }
  const reg=[...new Set(S.pending||[])].filter(n=>!DEX.ally[n]);
  BAG=(S.cleared||S.escaped)?S.p.bag.slice():[];if(!(S.cleared||S.escaped))PCH=[];
  reg.forEach(n=>mark('ally',n));
  const toTown=!!S.toTown,S0=S;
  goHome(BAG);
  if(reg.length){say(`図鑑に登録した：${reg.join('、')}`);render()}
  if(!(S0.cleared||S0.escaped)&&!S0.shrine&&CLEAR>=1){BAG=['rice'];RET=null;goHome(BAG,'town');say('気がつくと、町に戻っていた。おにぎりが1つ、懐に入っている。');show('game');render();return}
  if(toTown){RET=null;goHome(BAG,'town');if(!memSeen('yokaiReturn'))playStory(()=>{},'ret');show('game');return}
  if(S0.cleared&&S0.dun>=1){SAFE_DUN=S0.dun;RET=null;goHome(BAG,'safe');show('game');return}
  show('menu');
}
function syncAllies(L){
  if(S&&S.shrine)return;
  L=L||((S&&S.p&&!S.home)?S.p.lv:PL().lv);
  (S&&S.allies||[]).forEach(a=>{
    if(a.lv===L)return;
    const d=L-a.lv;a.lv=L;a.max=Math.max(3,a.max+5*d);a.atk=Math.max(1,a.atk+d);a.exp=0;
    a.hp=d>0?Math.min(a.max,a.hp+5*d):Math.min(a.max,a.hp);
  });
}
function start(bag=[],dun=1){
  const hy=dun===6;
  if(dun===1)bag=[...bag,'rice'];
  if(hy)bag=['rice'];
  syncAllies(hy?1:PL().lv);
  S={dun,maxF:hy?99:DUNGEONS[dun-1].floors,floor:1,turn:0,over:false,allies:[],log:[hy?'百鬼夜行の世界に迷い込んだ。99階を目指そう。':'ダンジョンに足を踏み入れた。'],
     p:(()=>{const q=hy?{lv:1,exp:0,max:30}:PL();return {x:0,y:0,hp:q.max,max:q.max,lv:q.lv,exp:q.exp,food:100,bag:bag.slice()}})()};
  if(hy)S.hyaki=true;
  Object.assign(S,newFloor(1,S.p));placeAllies();
  document.getElementById('again').style.display='none';
  render();floorTitle('floor');autoSave();
  if(dun===1)setTimeout(()=>{if(S&&!S.home&&!S.over)tutor('yokaiTutDun','ダンジョンの遊び方',['1歩動くたびに、敵も1回動く。\n敵にぶつかると攻撃になる。','各階のどこかに階段がある。\n階段を降りて、最深部まで進めばステージクリア。','歩くと満腹度が減り、0になるとHPが減っていく。\nおにぎりで満腹度、薬草でHPが回復する。\nメニューの「持ち物」から使える。','敵を倒すと経験値が入り、レベルが上がる。\nレベルはステージをまたいで引き継がれる。\nやられると持ち物は失うが、レベルは残る。'])},900)
}
const say=t=>{S.log.push(t);if(S.log.length>2)S.log.shift();S.logHide=false;S.logT=performance.now()};
const canMove=(e,dx,dy)=>{
  const nx=e.x+dx,ny=e.y+dy;
  if(!S.m[ny]||!S.m[ny][nx])return false;
  if(S.solid&&S.solid.has(nx+','+ny))return false;
  if(S.walls&&S.walls.length&&S.mon.includes(e)&&S.walls.some(w=>w.x===nx&&w.y===ny))return false;
  if(dx&&dy&&(!S.m[e.y][nx]||!S.m[ny][e.x]))return false;
  return true;
};
const bagMax=()=>15+(S.allies.some(a=>a.n==='からかさ小僧')?2:0)+(S.bagUp||0);
function losClear(x0,y0,x1,y1){
  let dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx-dy,x=x0,y=y0;
  while(!(x===x1&&y===y1)){
    const e2=2*e;if(e2>-dy){e-=dy;x+=sx}if(e2<dx){e+=dx;y+=sy}
    if(x===x1&&y===y1)break;
    if(!S.m[y]||!S.m[y][x])return false;
  }
  return true;
}
function visUpd(){
  const p=S.p,k=p.x+','+p.y+(p.blind>0?'b':'');if(S._vk===k&&S._vm===S.m&&S._vis)return;
  S._vk=k;S._vm=S.m;const v=Array.from({length:H},()=>Array(W).fill(false));
  const cor=!!S.rooms&&!S.rooms.some(r=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h),R=(cor||p.blind>0)?1.5:6.5;
  for(let y=Math.max(0,p.y-7);y<=Math.min(H-1,p.y+7);y++)for(let x=Math.max(0,p.x-7);x<=Math.min(W-1,p.x+7);x++)
    if(Math.hypot(x-p.x,y-p.y)<=R&&losClear(p.x,p.y,x,y))v[y][x]=true;
  S._vis=v;
}
const seeing=(x,y)=>{if(!S||!S.p||!S.m)return false;if(isTown())return true;visUpd();return !!(S._vis[y]&&S._vis[y][x])};
const seeMon=o=>seeing(o.x,o.y)||(S.allies.some(a=>a.n==='一つ目小僧')&&Math.hypot(o.x-S.p.x,o.y-S.p.y)<=12);

function descend(){
  const p=S.p;
  if(S.floor>=S.maxF&&bagUsed(p.bag)>BASEBAG){startTrim(descend);return}
        if(S.floor>=S.maxF){
          S.over=true;sfx('clear');say(S.hyaki?`九尾の狐を倒した！百鬼夜行を踏破した！`:S.boss?`九尾の狐を倒した！ステージ${S.dun}クリア！`:`最深部の階段を降りた！ステージ${S.dun}クリア！`);
          S.toTown=S.dun===1;
          if(S.hyaki){try{localStorage.removeItem(SAVE_HY)}catch(e){}}
          if(S.dun>CLEAR&&!S.hyaki){CLEAR=S.dun;try{localStorage.setItem('yokaiClear',String(CLEAR))}catch(e){}if(S.dun<DUNGEONS.length)say(`ステージ${S.dun+1}が解放された！`);else say('すべてのステージをクリアした！')}
          say(`Lv${p.lv}・仲間${S.allies.length}匹・${S.turn}ターン`);
          if(S.pending&&S.pending.length)say('新しく仲間にした妖怪は、メニューに戻ると図鑑に登録される。');
          S.cleared=true;const ag=document.getElementById('again');ag.textContent=S.hyaki?'ホームへ戻る':S.toTown?'町へ戻る（持ち物を持ち帰る）':'休憩所へ進む（持ち物を持ち帰る）';ag.style.display='block';render();if(S.shrine)playStory(null,'shrine2');else if(S.boss&&!S.hyaki&&!memSeen('yokaiCh7'))playStory(null,'ch7');return;
        }
        S.floor++;sfx('stairs');
        if(S.dun&&(S.hyaki||DUNGEONS[S.dun-1].boss)&&S.floor===S.maxF){Object.assign(S,newBossFloor(p,S.floor));placeAllies();say('ボス部屋に降りた… 九尾の狐が待ち構えている！');render();floorTitle('boss');autoSave();if(!S.hyaki&&!memSeen('yokaiCh6'))playStory(()=>sfx('boss'),'ch6');else sfx('boss');return}
        Object.assign(S,newFloor(S.floor,p));S.boss=false;placeAllies();
        say(`${S.floor}階に降りた。`);render();floorTitle('floor');autoSave();return;
}
function askStairs(){
  S.ask='stairs';render();
  document.querySelector('#stairq .sq-t').innerHTML='階段を見つけた。<br>降りますか？';
  document.getElementById('stairYes').textContent='降りる';document.getElementById('stairNo').textContent='降りない';
  const q=document.getElementById('stairq');q.hidden=false;
}
function askBoss(){
  S.ask='boss';render();
  document.getElementById('lvq').hidden=false;
}
{const _gh=goHome;goHome=function(bag,room,from){const r=_gh.apply(this,arguments);if(room==='town'||room==='ranch'||room==='safe')autoSave();return r}}
function startBossRematch(lv){
  const bag=S.p.bag.slice();
  start(bag,5);
  S.p.lv=lv;S.p.max=30+5*(lv-1);S.p.hp=S.p.max;S.shrine=true;
  S.floor=S.maxF;Object.assign(S,newBossFloor(S.p,S.floor));placeAllies();
  S.log=[`祠の奥で、九尾の狐が待ち構えている！（Lv${lv}）`];sfx('boss');render();floorTitle('boss');
}
(function(){const lq=document.getElementById('lvq');
  lq.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lq.hidden=true;const lv=+b.dataset.lv,go=()=>{S.ask=false;startBossRematch(lv)};playStory(go,'shrine')});
  document.getElementById('lvNo').onclick=()=>{lq.hidden=true;S.ask=false;render()};
})();
(function(){const q=document.getElementById('stairq');
  document.getElementById('stairYes').onclick=()=>{q.hidden=true;const m=S.ask;S.ask=false;if(m==='next'){sfx('stairs');BAG=S.p.bag.slice();if(SAFE_DUN+1>DUNGEONS.length){RET=null;goHome(BAG,'town');show('game')}else startStage(SAFE_DUN+1);return}descend()};
  document.getElementById('stairNo').onclick=()=>{q.hidden=true;const m=S.ask;S.ask=false;if(m==='next'){render();return}endTurn()};
})();
function act(dx,dy,auto,rep){
  if(S.over||S.busy||S.ask||S.gm)return;
  if(performance.now()<(S._lockUntil||0))return;
  if(S.lock&&!auto)return;
  const p=S.p;
  if(p.snare>0){p.snare--;say(p.snare>0?`くくり罠で動けない…（あと${p.snare}ターン）`:'くくり罠から抜け出した！');endTurn();return}
  if(p.freeze>0){p.freeze--;say('体が凍って動けない…');endTurn();return}
  if(immobile())return;
  if(p.conf>0&&(dx||dy)){
    p.conf--;
    const ds=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
    [dx,dy]=ds[rnd(0,7)];say('足がもつれて、思わぬ方向へ…');
  }
  if(dx||dy){
    p.dir=dx>0?'r':dx<0?'l':dy<0?'u':'d';p.fv=[dx,dy];
    if(!canMove(p,dx,dy))return;
    const nx=p.x+dx,ny=p.y+dy,o=S.mon.find(q=>q.x===nx&&q.y===ny);
    if(o){
      if(rep)return;{const _n=performance.now();if(_n-(S._atkT||0)<500)return;S._atkT=_n}
      lunge(p,o);if(dodge()){dmg(o,'MISS','m');sfx('step');say(`${o.n}は攻撃をかわした！`)}else{const d=Math.max(1,2+p.lv+rnd(0,2)-armorOf(o));o.hp-=d;dmg(o,d,'d');sfx('hit');addFx(o.x,o.y,'sl');say(`${o.n}に${d}のダメージ！`);
      if(o.hp<=0)kill(o)}
    }else{
      const np=(S.npcs||[]).find(q=>q.x===nx&&q.y===ny);
      if(np){const L=['のんびりしている。','こちらを見て、うれしそうにしている。','ひなたぼっこをしている。','あくびをした。','草の匂いをかいでいる。'];say(`${np.n}（${ROLE[np.n]||''}）は${L[rnd(0,L.length-1)]}`);sfx('ui');render();return}
      const ob=(S.objs||[]).find(q=>q.x===nx&&q.y===ny);
      if(ob&&!ob.step){interact(ob);return}
      const al=S.allies.find(q=>q.x===nx&&q.y===ny);if(al){al.x=p.x;al.y=p.y}
      if(S.home&&isTown())townDust(p.x,p.y);
      p.x=nx;p.y=ny;p.flip=!p.flip;sfx(S.home&&isTown()?townStepKind(nx,ny):'step');
      {const _so=ob&&ob.step?ob:null;if(_so){render();interact(_so);return}}
      const i=S.items.findIndex(q=>q.x===nx&&q.y===ny);
      if(i>=0){
        if(S.items[i].k==='bag'){S.items.splice(i,1);S.bagUp=(S.bagUp||0)+2;S.gotBag=true;say('カバンを手に入れた！持ち物の枠が2つ増えた。');sfx('pick')}
        else if(canAdd(S.items[i].k)){const it=S.items[i].inf?S.items[i]:S.items.splice(i,1)[0];p.bag.push(it.k);if(ITEMS[it.k].yg&&YORB[ITEMS[it.k].yg])(S.pending=S.pending||[]).push(YORB[ITEMS[it.k].yg].n);sfx('pick');say(`${ITEMS[it.k].n}を拾った。`)}
        else say('持ち物がいっぱいだ。');
      }
      const tr=(S.traps||[]).find(q=>q.x===nx&&q.y===ny);if(tr)springTrap(tr);
      if(nx===S.stairs.x&&ny===S.stairs.y){
        if(S.home){const R=ROOMS[S.room];BAG=p.bag.slice();saveHome();if(S.room==='town'){RET=null;goHome(BAG,'ranch','town');return}if(S.room==='ranch'){p.x=R.door[0];p.y=R.door[1]-1;show('menu');return}if(RET){const r=RET;RET=null;if(r==='menu'){show('menu');return}goHome(BAG,r,S.room);return}goHome(BAG,'town',S.room);return}
        if(!auto){askStairs();return}
        descend();return;
      }
    }
  }else if(!auto&&!S.home&&S.stairs&&p.x===S.stairs.x&&p.y===S.stairs.y){askStairs();return}
  endTurn();
}
const occ=(x,y)=>(S.p.x===x&&S.p.y===y)||S.mon.some(q=>q.x===x&&q.y===y)||S.allies.some(q=>q.x===x&&q.y===y);
const adj=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y))===1&&canMove(a,Math.sign(b.x-a.x),Math.sign(b.y-a.y));
function stepToward(e,tx,ty){
  const sx=Math.sign(tx-e.x),sy=Math.sign(ty-e.y);
  for(const [mx,my] of [[sx,sy],[sx,0],[0,sy]]){
    if(!(mx||my)||!canMove(e,mx,my)||occ(e.x+mx,e.y+my))continue;
    e.x+=mx;e.y+=my;face(e,mx,my);e.flip=!e.flip;return true;
  }
  return false;
}
function chase(e,tx,ty){return bfsStep(e,tx,ty)||stepToward(e,tx,ty)}
function bfsStep(e,tx,ty){
  const key=(x,y)=>y*W+x,prev=new Map([[key(e.x,e.y),null]]),q=[[e.x,e.y]];
  const ds=[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]];let goal=null;
  for(let h=0;h<q.length&&h<1300&&!goal;h++){
    const [x,y]=q[h];
    for(const [dx,dy] of ds){
      const nx=x+dx,ny=y+dy,k=key(nx,ny);
      if(prev.has(k)||Math.max(Math.abs(nx-e.x),Math.abs(ny-e.y))>45||!S.m[ny]||!S.m[ny][nx])continue;
      if(dx&&dy&&(!S.m[y][nx]||!S.m[ny][x]))continue;
      if(S.walls&&S.walls.some(w=>w.x===nx&&w.y===ny))continue;
      if(nx===tx&&ny===ty){prev.set(k,[x,y]);goal=[nx,ny];break}
      if(occ(nx,ny))continue;
      prev.set(k,[x,y]);q.push([nx,ny]);
    }
  }
  if(!goal)return false;
  let c=goal;while(prev.get(key(c[0],c[1]))&&(prev.get(key(c[0],c[1]))[0]!==e.x||prev.get(key(c[0],c[1]))[1]!==e.y))c=prev.get(key(c[0],c[1]));
  const mx=c[0]-e.x,my=c[1]-e.y;if(!(mx||my)||occ(c[0],c[1]))return false;
  e.x=c[0];e.y=c[1];face(e,mx,my);e.flip=!e.flip;return true;
}
function placeAllies(){
  const p=S.p;
  S.allies.forEach(a=>{a.x=a.y=-9});
  S.allies.forEach(a=>{
    for(let r=1;r<=3;r++){
      const c=[];
      for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=p.x+dx,y=p.y+dy;if(S.m[y]&&S.m[y][x]&&!occ(x,y))c.push([x,y])}
      if(c.length){const [x,y]=c[rnd(0,c.length-1)];a.x=x;a.y=y;return}
    }
  });
}
function giveExp(e,amt,isP){
  if(!isP)return;
  e.exp=(e.exp||0)+amt;
  const need=()=>e.lv*(isP?13:10);
  while(e.exp>=need()){
    e.exp-=need();e.lv++;
    if(isP){e.max+=5;e.hp=Math.min(e.max,e.hp+5);sfx('lvup');addFx(e.x,e.y,'lvup');addFx(e.x,e.y,'dmg',120,{v:'LEVEL UP!',tp:'c'});setTimeout(()=>showCutin(S.p.lv),260);syncAllies(e.lv);say(`レベル${e.lv}に上がった！`)}
    else{e.max+=5;e.hp=Math.min(e.max,e.hp+5);e.atk++;say(`${dn(e)}がレベル${e.lv}に上がった！`)}
  }
  if(isP)savePL();
}
function kill(o,killer=null){
  S.mon=S.mon.filter(q=>q!==o);
  if(o.loot){if(placeItem(o.x,o.y,o.loot))say(`${o.n}が盗んだ${ITEMS[o.loot].n}を取り返した！`);else say(`${o.n}が盗んだ${ITEMS[o.loot].n}は、どこかへ転がっていった…`)}
  if(o.lootGold){addGold(o.lootGold);say(`${o.n}から${o.lootGold}両を取り返した！`)}
  if((o.sk||o.n)==='付喪神'&&placeItem(o.x,o.y,'dispel'))say('付喪神は解呪の巻物を落とした！');
sfx('kill');addFx(o.x,o.y,'burst',HITDL+40,{big:!!o.boss});if(o.boss)hitShake(true);
  if(o.boss&&S.bossStairs){S.stairs=S.bossStairs;say('九尾の狐を倒した！奥に階段が現れた。')}
  if(eqOn('ring')&&Math.random()<0.1&&!S.items.some(q=>q.x===o.x&&q.y===o.y)&&!(S.traps||[]).some(q=>q.x===o.x&&q.y===o.y)&&!(o.x===S.stairs.x&&o.y===S.stairs.y)){S.items.push({x:o.x,y:o.y,k:'rice'});say(`${o.n}はおにぎりを落とした！`)}
  const base=5*(o.t+1)*(o.var?VAR[o.var].exp:1);say(`${o.n}を倒した！`);if(!S.shrine&&!S.hyaki&&!o.boss){const gd=Math.max(1,Math.round(3*(o.t+1)*(o.var?VAR[o.var].exp:1)*(1+0.25*((S.dun||1)-1))));addGold(gd);S.gold=(S.gold||0)+gd;say(`${gd}両を手に入れた。`)}
  giveExp(S.p,(killer?base/2:base)*((S.dun||1)>=2&&!S.shrine?1.3:1),true);
  S.allies.forEach(a=>giveExp(a,(a===killer?base:base*0.75)*((S.dun||1)>=2&&!S.shrine?1.3:1),false));
  if(!o.boss&&!killer&&!S.shrine&&Math.random()<RATE[o.t]*(S.allies.some(a=>a.n==='座敷童子')?1.5:1)){
    const bm=MON.find(m=>m.n===(o.sk||o.n));
    if(bm&&bm.n!=='九尾の狐'&&orbCount(bm.n)<3){
      const k=newOrb(bm.n);if(!placeItem(o.x,o.y,k))say('玉が転がって、どこかへ消えた…');
      else{sfx('recruit');say(`${bm.n}が妖怪玉を落とした！`);setTimeout(()=>tutor('yokaiTutAlly','妖怪玉について',['倒した敵が、たまに「妖怪玉」を落とす。拾って持ち物から使うと、その妖怪を呼び出せる。\n（ボスは落とさない）','フィールドに出せる妖怪は3体まで。呼び出した玉をもう一度使うと、玉に戻せる。玉の中では体力がゆっくり回復する。','妖怪が倒されると、玉は砕けて失われる。ただし、玉を持ったままステージをクリアすると倉庫に登録され、その後は倒されても倉庫に送られる。','妖怪のレベルは主人公と同じになる。持ち物の玉を選ぶと、特徴も見られる。']),500)}
    }
  }
}
const eqOn=k=>!!(S&&S.p&&S.p.eq&&S.p.eq[k]&&S.p.bag.includes(k));
function toggleEquip(i){
  const p=S.p,k=p.bag[i];S.selIdx=null;if(!k||!ITEMS[k].eq)return;
  if(p.seal){say('道具が封印されていて装備できない！解呪の巻物が必要だ。');render();return}
  if(immobile())return;
  p.eq=p.eq||{};sfx('equip');
  if(p.eq[k]){p.eq[k]=false;say(`${ITEMS[k].n}を外した。`)}
  else{p.eq[k]=true;say(`${ITEMS[k].n}を装備した。`+(k==='ring'?'敵がおにぎりを落とすことがある。':'倒れても一度だけ復活する。'))}
  endTurn();
}
function dropItem(i){
  const p=S.p,k=p.bag[i];S.selIdx=null;
  if(S.over||S.busy||!k)return;
  if(S.home&&S.room!=='storage'){say('ここには置けない。物は倉庫で扱おう。');render();return}
  if(S.items.some(q=>q.x===p.x&&q.y===p.y)){say('ここにはすでに物が置いてある。');render();return}
  if(pouchLocked(k,i)){render();return}
  if(ITEMS[k].yg&&S.allies.some(q=>q.oid===ITEMS[k].yg)){say('呼び出している間は置けない。先に玉に戻そう。');render();return}
  p.bag.splice(i,1);if(p.eq&&!p.bag.includes(k))p.eq[k]=false;S.items.push({x:p.x,y:p.y,k});say(`${ITEMS[k].n}を置いた。`);endTurn();
}
function swapFoot(i){
  const p=S.p,k=p.bag[i],u=underFoot();S.selIdx=null;
  if(S.over||S.busy||!k||!u||u.inf)return;
  if(S.home&&S.room!=='storage'){say('ここでは交換できない。');render();return}
  if(pouchLocked(k,i)){render();return}
  if(ITEMS[k].yg&&S.allies.some(q=>q.oid===ITEMS[k].yg)){say('呼び出している間は交換できない。先に玉に戻そう。');render();return}
  const old=p.bag.slice();p.bag.splice(i,1);
  if(!canAdd(u.k)){p.bag=old;say('持ち物がいっぱいで、交換できない。');render();return}
  p.bag.splice(i,0,u.k);if(p.eq&&!p.bag.includes(k))p.eq[k]=false;
  S.items.splice(S.items.indexOf(u),1);S.items.push({x:p.x,y:p.y,k});
  if(ITEMS[u.k].yg&&YORB[ITEMS[u.k].yg])(S.pending=S.pending||[]).push(YORB[ITEMS[u.k].yg].n);
  sfx('pick');say(`${ITEMS[k].n}と${ITEMS[u.k].n}を交換した。`);endTurn();
}
function useItem(i){
  if(S.over||S.busy||S.ask)return;
  const p=S.p,k=p.bag[i];S.selIdx=null;
  if(k&&p.seal&&k!=='dispel'){say('道具が封印されていて使えない！解呪の巻物が必要だ。');render();return}
  if(k&&(p.para>0||p.sleep>0)){S.gm=null;if(immobile())return}
  if(ITEMS[k]&&ITEMS[k].yg){S.gm=null;renderGMenu();useOrb(i);return}
  if(ITEMS[k]&&ITEMS[k].eq)return;
  if(k==='pouch'){S.gm='pouch';S.selIdx=null;renderGMenu();return}
  if(k==='para'||k==='bomb'){say('投げて使う道具だ。装備して、投げるボタンで使おう。');render();return}
  if(k==='smoke'){
    if(S.home){say('ここでは使えない。');render();return}
    if(!warpTo(p)){say('煙は何も起こさなかった。');render();return}
    sfx('warp');say('煙玉を使った！煙に巻かれて、どこかへ飛ばされた。');markWalk();
  }
  if(k==='staff'){
    if(!S.home&&bagUsed(p.bag)-1>BASEBAG){startTrim(()=>{const j=S.p.bag.indexOf('staff');if(j>=0)useItem(j)});return}
    p.bag.splice(i,1);S.over=true;S.escaped=true;
    if(S.home){S.over=false;S.escaped=false;p.bag.splice(i,0,k);say('ここでは使えない。ダンジョンの中で使おう。');render();return}
    sfx('staff');say('道標の杖を掲げた！光に導かれて、ダンジョンを脱出した。持ち物は無事だ。');
    if(S.pending&&S.pending.length)say('新しく仲間にした妖怪は、メニューに戻ると図鑑に登録される。');
    const ag=document.getElementById('again');ag.textContent='メニューに戻る（持ち物を持ち帰る）';ag.style.display='block';render();return;
  }
  if(k==='sConf'||k==='sBlind'||k==='sSleep'||k==='sWarp'){if(S.home){say('ここでは使えない。');render();return}scrollUse(k)}
  if(k==='dispel'){if(!p.seal){say('今は封印されていない。');render();return}p.seal=0;sfx('heal');say('解呪の巻物を読んだ！道具の封印が解けた。')}
  if(k==='riceBad'){p.food=Math.min(100,p.food+25);p.hp=Math.max(1,p.hp-4);sfx('hurt');say('腐ったおにぎりを食べてしまった…満腹度は少し回復したが、お腹を壊してHPが減った。')}
  if(k==='herb'){{const b0=p.hp;p.hp=Math.min(p.max,p.hp+25);if(p.hp>b0)dmg(p,p.hp-b0,'h')}p.food=Math.min(100,p.food+5);sfx('heal');say('薬草を食べた。HPが回復して、満腹度も5回復した。')}
  if(k==='rice'){p.food=Math.min(100,p.food+60);sfx('eat');say('おにぎり（小）を食べた。満腹度が回復した。')}
  if(k==='riceL'){p.food=100;sfx('eat');say('おにぎり（大）を食べた。満腹度が全回復した！')}
  if(k==='fire'){
    sfx('fire');say('巻物から炎が広がった！');addFx(p.x,p.y,'fire');
    S.mon.filter(o=>seeing(o.x,o.y)).forEach(o=>{addFx(o.x,o.y,'flame',150);const fd=8+2*p.lv;o.hp-=fd;dmg(o,fd,'d',150);if(o.hp<=0)kill(o)});
  }
  p.bag.splice(i,1);endTurn();
}
function lineClear(a,b,range){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(Math.abs(dx),Math.abs(dy));
  if(d<2||d>range||!(dx===0||dy===0||Math.abs(dx)===Math.abs(dy)))return false;
  const sx=Math.sign(dx),sy=Math.sign(dy);
  for(let k=1;k<d;k++){const x=a.x+sx*k,y=a.y+sy*k;if(!S.m[y]||!S.m[y][x]||occ(x,y)||S.walls.some(w=>w.x===x&&w.y===y))return false}
  return true;
}
function wander(e){
  const ds=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],[dx,dy]=ds[rnd(0,7)];
  if(canMove(e,dx,dy)&&!occ(e.x+dx,e.y+dy)){e.x+=dx;e.y+=dy;face(e,dx,dy);e.flip=!e.flip}
}
const dodge=()=>Math.random()<0.05;
function inflict(src,tgt,name){
  if(src.conf&&Math.random()<src.conf&&!(tgt.conf>0)){tgt.conf=2;say(`${name}は混乱した！`)}
  if(src.freeze&&Math.random()<src.freeze&&!(tgt.freeze>0)){tgt.freeze=2;say(`${name}は凍りついた！`)}
  if(src.bleed&&Math.random()<src.bleed&&!(tgt.bleed>0)){tgt.bleed=3;tgt.bleedBy=src.src||null;say(`${name}は出血した！`)}
  applyInf(src,tgt,name);
}
const AINF={blind:'conf',hungry:'slow',rot:'slow',steal:'sleep',gsteal:'para',seal:'conf'};
function roomFoes(){
  const p=S.p,r=S.rooms&&S.rooms.find(r=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h);
  return S.mon.filter(o=>r?(o.x>=r.x&&o.x<r.x+r.w&&o.y>=r.y&&o.y<r.y+r.h):seeing(o.x,o.y))}
function scrollUse(k){
  const L=roomFoes(),nm={sConf:'混乱',sBlind:'盲目',sSleep:'睡眠',sWarp:'転送'}[k];
  sfx(k==='sWarp'?'warp':'equip');
  if(!L.length){say(`${ITEMS[k].n}を読んだ。しかし、部屋に敵はいなかった。`);return}
  let n=0;
  for(const o of L){
    if(o.boss){addFx(o.x,o.y,'spark');continue}
    n++;
    if(k==='sConf'){o.conf=5;addFx(o.x,o.y,'ambush')}
    else if(k==='sBlind'){o.blind=rnd(6,10);addFx(o.x,o.y,'warp')}
    else if(k==='sSleep'){o.sleep=rnd(4,7);addFx(o.x,o.y,'ambush')}
    else if(k==='sWarp'){addFx(o.x,o.y,'warp');if(!warpTo(o))n--}
  }
  say(n?`${ITEMS[k].n}を読んだ！部屋の敵${n}体が${k==='sWarp'?'どこかへ飛ばされた':nm+'した'}！`:`${ITEMS[k].n}を読んだが、効かなかった。`)}
function immobile(){const p=S.p;
  if(p.para>0){p.para--;if(p.para<=0)p.imm=4;say('体がしびれて動けない…');endTurn();return true}
  if(p.sleep>0){p.sleep--;if(p.sleep<=0)p.imm=4;say('ぐっすり眠っている…');endTurn();return true}
  return false}
function knockback(att,tgt,n=3){
  const a=att.src||att,dx=Math.sign(tgt.x-a.x),dy=Math.sign(tgt.y-a.y);if(!dx&&!dy)return;
  let mv=0;
  for(let i=0;i<n;i++){
    const nx=tgt.x+dx,ny=tgt.y+dy;
    if(!canMove(tgt,dx,dy)||occ(nx,ny)||(S.walls||[]).some(w=>w.x===nx&&w.y===ny)||(S.stairs&&nx===S.stairs.x&&ny===S.stairs.y))break;
    tgt.x=nx;tgt.y=ny;mv++;
  }
  if(mv){addFx(tgt.x,tgt.y,'warp');sfx('step');say(tgt===S.p?'吹き飛ばされた！':`${dn(tgt)}は吹き飛ばされた！`);if(tgt===S.p)try{markWalk()}catch(e){}}
}
function thiefRun(o){if(warpTo(o))o.flee=true;else o.flee=true}
function stealItem(o){
  const p=S.p;if(o.loot||o.lootGold)return;
  const c=[];p.bag.forEach((k,i)=>{if(!ITEMS[k]||ITEMS[k].yg||k==='pouch'||(p.eq&&p.eq[k]))return;c.push(i)});
  if(!c.length){say(`${o.n}は盗もうとしたが、盗めるものがなかった。`);return}
  const i=c[rnd(0,c.length-1)],k=p.bag.splice(i,1)[0];
  o.loot=k;thiefRun(o);say(`${o.n}に${ITEMS[k].n}を盗まれた！倒せば取り返せる。`);sfx('trap')}
function stealGold(o){
  if(o.loot||o.lootGold)return;
  const g=getGold();if(g<=0){say(`${o.n}は盗もうとしたが、お金がなかった。`);return}
  const a=Math.min(g,Math.min(100,Math.max(10,Math.round(g*0.12))));
  addGold(-a);o.lootGold=a;thiefRun(o);say(`${o.n}に${a}両を盗まれた！倒せば取り返せる。`);sfx('trap')}
function rotRice(){
  const p=S.p,c=[];p.bag.forEach((k,i)=>{if(k==='rice'||k==='riceL')c.push(i)});
  if(!c.length)return;
  const i=c[rnd(0,c.length-1)];p.bag[i]='riceBad';say('おにぎりが腐ってしまった！')}
function applyInf(src,tgt,name){
  const F=src.inf;if(!F)return;
  const att=src.src||src,p=S.p,isP=tgt===p;
  for(const k of Object.keys(F)){
    if(Math.random()>=F[k])continue;
    if(isP){
      const imm=p.imm>0||p.para>0||p.sleep>0;
      if(k==='para'){if(!imm){p.para=rnd(2,4);say('体がしびれて動けなくなった！')}}
      else if(k==='sleep'){if(!imm){p.sleep=rnd(2,4);say('強烈な眠気が襲う…眠ってしまった！')}}
      else if(k==='slow'){if(!(p.slow>0)){p.slow=rnd(6,10);say('体が重い…動きが鈍くなった！')}}
      else if(k==='blind'){if(!(p.blind>0)){p.blind=rnd(8,14);say('目の前が真っ暗になった！')}}
      else if(k==='conf'){if(!(p.conf>0)){p.conf=2;say('あなたは混乱した！')}}
      else if(k==='hungry'){p.food=Math.max(0,p.food-15);say('腹がぐうっと鳴った！満腹度が下がった。')}
      else if(k==='rot')rotRice();
      else if(k==='steal')stealItem(att);
      else if(k==='gsteal')stealGold(att);
      else if(k==='knock')knockback(att,p);
      else if(k==='seal'){if(!p.seal){p.seal=1;say('道具が封印された！解呪の巻物が必要だ。')}}
    }else{
      const kk=AINF[k]||k;
      if(kk==='para'){if(!(tgt.para>0)){tgt.para=rnd(2,4);say(`${name}は麻痺した！`)}}
      else if(kk==='sleep'){if(!(tgt.sleep>0)){tgt.sleep=rnd(2,4);say(`${name}は眠ってしまった！`)}}
      else if(kk==='slow'){if(!(tgt.slow>0)){tgt.slow=rnd(6,10);say(`${name}は鈍足になった！`)}}
      else if(kk==='conf'){if(!(tgt.conf>0)){tgt.conf=2;say(`${name}は混乱した！`)}}
      else if(kk==='knock')knockback(att,tgt);
    }
  }
}
function allyDie(a){
  S.allies=S.allies.filter(q=>q!==a);
  say(`仲間の${dn(a)}がやられた…`);
  if(a.oid&&YORB[a.oid])orbLost(a.oid);
}
function tick(){
  const p=S.p;
  S.walls.forEach(w=>w.t--);S.walls=S.walls.filter(w=>w.t>0);
  if(p.bleed>0){p.bleed--;p.hp--;dmg(p,1,'p');say('出血で1のダメージ。')}
  for(const k of p.bag){const it=ITEMS[k];if(it&&it.yg&&!S.allies.some(a=>a.oid===it.yg)){const o=YORB[it.yg];if(o){const mx=orbMax(o.n);o.hp=Math.min(mx,o.hp+mx/80)}}}
  for(const a of [...S.allies])if(a.bleed>0){a.bleed--;a.hp--;if(a.hp<=0)allyDie(a)}
  for(const o of [...S.mon])if(o.bleed>0){o.bleed--;o.hp--;if(o.hp<=0)kill(o,o.bleedBy||null)}
}
function allyAct(a){
  const p=S.p;
  if(a.n==='九尾の狐'){
    if(a.warpCd>0)a.warpCd--;
    const engaged=S.mon.some(o=>Math.max(Math.abs(o.x-a.x),Math.abs(o.y-a.y))<=5);
    if(!(a.warpCd>0)&&!engaged&&Math.max(Math.abs(p.x-a.x),Math.abs(p.y-a.y))>=10){
      let c=[];
      for(let r=1;r<=3&&!c.length;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=p.x+dx,y=p.y+dy;if(S.m[y]&&S.m[y][x]&&!occ(x,y)&&!(x===S.stairs.x&&y===S.stairs.y)&&!S.walls.some(w=>w.x===x&&w.y===y))c.push([x,y])}
      if(c.length){const [x,y]=c[rnd(0,c.length-1)];addFx(a.x,a.y,'warp');a.x=x;a.y=y;addFx(x,y,'warp');sfx('warp');a.warpCd=10;say('九尾の狐が主人公のそばへワープした！');return}
    }
  }
  const spw=MON.find(m=>m.n===a.n)||{};
  if(spw.wall){
    if(a.cd>0)a.cd--;
    else{
      const m=S.mon.filter(o=>{const d=Math.max(Math.abs(o.x-p.x),Math.abs(o.y-p.y));return d>=2&&d<=5}).sort((u,v)=>Math.hypot(u.x-p.x,u.y-p.y)-Math.hypot(v.x-p.x,v.y-p.y))[0];
      if(m){
        const sx=Math.sign(p.x-m.x),sy=Math.sign(p.y-m.y);
        for(const [mx,my] of [[sx,sy],[sx,0],[0,sy]]){
          const x=m.x+mx,y=m.y+my;
          if(!(mx||my)||!S.m[y]||!S.m[y][x]||occ(x,y)||(x===S.stairs.x&&y===S.stairs.y))continue;
          S.walls.push({x,y,t:4});a.cd=6;say('ぬりかべが敵の前に立ちはだかった！');return;
        }
      }
    }
  }
  const roomIdx=(x,y)=>S.rooms?S.rooms.findIndex(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h):-1;
  const foe=S.mon.map(o=>({o,d:Math.max(Math.abs(o.x-a.x),Math.abs(o.y-a.y)),h:Math.max(Math.abs(o.x-p.x),Math.abs(o.y-p.y))})).filter(r=>{
    if(r.d<=1)return true;
    if(r.h>6)return false;
    if(!S.rooms)return r.h<=5;
    const rp=roomIdx(p.x,p.y);return (rp>=0&&rp===roomIdx(r.o.x,r.o.y))||r.h<=3;
  }).sort((u,v)=>u.d-v.d)[0];
  if(foe&&adj(a,foe.o)){
    face(a,Math.sign(foe.o.x-a.x),Math.sign(foe.o.y-a.y));
    const sp=MON.find(m=>m.n===a.n)||{};
    for(let k=0;k<(sp.hits||1)&&foe.o.hp>0;k++){
      if(dodge()){lunge(a,foe.o);dmg(foe.o,'MISS','m');say(`${foe.o.n}は${dn(a)}の攻撃をかわした！`);continue}
      let d=a.atk+rnd(0,1);const c=Math.random()<(sp.crit||0);if(c)d*=2;d=Math.max(1,d-armorOf(foe.o));
      lunge(a,foe.o);foe.o.hp-=d;dmg(foe.o,d,c?'c':'d');sfx('hit',0.5);addFx(foe.o.x,foe.o.y,c?'slc':'sl');say(`${dn(a)}が${foe.o.n}に${c?'急所で':''}${d}のダメージ！`);inflict({...sp,src:a},foe.o,foe.o.n);
    }
    if(foe.o.hp<=0)kill(foe.o,a);
  }else if(foe&&(MON.find(m=>m.n===a.n)||{}).breath&&foe.d>=2&&foe.d<=MON.find(m=>m.n===a.n).breath&&losClear(a.x,a.y,foe.o.x,foe.o.y)){
    const sb=MON.find(m=>m.n===a.n),dd=foe.d;
    for(let i=1;i<=dd;i++)addFx(Math.round(a.x+(foe.o.x-a.x)*i/dd),Math.round(a.y+(foe.o.y-a.y)*i/dd),'flame',i*55);
    const v=sb.fixd||4;foe.o.hp-=v;dmg(foe.o,v,'d',dd*55);addFx(foe.o.x,foe.o.y,'flame',dd*55);say(`${dn(a)}が火を吐いた！${foe.o.n}に${v}のダメージ！`);
    if(foe.o.hp<=0)kill(foe.o,a);
  }else if(foe&&(MON.find(m=>m.n===a.n)||{}).range&&lineClear(a,foe.o,MON.find(m=>m.n===a.n).range)){
    const rn=(MON.find(m=>m.n===a.n)||{}).rn||'傘';
    if(dodge()){lunge(a,foe.o);dmg(foe.o,'MISS','m');say(`${foe.o.n}は${dn(a)}の${rn}をかわした！`)}else{const d=Math.max(1,a.atk+rnd(0,1)-armorOf(foe.o));lunge(a,foe.o);foe.o.hp-=d;dmg(foe.o,d,'d');addFx(foe.o.x,foe.o.y,'sl');say(`${dn(a)}の${rn}が${foe.o.n}に${d}のダメージ！`);
    if(foe.o.hp<=0)kill(foe.o,a)}
  }else if(foe)chase(a,foe.o.x,foe.o.y);
  else if(Math.max(Math.abs(p.x-a.x),Math.abs(p.y-a.y))>1)chase(a,p.x,p.y);
}
function monAct(o){
  const p=S.p,d=Math.max(Math.abs(p.x-o.x),Math.abs(p.y-o.y)),ta=S.allies.find(a=>adj(o,a));
  if(o.flee&&(o.loot||o.lootGold)){
    let best=null,bd=-1;
    for(const [dx,dy] of [[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]]){
      if(!canMove(o,dx,dy)||occ(o.x+dx,o.y+dy))continue;
      const dd=Math.hypot(o.x+dx-p.x,o.y+dy-p.y);if(dd>bd){bd=dd;best=[dx,dy]}
    }
    if(best&&bd>=Math.hypot(o.x-p.x,o.y-p.y)-0.01){o.x+=best[0];o.y+=best[1];face(o,best[0],best[1]);o.flip=!o.flip;return}
  }
  if(adj(o,p)){
    face(o,Math.sign(p.x-o.x),Math.sign(p.y-o.y));
    for(let k=0;k<(o.hits||1)&&p.hp>0;k++){
      if(Math.random()<(o.blind>0?0.3:0.75)&&!dodge()){lunge(o,p);let v=Math.max(1,o.atk+rnd(-1,1));const c=Math.random()<(o.crit||0);if(c)v*=2;p.hp-=v;dmg(p,v,c?'pc':'p');sfx('hurt');addFx(p.x,p.y,c?'slc':'slr');say(`${o.n}の攻撃！${c?'急所に当たった！':''}${v}のダメージ。`);inflict(o,p,'あなた')}
      else{dmg(p,'MISS','m');say(`${o.n}の攻撃は外れた。`)}
    }
  }else if(o.boss&&d<=6&&losClear(o.x,o.y,p.x,p.y)&&Math.random()<0.45){
    face(o,Math.sign(p.x-o.x),Math.sign(p.y-o.y));
    for(let i=1;i<=d;i++)addFx(Math.round(o.x+(p.x-o.x)*i/d),Math.round(o.y+(p.y-o.y)*i/d),'flame',i*55);
    if(Math.random()<0.85&&!dodge()){const v=Math.max(1,Math.round(o.atk*0.8)+rnd(-1,1));p.hp-=v;dmg(p,v,'p',d*55);sfx('hurt');addFx(p.x,p.y,'flame',d*55);say(`${o.n}の狐火！${v}のダメージ。`)}
    else{dmg(p,'MISS','m',d*55);say(`${o.n}の狐火は外れた。`)}
  }else if(o.breath&&d>=2&&d<=o.breath&&losClear(o.x,o.y,p.x,p.y)&&Math.random()<0.6){
    face(o,Math.sign(p.x-o.x),Math.sign(p.y-o.y));
    for(let i=1;i<=d;i++)addFx(Math.round(o.x+(p.x-o.x)*i/d),Math.round(o.y+(p.y-o.y)*i/d),'flame',i*55);
    const v=o.fixd||4;p.hp-=v;dmg(p,v,'p',d*55);sfx('hurt');addFx(p.x,p.y,'flame',d*55);say(`${o.n}が火を吐いた！${v}のダメージ。`);
  }else if(o.range&&lineClear(o,p,o.range)){
    if(Math.random()<0.75&&!dodge()){const v=Math.max(1,o.atk+rnd(-1,1));p.hp-=v;dmg(p,v,'p');sfx('hurt');addFx(p.x,p.y,'slr');say(`${o.n}の${o.rn||'傘'}${o.rv||'が飛んできた！'}${v}のダメージ。`);inflict(o,p,'あなた')}
    else{dmg(p,'MISS','m');say(`${o.n}の${o.rn||'傘'}は外れた。`)}
  }else if(ta){
    lunge(o,ta);if(dodge()){dmg(ta,'MISS','m');say(`${dn(ta)}は${o.n}の攻撃をかわした！`)}else{addFx(ta.x,ta.y,'slr');{const v=Math.max(1,o.atk-1-armorOf(ta));ta.hp-=v;dmg(ta,v,'p')}inflict(o,ta,dn(ta));
    if(ta.hp<=0)allyDie(ta)}
  }else if(d<=10||o.bell>0){if(o.bell>0)o.bell--;chase(o,p.x,p.y)}
}
function npcStep(){
  if(!S||!S.home||!S.npcs||!S.npcs.length)return;
  const R=ROOMS[S.room],ds=[[1,0],[-1,0],[0,1],[0,-1]];
  for(const o of S.npcs){
    if(Math.random()<0.55)continue;
    const [dx,dy]=ds[rnd(0,3)],nx=o.x+dx,ny=o.y+dy;face(o,dx,dy);
    if(!S.m[ny]||!S.m[ny][nx])continue;
    if(S.npcs.some(q=>q!==o&&q.x===nx&&q.y===ny)||(S.p.x===nx&&S.p.y===ny))continue;
    if((S.objs||[]).some(q=>q.x===nx&&q.y===ny)||(nx===S.stairs.x&&ny===S.stairs.y))continue;
    o.x=nx;o.y=ny;o.flip=!o.flip}
}
setInterval(()=>{try{if(S&&S.home&&isTown()&&curView==='game'&&!document.hidden&&performance.now()>ANIM_UNTIL+40&&!FADING)renderLite()}catch(e){}},110);
setInterval(()=>{if(S&&S.home&&S.room==='ranch'&&curView==='game'&&!S.gm&&!S.ask&&!S.busy&&!document.hidden){npcStep();render()}},1000);
function endTurn(){
  if(S.home){saveHome();npcStep();render();return}
  const p=S.p;S.turn++;
  for(const a of [...S.allies]){
    if(a.slow>0)a.slow--;a.acc=(a.acc||0)+spdOf(a.n)*(a.slow>0?0.5:1);
    while(a.acc>=1&&S.allies.includes(a)){a.acc--;if(a.para>0){a.para--;continue}if(a.sleep>0){a.sleep--;continue}if(a.freeze>0){a.freeze--;continue}if(a.conf>0){a.conf--;wander(a);continue}allyAct(a)}
  }
  const hasFx=S.fx&&S.fx.some(q=>performance.now()-q.t<260);
  if(hasFx&&!S.over){S.busy=true;render();setTimeout(()=>{S.busy=false;if(!S.over)endTurn2()},420)}else endTurn2();
}
function endTurn2(){const _h=S.p.hp;endTurn2b();if(S.p.hp<_h||S.mon.some(m=>m._lg&&performance.now()-m._lg.t<LUNGE_MS))S._lockUntil=performance.now()+460}
function endTurn2b(){
  const p=S.p;
  if(S.allies.some(a=>a.n==='ぬらりひょん'))for(const o of S.mon)if(!(o.conf>0)&&Math.hypot(o.x-p.x,o.y-p.y)<=7&&Math.random()<0.25)o.conf=1;
  for(const o of [...S.mon]){
    if(o.slow>0)o.slow--;if(o.blind>0)o.blind--;o.acc=(o.acc||0)+(o.spd||1)*(o.slow>0?0.5:1)*(p.slow>0?2:1);
    while(o.acc>=1&&S.mon.includes(o)&&p.hp>0){o.acc--;if(o.para>0){o.para--;continue}if(o.sleep>0){o.sleep--;continue}if(o.freeze>0){o.freeze--;continue}if(o.conf>0){o.conf--;wander(o);continue}if(o.blind>0&&!adj(o,p)){wander(o);continue}monAct(o)}
  }
  if(p.slow>0)p.slow--;if(p.blind>0)p.blind--;if(p.imm>0)p.imm--;
  tick();
  p.fc=(p.fc||0)+0.125;if(p.fc>=0.999){p.fc-=1;p.food=Math.max(0,p.food-1);if(p.food===20)say('お腹が空いてきた…')}

  if(p.food===0)p.hp--;
  else if(S.turn%4===0&&p.hp<p.max)p.hp++;
  if(S.turn%4===0)S.allies.forEach(a=>{if(a.hp<a.max)a.hp++});
  if(p.hp<=0&&eqOn('charm')){const ci=p.bag.indexOf('charm');p.bag.splice(ci,1);if(!p.bag.includes('charm'))p.eq.charm=false;p.hp=p.max;sfx('revive');p.food=Math.max(p.food,20);p.bleed=0;p.freeze=0;p.conf=0;say('復活の護符が光った！HPが全快した！護符は砕け散った。')}
  if(p.hp<=0){S.over=true;sfx('die');p.hp=0;say(`力尽きた… ${S.floor}階で倒れた。`);const ag=document.getElementById('again');ag.textContent=(CLEAR>=1&&!S.shrine)?'町で目を覚ます（持ち物は失われる）':'メニューに戻る（持ち物は失われる）';ag.style.display='block'}
  respawnTick();
  poolCheck();
  render();
}

const HERO_IMG={d:'images/sprite_hero_d.png',r:'images/sprite_hero_r.png',u:'images/sprite_hero_u.png'};
const ONI_IMG={d:'images/sprite_oni_d.png',r:'images/sprite_oni_r.png',u:'images/sprite_oni_u.png'};
const KAPPA_IMG={d:'images/sprite_kappa_d.png',r:'images/sprite_kappa_r.png',u:'images/sprite_kappa_u.png'};
const TENGU_IMG={d:'images/sprite_tengu_d.png',r:'images/sprite_tengu_r.png',u:'images/sprite_tengu_u.png'};
const NEKO_IMG={d:'images/sprite_neko_d.png',r:'images/sprite_neko_r.png',u:'images/sprite_neko_u.png'};
const YUKI_IMG={d:'images/sprite_yuki_d.png',r:'images/sprite_yuki_r.png',u:'images/sprite_yuki_u.png'};
const KASA_IMG={d:'images/sprite_kasa_d.png',r:'images/sprite_kasa_r.png',u:'images/sprite_kasa_u.png'};
const KABE_IMG={d:'images/sprite_kabe_d.png',r:'images/sprite_kabe_r.png',u:'images/sprite_kabe_u.png'};
const KAMA_IMG={d:'images/sprite_kama_d.png',r:'images/sprite_kama_r.png',u:'images/sprite_kama_u.png'};
const ZASHIKI_IMG={d:'images/sprite_zashiki_d.png',r:'images/sprite_zashiki_r.png',u:'images/sprite_zashiki_u.png'};
const NURA_IMG={d:'images/sprite_nura_d.png',r:'images/sprite_nura_r.png',u:'images/sprite_nura_u.png'};
const KYUBI_IMG={d:'images/sprite_kyubi_d.png',r:'images/sprite_kyubi_r.png',u:'images/sprite_kyubi_u.png'};
const HITO_IMG={d:'images/sprite_hito_d.png',r:'images/sprite_hito_r.png',u:'images/sprite_hito_u.png'};
const SPR={};
function loadSpr(key,imgs,left){
  const o={left};
  Object.keys(imgs).forEach(k=>{const im=new Image();im.onload=()=>{if(typeof S!=='undefined'&&S)render()};im.src=imgs[k];o[k]=im});
  SPR[key]=o;
}
loadSpr('hero',HERO_IMG,false);
loadSpr('鬼',ONI_IMG,true);
loadSpr('河童',KAPPA_IMG,true);
loadSpr('天狗',TENGU_IMG,true);
loadSpr('猫又',NEKO_IMG,true);
loadSpr('雪女',YUKI_IMG,true);
loadSpr('からかさ小僧',KASA_IMG,true);
loadSpr('ぬりかべ',KABE_IMG,true);
loadSpr('鎌鼬',KAMA_IMG,true);
loadSpr('座敷童子',ZASHIKI_IMG,true);
loadSpr('ぬらりひょん',NURA_IMG,true);
loadSpr('九尾の狐',KYUBI_IMG,true);
loadSpr('九尾母',{d:'images/sprite_kyubi_mother_d.png',r:'images/sprite_kyubi_mother_r.png',u:'images/sprite_kyubi_mother_u.png'},true);
loadSpr('白狐',{d:'images/sprite_white_fox_d.png',r:'images/sprite_white_fox_r.png',u:'images/sprite_white_fox_u.png'},true);
loadSpr('一つ目小僧',HITO_IMG,true);
function face(e,dx,dy){e.dir=dx>0?'r':dx<0?'l':dy<0?'u':'d'}
function base(e,ox,oy,col){
  const i=e.x-ox,j=e.y-oy;if(i<-1||j<-1||i>VW||j>VH)return;
  const sl=slide(e),cx=i*T+T/2+sl[0]*T,cy=(j+1)*T-4+sl[1]*T;
  g.save();
  g.globalAlpha=.3;g.fillStyle=col;g.beginPath();g.ellipse(cx,cy,14,6.5,0,0,Math.PI*2);g.fill();
  g.globalAlpha=1;g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.ellipse(cx,cy,14,6.5,0,0,Math.PI*2);g.stroke();
  if(e.var===2){g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,18,8.5,0,0,Math.PI*2);g.stroke()}
  g.restore();
}
function drawSpr(e,key,ox,oy,tag){
  const i=e.x-ox,j=e.y-oy;if(i<-1||j<-1||i>VW||j>VH)return true;
  const sp=SPR[key],d=e.dir||'d',im=sp&&sp[d==='l'?'r':d];
  if(!(im&&im.complete&&im.naturalWidth))return false;
  const _h=e.hitT?performance.now()-e.hitT:-1,hs=(_h>=0&&_h<300)?Math.sin(_h*.13)*4*(1-_h/300):0;
  const sl=slide(e),cx=i*T+T/2+hs+sl[0]*T,by=(j+1)*T-1+sl[1]*T;
  const st=e.para>0?'#ffe14d':e.sleep>0?'#b39ddb':e.blind>0?'#8a8f99':e.freeze>0?'#6ec6ff':e.bleed>0?'#ef6b5e':e.conf>0?'#f5a623':null;
  if(st){g.strokeStyle=st;g.lineWidth=2;g.beginPath();g.ellipse(cx,by-4,18,9,0,0,Math.PI*2);g.stroke()}
  const K=T/44*(e.var?VAR[e.var].k:1)*(key==='白狐'?0.78:key==='九尾母'?1.25:1),w=im.naturalWidth*K,h=im.naturalHeight*K,side=d==='l'||d==='r';
  const mirror=side?((d==='l')!==!!sp.left):((d==='d'||d==='u')&&e.flip);
  const hop=side&&e.flip?-2:0;
  g.save();g.imageSmoothingEnabled=true;
  if(mirror){g.translate(cx,0);g.scale(-1,1);g.drawImage(im,-w/2,by-h+hop,w,h)}else g.drawImage(im,cx-w/2,by-h+hop,w,h);
  if(_h>=0&&_h<150){const fl=flashImg(im);g.globalAlpha=.85*(1-_h/150);if(mirror)g.drawImage(fl,-w/2,by-h+hop,w,h);else g.drawImage(fl,cx-w/2,by-h+hop,w,h);g.globalAlpha=1}
  g.restore();
  if(e.var){const V=VAR[e.var];g.save();g.font='bold 12px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';g.fillStyle=V.col;g.strokeText(V.tag,cx,by-h-3);g.fillText(V.tag,cx,by-h-3);g.restore()}
  return true;
}
function drawHero(p,ox,oy){
  if(!drawSpr(p,'hero',ox,oy)){const i=p.x-ox,j=p.y-oy;g.fillStyle='#f2c14e';g.fillText('@',i*T+T/2,(j+.5)*T)}
}
function makeTex(th){
  th=th||THEMES[0];let seed=th.seed;const rn=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const ri=(a,b)=>a+Math.floor(rn()*(b-a+1));
  const shade=(c,d)=>'#'+[1,3,5].map(k=>Math.max(0,Math.min(255,parseInt(c.substr(k,2),16)+d)).toString(16).padStart(2,'0')).join('');
  const mk=(base,joint,lift,rows,chunk)=>{
    const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
    x.fillStyle=joint;x.fillRect(0,0,T,T);
    let y0=0;
    for(let r=0;r<rows;r++){
      const h=r===rows-1?T-y0:Math.round(T/rows)+ri(-2,2);
      let x0=-ri(0,6);
      while(x0<T){
        const w=ri(chunk[0],chunk[1]),sx=Math.max(0,x0),ex=Math.min(T,x0+w);
        if(ex-sx>3&&h>3){
          const col=shade(base,ri(-9,9));
          x.fillStyle=col;x.fillRect(sx+1,y0+1,ex-sx-1,h-2);
          x.fillStyle=shade(col,lift);x.fillRect(sx+1,y0+1,ex-sx-1,2);
          x.fillStyle=shade(col,-lift);x.fillRect(sx+1,y0+h-2,ex-sx-1,1);
          for(let k=0;k<3;k++){x.fillStyle=shade(col,ri(-16,16));x.fillRect(sx+ri(2,Math.max(2,ex-sx-2)),y0+ri(3,Math.max(3,h-3)),1,1)}
        }
        x0+=w;
      }
      y0+=h;
    }
    return c;
  };
  const rgba=(c,a)=>{const n=parseInt(c.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
  const deco=(c)=>{
    const x=c.getContext('2d'),k=th.deco;
    if(k==='pebble'){for(let i=0;i<ri(2,4);i++){const px=ri(3,T-5),py=ri(3,T-5),r=ri(1,3);x.fillStyle=rgba(th.fl[1],.8);x.beginPath();x.ellipse(px,py+1,r+1,r,0,0,7);x.fill();x.fillStyle=rgba(th.fl[0],.9);x.beginPath();x.ellipse(px,py,r,r*.8,0,0,7);x.fill()}if(rn()<.5){x.strokeStyle=rgba(th.fl[1],.8);x.lineWidth=1;x.beginPath();let cx=ri(4,T-4),cy=0;x.moveTo(cx,cy);for(let i=0;i<4;i++){cx+=ri(-4,4);cy+=ri(5,10);x.lineTo(cx,cy)}x.stroke()}}
    else if(k==='moss'){for(let i=0;i<ri(2,4);i++){const px=ri(0,T),py=ri(0,T),r=ri(4,9);const gr=x.createRadialGradient(px,py,1,px,py,r);gr.addColorStop(0,'rgba(96,150,70,.75)');gr.addColorStop(1,'rgba(96,150,70,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,r*2,r*2)}for(let i=0;i<5;i++){x.fillStyle='rgba(150,200,110,.7)';x.fillRect(ri(0,T-2),ri(0,T-2),1,2)}}
    else if(k==='puddle'){const px=ri(8,T-8),py=ri(10,T-8),rx=ri(6,12),ry=ri(3,6);const gr=x.createRadialGradient(px,py,1,px,py,rx);gr.addColorStop(0,'rgba(150,120,220,.55)');gr.addColorStop(.7,'rgba(90,70,160,.4)');gr.addColorStop(1,'rgba(60,40,120,0)');x.save();x.translate(px,py);x.scale(1,ry/rx);x.translate(-px,-py);x.fillStyle=gr;x.beginPath();x.arc(px,py,rx,0,7);x.fill();x.restore();x.fillStyle='rgba(235,225,255,.55)';x.fillRect(px-rx*.4,py-1,rx*.5,1)}
    else if(k==='crack'){x.strokeStyle=rgba(th.fl[1],.9);x.lineWidth=1;for(let n=0;n<ri(1,2);n++){x.beginPath();let cx=ri(2,T-2),cy=ri(0,6);x.moveTo(cx,cy);for(let i=0;i<4;i++){cx+=ri(-6,6);cy+=ri(5,9);x.lineTo(cx,cy)}x.stroke()}if(rn()<.4){x.fillStyle='rgba(200,210,225,.35)';x.fillRect(ri(2,T-4),ri(2,T-4),3,1)}}
    else if(k==='vein'){x.lineWidth=2;x.strokeStyle='rgba(255,50,60,.28)';x.beginPath();let cx=ri(0,T),cy=0;x.moveTo(cx,cy);for(let i=0;i<4;i++){cx+=ri(-7,7);cy+=ri(6,10);x.lineTo(cx,cy)}x.stroke();x.lineWidth=1;x.strokeStyle='rgba(255,140,120,.55)';x.stroke()}
  };
  const lt=(c,a)=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v+(255-v)*a);return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`};
  const cap=[];
  for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
    x.fillStyle=lt(th.cp||th.wl[0],.1);x.fillRect(0,0,T,T);
    for(let k=0;k<46;k++){x.fillStyle=rn()<.5?'rgba(255,255,255,.10)':'rgba(0,0,0,.12)';x.fillRect(ri(0,T-2),ri(0,T-2),ri(1,3),ri(1,2))}
    x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1;if(rn()<.6){x.beginPath();let cx=ri(4,T-4),cy=ri(0,8);x.moveTo(cx,cy);for(let k=0;k<3;k++){cx+=ri(-5,5);cy+=ri(5,10);x.lineTo(cx,cy)}x.stroke()}
    cap.push(c)}
  if(th.seed===66){cap.length=0; // 町：境目のない緑の茂み
    for(let i=0;i<6;i++){const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
      x.fillStyle='#3f7a3a';x.fillRect(0,0,T,T);
      for(let k=0;k<34;k++){const px=ri(0,T),py=ri(0,T),r=ri(4,8);x.fillStyle=shade('#4f8f43',ri(-26,26));[-T,0,T].forEach(ox=>[-T,0,T].forEach(oy=>{x.beginPath();x.ellipse(px+ox,py+oy,r,r*.8,rn()*3,0,7);x.fill()}))}
      for(let k=0;k<12;k++){const px=ri(2,T-2),py=ri(2,T-2);x.fillStyle='rgba(210,255,150,.22)';x.beginPath();x.ellipse(px-1,py-2,2.5,1.6,0,0,7);x.fill()}
      if(i%3===0){for(let n=0;n<ri(2,3);n++){x.fillStyle=['#fff6d8','#ffe27a','#ffc4d8'][ri(0,2)];x.beginPath();x.arc(ri(4,T-4),ri(4,T-4),1.6,0,7);x.fill()}}
      cap.push(c)}}
  const floor=[],wall=[];
  const GLOW={20261008:'#5fb8ff',11:'#ffb347',22:'#7dffa0',33:'#c58cff',44:'#9fd0ff',55:'#ff5a64'};
  const slab=(kind)=>{ // 一枚岩の敷石：面取り・光沢・欠け・テーマ色に光るひび
    const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
    x.fillStyle=th.fl[1];x.fillRect(0,0,T,T);
    const col=shade(th.fl[0],ri(-5,5));x.fillStyle=col;x.fillRect(1,1,T-2,T-2);
    const sh=x.createLinearGradient(0,0,T,T);sh.addColorStop(0,'rgba(255,255,255,.06)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(0,0,0,.10)');x.fillStyle=sh;x.fillRect(1,1,T-2,T-2);
    for(let k=0;k<14;k++){x.fillStyle=rn()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';x.fillRect(ri(1,T-3),ri(1,T-3),ri(1,2),1)}
    x.fillStyle='rgba(255,255,255,.2)';x.fillRect(1,1,T-2,1);x.fillRect(1,1,1,T-2);
    x.fillStyle='rgba(0,0,0,.38)';x.fillRect(1,T-2,T-2,1);x.fillRect(T-2,1,1,T-2);
    if(rn()<.12){const q=ri(0,3),s2=ri(4,8);x.fillStyle=th.fl[1];x.beginPath();
      const cx=q%2?T:0,cy=q<2?0:T,dx=q%2?-1:1,dy=q<2?1:-1;x.moveTo(cx,cy);x.lineTo(cx+dx*s2,cy);x.lineTo(cx,cy+dy*s2);x.closePath();x.fill()}
    const gl=GLOW[th.seed];
    if(gl&&kind==='crack'){x.save();x.shadowColor=gl;x.shadowBlur=7;x.strokeStyle=gl;x.globalAlpha=.6;x.lineWidth=1.2;x.beginPath();let cx=ri(6,T-6),cy=ri(2,6);x.moveTo(cx,cy);for(let k=0;k<4;k++){cx=Math.max(3,Math.min(T-3,cx+ri(-6,6)));cy+=ri(5,9);x.lineTo(cx,Math.min(T-2,cy))}x.stroke();x.restore()}
    else if(gl&&kind==='rune'){x.save();x.shadowColor=gl;x.shadowBlur=6;x.strokeStyle=gl;x.globalAlpha=.55;x.lineWidth=1;const m2=T/2;x.beginPath();x.moveTo(m2,m2-7);x.lineTo(m2+7,m2);x.lineTo(m2,m2+7);x.lineTo(m2-7,m2);x.closePath();x.stroke();x.beginPath();x.arc(m2,m2,2,0,7);x.stroke();x.restore()}
    if(kind==='inlay'){x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=1;x.strokeRect(6.5,6.5,T-13,T-13);x.strokeStyle='rgba(255,255,255,.1)';x.strokeRect(7.5,7.5,T-13,T-13);
      x.fillStyle='rgba(0,0,0,.3)';[[6,6],[T-7,6],[6,T-7],[T-7,T-7]].forEach(([a,b])=>x.fillRect(a-1,b-1,3,3))}
    return c};
  const grass=(kind)=>{
    const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
    x.fillStyle=shade(th.fl[0],th.seed===66?0:ri(-4,4));x.fillRect(0,0,T,T);
    for(let n=0;n<2;n++){const px=ri(10,T-10),py=ri(10,T-10),r=ri(9,15),gr=x.createRadialGradient(px,py,1,px,py,r);const dk=rn()<.5;gr.addColorStop(0,dk?'rgba(20,50,20,.16)':'rgba(190,230,120,.13)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,T,T)}
    const blade=(bx,by,col,h)=>{x.strokeStyle=col;x.lineWidth=1;x.beginPath();x.moveTo(bx,by);x.lineTo(bx+ri(-1,1),by-h);x.stroke()};
    for(let k=0;k<(kind==='tuft'?30:14);k++){blade(ri(2,T-3),ri(5,T-2),rn()<.5?'rgba(150,205,100,.55)':'rgba(40,90,40,.5)',ri(2,4))}
    if(kind==='tuft'){const bx=ri(10,T-10),by=ri(14,T-6);for(let k=-3;k<=3;k++)blade(bx+k*2,by,k%2?'rgba(120,180,80,.9)':'rgba(70,130,60,.9)',ri(5,9))}
    if(kind==='flower'){for(let n=0;n<ri(2,3);n++){const fx=ri(6,T-7),fy=ri(8,T-6);blade(fx,fy+3,'rgba(50,110,50,.9)',4);x.fillStyle=['#fff6d8','#ffe27a','#ffc4d8'][ri(0,2)];x.beginPath();x.arc(fx,fy-1,1.8,0,7);x.fill();x.fillStyle='rgba(255,170,40,.9)';x.fillRect(fx-.5,fy-1.5,1,1)}}
    if(kind==='stone'){for(let n=0;n<ri(1,2);n++){const fx=ri(8,T-8),fy=ri(10,T-8),r=ri(2,4);x.fillStyle='rgba(60,70,50,.5)';x.beginPath();x.ellipse(fx,fy+1.5,r+1,r*.7,0,0,7);x.fill();x.fillStyle='#a7a595';x.beginPath();x.ellipse(fx,fy,r,r*.75,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(fx-r*.5,fy-r*.5,r*.7,1)}}
    return c};
  const forest=(kind)=>{ // 森の地面：腐葉土と落ち葉
    const c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
    x.fillStyle=shade(th.fl[0],ri(-5,5));x.fillRect(0,0,T,T);
    for(let n=0;n<3;n++){const px=ri(8,T-8),py=ri(8,T-8),r=ri(8,14),gr=x.createRadialGradient(px,py,1,px,py,r),dk=rn()<.55;gr.addColorStop(0,dk?'rgba(10,25,10,.28)':'rgba(120,170,70,.16)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,T,T)}
    for(let k=0;k<(kind==='base'?7:5);k++){const lx=ri(3,T-4),ly=ri(3,T-4);x.fillStyle=['#7a5a2a','#9a6a28','#6d4a22','#8a7a30'][ri(0,3)];x.globalAlpha=.55;x.beginPath();x.ellipse(lx,ly,ri(2,3),1.2,rn()*3,0,7);x.fill();x.globalAlpha=1}
    for(let k=0;k<10;k++){x.strokeStyle=rn()<.5?'rgba(120,170,80,.35)':'rgba(10,25,10,.35)';x.lineWidth=1;const bx=ri(2,T-3),by=ri(5,T-2);x.beginPath();x.moveTo(bx,by);x.lineTo(bx+ri(-1,1),by-ri(2,3));x.stroke()}
    if(kind==='root'){x.strokeStyle='#4a3420';x.lineWidth=3;x.lineCap='round';x.beginPath();let cx=-2,cy=ri(10,T-10);x.moveTo(cx,cy);for(let i=0;i<4;i++){cx+=T/3;cy+=ri(-6,6);x.lineTo(cx,Math.max(4,Math.min(T-4,cy)))}x.stroke();x.strokeStyle='rgba(255,220,150,.22)';x.lineWidth=1;x.stroke()}
    if(kind==='mush'){for(let n=0;n<ri(2,3);n++){const mx=ri(7,T-7),my=ri(12,T-6);x.fillStyle='#e8e0cc';x.fillRect(mx-1,my-3,2,4);x.fillStyle=n%2?'#c4462f':'#d9a441';x.beginPath();x.ellipse(mx,my-4,4,2.6,0,Math.PI,0);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.fillRect(mx-1,my-6,1,1)}}
    if(kind==='fern'){x.strokeStyle='#5f9a48';x.lineWidth=1;const fx=ri(10,T-10),fy=T-4;for(let a=-3;a<=3;a++){x.beginPath();x.moveTo(fx,fy);x.quadraticCurveTo(fx+a*4,fy-10,fx+a*6,fy-ri(14,20));x.stroke()}}
    return c};
  // 床の模様：基本タイルが大半。模様は3種（光るひび／光る紋様／象嵌の枠）を少しだけ混ぜる
  if(th.forest){for(let i=0;i<27;i++)floor.push(forest('base'));['root','mush','fern'].forEach(k=>floor.push(forest(k)))}
  else if(th.grass){for(let i=0;i<27;i++)floor.push(grass('base'));['flower','tuft','stone'].forEach(k=>floor.push(grass(k)))}
  else if(th.seed===66){for(let i=0;i<8;i++){const f=mk(th.fl[0],th.fl[1],9,2,[8,14]);if(i%2===0||th.deco==='moss')deco(f);floor.push(f)}}
  else{for(let i=0;i<27;i++)floor.push(slab('base'));['crack','rune','inlay'].forEach(k=>floor.push(slab(k)))}
  const wallDeco=(c)=>{ // 壁の雰囲気を床のテーマに合わせる
    const x=c.getContext('2d'),w=th.ws;if(!w)return c;
    if(w==='hedge'){ // 生け垣
      x.fillStyle='#244a24';x.fillRect(0,0,T,T);
      const leaf=()=>{const px=ri(0,T),py=ri(-2,T),r=ri(4,8),g=ri(-14,22);x.fillStyle=shade('#3f7a38',g);
        [-T,0,T].forEach(o=>{x.beginPath();x.ellipse(px+o,py,r,r*.8,rn()*3,0,7);x.fill()});
        x.fillStyle='rgba(210,255,150,.16)';[-T,0,T].forEach(o=>{x.beginPath();x.ellipse(px+o-1,py-2,r*.5,r*.35,0,0,7);x.fill()})};
      for(let k=0;k<46;k++)leaf();
      if(rn()<.4){x.fillStyle='#ffd0e0';[ri(6,T-6)].forEach(fx=>{x.beginPath();x.arc(fx,ri(8,T-8),1.6,0,7);x.fill()})}
      const gr=x.createLinearGradient(0,0,0,T);gr.addColorStop(0,'rgba(210,255,150,.12)');gr.addColorStop(.6,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,10,0,.4)');x.fillStyle=gr;x.fillRect(0,0,T,T)}
    else if(w==='bark'){ // 太い幹と茂み
      x.fillStyle='#2a1c10';x.fillRect(0,0,T,T);
      let bx=0;while(bx<T){const bw=ri(5,9);x.fillStyle=shade('#4d3822',ri(-12,10));x.fillRect(bx+1,0,bw-1,T);x.fillStyle='rgba(255,220,160,.1)';x.fillRect(bx+1,0,1,T);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(bx+bw-1,0,1,T);bx+=bw}
      for(let k=0;k<14;k++){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(ri(1,T-2),ri(0,T-6),1,ri(3,8))}
      if(rn()<.45){const kx=ri(8,T-8),ky=ri(10,T-8);x.fillStyle='#1c1208';x.beginPath();x.ellipse(kx,ky,3,4.5,0,0,7);x.fill();x.strokeStyle='rgba(255,220,160,.18)';x.stroke()}
      const lf=(px,py,r)=>{x.fillStyle=shade('#2f5e2e',ri(-12,24));[-T,0,T].forEach(o=>{x.beginPath();x.ellipse(px+o,py,r,r*.75,rn()*3,0,7);x.fill()})};
      for(let k=0;k<16;k++)lf(ri(0,T),ri(-2,8),ri(4,7));
      if(rn()<.5)for(let k=0;k<4;k++)lf(ri(0,T),ri(T-10,T),ri(3,5));
      const gr=x.createLinearGradient(0,0,0,T);gr.addColorStop(0,'rgba(190,240,120,.1)');gr.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=gr;x.fillRect(0,0,T,T)}
    else if(w==='moss'){
      for(let k=0;k<3;k++){const px=ri(0,T),r=ri(6,11),gr=x.createRadialGradient(px,0,1,px,0,r);gr.addColorStop(0,'rgba(110,170,70,.8)');gr.addColorStop(1,'rgba(110,170,70,0)');x.fillStyle=gr;x.fillRect(0,0,T,T)}
      x.fillStyle='rgba(90,150,60,.55)';for(let k=0;k<3;k++){const px=ri(2,T-3);x.fillRect(px,0,1,ri(6,16))}}
    else if(w==='rock'){
      x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let k=0;k<2;k++){x.beginPath();let cx=ri(4,T-4),cy=0;x.moveTo(cx,cy);for(let i=0;i<4;i++){cx+=ri(-6,6);cy+=ri(6,10);x.lineTo(cx,cy)}x.stroke()}
      x.fillStyle='rgba(255,230,190,.12)';for(let k=0;k<10;k++)x.fillRect(ri(1,T-3),ri(1,T-3),ri(1,3),1)}
    else if(w==='glow'){const gl=GLOW[th.seed];if(gl){x.save();x.shadowColor=gl;x.shadowBlur=6;x.strokeStyle=gl;x.globalAlpha=.55;x.lineWidth=1.2;x.beginPath();const y=ri(10,T-8),a=ri(2,10);x.moveTo(a,y);x.lineTo(a+ri(8,18),y);x.lineTo(a+ri(18,26),y+ri(-3,3));x.stroke();x.restore()}}
    return c};
  for(let i=0;i<8;i++)wall.push(wallDeco(mk(th.wl[0],th.wl[1],20,2,[7,12])))
  return {floor,wall,cap};
}
const THEMES=[
  {seed:20261008,fl:['#42607f','#25384f'],wl:['#4a566e','#1a2130'],dark:[4,7,18],deco:'crack',bg:['#0d1422','#18233a']},
  {ws:'rock',seed:11,fl:['#66543f','#2f2519'],wl:['#4d3f31','#1d160f'],dark:[14,8,3],deco:'pebble',bg:['#120d08','#2a2016']},
  {ws:'bark',forest:true,seed:22,fl:['#3d4f2c','#1c2814'],wl:['#4a3622','#160e07'],cp:'#2d5530',dark:[2,10,4],deco:'moss',bg:['#06100a','#10261a']},
  {ws:'glow',seed:33,fl:['#4d4268','#251c37'],wl:['#3c3158','#150f25'],dark:[10,4,20],deco:'puddle',bg:['#0e0818','#221534']},
  {ws:'glow',seed:44,fl:['#6e7684','#343b47'],wl:['#566070','#202632'],dark:[5,8,17],deco:'crack',bg:['#0a0f1a','#1c2638']},
  {ws:'glow',seed:55,fl:['#5e303c','#2c131b'],wl:['#5a2b36','#1d0a10'],dark:[20,3,7],deco:'vein',bg:['#16060b','#33101a']},
  {grass:true,seed:66,fl:['#628a4c','#55803f'],wl:['#9b7d57','#4a3622'],cp:'#5f8a55',dark:[26,28,62],deco:'moss',bg:['#10223c','#2c4d6e']},
  {ws:'hedge',seed:77,fl:['#5c8c48','#4a7a3a'],wl:['#7d7463','#2e2a22'],cp:'#4f7d45',dark:[6,16,8],deco:'moss',bg:['#0f1f14','#27452b'],grass:true}
];
const TEXS=THEMES.map(t=>makeTex(t));
const TEX=TEXS[0];
const hyTheme=f=>f<=10?7:f<=30?2:f<=50?1:f<=70?3:f<=90?4:5;
const themeIdx=()=>S&&S.home&&S.room==='safe'?Math.min(5,Math.max(1,S.sdun||1)):isTown()?6:S&&!S.home?(S.hyaki?hyTheme(S.floor||1):(S.dun||1)===1?7:Math.min(5,Math.max(1,S.dun||1))):0;
const mkBG=t=>{const c=document.createElement('canvas');c.width=VW*T*2;c.height=VH*T*2;const x=c.getContext('2d');
  let sd=t.seed*7+3;const r=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
  const gr=x.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,t.bg[0]);gr.addColorStop(.5,t.bg[1]);gr.addColorStop(1,t.bg[0]);x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);
  if(t.seed===66){x.fillStyle='rgba(255,255,255,.05)';for(let n=0;n<10;n++){x.beginPath();x.ellipse(r()*c.width,r()*c.height*.6,40+r()*60,10+r()*14,0,0,7);x.fill()}return c}
  for(let n=0;n<46;n++){const cx=r()*c.width,cy=r()*c.height,rad=18+r()*60,a=.06+r()*.12;x.fillStyle=`rgba(255,255,255,${a*.35})`;x.beginPath();for(let k=0;k<9;k++){const an=k/9*6.283,rr=rad*(.55+r()*.6);x.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr*.7)}x.closePath();x.fill();x.fillStyle=`rgba(0,0,0,${a*2.2})`;x.beginPath();for(let k=0;k<9;k++){const an=k/9*6.283,rr=rad*(.45+r()*.5);x.lineTo(cx+8+Math.cos(an)*rr,cy+10+Math.sin(an)*rr*.7)}x.closePath();x.fill()}
  for(let n=0;n<14;n++){const bx=r()*c.width,h=20+r()*60,w=8+r()*18;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.moveTo(bx-w,0);x.lineTo(bx+w,0);x.lineTo(bx,h);x.closePath();x.fill()}
  return c};
let BGC=THEMES.map(mkBG);
function setView(w,h){if(w===VW&&h===VH)return;VW=w;VH=h;cv.width=VW*T;cv.height=VH*T;LC.width=VW*T;LC.height=VH*T;mkVIG();BGC=THEMES.map(mkBG)}
const isPhoneP=()=>matchMedia('(orientation:portrait) and (max-width:600px)').matches;
const isLand=()=>matchMedia('(orientation:landscape) and (max-height:600px)').matches;
function applyView(){
  if(isLand()){const vw=innerWidth,vh=innerHeight,td=vh/10;let n=Math.ceil(vw/td);if(n%2===0)n++;setView(Math.min(n,W-1|1),10);cv.style.height=vh+'px';cv.style.width=(VW*td)+'px';cv.style.marginLeft=(-(VW*td-vw)/2)+'px'}
  else if(isPhoneP()){const stg=document.getElementById('stage'),vw=stg.clientWidth||innerWidth,vh=stg.clientHeight||innerHeight,td=vw/11;let n=Math.ceil(vh/td);if(n%2===0)n++;setView(11,Math.min(n,H-1|1));cv.style.width=vw+'px';cv.style.height=(VH*td)+'px';cv.style.marginLeft='0';cv.style.marginTop=(-(VH*td-vh)/2)+'px'}
  else{setView(11,12);cv.style.marginLeft='';cv.style.marginTop=''}
}
const STAIR_IMG=new Image();STAIR_IMG.onload=()=>{if(typeof S!=='undefined'&&S)render()};STAIR_IMG.src='images/stair.png';
let fitBusy=false;
function fitStage(){
  if(fitBusy||typeof document==='undefined')return;
  const vg=document.getElementById('v-game');if(!vg||vg.hidden)return;
  fitBusy=true;
  try{
    if(isLand()||isPhoneP()){applyView();return}
    cv.style.marginLeft='';cv.style.marginTop='';
    const mw=document.querySelector('main').clientWidth-24;if(!(mw>0)){return}
    cv.style.width=mw+'px';cv.style.height=(mw*VH/VW)+'px';
    const nat=mw*VH/VW,other=document.body.scrollHeight-nat;
    const vh=window.innerHeight||0;
    let h=nat;if(vh>200)h=Math.max(Math.min(nat,vh-other-4),Math.min(nat,200));
    cv.style.height=h+'px';cv.style.width=(h*VW/VH)+'px';
  }finally{fitBusy=false}
}
const onRz=()=>{fitStage();if(typeof S!=='undefined'&&S&&curView==='game')render()};window.addEventListener('resize',onRz);window.addEventListener('orientationchange',()=>setTimeout(onRz,150));
function markWalk(){
  const p=S.p;if(!S.walk)S.walk=Array.from({length:H},()=>Array(W).fill(false));
  S.walk[p.y][p.x]=true;
  const r=(S.rooms||[]).find(r=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h);
  if(r)for(let y=r.y-1;y<=r.y+r.h;y++)for(let x=r.x-1;x<=r.x+r.w;x++)if(S.walk[y]&&x>=0&&x<W)S.walk[y][x]=true;
}
function drawMap(mini){
  const cvm=document.getElementById(mini?'minic':'mapc'),st=document.getElementById('stage');
  const cell=mini?Math.max(2,Math.min(4,Math.floor(st.clientWidth*.36/W))):Math.max(4,Math.floor(Math.min((st.clientWidth-16)/W,(st.clientHeight-16)/H)));
  cvm.width=W*cell;cvm.height=H*cell;const q=cvm.getContext('2d');
  q.fillStyle='#0b1019';q.fillRect(0,0,cvm.width,cvm.height);
  const w=S.walk||[],known=(x,y)=>w[y]&&w[y][x];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(!known(x,y)&&!S.seen[y][x])continue;
    if(S.m[y][x]){q.fillStyle=known(x,y)?'#4a6288':'#2f4262';q.fillRect(x*cell,y*cell,cell,cell)}
    else if([-1,0,1].some(b=>[-1,0,1].some(a=>S.m[y+b]&&S.m[y+b][x+a]&&known(x+a,y+b)))){q.fillStyle='#1b2536';q.fillRect(x*cell,y*cell,cell,cell)}
  }
  const dot=(x,y,col,r)=>{q.fillStyle=col;q.beginPath();q.arc(x*cell+cell/2,y*cell+cell/2,cell*r,0,Math.PI*2);q.fill()};
  (S.items||[]).forEach(o=>{if(S.seen[o.y]&&S.seen[o.y][o.x])dot(o.x,o.y,'#ffffff',mini?.55:.4)});
  if(S.stairs&&S.stairs.x>=0&&S.seen[S.stairs.y][S.stairs.x])dot(S.stairs.x,S.stairs.y,'#ffee33',mini?.7:.5);
  S.allies.forEach(a=>{q.fillStyle='#c792ea';q.fillRect(a.x*cell+1,a.y*cell+1,cell-2,cell-2)});
  q.fillStyle='#f2c14e';q.beginPath();q.arc(S.p.x*cell+cell/2,S.p.y*cell+cell/2,cell*(mini?1.1:.7),0,Math.PI*2);q.fill();
}
(function(){const b=document.getElementById('mapbtn'),ov=document.getElementById('mapov');
  b.onclick=()=>{if(!S||S.home)return;if(ov.hidden){markWalk();drawMap();ov.hidden=false}else ov.hidden=true};
  ov.onclick=()=>{ov.hidden=true}})();
function goalText(){
  if(S.room==='town'){
    if(CLEAR<1)return '西か北の赤い門からダンジョンへ';
    if(CLEAR<DUNGEONS.length)return `ステージ${CLEAR+1}へ（西か北の赤い門）`;
    return '祠でボスに挑もう（町の右下）';
  }
  if(S.room==='ranch')return '掲示板で妖怪を預けよう（北の戸で町へ）';
  return '';
}
setInterval(()=>{if(S&&!S.over&&!S.logHide&&S.logT!==undefined&&performance.now()-S.logT>4500&&curView==='game'){S.logHide=true;const l=document.getElementById('log');if(l)l.hidden=true}},400);
document.getElementById('log').addEventListener('click',()=>{if(S&&S.home){S.logHide=true;document.getElementById('log').hidden=true}});
function render(){
  markWalk();{const mb=document.getElementById('mapbtn');mb.hidden=!!S.home;if(S.home)document.getElementById('mapov').hidden=true;else drawMap(true)}
  const p=S.p,C={me:'#f2c14e',foe:'#ef6b5e',item:'#6fcf97',stair:'#8ab4f8',ally:'#c792ea'},OBJCOL={'--stair':'#8ab4f8','--ally':'#c792ea','--floor':'#6b7f99'};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(seeing(x,y))S.seen[y][x]=true;
  applyView();
  const LAND=isLand(); // 横画面：マップの端でも主人公を画面の中央に置く（外側は背景）
  const ox=LAND?p.x-(VW>>1):Math.max(0,Math.min(W-VW,p.x-(VW>>1))),oy=LAND?p.y-(VH>>1):Math.max(0,Math.min(H-VH,p.y-(VH>>1)));
  const TX=TEXS[themeIdx()]||TEX,BG=BGC[themeIdx()];
  const _n=performance.now();let CM=S._cam;if(!CM)CM=S._cam={ox,oy,sx:0,sy:0,t:0};
  const camCur=()=>{if(!CM.t)return[0,0];const k=(_n-CM.t)/MOVE_MS;if(k>=1){CM.t=0;return[0,0]}const f=(1-k)*(1-k);return[CM.sx*f,CM.sy*f]};
  if(CM.ox!==ox||CM.oy!==oy){const c=camCur(),d=Math.max(Math.abs(ox-CM.ox),Math.abs(oy-CM.oy));if(d<=1){CM.sx=c[0]+(ox-CM.ox)*T;CM.sy=c[1]+(oy-CM.oy)*T;CM.t=_n;ANIM_UNTIL=Math.max(ANIM_UNTIL,_n+MOVE_MS+30)}else CM.t=0;CM.ox=ox;CM.oy=oy}
  const _cc=camCur();CAMX=_cc[0];CAMY=_cc[1]-(LAND&&VH%2===0?T/2:0);
  {const bw=BG.width,bh=BG.height,px=-((ox*T*.45)%bw+bw)%bw,py=-((oy*T*.45)%bh+bh)%bh;for(let a=0;a<2;a++)for(let b2=0;b2<2;b2++)g.drawImage(BG,px+a*bw,py+b2*bh)}
  if(!S.home&&TX.rim){const dk=(THEMES[themeIdx()]||{}).dark||[3,6,6];g.fillStyle=`rgba(${Math.round(dk[0]*.5)},${Math.round(dk[1]*.5)},${Math.round(dk[2]*.5)},.74)`;g.fillRect(-4000,-4000,9000,9000)}
  g.save();g.translate(CAMX,CAMY);
  g.textAlign='center';g.textBaseline='middle';g.font='bold 22px sans-serif';
  const near=(x,y)=>[-1,0,1].some(a=>[-1,0,1].some(b=>S.m[y+b]&&S.m[y+b][x+a]));
  const RIMON=!S.home&&!!TX.rim;
  if(!(S.home&&(TBon()||RBon())))for(let j=-1;j<=VH;j++)for(let i=-1;i<=VW;i++){
    const x=ox+i,y=oy+j;if(x<0||y<0||x>=W||y>=H||!S.seen[y][x])continue;
    g.globalAlpha=seeing(x,y)?1:(RIMON&&!S.m[y][x]?0.9:0.6);
    if(S.m[y][x]){g.drawImage(TX.floor[(x*7+y*13)%TX.floor.length],i*T,j*T);
      const wt=(xx,yy)=>!!(S.water&&S.water.has(xx+','+yy)),up=!(S.m[y-1]&&S.m[y-1][x])&&!wt(x,y-1),lf=!(S.m[y][x-1])&&!wt(x-1,y),rt=!(S.m[y][x+1])&&!wt(x+1,y);
      if(up){const sg=g.createLinearGradient(0,j*T,0,j*T+18);sg.addColorStop(0,'rgba(0,0,0,.62)');sg.addColorStop(.5,'rgba(0,0,0,.26)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fillRect(i*T,j*T,T,18)}
      if(lf){const sg=g.createLinearGradient(i*T,0,i*T+7,0);sg.addColorStop(0,'rgba(0,0,0,.32)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fillRect(i*T,j*T,7,T)}
      if(rt){const sg=g.createLinearGradient(i*T+T,0,i*T+T-7,0);sg.addColorStop(0,'rgba(0,0,0,.32)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fillRect(i*T+T-7,j*T,7,T)}
    }else if(near(x,y)||(S.roofs&&S.roofs.has(x+','+y))){
      const fl=(xx,yy)=>S.m[yy]&&S.m[yy][xx];
      if(fl(x,y+1)){const ART=RIMON&&TX.rim.face;
        if(ART){const fq=(a,b)=>fl(a,b)&&S.seen[b]&&S.seen[b][a],Lf=fq(x-1,y),Rf=fq(x+1,y);{const fa=TX.rim.face.N;g.drawImage(fa[(x*7+y*3)%fa.length],i*T,j*T)}}
        else g.drawImage(TX.wall[(x*11+y*5)%TX.wall.length],i*T,j*T);
        if(!fl(x,y-1)&&S.home){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(i*T,j*T,T,2);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(i*T,j*T+2,T,3)}
        if(!ART&&fl(x-1,y)){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(i*T,j*T,1,T)}
        if(!ART&&fl(x+1,y)){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(i*T+T-2,j*T,2,T)}
      }else{
        const rf=S.roofs&&S.roofs.get(x+','+y);
        if(rf){g.fillStyle=rf;g.fillRect(i*T,j*T,T,T);g.fillStyle='rgba(0,0,0,.2)';for(let k=5;k<T;k+=7)g.fillRect(i*T,j*T+k,T,2);g.fillStyle='rgba(255,255,255,.14)';for(let k=3;k<T;k+=7)g.fillRect(i*T,j*T+k,T,1);for(let k=0;k<T;k+=8)g.fillRect(i*T+k+((Math.floor((j*T+0)/7))%2?4:0),j*T,1,T)}
        else if(RIMON){const X=i*T,Y=j*T,R=RIMW,fs=(a,b)=>fl(a,b)&&S.seen[b]&&S.seen[b][a],n=fs(x,y-1),r0=n?R:0;
          if(n)g.drawImage(TX.rim.h,X,Y);
          if(fs(x-1,y))g.drawImage(TX.rim.vl,0,r0,R,T-r0,X,Y+r0,R,T-r0);
          if(fs(x+1,y))g.drawImage(TX.rim.vr,0,r0,R,T-r0,X+T-R,Y+r0,R,T-r0);
          if(n&&fs(x-1,y))g.drawImage(TX.rim.jl,X,Y);
          if(n&&fs(x+1,y))g.drawImage(TX.rim.jr,X+T-R,Y);
          if(!n&&!fs(x-1,y)&&fs(x-1,y-1))g.drawImage(TX.rim.c,X,Y);
          if(!n&&!fs(x+1,y)&&fs(x+1,y-1))g.drawImage(TX.rim.cr,X+T-R,Y)}
        else{g.drawImage(TX.cap[(x*5+y*3)%TX.cap.length],i*T,j*T);
        if(!isTown()){g.fillStyle='rgba(6,8,16,.34)';g.fillRect(i*T,j*T,T,T)}}
        if(!isTown()&&!RIMON){
        if(fl(x,y-1)){g.fillStyle='rgba(255,255,255,.2)';g.fillRect(i*T,j*T,T,1)}
        if(fl(x-1,y)){g.fillStyle='rgba(0,0,0,.42)';g.fillRect(i*T,j*T,6,T);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(i*T+6,j*T,1,T)}
        if(fl(x+1,y)){g.fillStyle='rgba(0,0,0,.42)';g.fillRect(i*T+T-6,j*T,6,T);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(i*T+T-7,j*T,1,T)}
        const sg2=g.createLinearGradient(0,j*T+T-10,0,j*T+T);sg2.addColorStop(0,'rgba(0,0,0,0)');sg2.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=sg2;g.fillRect(i*T,j*T+T-10,T,10);}
      }
      if(fl(x,y+1)){const ART2=RIMON&&TX.rim.face;if(!ART2){const sg=g.createLinearGradient(0,j*T,0,j*T+T);sg.addColorStop(0,'rgba(0,0,0,.28)');sg.addColorStop(.55,'rgba(0,0,0,.1)');sg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=sg;g.fillRect(i*T,j*T,T,T);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(i*T,j*T+T-3,T,3);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(i*T,j*T+T-4,T,1)}
        if(RIMON){const X=i*T,Y=j*T,R=RIMW,fs=(a,b)=>fl(a,b)&&S.seen[b]&&S.seen[b][a],isFc=a=>!fl(a,y)&&fl(a,y+1);
          g.drawImage(TX.rim.h,X,Y);
          if(!ART2){
            if(fs(x-1,y))g.drawImage(TX.rim.vl,0,R,R,T-R,X,Y+R,R,T-R);
            if(fs(x+1,y))g.drawImage(TX.rim.vr,0,R,R,T-R,X+T-R,Y+R,R,T-R)}
          if(!fl(x-1,y)&&!isFc(x-1)){g.drawImage(TX.rim.vr,X-R,Y);g.drawImage(TX.rim.jl,X-R,Y)}
          if(!fl(x+1,y)&&!isFc(x+1)){g.drawImage(TX.rim.vl,X+T,Y);g.drawImage(TX.rim.jr,X+T,Y)}}}}
    if(x===S.stairs.x&&y===S.stairs.y){if(!S.home&&DT.sStair&&DT.sStair.complete&&DT.sStair.naturalWidth)g.drawImage(DT.sStair,i*T-1,j*T-1,T+2,T+2);else if(!S.home&&STAIR_IMG.complete&&STAIR_IMG.naturalWidth)g.drawImage(STAIR_IMG,i*T,j*T,T,T);else{g.fillStyle=C.stair;g.fillText(S.home?'出':'階',i*T+T/2,j*T+T/2)}}
  }
  // 擬似3D：壁の正面を1.45マスぶんの高さにして、上端に光の縁を付ける
  if(!S.home){const EX=Math.round(T*.5),fl2=(xx,yy)=>S.m[yy]&&S.m[yy][xx];
    for(let j=-1;j<=VH;j++)for(let i=-1;i<=VW;i++){
      const x=ox+i,y=oy+j;if(TX.rim)continue;if(x<0||y<0||x>=W||y>=H||!S.seen[y][x]||S.m[y][x])continue;
      if(!(fl2(x,y+1)&&!fl2(x,y-1)))continue;
      const src=TX.wall[(x*11+y*5)%TX.wall.length],X=i*T,Y=j*T-EX;
      g.globalAlpha=seeing(x,y)?1:(TX.rim?0.9:0.6);
      g.drawImage(src,0,0,T,EX,X,Y,T,EX);
      const sg=g.createLinearGradient(0,Y,0,Y+EX);sg.addColorStop(0,'rgba(10,8,20,.1)');sg.addColorStop(1,'rgba(10,8,20,.34)');g.fillStyle=sg;g.fillRect(X,Y,T,EX);
      g.fillStyle='rgba(255,255,255,.3)';g.fillRect(X,Y,T,2);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(X,Y+2,T,2);
      g.fillStyle='rgba(0,0,0,.55)';g.fillRect(X,Y-1,T,1);
      if(fl2(x-1,y)){g.fillStyle='rgba(255,255,255,.14)';g.fillRect(X,Y,1,EX)}
      if(fl2(x+1,y)){g.fillStyle='rgba(0,0,0,.32)';g.fillRect(X+T-2,Y,2,EX)}
      if(TX.rim){const isF=a=>!fl2(a,y)&&fl2(a,y+1)&&!fl2(a,y-1);g.drawImage(TX.rim.h,X,Y);
        if(fl2(x-1,y))g.drawImage(TX.rim.vl,X,Y,RIMW,EX+T);else if(!isF(x-1))g.drawImage(TX.rim.vr,X-RIMW,Y,RIMW,EX+T);
        if(fl2(x+1,y))g.drawImage(TX.rim.vr,X+T-RIMW,Y,RIMW,EX+T);else if(!isF(x+1))g.drawImage(TX.rim.vl,X+T,Y,RIMW,EX+T)}
    }
    g.globalAlpha=1;
    if(TX.rim&&DT_READY)drawDungeonDecor(g,ox,oy,seeing,_n)}
  g.globalAlpha=1;
  drawTownArt(ox,oy);
  (S.signs||[]).forEach(sg=>{if(RBon())return;const i=sg.x-ox,j=sg.y-oy;if(i<-1||j<-1||i>VW||j>VH||!S.seen[sg.y][sg.x])return;
    const w=sg.t.length*12+10,cx=i*T+T/2,cy=j*T+T/2;g.fillStyle='#2b1a0c';g.fillRect(cx-w/2-1,cy-9,w+2,18);g.fillStyle='#dcbd82';g.fillRect(cx-w/2,cy-8,w,16);g.fillStyle='#8a6a3a';g.fillRect(cx-w/2,cy+6,w,2);
    g.save();g.font='bold 11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#2b1a0c';g.fillText(sg.t,cx,cy);g.restore()});
  if(!(S.home&&(TBon()||RBon())))(S.torches||[]).forEach(t=>{
    const i=t.x-ox,j=t.y-oy;if(i<-1||j<-1||i>VW||j>VH||!S.seen[t.y][t.x])return;
    const cx=i*T+T/2,cy=j*T+T/2+2,gr=g.createRadialGradient(cx,cy,2,cx,cy,T*2.2);
    gr.addColorStop(0,'rgba(255,170,60,.42)');gr.addColorStop(1,'rgba(255,170,60,0)');
    g.fillStyle=gr;g.fillRect(cx-T*2.2,cy-T*2.2,T*4.4,T*4.4);
    if(S.art){if(!t.art&&artOK('stoneL'))blitArt('stoneL',i*T+T/2,j*T+T-1,T*.7,1);return}
    g.fillStyle='#6b3b1a';g.fillRect(cx-1.5,cy,3,7);
    g.fillStyle='#ff9a2e';g.beginPath();g.ellipse(cx,cy-1,3.5,5,0,0,Math.PI*2);g.fill();
    g.fillStyle='#ffe28a';g.beginPath();g.ellipse(cx,cy,1.8,3,0,0,Math.PI*2);g.fill();
  });
  (S.traps||[]).filter(t=>t.rev&&S.seen[t.y][t.x]).forEach(t=>{const i=t.x-ox,j=t.y-oy;if(i<-1||j<-1||i>VW||j>VH)return;const D=TRAPS[t.k];g.globalAlpha=seeing(t.x,t.y)?.95:.55;g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(i*T+T/2,j*T+T/2,11,0,Math.PI*2);g.fill();g.strokeStyle=D.col;g.lineWidth=1.5;g.stroke();g.fillStyle=D.col;g.font='bold 14px sans-serif';g.fillText(D.ch,i*T+T/2,j*T+T/2+1);g.font='bold 22px sans-serif';g.globalAlpha=1});
  const put=(x,y,ch,c)=>{const i=x-ox,j=y-oy;if(i<-1||j<-1||i>VW||j>VH)return;g.fillStyle=c;g.fillText(ch,i*T+T/2,j*T+T/2)};
  S.walls.filter(w=>seeing(w.x,w.y)).forEach(w=>{const i=w.x-ox,j=w.y-oy;if(i<-1||j<-1||i>VW||j>VH)return;g.fillStyle='#3a4658';g.fillRect(i*T,j*T,T,T);put(w.x,w.y,'壁',C.ally)});
  (S.objs||[]).forEach(o=>{const i=o.x-ox,j=o.y-oy;if(i<-1||j<-1||i>VW||j>VH)return;
    if(o.kind==='gate'&&TBon()){const x0=i*T,y0=j*T;bgLabel('ダンジョン',x0+T/2,y0+T+8);return}
    if(o.kind==='gate'){const x0=i*T,y0=j*T;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x0+T/2,y0+T-3,15,4,0,0,7);g.fill();
      if(artOK('torii')){blitArt('torii',x0+T/2,y0+T,T*2.1,0)}else{
      g.fillStyle='#8f2a24';g.fillRect(x0+6,y0+9,4,T-10);g.fillRect(x0+T-10,y0+9,4,T-10);g.fillRect(x0+1,y0+5,T-2,4);g.fillRect(x0+5,y0+13,T-10,3);
      g.fillStyle='#2a1612';g.fillRect(x0+1,y0+4,T-2,1);g.fillRect(x0+10,y0+16,T-20,T-17);g.fillStyle='#1a0d0a';g.fillRect(x0+10,y0+17,T-20,T-18);}
      g.save();g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(20,12,6,.9)';g.strokeText('ダンジョン',x0+T/2,y0+T+7);g.fillStyle='#ffe9b0';g.fillText('ダンジョン',x0+T/2,y0+T+7);g.restore();return}
    if(o.kind==='npc'){if(artOK(o.k)){blitArt(o.k,i*T+T/2,j*T+T-1,T*(o.w||1),1)}else{g.fillStyle='#c792ea';g.fillText('妖',i*T+T/2,j*T+T/2)}return}
    if(RBon()&&(o.kind==='board'||o.kind==='door'))return;
    if(o.kind==='board'){const x0=i*T,y0=j*T;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x0+T/2,y0+T-3,14,4,0,0,7);g.fill();
      if(artOK('sign1')){blitArt('sign1',x0+T/2,y0+T-2,T*.95,0);g.save();g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(20,12,6,.9)';g.strokeText('掲示板',x0+T/2,y0+T+7);g.fillStyle='#ffe9b0';g.fillText('掲示板',x0+T/2,y0+T+7);g.restore();return}
      g.fillStyle='#5a3a1c';g.fillRect(x0+7,y0+14,4,T-15);g.fillRect(x0+T-11,y0+14,4,T-15);g.fillStyle='#b98a52';g.fillRect(x0+3,y0+3,T-6,16);g.fillStyle='#e6c88c';g.fillRect(x0+5,y0+5,T-10,12);g.fillStyle='#8c6a3a';g.fillRect(x0+8,y0+8,T-16,2);g.fillRect(x0+8,y0+12,T-20,2);
      g.save();g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(20,12,6,.9)';g.strokeText('掲示板',x0+T/2,y0+T+7);g.fillStyle='#ffe9b0';g.fillText('掲示板',x0+T/2,y0+T+7);g.restore();return}
    if(o.kind==='door'&&TBon()&&!o.step){bgLabel(o.n||'出口',i*T+T/2,j*T+T/2);return}
    if(o.kind==='door'){if(o.step&&S.art)return;const x0=i*T,y0=j*T;g.fillStyle='#24160a';g.fillRect(x0+4,y0+2,T-8,T-2);g.fillStyle=o.locked?'#4b4a52':'#7a4a24';g.fillRect(x0+6,y0+4,T-12,T-4);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x0+T/2-1,y0+4,2,T-4);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x0+6,y0+4,T-12,2);g.fillStyle='#e6c25a';g.fillRect(x0+T/2-5,y0+T/2+2,3,3);g.fillRect(x0+T/2+2,y0+T/2+2,3,3);
      if(o.locked){g.fillStyle='#9aa0ad';g.fillRect(x0+6,y0+12,T-12,3);g.fillRect(x0+6,y0+22,T-12,3);g.fillStyle='#d4d8e0';g.fillRect(x0+T/2-4,y0+14,8,8)}return}
    g.globalAlpha=o.dim?0.45:1;g.fillStyle='#3a4658';g.fillRect(i*T,j*T,T,T);g.fillStyle=(OBJCOL[o.col]||'#8a97ab');if(!(o.kind==='statue'&&o.m&&drawSpr({x:o.x,y:o.y,dir:'d'},o.m.sk||o.m.n,ox,oy)))g.fillText(o.ch,i*T+T/2,j*T+T/2);g.globalAlpha=1});
  S.items.filter(q=>seeing(q.x,q.y)).forEach(q=>{const im=UI_IMG[q.k==='bag'?'bag':'i_'+floorKey(q.k)];if(im&&im.complete&&im.naturalWidth){const i=q.x-ox,j=q.y-oy;if(i<-1||j<-1||i>VW||j>VH)return;const sc=Math.min(T*.736/im.naturalWidth,T*.736/im.naturalHeight),w=im.naturalWidth*sc,h=im.naturalHeight*sc;g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=5;g.shadowOffsetX=0;g.shadowOffsetY=3;g.drawImage(im,i*T+(T-w)/2,j*T+(T-h)/2+1,w,h);g.shadowBlur=2;g.shadowOffsetY=1;g.drawImage(im,i*T+(T-w)/2,j*T+(T-h)/2+1,w,h);g.restore()}else put(q.x,q.y,ITEMS[q.k].orb?'玉':ITEMS[q.k].ch,C.item)});
  S.items.filter(q=>q.inf&&seeing(q.x,q.y)).forEach(q=>{const i=q.x-ox,j=q.y-oy;if(i<-1||j<-1||i>VW||j>VH)return;g.save();g.font='bold 11px sans-serif';g.textAlign='right';g.textBaseline='alphabetic';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';g.fillStyle='#ffe08a';g.strokeText('∞',(i+1)*T-2,(j+1)*T-2);g.fillText('∞',(i+1)*T-2,(j+1)*T-2);g.restore()});
  S.mon.filter(seeMon).forEach(o=>base(o,ox,oy,o.var?VAR[o.var].col:'#ef6b5e'));
  S.allies.forEach(a=>base(a,ox,oy,'#c792ea'));
  base(p,ox,oy,'#ffffff');
  S.mon.filter(seeMon).forEach(o=>{mark('seen',o.sk||o.n);if(!drawSpr(o,o.spk||o.sk||o.n,ox,oy))put(o.x,o.y,o.ch,o.para>0?'#ffe14d':o.sleep>0?'#b39ddb':o.blind>0?'#8a8f99':o.freeze>0?'#6ec6ff':o.conf>0?'#f5a623':C.foe)});
  if(!S.over&&(TURNHOLD||performance.now()-(S._fvT||0)<900)){
    const fv=S.p.fv||{r:[1,0],l:[-1,0],u:[0,-1],d:[0,1]}[S.p.dir||'d'],n=Math.hypot(fv[0],fv[1])||1,ux=fv[0]/n,uy=fv[1]/n;
    const cx=(S.p.x-ox)*T+T/2+ux*T*.85,cy=(S.p.y-oy)*T+T/2-8+uy*T*.85,ang=Math.atan2(uy,ux);
    g.save();g.translate(cx,cy);g.rotate(ang);g.fillStyle='rgba(255,224,138,.95)';g.strokeStyle='#3a2a05';g.lineWidth=2;g.beginPath();g.moveTo(9,0);g.lineTo(-5,-8);g.lineTo(-5,8);g.closePath();g.fill();g.stroke();g.restore()}
  (S.npcs||[]).forEach(a=>{if(!drawSpr(a,skey(a),ox,oy))put(a.x,a.y,a.ch,C.ally)});
  S.allies.forEach(a=>{if(!drawSpr(a,skey(a),ox,oy,C.ally))put(a.x,a.y,a.ch,a.para>0?'#ffe14d':a.sleep>0?'#b39ddb':a.freeze>0?'#6ec6ff':a.conf>0?'#f5a623':C.ally)});
  g.restore();
  drawLight(p,ox,oy);
  drawParticles();
  g.save();g.translate(CAMX,CAMY);
  drawHero(p,ox,oy);
  drawFx(ox,oy);
  g.restore();
  if(performance.now()<ANIM_UNTIL&&!rafP){rafP=true;requestAnimationFrame(()=>{rafP=false;renderLite()})}
  if(RLITE)return;
  document.getElementById('hud').innerHTML=
    `<img class="hf" alt="" src="${(()=>{const q=p.hp/p.max;return q>0.6?HERO.smile:q>0.3?HERO.worry:HERO.shock})()}"><div class="hm"><div class="r"><b>${S.home?ROOMS[S.room].name:`${S.hyaki?'百鬼夜行':'ステージ'+(S.dun||1)} ${S.boss?'ボス部屋':S.floor+'F'}`}</b><span class="sp"></span><span>Lv ${p.lv}</span><span class="sp"></span><span>HP ${p.hp}/${p.max}</span><span class="bar hb"><i style="width:${p.hp/p.max*100}%;background:var(--foe)"></i></span></div><div class="r"><span>満腹 ${p.food}%</span><span class="bar hb hb2"><i style="width:${p.food}%;background:var(--item)"></i></span><span class="sp"></span><span>EXP</span><span class="bar hb hb2"><i style="width:${Math.min(100,(p.exp||0)/(p.lv*13)*100)}%;background:#6fa8ff"></i></span>${p.freeze>0?'<span class="st">凍結</span>':''}${p.bleed>0?'<span class="st">出血</span>':''}${p.conf>0?'<span class="st">混乱</span>':''}${p.para>0?'<span class="st">麻痺</span>':''}${p.sleep>0?'<span class="st">睡眠</span>':''}${p.slow>0?'<span class="st">鈍足</span>':''}${p.blind>0?'<span class="st">盲目</span>':''}${p.seal?'<span class="st">封印</span>':''}</div></div>`;
  {const lgEl=document.getElementById('log'),gl=document.getElementById('goal');
    if(S.home&&S.logT===undefined)S.logT=performance.now();
    lgEl.hidden=!!S.logHide;lgEl.style.pointerEvents=S.home?'auto':'';
    const t=S.home?goalText():'';gl.hidden=!t;if(t)gl.innerHTML='<b>【次の目的地】</b><span class="gt">'+t+'</span>'}
  const lg=S.log.slice(-2);document.getElementById('log').innerHTML=lg.map((t,i)=>`<div style="color:${i===lg.length-1?'#ffffff':'#b4bbc6'}">${t}</div>`).join('');
  const stg=document.getElementById('stage'),hv=p.food>20?0:0.3+0.5*(1-p.food/20);
  stg.style.setProperty('--hv',hv.toFixed(2));fitStage();stg.classList.toggle('starving',p.food<=0);syncScene();
  document.getElementById('baglabel').innerHTML=`持ち物 ${bagUsed(p.bag)}/${bagMax()}`;
  renderGMenu();renderRice();
}

document.addEventListener('pointerdown',e=>{
  if(typeof S==='undefined'||!S||S.selIdx==null)return;
  if(e.target.closest&&e.target.closest('#gmenu'))return;
  S.selIdx=null;render();
},true);
const pad=document.getElementById('pad');
let TURNHOLD=false;
const tb=document.getElementById('turnbtn');
const turnOn=e=>{e.preventDefault();TURNHOLD=true;tb.classList.add('on');try{tb.setPointerCapture(e.pointerId)}catch(_){}if(S)render()};
const turnOff=()=>{if(!TURNHOLD)return;TURNHOLD=false;tb.classList.remove('on');if(S){S._fvT=performance.now();render();setTimeout(()=>{if(S)render()},1000)}};
tb.addEventListener('pointerdown',turnOn);['pointerup','pointercancel'].forEach(ev=>tb.addEventListener(ev,turnOff));tb.oncontextmenu=e=>e.preventDefault();
addEventListener('blur',turnOff);
function setFacing(dx,dy){
  if(!S||S.over||S.busy||S.gm||!(dx||dy))return;
  const p=S.p;p.dir=dx>0?'r':dx<0?'l':dy<0?'u':'d';p.fv=[dx,dy];S._fvT=performance.now();sfx('ui');render()}
let hold=null;
const stopHold=()=>{clearTimeout(hold);clearInterval(hold);hold=null};
addEventListener('blur',stopHold);
[['↖',-1,-1],['↑',0,-1],['↗',1,-1],['←',-1,0],['待',0,0],['→',1,0],['↙',-1,1],['↓',0,1],['↘',1,1]].forEach(([t,dx,dy])=>{
  const b=document.createElement('button');const AR={'↖':-45,'↑':0,'↗':45,'←':-90,'→':90,'↙':-135,'↓':180,'↘':135};if(AR[t]!==undefined)b.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style="transform:rotate('+AR[t]+'deg)"><path d="M5 15.5l7-7.5 7 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';b.setAttribute('aria-label',t);if(t==='待')b.innerHTML='<svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true"><g transform="rotate(-12 10 16)"><ellipse cx="10" cy="19" rx="4.2" ry="6"/><ellipse cx="6.6" cy="10.2" rx="1.5" ry="1.9"/><ellipse cx="9.4" cy="8.4" rx="1.5" ry="2"/><ellipse cx="12.6" cy="8.6" rx="1.4" ry="1.8"/><ellipse cx="15" cy="10.6" rx="1.3" ry="1.6"/></g><g transform="rotate(12 22 12)"><ellipse cx="22" cy="14" rx="4.2" ry="6"/><ellipse cx="18.6" cy="5.4" rx="1.4" ry="1.7"/><ellipse cx="21.2" cy="3.6" rx="1.5" ry="2"/><ellipse cx="24.4" cy="3.8" rx="1.5" ry="2"/><ellipse cx="27" cy="5.8" rx="1.4" ry="1.8"/></g></svg>';else if(AR[t]===undefined)b.textContent=t;b.setAttribute('aria-label',t==='待'?'待機':t);b.onclick=e=>{if(e.detail===0)act(dx,dy)};
  b.onpointerdown=e=>{
    e.preventDefault();b.classList.add('pr');stopHold();
    if(TURNHOLD){setFacing(dx,dy);return}
    act(dx,dy);
    if(!(dx||dy)){hold=setTimeout(()=>{hold=setInterval(()=>S.over?stopHold():act(0,0,false,true),150)},800);return}
    hold=setTimeout(()=>{hold=setInterval(()=>S.over?stopHold():act(dx,dy,false,true),110)},280);
  };
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{b.classList.remove('pr');stopHold()}));
  b.oncontextmenu=e=>e.preventDefault();
  pad.appendChild(b);
});
document.getElementById('again').onclick=backToMenu;

// ---- ゲームパッド（Switch Proコントローラーなど。Bluetoothで接続した標準マッピングのパッド）
// ゲーム中：十字/左スティック=移動（斜め可・長押しで連続）、A=足踏み（長押しで連続）、L/ZL押しながら方向=向き変更、
//   X=おにぎり（2回で食べる）、Y=投げる、+=メニュー、-=マップ。メニューや選択肢：十字/スティックで選び、A=決定、B=もどる。
(function(){
  const dz=.5,vis=e=>!!e&&!e.hidden&&e.getClientRects().length>0;
  const G={pr:{},foc:null,root:null,lastDir:'',dirAt:0,holdAt:0,walked:false,waitT:0,turn:false,had:false};
  const BACK=/^(.{0,2})(閉じる|もどる|戻る|やめる|キャンセル|とじる)/;
  function overlayRoot(){
    const ph=document.getElementById('padhelp');if(ph)return ph;
    const bd=document.getElementById('boardov');if(bd)return bd;
    const sty=document.getElementById('story');if(vis(sty))return sty;
    const cf=document.getElementById('cfov');if(cf)return cf;
    const ip=document.querySelector('.itpop');if(vis(ip))return ip;
    const sq=[...document.querySelectorAll('.sq-box')].filter(vis).pop();if(sq)return sq.parentElement;
    const so=document.getElementById('setov');if(vis(so))return so;
    const mo=document.getElementById('mapov');if(vis(mo))return mo;
    const gm=document.getElementById('gmenu');if(vis(gm))return gm;
    if(S&&S.over&&curView==='game'){const ag=document.getElementById('again');if(vis(ag))return ag.parentElement}
    if(curView!=='game'){const v=[...document.querySelectorAll('[id^="v-"]')].find(vis);if(v)return v}
    return null}
  const items=r=>[...new Set([...r.querySelectorAll('button,input[type=range]')])].filter(e=>vis(e)&&!e.disabled);
  function setFoc(e){if(G.foc)G.foc.classList.remove('padf');G.foc=e;if(e){e.classList.add('padf');try{e.scrollIntoView({block:'nearest',inline:'nearest'})}catch(_){}}}
  function nav(c,cur,dx,dy){const a=cur.getBoundingClientRect(),cx=a.left+a.width/2,cy=a.top+a.height/2;let best=null,bs=1e9;
    c.forEach(e=>{if(e===cur)return;const r=e.getBoundingClientRect(),x=r.left+r.width/2-cx,y=r.top+r.height/2-cy,along=dx?x*dx:y*dy,across=dx?Math.abs(y):Math.abs(x);if(along<=2)return;const sc=along+across*2.2;if(sc<bs){bs=sc;best=e}});return best}
  function release(){if(G.turn){G.turn=false;turnOff()}if(G.foc){setFoc(null)}G.root=null}
  function poll(){
    requestAnimationFrame(poll);
    const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(g=>g&&g.connected);
    if(!gp){if(G.had){G.had=false;release()}return}
    if(!G.had&&!G.helped){G.helped=true;showPadHelp()}
    G.had=true;
    const now=performance.now(),B=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
    const edge=i=>{const p=B(i),w=G.pr[i];G.pr[i]=p;return p&&!w};
    const M=PADMAP;let anyEdge=false;for(let i=0;i<17;i++){if(B(i)&&!G.pr[i])anyEdge=true}
    if(PADLEARN){let got=-1;for(let i=0;i<17;i++){const p=B(i);if(p&&!G.pr[i]&&got<0)got=i;G.pr[i]=p}if(got>=0)PADLEARN.cb(got);return}
    const E={a:edge(M.ok),b:edge(M.cancel),x:edge(M.rice),plus:edge(M.menu),minus:edge(M.map),r:edge(M.diag)};
    let dx=(B(15)?1:0)-(B(14)?1:0),dy=(B(13)?1:0)-(B(12)?1:0);
    if(!dx&&!dy){const ax=gp.axes[0]||0,ay=gp.axes[1]||0;dx=ax>dz?1:ax<-dz?-1:0;dy=ay>dz?1:ay<-dz?-1:0}
    const dk=dx+','+dy,newDir=dk!==G.lastDir;
    const root=overlayRoot();
    if(root){
      if(G.turn){G.turn=false;turnOff()}
      stopHold();
      const els=items(root);
      if(G.root!==root||!G.foc||!root.contains(G.foc)||!vis(G.foc)){G.root=root;setFoc(els.find(e=>['mbtn','gb','itr','sel'].some(c=>e.classList.contains(c)))||els[0]||null)}
      if(root.id==='story'||root.id==='padhelp'){if(anyEdge){root.click()}for(let i=0;i<17;i++)G.pr[i]=B(i);G.lastDir=dk;return}
      if((dx||dy)&&G.foc&&(newDir||now>G.dirAt)){
        const rng=G.foc.type==='range';
        if(rng&&dx){const st=+G.foc.step||5,v=Math.min(+G.foc.max,Math.max(+G.foc.min,+G.foc.value+dx*st));G.foc.value=v;G.foc.dispatchEvent(new Event('input',{bubbles:true}));G.foc.dispatchEvent(new Event('change',{bubbles:true}))}
        else{const n=(dx&&dy)?nav(els,G.foc,0,dy)||nav(els,G.foc,dx,0):nav(els,G.foc,dx,dy);if(n){setFoc(n);sfx('ui',.5)}}
        G.dirAt=now+(newDir?380:140)}
      G.lastDir=(dx||dy)?dk:'';
      if(E.a&&G.foc&&G.foc.type!=='range'){const f=G.foc;f.click()}
      if(E.b||E.plus){const bk=els.find(e=>BACK.test((e.textContent||'').trim()));if(bk)bk.click();else if(S&&S.gm){S.gm=null;renderGMenu();if(S)render()}}
      return}
    G.root=null;if(G.foc)setFoc(null);
    if(curView!=='game'||!S)return;
    // ---- ゲーム中
    const disarm=()=>{if(typeof RICEARM!=='undefined'&&RICEARM){RICEARM=0;renderRice()}};
    const lt=M.turn===4?(B(4)||B(6)):B(M.turn),rt=B(M.diag);
    if(lt&&!G.turn){G.turn=true;TURNHOLD=true;tb.classList.add('on');if(S)render()}
    else if(!lt&&G.turn){G.turn=false;turnOff()}
    if(E.x){document.getElementById('ricebtn').click()}
    else if(E.b||E.a||E.r||E.plus||E.minus||(dx||dy)&&newDir)disarm();
    if(E.plus)document.getElementById('gmbtn').click();
    if(E.minus){const mb=document.getElementById('mapbtn');if(mb&&!mb.hidden)mb.click()}
    if(S.over)return;
    if(lt&&E.r){document.getElementById('throwbtn').click();G.lastDir=(dx||dy)?dk:'';return}  // Lで向きを決めてRで投げる
    // 斜め専用（R押し中）：斜めの入力だけ受け付ける。スティックも斜めを拾いやすくする
    if(rt&&!lt){
      const ax=gp.axes[0]||0,ay=gp.axes[1]||0;
      if(!(B(12)||B(13)||B(14)||B(15))){dx=ax>.3?1:ax<-.3?-1:0;dy=ay>.3?1:ay<-.3?-1:0}
      if(!(dx&&dy)){dx=0;dy=0}
    }
    const dk2=dx+','+dy,nd2=dk2!==G.lastDir;
    if(E.a&&!lt){
      // A：向いている方向を攻撃（敵がいなければ空振りで1ターン）
      const f=S.p.fv||[0,1],tx=S.p.x+f[0],ty=S.p.y+f[1];
      if(S.mon.some(m=>m.x===tx&&m.y===ty))act(f[0],f[1]);
      else if(!S.busy&&!S.ask&&!S.gm){say('空を切った。');endTurn()}
      G.lastDir=(dx||dy)?dk2:'';return
    }
    if(dx||dy){
      if(nd2){G.dirAt=now+280;if(G.turn)setFacing(dx,dy);else act(dx,dy)}
      else if(now>G.dirAt){G.dirAt=now+110;if(G.turn)setFacing(dx,dy);else act(dx,dy,false,true)}
    }else if(B(M.cancel)&&!lt){
      if(E.b){act(0,0);G.waitT=now+800}
      else if(now>G.waitT&&G.waitT){G.waitT=now+150;act(0,0,false,true)}
    }
    if(!B(M.cancel))G.waitT=0;
    G.lastDir=(dx||dy)?dk2:'';return
    G.lastDir=(dx||dy)?dk:''}
  addEventListener('gamepadconnected',()=>{G.had=true;if(!G.helped){G.helped=true;showPadHelp()}});
  addEventListener('blur',()=>{G.pr={}});
  requestAnimationFrame(poll);
})();
const KEYS={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],y:[-1,-1],u:[1,-1],b:[-1,1],n:[1,1],' ':[0,0],'.':[0,0]};
addEventListener('keydown',e=>{const k=KEYS[e.key.length===1?e.key.toLowerCase():e.key];if(k&&!document.getElementById('v-game').hidden){e.preventDefault();if(e.shiftKey)setFacing(k[0],k[1]);else act(k[0],k[1],false,e.repeat)}});
goHome(BAG);renderDex();show('menu');

try{if(!introPlayed())playStory(()=>{},'intro')}catch(e){}
