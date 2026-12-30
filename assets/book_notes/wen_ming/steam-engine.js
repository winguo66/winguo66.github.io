// Playable steam engine for the reading notes: cold water, rising pressure, a stuck valve, a push, then steady running.
// One turn takes 5 s (12 rpm); the picture is a pure function of the time t, at 24 frames per second.
const SVG = `<svg viewBox="0 0 680 410" aria-hidden="true">
<g transform="translate(0 60)">
<rect data-p="bs" x="20" y="130" width="80" height="130" rx="8"/>
<path d="M20 185H100V252Q100 260 92 260H28Q20 260 20 252Z" data-p="wt"/><g data-p="bu" fill="#E6F1FB"></g>
<rect x="20" y="130" width="80" height="130" rx="8" fill="none" stroke="#878787" stroke-width="3"/>
<g data-p="fl" fill="#EF9F27"><path d="M28 296L38 268L48 296Z"/><path d="M50 296L60 264L70 296Z"/><path d="M72 296L82 268L92 296Z"/></g>
<rect x="113" y="103" width="174" height="164" rx="4" fill="#878787"/>
<path d="M60 131V-30H200V111" fill="none" stroke="#878787" stroke-width="18"/>
<path d="M60 134V-30H200V113" data-p="pi" fill="none" stroke-width="12"/>
<path d="M128 111V72M272 111V72" stroke="#878787" stroke-width="20"/>
<path data-p="eL" d="M121 72H135V110H200V150H120V110H121Z"/><path data-p="eR" d="M279 72H265V110H200V150H280V110H279Z"/>
<path data-p="pl" d="M150 149H164L140 181H130Z"/><path data-p="pr" d="M236 149H250L270 181H260Z"/>
<rect data-p="cl" x="130" y="180" height="80" width="60"/><rect data-p="cr" y="180" height="80" x="210" width="60"/>
<g data-p="valve"><rect x="164" y="110" width="72" height="40" data-p="ch"/><path d="M157 130H330" stroke="#5E5E5E" stroke-width="5"/><rect x="150" y="110" width="14" height="40" fill="#444444"/><rect x="236" y="110" width="14" height="40" fill="#444444"/></g>
<g fill="none" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round">
<g data-p="fa"><path class="fw" stroke="#993C1D" d="M60 175V-30H200V122H166L157 150L136 180V225"/><path class="fw" stroke="#0C447C" d="M264 225V180L243 150V122H272V74"/></g>
<g data-p="fb"><path class="fw" stroke="#993C1D" d="M60 175V-30H200V122H234L243 150L264 180V225"/><path class="fw" stroke="#0C447C" d="M136 225V180L157 150V122H128V74"/></g></g>
<g data-p="puL" fill="#85B7EB"></g><g data-p="puR" fill="#85B7EB"></g>
<path d="M325 203H455M325 237H455" stroke="#878787" stroke-width="3"/>
<g data-p="wheel"><circle cx="540" cy="220" r="80" fill="none" stroke="#878787" stroke-width="12"/><path d="M540 146V294M466 220H614M488 168L592 272M592 168L488 272" stroke="#878787" stroke-width="4"/></g>
<line data-p="er" stroke="#7F77DD" stroke-width="4"/>
<g data-p="piston"><path d="M200 220H390" stroke="#5E5E5E" stroke-width="7"/><path d="M200 220H390" stroke="#B3B3B3" stroke-width="4"/><rect x="190" y="181" width="20" height="78" rx="2" fill="#444444" stroke="#B3B3B3"/><rect x="376" y="207" width="28" height="26" rx="3" fill="#5E5E5E" stroke="#B3B3B3"/></g>
<line data-p="crank" x1="540" y1="220" stroke="#444444" stroke-width="14" stroke-linecap="round"/>
<line data-p="rod" stroke="#1D9E75" stroke-width="8" stroke-linecap="round"/>
<circle data-p="pin" r="5" fill="#E1F5EE"/><circle cx="540" cy="220" r="8" fill="#B3B3B3"/>
<text x="60" y="318" text-anchor="middle">锅炉</text>
<text x="76" y="84" class="bn-minor">排汽管</text>
<text x="292" y="84" class="bn-minor">排汽管（通向空气）</text>
<text x="216" y="-26" class="bn-minor">新蒸汽从中间进</text>
<text x="296" y="118">换向阀</text>
<text x="200" y="288" text-anchor="middle">汽缸和活塞</text>
<text x="390" y="288" text-anchor="middle" class="bn-minor">十字头和连杆</text>
<text x="450" y="145" text-anchor="middle" class="bn-minor">偏心杆</text>
<text x="540" y="328" text-anchor="middle">曲柄和飞轮</text>
<text x="434" y="-26" text-anchor="end">水温</text><rect x="440" y="-35" width="130" height="10" rx="4" fill="#87878744"/><rect data-p="tb" x="440" y="-35" height="10" rx="4" fill="#D85A30"/><text data-p="tt" x="580" y="-26"></text>
<text x="434" y="-2" text-anchor="end">压力</text><rect x="440" y="-11" width="130" height="10" rx="4" fill="#87878744"/><rect data-p="pb" x="440" y="-11" height="10" rx="4" fill="#D85A30"/><text data-p="pt" x="580" y="-2"></text>
<g data-p="hand"><path d="M488 122A112 112 0 0 1 588 119" fill="none" stroke="#D85A30" stroke-width="4"/><path d="M600 127L583 124L592 111Z" fill="#D85A30"/><text class="bn-push" x="540" y="98" text-anchor="middle">推一下飞轮</text></g>
</g></svg>`;

const LEGEND = [
  ['#F0997B', '高压蒸汽'],
  ['#85B7EB', '废汽'],
  ['#F7FBFE', '没有蒸汽或基本排空'],
];
const STEPS = [
  [0, '烧水'],
  [150, '升压'],
  [230, '卡在中间'],
  [280, '推一下'],
  [444, '正常运转'],
];

export default function setUpSteamEngine(box) {
  const stage = box.querySelector('.bn-stage');
  const label = box.querySelector('h3').textContent;
  stage.innerHTML = SVG;
  stage.setAttribute('role', 'img');
  stage.setAttribute('aria-label', '蒸汽机剖面动画：蒸汽轮流推动活塞两侧，经连杆和曲柄带动飞轮；飞轮再经偏心杆带动换向阀。');

  const make = (tag, className, parent, text = '') => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  };
  const button = (parent, text, onclick) => Object.assign(make('button', '', parent, text), { type: 'button', onclick });

  const legend = make('div', 'bn-legend', box);
  LEGEND.forEach(([color, text]) => {
    const item = make('span', '', legend);
    make('i', '', item).style.background = color;
    item.append(text);
  });
  const caption = make('p', 'bn-caption', box);
  const controls = make('div', 'bn-controls', box);
  const toggle = button(controls, '播放', () => (running ? pause() : play()));
  const range = make('input', '', controls);
  Object.assign(range, { type: 'range', min: 0, max: 564, step: 1, value: 0 });
  range.setAttribute('aria-label', `${label}：播放进度`);
  const count = make('span', 'bn-count', controls);
  const steps = make('div', 'bn-steps', box);
  button(steps, '上一帧', () => go(Math.max(0, frame() - 1)));
  button(steps, '下一帧', () => go(Math.min(564, frame() + 1)));
  STEPS.forEach(([f, text]) => button(steps, text, () => go(f)));

  const $ = (name) => stage.querySelector(`[data-p="${name}"]`);
  const P = Math.PI, T = 2 * P;
  let running = 0;
const pre=['烧水：炉火加热锅炉里的水，还没有蒸汽，机器一动不动。','升压：水烧开了，蒸汽不断产生又出不去，压力越来越高，并充满管道。','卡在中间：压力已经够了，但换向阀正好挡住两个汽口，蒸汽进不了汽缸，活塞既不往左，也不往右。','推一下：用手顺时针推动飞轮，换向阀跟着偏开，左侧汽口打开，蒸汽接手，机器自己转起来。','第一次推动：蒸汽进入左侧，把活塞推向右边；右侧还没有进过蒸汽，所以这一次没有废汽。'];
const caps=['左止点：换向阀正好挡住两个汽口，活塞靠飞轮的惯性冲过去。','向右推：新蒸汽进入左侧推活塞；右侧的废汽从右边的排汽管排出，颜色越来越淡，直到基本排空。','右止点：换向阀再次挡住两个汽口，仍然靠飞轮的惯性冲过去。','向左推：新蒸汽改进右侧；左侧的废汽从左边的排汽管排出，颜色越来越淡，直到基本排空。'];
let t=0,a=P,shown=-1;
const set=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])},cl=v=>Math.min(1,Math.max(0,v));
const H=[240,153,123],B=[133,183,235],W=[247,251,254];
const mix=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*cl(t)),rgb=c=>'rgb('+c.map(Math.round).join(',')+')';
const left=u=>cl((1+Math.cos((u-1)*P))/2);
const gas=u=>u<1?mix(W,H,u/.12):u<1.1?mix(H,B,(u-1)/.1):mix(W,B,left(u)/left(1.1));
const end=u=>u<1?W:u<1.1?mix(W,B,(u-1)/.1):gas(u);
for(const g of ['puL','puR'])for(let i=0;i<5;i++)$(g).appendChild(document.createElementNS('http://www.w3.org/2000/svg','circle'));
function puff(g,x,o){[...$(g).children].forEach((c,i)=>{const f=(((a/T*8+i/5)%1)+1)%1;set(c,{cx:x+6*Math.sin(i*2+f*3),cy:66-f*66,r:4+f*7,opacity:o*(1-f)*.9})})}
for(let i=0;i<7;i++)$('bu').appendChild(document.createElementNS('http://www.w3.org/2000/svg','circle'));
const frame=()=>Math.min(564,Math.floor(t*24+1e-6)),ph=q=>q<0?0:q<3?T/5*q*q/6:T/5*(q-1.5);
function go(f){pause();t=f/24;draw()}
function draw(){
a=P+ph(t-12);const first=a-P<P-1e-6,pr=4*cl((t-6)/3),tp=t<6?20+80*t/6:100*Math.pow(1+pr,.25);
$('wt').setAttribute('fill',rgb(mix([55,138,221],[200,110,120],(tp-20)/130)));
$('bs').setAttribute('fill',rgb(mix(W,H,(t-5.8)/1.6)));$('pi').setAttribute('stroke',rgb(mix(W,H,(t-6.6)/1.6)));$('ch').setAttribute('fill',rgb(mix(W,H,(t-7.4)/1.6)));
$('tb').setAttribute('width',130*tp/160);$('tt').textContent=Math.round(tp)+' °C';$('pb').setAttribute('width',130*pr/5);$('pt').textContent=pr.toFixed(1)+' bar';
[...$('bu').children].forEach((c,i)=>{const f=(t+i*.37)%1;set(c,{cx:30+i*10,cy:252-f*62,r:1.5+f*2.5,opacity:cl((tp-60)/40)*.8})});
$('hand').setAttribute('opacity',cl((t-11.2)*4)*cl((13.4-t)*3));
$('fl').setAttribute('opacity',.85+.15*Math.sin(t*4*P));
const px=540+50*Math.cos(a),py=220+50*Math.sin(a),xh=px-Math.sqrt(22500-(py-220)**2),x=xh-190,s=-Math.sin(a);
$('piston').setAttribute('transform','translate('+(x-200)+' 0)');
$('valve').setAttribute('transform','translate('+-14*s+' 0)');
$('wheel').setAttribute('transform','rotate('+a*180/P+' 540 220)');
set($('crank'),{x2:px,y2:py});set($('rod'),{x1:xh,y1:220,x2:px,y2:py});set($('pin'),{cx:px,cy:py});
set($('er'),{x1:330-14*s,y1:130,x2:540-14*s,y2:220-14*Math.cos(a)});
$('cl').setAttribute('width',Math.max(0,x-140));set($('cr'),{x:x+10,width:Math.max(0,260-x)});
const u=(((a-P)/P)%2+2)%2,v=(u+1)%2;
for(const [c,p,e,w] of [['cl','pl','eL',u],['cr','pr','eR',v]]){const e0=first&&w===v;$(c).setAttribute('fill',rgb(e0?W:gas(w)));$(p).setAttribute('fill',rgb(e0?W:gas(w)));$(e).setAttribute('fill',rgb(e0?W:end(w)))}
const A=cl(s*2-.3),C=cl(-s*2-.3),k1=first?0:left(v),k2=left(u);
$('fa').setAttribute('opacity',A);$('fb').setAttribute('opacity',C);$('fa').lastElementChild.setAttribute('opacity',first?0:.15+.85*k1);$('fb').lastElementChild.setAttribute('opacity',.15+.85*k2);
puff('puR',272,A*k1);puff('puL',128,C*k2);
box.querySelectorAll('.fw').forEach(e=>e.setAttribute('stroke-dashoffset',-a*38.2));
const d=((a%T)+T)%T,k=Math.abs(s)<.26?(Math.cos(d)<0?0:2):(s>0?1:3),m=t<6?10:t<9?11:t<11.2?12:t<13.6?13:first&&k===1?14:k;
if(m!==shown){shown=m;caption.textContent=m>9?pre[m-10]:caps[m]}
const f=frame();range.value=f;count.textContent=`${f} / 564 帧`;range.setAttribute('aria-valuetext',`第 ${f} 帧`);
}

  function name() {
    toggle.textContent = running ? '暂停' : '播放';
    toggle.setAttribute('aria-label', `${toggle.textContent}：${label}`);
    caption.setAttribute('aria-live', running ? 'off' : 'polite');
  }
  function pause() {
    cancelAnimationFrame(running);
    running = 0;
    name();
  }
  function play() {
    let last = null;
    const tick = (now) => {
      // Closing the panel hides the stage: stop instead of drawing in the background.
      if (!stage.isConnected || !stage.clientWidth) return pause();
      t += Math.min(0.05, (now - (last ?? now)) / 1000);
      last = now;
      while (t >= 23.5) t -= 5; // repeat the last full turn
      draw();
      running = requestAnimationFrame(tick);
    };
    running = requestAnimationFrame(tick);
    name();
  }
  stage.onclick = toggle.onclick;
  range.oninput = () => go(Number(range.value));
  name();
  draw();
}
