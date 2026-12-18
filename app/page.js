'use client';
import { useState, useEffect, useRef } from 'react';

const H = 'M50 84C10 54 0 30 0 20C0 8 10 0 25 0C37 0 46 7 50 15C54 7 63 0 75 0C90 0 100 8 100 20C100 30 90 54 50 84Z';
const redH = { fill: 'var(--heart)', stroke: 'none' };
const goldH = { fill: 'var(--gold2)', stroke: 'none' };

const Heart = ({ style, className }) => (
  <svg className={className} viewBox="-4 -4 108 92"><path d={H} style={style} /></svg>
);
const Pic = ({ src, cls = '', pos = '50% 18%' }) => (
  <div className={'pic ' + cls}>
    <img src={`/photos/${src}.jpg`} alt="Komal" style={{ objectPosition: pos }} />
    <Heart className="b" style={{ fill: 'var(--heart)', stroke: '#fffaf0', strokeWidth: 6 }} />
  </div>
);
const Orn = () => (
  <svg className="orn" viewBox="0 0 200 22">
    <path d="M10 11H78M122 11H190" stroke="var(--gold)" strokeWidth="1.5" />
    <path transform="translate(88 2) scale(.24)" d={H} fill="var(--heart)" />
  </svg>
);

// ✏️ Yahan apne questions / shayari / photos badal sakte ho
const Q = [
  { img: 'a', s: 'Teri aankhon mein jo sukoon hai,\nwahi meri sabse badi duniya hai.', q: 'Sabse pehle batao, mujhe kitna pyaar karti ho?', o: [['Thoda sa 🤏', 0], ['Bahut zyada 💖', 1], ['Chaand tak 🌙 aur wapas', 1]], r: 'Pata tha mujhe 😘' },
  { img: 'b', s: 'Pehli mulaqat ki wo shaam,\nabhi tak dil mein roshan hai.', q: 'Hamari pehli mulaqat yaad hai?', o: [['Haan, ek ek pal 🥹', 1], ['Thoda thoda… 🙈', 1]], r: 'Mere liye wo din aaj bhi khaas hai ❤️' },
  { img: 'c', s: 'Tere hone se hi to\nmere har din mein noor hai.', q: 'Meri sabse favourite cheez tumhare andar kya hai?', o: [['Teri smile 😊', 1], ['Teri aankhein 👀', 1], ['Sab kuch 🥰', 1]], r: 'Sach mein, sab kuch hi to hai ✨' },
  { img: 'd', s: 'Rooth jaye jo tu kabhi,\nmanana bhi ek ibaadat hai.', q: 'Gussa ho jao toh manane ke liye kya chahiye?', o: [['Chocolate 🍫', 1], ['Ek tight jhappi 🤗', 1], ['Dono! 😌', 1]], r: 'Note kar liya, madam 📝' },
  { img: 'e', s: 'Maangu to bas itna maangu,\nteri khushi meri dua ban jaye.', q: 'Agar mujhe aaj ek wish maangni ho, toh?', o: [['Hamesha saath rehna 💞', 1], ['Tum bas khush rehna ✨', 1]], r: 'Dono hi poori karunga 🤞' },
];

function Side() {
  const [hs, setHs] = useState([]);
  useEffect(() => {
    setHs(Array.from({ length: 14 }, (_, i) => ({ i, w: 14 + Math.random() * 16, x: Math.random() * 6, d: 8 + Math.random() * 7, dl: -Math.random() * 12 })));
  }, []);
  return (
    <div className="side">
      {hs.map((h) => (
        <div key={h.i} className="sh" style={{ width: h.w, [h.i % 2 ? 'right' : 'left']: h.x + 'vw', animationDuration: h.d + 's', animationDelay: h.dl + 's' }}>
          <Heart style={h.i % 3 ? redH : goldH} />
        </div>
      ))}
    </div>
  );
}

function Intro({ start }) {
  return (
    <>
      <div style={{ marginTop: '3vh' }}>
        <p className="shayari" style={{ margin: 0 }}>Happy 26th Birthday</p>
        <Pic src="f" pos="50% 25%" />
      </div>
      <h1>Komal</h1>
      <Orn />
      <p className="shayari">{'Tere naam se shuru hui\nmeri har kahani hai.'}</p>
      <p style={{ margin: '8px 0 14px' }}>Tumhare liye ek chhota sa surprise. Bas tap karti jao.</p>
      <button className="main" onClick={start}>Shuru karein</button>
    </>
  );
}

function Ask({ qi, next }) {
  const q = Q[qi];
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);
  const [sk, setSk] = useState(-1);
  const pick = (o, i) => {
    if (!o[1]) { setMsg('Galat jawab! 😤 Dobara socho…'); setSk(i); setTimeout(() => setSk(-1), 400); return; }
    setMsg(q.r); setDone(true); setTimeout(next, 1500);
  };
  return (
    <>
      <div className="hearts">{Q.map((_, i) => <Heart key={i} className={i <= qi ? 'on' : ''} />)}</div>
      <Pic src={q.img} />
      <div className="card">
        <p className="shayari">{q.s}</p>
        <Orn />
        <h2>{q.q}</h2>
        {q.o.map((o, i) => (
          <button key={i} disabled={done} className={sk === i ? 'shake' : ''} onClick={() => pick(o, i)}>{o[0]}</button>
        ))}
        <div className="msg">{msg}</div>
      </div>
    </>
  );
}

const SOLVED = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const nb = (i) => {
  const r = Math.floor(i / 3), c = i % 3, a = [];
  if (r > 0) a.push(i - 3); if (r < 2) a.push(i + 3); if (c > 0) a.push(i - 1); if (c < 2) a.push(i + 1);
  return a;
};
function shuffled() {
  const t = [...SOLVED]; let b = 8, last = -1;
  for (let k = 0; k < 80; k++) {
    const c = nb(b).filter((x) => x !== last);
    const n = c[Math.floor(Math.random() * c.length)];
    [t[b], t[n]] = [t[n], t[b]]; last = b; b = n;
  }
  return t;
}

function Puzzle({ done }) {
  const [t, setT] = useState(SOLVED);
  const fin = useRef(false);
  useEffect(() => setT(shuffled()), []);
  const move = (i) => {
    const b = t.indexOf(8);
    if (!nb(i).includes(b)) return;
    const a = [...t]; [a[i], a[b]] = [a[b], a[i]]; setT(a);
    if (a.every((v, k) => v === k) && !fin.current) { fin.current = true; setTimeout(done, 500); }
  };
  const help = () => { setT(SOLVED); fin.current = true; setTimeout(done, 600); };
  return (
    <>
      <h2 style={{ marginTop: '3vh' }}>Aakhri imtihaan 🧩</h2>
      <p className="shayari">{'Bikhre tukde jod do,\nphir milegi ek saugaat.'}</p>
      <div className="grid">
        {t.map((v, i) => (
          <div key={i} className={'t' + (v === 8 ? ' blank' : '')}
            style={v === 8 ? undefined : { backgroundImage: 'url(/photos/p.jpg)', backgroundPosition: `${(v % 3) * 50}% ${Math.floor(v / 3) * 50}%` }}
            onClick={v === 8 ? undefined : () => move(i)} />
        ))}
      </div>
      <img className="ref" src="/photos/p.jpg" alt="Photo ka sample" />
      <button className="small" onClick={() => setT(shuffled())}>Phir se mix</button>
      <button className="small" onClick={help}>Help karo 🥺</button>
    </>
  );
}

const Candle = ({ x, c }) => (
  <>
    <rect x={x - 4} y="62" width="8" height="34" rx="2" fill={c} />
    <g transform={`translate(${x} 60)`} className="fl"><g>
      <path d="M0-24Q10-9 0 0Q-10-9 0-24Z" fill="#ffa51f" />
      <path d="M0-15Q4.5-6 0 0Q-4.5-6 0-15Z" fill="#fff3b0" />
    </g></g>
  </>
);

function Cake({ done }) {
  const [st, setSt] = useState(0); // 0 unlit, 1 lit, 2 blown out
  const [msg, setMsg] = useState('');
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  const light = () => { if (st === 0) setSt(1); };
  const out = () => { setSt(2); setMsg('Candles bujh gayi!'); };
  const blow = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const an = ac.createAnalyser(); an.fftSize = 512;
      ac.createMediaStreamSource(s).connect(an);
      const d = new Uint8Array(an.fftSize); let n = 0;
      setMsg('Ab phoonk maaro… 💨');
      const loop = () => {
        if (!alive.current) { s.getTracks().forEach((k) => k.stop()); ac.close(); return; }
        an.getByteTimeDomainData(d);
        let t = 0; for (const v of d) { const x = (v - 128) / 128; t += x * x; }
        n = Math.sqrt(t / d.length) > 0.2 ? n + 1 : 0;
        if (n > 8) { s.getTracks().forEach((k) => k.stop()); ac.close(); out(); return; }
        requestAnimationFrame(loop);
      };
      loop();
    } catch (e) { setMsg('Mic allow nahi hua. Neeche wale button se bujha do 🙂'); }
  };
  return (
    <>
      <p className="shayari" style={{ marginTop: '2vh' }}>{'Ek wish maang lo,\nmain bas tumhe muskurata dekhna chahta hu.'}</p>
      <h2>{st === 0 ? 'Cake pe tap karo 🎂' : st === 1 ? 'Candles jal gayi! 🕯️' : 'Wish maang li? 🎉'}</h2>
      {st > 0 && <div className="pop"><Pic src="d" cls="sm" pos="50% 15%" /></div>}
      <svg className={st === 1 ? 'lit' : ''} viewBox="0 20 300 240" style={{ width: 'min(86vw,340px)', cursor: 'pointer' }}
        role="button" tabIndex={0} aria-label="Cake" onClick={light}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && light()}>
        <ellipse cx="150" cy="236" rx="130" ry="14" fill="var(--gold)" />
        <rect x="45" y="150" width="210" height="84" rx="12" fill="#6b3a1e" />
        <path d="M45 150H255V168q-15 16-30 0t-30 0-30 0-30 0-30 0-30 0-30 0Z" fill="#fffaf0" />
        <rect x="80" y="96" width="140" height="56" rx="10" fill="#f3dcae" />
        <path d="M80 96H220V109q-11.7 14-23.3 0t-23.3 0-23.3 0-23.3 0-23.3 0-23.3 0Z" fill="#fffaf0" />
        <g fill="#e0394b">
          {[70, 140, 210].map((x) => <path key={x} transform={`translate(${x} 196) scale(.2)`} d={H} />)}
        </g>
        <Candle x={120} c="#d9a441" /><Candle x={150} c="#b3202f" /><Candle x={180} c="#3a5fc8" />
      </svg>
      <div className="msg">{msg}</div>
      {st === 1 && (<>
        <button className="main" onClick={blow}>🎤 Mic allow karke phoonk maaro</button>
        <button className="small" onClick={out}>Mic nahi chal raha? Tap karke bujhao</button>
      </>)}
      {st === 2 && <button className="main" onClick={done}>Aage chalo 🎁</button>}
    </>
  );
}

function Win({ again }) {
  const [fall, setFall] = useState([]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    setFall(Array.from({ length: 30 }, (_, i) => ({ i, x: Math.random() * 100, d: 3 + Math.random() * 3, dl: Math.random() * 2 })));
    const t = setTimeout(() => setFall([]), 9000);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      {fall.map((f) => (
        <div key={f.i} className="fall" style={{ left: f.x + 'vw', animationDuration: f.d + 's', animationDelay: f.dl + 's' }}>
          <Heart style={f.i % 3 ? redH : goldH} />
        </div>
      ))}
      <p className="shayari" style={{ fontSize: '1.6rem', marginTop: '2vh' }}>Happy Birthday, meri jaan</p>
      <p className="big">26</p>
      <Orn />
      <Pic src="g" pos="35% 20%" />
      <p className="shayari" style={{ fontSize: '1.4rem' }}>{'Tum meri subah ho, tum hi meri shaam,\nHar janam mein bas tera hi naam.'}</p>
      <div className="card">
        <p style={{ lineHeight: 1.65, margin: '4px 0' }}>Komal, 26 ki ho gayi ho, par mere liye wahi pyaari si ladki ho. Tumhari smile hamesha aise hi chamakti rahe. I love you ❤️</p>
      </div>
      <button className="small" style={{ marginTop: 14 }} onClick={again}>Dobara khelo</button>
    </>
  );
}

export default function Page() {
  const [stage, setStage] = useState('intro');
  const [qi, setQi] = useState(0);
  return (
    <>
      <Side />
      <div id="app">
        {stage === 'intro' && <Intro start={() => { setQi(0); setStage('ask'); }} />}
        {stage === 'ask' && <Ask key={qi} qi={qi} next={() => (qi + 1 < Q.length ? setQi(qi + 1) : setStage('puzzle'))} />}
        {stage === 'puzzle' && <Puzzle done={() => setStage('cake')} />}
        {stage === 'cake' && <Cake done={() => setStage('win')} />}
        {stage === 'win' && <Win again={() => setStage('intro')} />}
      </div>
    </>
  );
}
