import { useState, useRef, useEffect, useCallback } from "react";
import type { PointerEvent as ReactPointerEvent, KeyboardEvent } from "react";

/* ============================================================================
   ✏️  EDIT EVERYTHING HERE
   This is the only place you need to touch to personalise the page.
   - Drop your photos in   /public/assets/images/
   - Drop your song in      /public/assets/audio/
   - Then just match the file names below.
============================================================================ */
const CONFIG = {
  yourName: "poste de luz",
  herName: "ardilla",

  // THE COVER DRAWING (your sketch). File goes in /public/assets/images/
  // heartX / heartY = where the glowing "open" button sits, as a % of the image (0–100).
  openingArt: "/opening-art.png",
  heartX: 49,
  heartY: 30,

  // PHOTOS — put files in /public/assets/images/ and reference them as /assets/images/<file>
  photos: [
    { src: "/photo-1.png", caption: "i loved you here" },
    { src: "/photo-2.png", caption: "and here" },
    { src: "/photo-3.png", caption: "also here" },
    { src: "/photo-4.png", caption: "here too" },
    { src: "/photo-5.png", caption: "and ill love you forever" },
  ],

  // SONG — put the audio + cover art directly in /public/ too
  song: {
    src: "/nlt.mp3",
    title: "Nights like these",
    artist: "St.lundi",
    cover: "/song-cover.jpg",
  },

  // What the song means to you because of her
  songMeaning:
    "ya know, cuandoe estábamos en pc, i started listening to this song, and I didn't think much of it at the moment, despues en el mismo viaje empezamos a hablar en el vdp, and it became a way of making me go back at that time when i was with you, and you looked so beautiful and for me at least it was…idk…magical, the whole experience. It brought me some times to that moment with you and how you made and now make me feel, because to be honest the song does a really good job in describing part of it. I just thought I should mention this. I really liked the song but it is associated with a really pretty memory I have of you so when we broke up it sometimes brought the memory back, there is a chance I…might have wanted to remember that on purpose. I am glad that we are back together and I would love to dance it one day with you.",

  // THE LETTER
  letterGreeting: "",
  letterBody: [
    "hon, primero que todo te quiero decir que no importa que tan ocupado o cansado este, i promise to always make time for ya y si no puedo hacértelo saber. para mi eres hoy y para futuro más importante que cualquier proyecto, trabajo, o mierda que tenga en mi vida. No pensé que te iba a  volver a tener en mi vida y sinceramente pensé que eso era lo mejor, todavía no creo que te merezca. eres sinceramente una persona asombrosa, considerada, decidida, la cual no entiendo que hace queriendo a alguien como yo, y todavía siento miedo de vez en cuando de no ser capaz de darte todo lo que te mereces simplemente por ser tu que giving lo increíble que eres, es un montón.",
    "Menos de 1 mes tarde en volverte a querer al punto en donde no me quedan palabras para decirte lo que sentía porque te amo no era suficiente.otra vez como siempre lo has hecho, has mejorado mi vida. me hace mas feliz, me haces mejor, haces que me levante porque para mi un futuro con una persona como tu vale eso y demasiado más. me gusta la manera en la que tú también te esfuerzas por tus goals, la manera en la que te preocupas por otros, tu amabilidad, tu cariño, tu sonrisa, la manera en la que tratas incluso cuando no estás en tu mejor momento. haces que una parte de mi vida se sienta en casa, bc thats what u r, home, at least for me. si alguna vez dudas de que tan asombrosa eres at least know that just by being you u are already help me significantly ya otras personas también (i mean what would fran would do without u lol) y al menos know that i will always believe u r one of the most amazing persons in my life regardless of what happens or however u might feel about yourself. te amo se queda corto",
    "creo que lo que mas te quiero decir es que prometo hacer todo en mi para poder llegar a tener un futuro contigo en donde te pueda dar todo, lo que es incluso menos de lo que te mereces por ser la persona tan maravillosa que eres. i promise to live y hacer todo lo posible para algun dia despertarme a tu lado, darte un beso, decirte que te amo, que te adoro, y que eres mi vida entera, engreirte todo el dia y apoyarte en todo lo que necesites. maybe that's a big promise to do at our age but. estoy seguro que quiero que tu seas mi futuro así que estoy dispuesto a hacerla y a hacer mucho más contar de darte todo y tenerte a mi lado. te amo hoy, y cada dia me sorprendes mas y make me proud. dating you is really a flex y eres la única persona que quiero a mi lado por el resto de mi vida.",
    "te amo un monton amor",
  ],
  letterSignoff: "",

  // 50 THINGS I LOVE ABOUT YOU — edit any line, keep them short and sweet.
  reasons: [
    "The way you laugh before you even finish the joke.",
    "How your eyes light up when you talk about something you love.",
    "The little hum you make when you're concentrating.",
    "How safe the world feels when you hold my hand.",
    "Your terrible, wonderful taste in puns.",
    "The way you remember the tiny things I mention once.",
    "How you dance in the kitchen like no one's watching.",
    "Your kindness to people who can't do anything for you.",
    "The face you make at the first sip of good coffee.",
    "How you fall asleep mid-sentence during movies.",
    "The way you say my name when you're happy.",
    "Your courage on the days that ask a lot of you.",
    "How you make a house feel like home.",
    "The way you steal my hoodies and look better in them.",
    "Your unreasonable love for snacks at midnight.",
    "How you tell stories with your whole body.",
    "The softness of your voice when I've had a hard day.",
    "How you cheer for me louder than I cheer for myself.",
    "Your handwriting on little notes I keep.",
    "The way you scrunch your nose when you smile.",
    "How patient you are with me when I'm not patient with myself.",
    "Your playlists that somehow always fit the moment.",
    "The way you reach for me in your sleep.",
    "How honest you are, even when it's hard.",
    "Your laugh when it turns silent because it's too much.",
    "How you make the boring errands feel like dates.",
    "The way you light up a room without trying.",
    "Your stubborn hope, even on grey days.",
    "How you always save me the last bite.",
    "The warmth of your forehead against mine.",
    "How you ask the questions no one else thinks to ask.",
    "Your excitement over small, beautiful things.",
    "The way you forgive me before I've finished apologising.",
    "How you make plans for an 'us' that's years away.",
    "Your hands — the way they fit perfectly in mine.",
    "How you never make me feel like too much.",
    "The way you sing slightly off-key and don't care.",
    "Your loyalty to the people you love.",
    "How you turn my worst days into survivable ones.",
    "The quiet way you take care of everyone around you.",
    "How you look first thing in the morning.",
    "Your laugh-snort that you pretend didn't happen.",
    "The way you believe in me out loud.",
    "How you make 'home' a person and not a place.",
    "Your curiosity about everything in the world.",
    "The way you say goodnight like you mean it.",
    "How you make me want to be gentler, braver, better.",
    "The thousand small ways you choose me every day.",
    "How even your name still makes my chest feel warm.",
    "That out of everyone, somehow, it's you and me.",
  ],
};

/* ============================================================================
   STYLES (kept in one place so the whole app stays in this single file)
============================================================================ */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Dancing+Script:wght@500;600;700&family=EB+Garamond:ital@0;1&display=swap');

:root{
  --night-1:#08122e;
  --night-2:#10204a;
  --night-3:#16315f;
  --rose:#e4879b;
  --rose-deep:#b05068;
  --gold:#f4d8a8;
  --gold-soft:#e9c98f;
  --paper:#fbf3e6;
  --paper-line:#e7d8bd;
  --ink:#3c2f2a;
  --ink-soft:#6a5750;
  --cream:#f7ecdc;
  --glow:rgba(244,216,168,.35);
  --serif:'Cormorant Garamond', Georgia, serif;
  --body:'EB Garamond', Georgia, serif;
  --script:'Dancing Script', cursive;
}

*{ box-sizing:border-box; }
html,body,#root{ margin:0; min-height:100%; }
body{
  background:#0b1026;
  color:var(--cream);
  font-family:var(--body);
  -webkit-font-smoothing:antialiased;
}

/* ---------- dreamy night backdrop ---------- */
.sky{
  position:fixed; inset:0; z-index:0; overflow:hidden;
  background:
    radial-gradient(1200px 700px at 78% -10%, rgba(176,80,104,.28), transparent 60%),
    radial-gradient(900px 600px at 12% 110%, rgba(48,92,196,.32), transparent 60%),
    linear-gradient(160deg, var(--night-1) 0%, var(--night-2) 45%, var(--night-3) 100%);
}
.orb{
  position:absolute; border-radius:50%; filter:blur(60px); opacity:.5;
  animation:drift 18s ease-in-out infinite;
}
.orb.a{ width:420px; height:420px; left:-120px; top:8%; background:radial-gradient(circle,rgba(228,135,155,.5),transparent 70%); }
.orb.b{ width:520px; height:520px; right:-160px; bottom:-6%; background:radial-gradient(circle,rgba(64,124,224,.5),transparent 70%); animation-delay:-6s; }
.orb.c{ width:300px; height:300px; left:40%; top:50%; background:radial-gradient(circle,rgba(244,216,168,.30),transparent 70%); animation-delay:-11s; }
@keyframes drift{ 0%,100%{ transform:translate(0,0) scale(1);} 50%{ transform:translate(0,-30px) scale(1.08);} }

.star{ position:absolute; border-radius:50%; background:#fff; animation:twinkle var(--tw,4s) ease-in-out infinite; }
@keyframes twinkle{ 0%,100%{ opacity:.15; transform:scale(.7);} 50%{ opacity:1; transform:scale(1);} }

.moon{
  position:absolute; top:7%; right:9%; width:90px; height:90px; border-radius:50%;
  background:radial-gradient(circle at 35% 35%, #fff8e7, #f4e4bf 60%, #d8c293);
  box-shadow:0 0 60px 12px rgba(244,228,191,.45), inset -14px -10px 0 rgba(0,0,0,.04);
}

/* ---------- stage / layout ---------- */
.stage{ position:relative; z-index:1; min-height:100vh; min-height:100dvh; }

/* ---------- closed envelope (full-screen overlay) ---------- */
.envelope-wrap{
  position:fixed; inset:0; z-index:30;
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  gap:34px; padding:24px;
  transition:opacity .9s ease, transform 1s cubic-bezier(.22,1,.36,1);
}
.stage.open .envelope-wrap{ opacity:0; transform:translateY(-46px) scale(.9); pointer-events:none; }

.env-title{
  font-family:var(--script); font-size:clamp(1.5rem,5vw,2.4rem);
  color:var(--gold-soft); text-align:center; letter-spacing:.5px;
  text-shadow:0 2px 24px rgba(244,216,168,.35); margin:0;
}
.env-sub{ font-family:var(--serif); font-style:italic; opacity:.75; margin:-18px 0 0; letter-spacing:.5px; }

.opening-art{
  position:relative; width:min(88vw,470px);
  cursor:grab; touch-action:none; user-select:none;
  animation:floaty 6s ease-in-out infinite;
}
.opening-art:active{ cursor:grabbing; }
@keyframes floaty{ 0%,100%{ transform:translateY(0);} 50%{ transform:translateY(-12px);} }
.opening-art:focus-visible{ outline:2px solid var(--gold); outline-offset:16px; border-radius:18px; }

.art-img{
  display:block; width:100%; height:auto; pointer-events:none;
  filter:drop-shadow(0 0 16px rgba(244,216,168,.4)) drop-shadow(0 18px 40px rgba(0,0,0,.5));
}

/* glowing "open" button sitting on the drawn heart */
.heart-btn{
  position:absolute; width:22%; aspect-ratio:1;
  transform:translate(-50%,-50%); display:grid; place-items:center;
  cursor:pointer;
}
.heart-halo{
  position:absolute; inset:-30%; border-radius:50%;
  background:radial-gradient(circle, rgba(228,135,155,.6), rgba(244,216,168,.25) 45%, transparent 72%);
  filter:blur(4px); animation:halo 2.4s ease-in-out infinite;
}
@keyframes halo{ 0%,100%{ opacity:.5; transform:scale(.82);} 50%{ opacity:.95; transform:scale(1.12);} }
.heart-ring{
  position:absolute; inset:8%; border-radius:50%;
  border:1.5px solid rgba(244,216,168,.55); animation:ring 2.4s ease-in-out infinite;
}
@keyframes ring{ 0%{ opacity:.8; transform:scale(.9);} 100%{ opacity:0; transform:scale(1.6);} }

/* the original CSS envelope pieces are no longer rendered */
.env-glow,.env-body,.letter-peek,.env-flap,.seal{ display:none; }

.hint{
  font-family:var(--script); font-size:1.25rem; color:var(--gold-soft);
  display:flex; flex-direction:column; align-items:center; gap:4px; opacity:.9;
}
.hint .arrow{ font-size:1.6rem; animation:bob 1.8s ease-in-out infinite; }
@keyframes bob{ 0%,100%{ transform:translateY(0); opacity:.6;} 50%{ transform:translateY(-9px); opacity:1;} }

/* ---------- opened scene ---------- */
.scene{
  opacity:0; transform:translateY(26px); pointer-events:none;
  transition:opacity 1s ease .45s, transform 1.1s cubic-bezier(.22,1,.36,1) .45s;
  max-width:1180px; margin:0 auto; padding:clamp(20px,4vw,56px);
}
.stage.open .scene{ opacity:1; transform:none; pointer-events:auto; }

.scene-head{ text-align:center; margin:8px 0 38px; }
.scene-head h1{
  font-family:var(--serif); font-weight:500; font-size:clamp(2rem,6vw,3.4rem);
  margin:0; letter-spacing:.5px; color:#fff;
  text-shadow:0 2px 30px rgba(244,216,168,.25);
}
.scene-head .for{ font-family:var(--script); color:var(--gold-soft); font-size:clamp(1.1rem,3.5vw,1.5rem); }

.grid{
  display:grid; gap:clamp(18px,2.5vw,30px);
  grid-template-columns:minmax(0,1fr) minmax(0,2.15fr) minmax(0,1.15fr);
  grid-template-areas:"photos letter player";
  align-items:start;
}
.col-photos{ grid-area:photos; display:flex; flex-direction:column; gap:22px; position:sticky; top:24px; }
.col-letter{ grid-area:letter; }
.col-things{ grid-area:things; }
.col-player{ grid-area:player; position:sticky; top:24px; }

.card{
  background:rgba(255,255,255,.045); border:1px solid rgba(244,216,168,.18);
  border-radius:20px; backdrop-filter:blur(8px);
  box-shadow:0 22px 50px rgba(0,0,0,.35);
}

/* photos */
.photo{ position:relative; border-radius:18px; overflow:hidden; border:1px solid rgba(244,216,168,.22);
  box-shadow:0 18px 40px rgba(0,0,0,.4); transition:transform .5s ease; }
.photo:hover{ transform:translateY(-4px) rotate(-.5deg); }
.photo img{ display:block; width:100%; height:100%; object-fit:cover; aspect-ratio:4/5; }
.photo .ph-fallback{
  display:grid; place-items:center; gap:8px; aspect-ratio:4/5; text-align:center; padding:18px;
  background:repeating-linear-gradient(45deg,rgba(244,216,168,.07),rgba(244,216,168,.07) 12px,rgba(244,216,168,.03) 12px,rgba(244,216,168,.03) 24px);
  color:var(--gold-soft); font-family:var(--serif); font-style:italic;
}
.photo .ph-fallback .pin{ font-size:1.8rem; }
.photo .cap{
  position:absolute; left:0; right:0; bottom:0; padding:26px 14px 12px;
  background:linear-gradient(to top, rgba(11,16,38,.85), transparent);
  font-family:var(--script); font-size:1.1rem; color:var(--gold-soft);
}

/* letter */
.letter{ padding:clamp(24px,3vw,40px); position:relative; }
.letter::before{ content:"♥"; position:absolute; top:16px; right:22px; color:var(--rose); opacity:.4; }
.letter .greet{ font-family:var(--script); font-size:clamp(1.6rem,4vw,2.2rem); color:var(--gold-soft); margin:0 0 4px; }
.letter .greet b{ font-weight:700; }
.letter p{ font-size:clamp(1.02rem,1.6vw,1.18rem); line-height:1.85; color:#f3ead9; margin:0 0 16px; }
.letter .sign{ font-family:var(--script); font-size:1.3rem; color:var(--gold-soft); margin-top:22px; }
.letter .sign .name{ display:block; font-size:1.7rem; color:#fff; }

/* 50 things */
.things{ margin-top:clamp(18px,2.5vw,30px); padding:clamp(24px,3vw,38px); }
.things h2{ font-family:var(--serif); font-weight:500; font-size:clamp(1.5rem,4vw,2.1rem); margin:0 0 4px; color:#fff; }
.things .sub{ font-family:var(--script); color:var(--gold-soft); margin:0 0 22px; font-size:1.15rem; }
.reasons{ list-style:none; margin:0; padding:0; columns:2; column-gap:34px; }
.reasons li{
  break-inside:avoid; display:flex; gap:12px; padding:9px 0; line-height:1.5;
  border-bottom:1px dashed rgba(244,216,168,.14); color:#f0e6d4; font-size:1.02rem;
}
.reasons li .n{
  flex:0 0 auto; min-width:30px; text-align:right; font-family:var(--serif);
  color:var(--rose); font-style:italic; font-size:1.05rem;
}

/* audio player */
.player{ padding:clamp(22px,2.6vw,30px); display:flex; flex-direction:column; gap:18px; }
.player .label{ font-family:var(--script); color:var(--gold-soft); font-size:1.2rem; text-align:center; }
.disc{
  position:relative; width:148px; height:148px; margin:2px auto 4px; border-radius:50%;
  background:conic-gradient(from 0deg,#1c1530,#2c2147,#1c1530); display:grid; place-items:center;
  box-shadow:0 14px 36px rgba(0,0,0,.5), inset 0 0 0 6px rgba(0,0,0,.4);
  animation:spin 9s linear infinite; animation-play-state:paused;
}
.disc.spinning{ animation-play-state:running; }
@keyframes spin{ to{ transform:rotate(360deg);} }
.disc::after{ content:""; position:absolute; width:34px; height:34px; border-radius:50%;
  background:radial-gradient(circle,#f4d8a8,#b8915a); box-shadow:0 0 0 4px rgba(0,0,0,.5); }
.disc .cover{ position:absolute; inset:14px; border-radius:50%; object-fit:cover; }
.disc .cover-fallback{ position:absolute; inset:14px; border-radius:50%; display:grid; place-items:center;
  background:radial-gradient(circle,#3a2c52,#241846); color:var(--gold-soft); font-size:1.8rem; }

.track-meta{ text-align:center; }
.track-meta .t{ font-family:var(--serif); font-size:1.35rem; color:#fff; }
.track-meta .a{ opacity:.7; font-style:italic; }

.controls{ display:flex; align-items:center; gap:14px; }
.play-btn{
  flex:0 0 auto; width:52px; height:52px; border-radius:50%; border:none; cursor:pointer;
  background:radial-gradient(circle at 35% 30%,var(--gold),var(--gold-soft) 60%,#c79f63);
  color:#3a2406; font-size:1.2rem; display:grid; place-items:center;
  box-shadow:0 8px 20px rgba(244,216,168,.35); transition:transform .2s ease;
}
.play-btn:hover{ transform:scale(1.06); }
.play-btn:active{ transform:scale(.96); }

.progress{ flex:1; }
.bar{ position:relative; height:6px; border-radius:6px; background:rgba(255,255,255,.16); cursor:pointer; }
.bar .fill{ position:absolute; left:0; top:0; bottom:0; border-radius:6px;
  background:linear-gradient(90deg,var(--rose),var(--gold)); }
.bar .knob{ position:absolute; top:50%; width:14px; height:14px; margin-left:-7px; transform:translateY(-50%);
  border-radius:50%; background:#fff; box-shadow:0 2px 6px rgba(0,0,0,.4); }
.times{ display:flex; justify-content:space-between; font-size:.82rem; opacity:.7; margin-top:7px; font-variant-numeric:tabular-nums; }

.meaning{ border-top:1px solid rgba(244,216,168,.16); padding-top:16px; }
.meaning h3{ font-family:var(--serif); font-weight:500; margin:0 0 8px; color:var(--gold-soft); font-size:1.15rem; }
.meaning p{ margin:0; line-height:1.7; color:#ece1cf; font-size:.98rem; font-style:italic; }

/* ---------- responsive ---------- */
@media (max-width:860px){
  .grid{ grid-template-columns:1fr; grid-template-areas:"player" "photos" "letter"; }
  .col-photos,.col-player{ position:static; }
  .col-photos{ flex-direction:row; flex-wrap:wrap; }
  .col-photos .photo{ flex:1 1 220px; }
  .reasons{ columns:1; }
}
@media (max-width:480px){
  .reasons{ columns:1; }
  .moon{ width:60px; height:60px; }
}
@media (prefers-reduced-motion: reduce){
  .envelope,.orb,.star,.hint .arrow{ animation:none !important; }
  .disc{ animation:none !important; }
}
`;

/* ============================================================================
   SMALL REUSABLE COMPONENTS
============================================================================ */
function StarField() {
  // generate a stable set of stars once
  const stars = useRef(
    Array.from({ length: 60 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      tw: (Math.random() * 4 + 2).toFixed(1) + "s",
      delay: (Math.random() * 4).toFixed(1) + "s",
    })),
  ).current;

  return (
    <div className="sky" aria-hidden="true">
      <div className="orb a" />
      <div className="orb b" />
      <div className="orb c" />
      <div className="moon" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            ["--tw" as string]: s.tw,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

function Photo({ src, caption }: { src: string; caption: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <figure className="photo" style={{ margin: 0 }}>
      {broken ? (
        <div className="ph-fallback">
          <span className="pin">📷</span>
          <span>
            Add a photo at
            <br />
            <code>public{src}</code>
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={caption}
          onError={() => setBroken(true)}
          loading="lazy"
        />
      )}
      {caption && <figcaption className="cap">{caption}</figcaption>}
    </figure>
  );
}

function formatTime(s: number) {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [coverBroken, setCoverBroken] = useState(false);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
    } else {
      a.play().catch(() => {
        /* file missing or blocked — fail quietly */
      });
    }
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (e.clientX - rect.left) / rect.width),
    );
    a.currentTime = ratio * duration;
    setCurrent(a.currentTime);
  };

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <div className="card player col-player">
      <div className="label"> ♫</div>

      <div className={`disc ${playing ? "spinning" : ""}`}>
        {coverBroken ? (
          <div className="cover-fallback">♪</div>
        ) : (
          <img
            className="cover"
            src={CONFIG.song.cover}
            alt=""
            onError={() => setCoverBroken(true)}
          />
        )}
      </div>

      <div className="track-meta">
        <div className="t">{CONFIG.song.title}</div>
        <div className="a">{CONFIG.song.artist}</div>
      </div>

      <div className="controls">
        <button
          className="play-btn"
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? "❚❚" : "►"}
        </button>
        <div className="progress">
          <div className="bar" onClick={seek}>
            <div className="fill" style={{ width: `${pct}%` }} />
            <div className="knob" style={{ left: `${pct}%` }} />
          </div>
          <div className="times">
            <span>{formatTime(current)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      <div className="meaning">
        <h3>What this song means to me</h3>
        <p>{CONFIG.songMeaning}</p>
      </div>

      <audio
        ref={audioRef}
        src={CONFIG.song.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
      />
    </div>
  );
}

/* ============================================================================
   MAIN APP
============================================================================ */
const OPEN_THRESHOLD = 110; // px you must drag upward to open

export default function App() {
  const [opened, setOpened] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef({ startY: 0, active: false, moved: 0 });

  // lock background scroll until the card is opened
  useEffect(() => {
    document.body.style.overflow = opened ? "auto" : "hidden";
  }, [opened]);

  const open = useCallback(() => {
    setOpened(true);
    setDragY(0);
    setIsDragging(false);
  }, []);

  const onPointerDown = (e: ReactPointerEvent) => {
    if (opened) return;
    drag.current = { startY: e.clientY, active: true, moved: 0 };
    setIsDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    if (!drag.current.active) return;
    const delta = e.clientY - drag.current.startY; // negative = upward
    drag.current.moved = Math.max(drag.current.moved, Math.abs(delta));
    setDragY(Math.min(0, delta)); // only allow upward travel
  };

  const onPointerUp = () => {
    if (!drag.current.active) return;
    const draggedUp = -dragY;
    const wasClick = drag.current.moved < 8; // treat a tap as click-to-open
    drag.current.active = false;
    setIsDragging(false);
    if (draggedUp > OPEN_THRESHOLD || wasClick) {
      open();
    } else {
      setDragY(0); // not enough — spring back
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  };

  // drag progress drives how brightly the heart button glows
  const progress = Math.min(1, -dragY / OPEN_THRESHOLD);

  const groupStyle = opened
    ? undefined
    : {
        transform: `translateY(${dragY}px)`,
        transition: isDragging
          ? "none"
          : "transform .6s cubic-bezier(.22,1,.36,1)",
      };
  const haloStyle = {
    transform: `scale(${1 + progress * 0.6})`,
    opacity: 0.55 + progress * 0.45,
  };

  return (
    <>
      <style>{STYLES}</style>
      <StarField />

      <div className={`stage ${opened ? "open" : ""}`}>
        {/* ---------- CLOSED COVER (your drawing) ---------- */}
        <div className="envelope-wrap">
          <h1 className="env-title">For {CONFIG.herName} ♥</h1>
          <p className="env-sub">a little something from {CONFIG.yourName}</p>

          <div
            className="opening-art"
            style={groupStyle}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
            role="button"
            tabIndex={0}
            aria-label="Drag the heart upward or press Enter to open"
          >
            <img
              className="art-img"
              src={CONFIG.openingArt}
              alt="A drawing for you"
              draggable={false}
            />
            {/* glowing button sitting on the drawn heart */}
            <div
              className="heart-btn"
              style={{ left: `${CONFIG.heartX}%`, top: `${CONFIG.heartY}%` }}
            >
              <div className="heart-halo" style={haloStyle} />
              <div className="heart-ring" />
            </div>
          </div>

          <div className="hint">
            <span>ZA WARUUUDOOO</span>
            <span className="arrow">↑</span>
          </div>
        </div>

        {/* ---------- OPENED SCENE ---------- */}
        <div className="scene">
          <div className="scene-head">
            <h1>to {CONFIG.herName}</h1>
            <div className="for">
              — from {CONFIG.yourName}, with all my heart
            </div>
          </div>

          <div className="grid">
            {/* PHOTOS (left) */}
            <div className="col-photos">
              {CONFIG.photos.map((p, i) => (
                <Photo key={i} src={p.src} caption={p.caption} />
              ))}
            </div>

            {/* LETTER (center) */}
            <div className="col-letter">
              <article className="card letter">
                {CONFIG.letterGreeting && (
                  <p className="greet">
                    {CONFIG.letterGreeting} <b>{CONFIG.herName}</b>,
                  </p>
                )}
                {CONFIG.letterBody.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {CONFIG.letterSignoff && (
                  <div className="sign">
                    {CONFIG.letterSignoff}
                    <span className="name">{CONFIG.yourName}</span>
                  </div>
                )}
              </article>
            </div>

            {/* AUDIO PLAYER (top-right) */}
            <AudioPlayer />
          </div>
        </div>
      </div>
    </>
  );
}
