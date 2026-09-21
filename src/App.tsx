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
    "Menos de 1 mes tarde en volverte a querer al punto en donde no me quedan palabras para decirte lo que sentía porque te amo no era suficiente.otra vez como siempre lo has hecho, has mejorado mi vida. me haces mas feliz, me haces mejor, haces que me levante porque para mi un futuro con una persona como tu vale eso y demasiado más. me gusta la manera en la que tú también te esfuerzas por tus goals, la manera en la que te preocupas por otros, tu amabilidad, tu cariño, tu sonrisa, la manera en la que tratas incluso cuando no estás en tu mejor momento. haces que una parte de mi vida se sienta en casa, bc thats what u r, home, at least for me. si alguna vez dudas de que tan asombrosa eres at least know that just by being you u already help me significantly y a otras personas también (i mean, what would fran would do without u lol) y al menos know that i will always believe u r one of the most amazing persons in my life regardless of what happens or however u might feel about yourself. te amo se queda corto",
    "creo que lo que mas te quiero decir es que prometo hacer todo en mi para poder llegar a tener un futuro contigo en donde te pueda dar todo, eres una persona maravillosa. i promise to live y hacer todo lo posible para algun dia despertarme a tu lado, darte un beso, decirte que te amo, que te adoro, y que eres mi vida entera, engreirte todo el dia y apoyarte en todo lo que necesites. maybe that's a big promise to do at our age but. estoy seguro que quiero que tu seas mi futuro así que estoy dispuesto a hacerla y a hacer mucho más contal de darte todo y tenerte a mi lado. te amo hoy, y cada dia me sorprendes mas y make me proud. dating you is really a flex y eres la única persona que quiero a mi lado por el resto de mi vida.",
    "te amo un monton amor",
  ],
  letterSignoff: "",

  // SEPT 21 TAB — the yellow flowers page
  septTitle: "sept 21",
  septNote: "srry for not being there",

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

/* ---------- tabs ---------- */
.tabs{ display:flex; justify-content:center; gap:12px; margin:-12px 0 32px; flex-wrap:wrap; }
.tab{
  font-family:var(--script); font-size:1.3rem; padding:8px 24px; border-radius:999px; cursor:pointer;
  border:1px solid rgba(244,216,168,.3); background:rgba(255,255,255,.05); color:var(--gold-soft);
  transition:background .3s ease, color .3s ease, box-shadow .3s ease, transform .2s ease;
}
.tab:hover{ transform:translateY(-2px); }
.tab.active{
  background:linear-gradient(135deg,#ffe066,#f7b500); color:#4a2a05; border-color:transparent;
  box-shadow:0 8px 26px rgba(255,200,60,.4);
}
.tab.sept-tab:not(.active){ animation:invite 2.6s ease-in-out infinite; }
@keyframes invite{ 0%,100%{ box-shadow:0 0 0 rgba(255,210,63,0);} 50%{ box-shadow:0 0 22px rgba(255,210,63,.55);} }

/* ---------- sept 21: yellow flowers ---------- */
.sept{
  position:relative; overflow:hidden; border-radius:28px;
  min-height:clamp(640px,88vh,880px); padding:clamp(30px,4vw,50px) 16px 0;
  display:flex; flex-direction:column; align-items:center;
  background:linear-gradient(180deg,#9fb4f0 0%,#c8b8ec 20%,#f6c1cf 45%,#ffd6a5 70%,#ffe9b8 100%);
  border:1px solid rgba(255,230,170,.45); box-shadow:0 30px 70px rgba(0,0,0,.45);
  animation:septIn .9s ease both;
}
@keyframes septIn{ from{ opacity:0; transform:translateY(20px);} to{ opacity:1; transform:none;} }
.sept-sun{
  position:absolute; left:50%; top:34%; width:min(110vw,720px); aspect-ratio:1; border-radius:50%;
  transform:translate(-50%,-50%); pointer-events:none;
  background:radial-gradient(circle, rgba(255,250,215,.95) 0%, rgba(255,230,140,.6) 22%, rgba(255,205,120,.2) 48%, transparent 68%);
  animation:sunPulse 7s ease-in-out infinite;
}
@keyframes sunPulse{ 0%,100%{ opacity:.85; transform:translate(-50%,-50%) scale(1);} 50%{ opacity:1; transform:translate(-50%,-50%) scale(1.06);} }
.cloud{
  position:absolute; left:-220px; width:150px; height:36px; border-radius:50px;
  background:rgba(255,255,255,.72); filter:blur(1.5px); animation:cloudDrift linear infinite;
}
.cloud::before,.cloud::after{ content:""; position:absolute; background:inherit; border-radius:50%; }
.cloud::before{ width:52%; height:190%; left:14%; bottom:22%; }
.cloud::after{ width:38%; height:150%; right:14%; bottom:26%; }
@keyframes cloudDrift{ from{ transform:translateX(0);} to{ transform:translateX(1600px);} }
.glint{ position:absolute; border-radius:50%; background:#fff; box-shadow:0 0 8px #fff; animation:twinkle var(--tw,4s) ease-in-out infinite; }

.meadow{ position:absolute; left:0; right:0; bottom:0; width:100%; height:34%; z-index:1; }
.meadow .mf{ animation:twinkle 5s ease-in-out infinite; }

.sept-head{ position:relative; z-index:3; text-align:center; }
.sept-head h2{
  font-family:var(--script); font-weight:700; font-size:clamp(3.2rem,11vw,5.6rem); margin:0; line-height:1;
  color:#fff; text-shadow:0 2px 0 rgba(214,140,40,.35), 0 6px 34px rgba(255,190,70,.9);
}
.sept-head p{ font-family:var(--serif); font-style:italic; font-size:clamp(1.1rem,2.8vw,1.4rem); color:#7a4b22; margin:10px 0 0; }

.bouquet-svg{
  position:relative; z-index:2; display:block; width:min(100%,540px); height:auto; margin-top:auto;
  filter:drop-shadow(0 22px 30px rgba(120,60,20,.28));
}
.bouquet{ transform-origin:300px 650px; animation:sway 7s ease-in-out infinite; }
@keyframes sway{ 0%,100%{ transform:rotate(-1.2deg);} 50%{ transform:rotate(1.2deg);} }
.bloom{ transform-box:fill-box; transform-origin:center; animation:bloom 1.3s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes bloom{ from{ opacity:0; transform:scale(0) rotate(-50deg);} to{ opacity:1; transform:scale(1) rotate(0);} }
.stem{ stroke-dasharray:1; stroke-dashoffset:1; animation:grow 1.2s ease-out forwards; }
@keyframes grow{ to{ stroke-dashoffset:0; } }
.sunflower-spin{ transform-box:fill-box; transform-origin:center; animation:slowspin 40s linear infinite; }
@keyframes slowspin{ to{ transform:rotate(360deg);} }

.fall-petal{
  position:absolute; top:-30px; z-index:4; pointer-events:none;
  width:var(--s); height:calc(var(--s) * .7); border-radius:80% 0 80% 0;
  background:linear-gradient(135deg,#fff6b0,#ffc928); opacity:.92;
  animation:petalFall var(--d) linear infinite; animation-delay:var(--delay);
}
@keyframes petalFall{
  0%{ transform:translate(0,0) rotate(0); }
  25%{ transform:translate(var(--dx),230px) rotate(130deg); }
  50%{ transform:translate(0,470px) rotate(250deg); }
  75%{ transform:translate(var(--dx),700px) rotate(380deg); }
  100%{ transform:translate(0,940px) rotate(500deg); }
}

.butterfly{ position:absolute; z-index:4; width:38px; pointer-events:none; animation:var(--fly) 16s ease-in-out infinite; }
.butterfly .wing{ transform-origin:0px 0px; animation:flap .28s ease-in-out infinite alternate; }
@keyframes flap{ from{ transform:scaleX(1);} to{ transform:scaleX(.2);} }
@keyframes flyA{ 0%,100%{ transform:translate(0,0) rotate(8deg);} 25%{ transform:translate(140px,-70px) rotate(-6deg);} 50%{ transform:translate(230px,30px) rotate(10deg);} 75%{ transform:translate(90px,80px) rotate(-8deg);} }
@keyframes flyB{ 0%,100%{ transform:translate(0,0) rotate(-8deg);} 25%{ transform:translate(-120px,60px) rotate(6deg);} 50%{ transform:translate(-210px,-20px) rotate(-10deg);} 75%{ transform:translate(-80px,-80px) rotate(8deg);} }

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
  .sept,.sept-sun,.cloud,.glint,.bouquet,.bloom,.sunflower-spin,.fall-petal,.butterfly,.butterfly .wing,.meadow .mf,.tab{ animation:none !important; }
  .stem{ animation:none !important; stroke-dashoffset:0; }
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
   SEPT 21 — YELLOW FLOWERS
============================================================================ */
type Bloom = {
  kind: "sun" | "daisy" | "tulip";
  x: number;
  y: number;
  r: number;
  d: number; // animation delay (s)
};

// drawn back-to-front, in a 600 x 680 canvas
const BLOOMS: Bloom[] = [
  { kind: "tulip", x: 300, y: 125, r: 48, d: 1.0 },
  { kind: "tulip", x: 140, y: 225, r: 42, d: 1.15 },
  { kind: "tulip", x: 462, y: 215, r: 44, d: 1.25 },
  { kind: "daisy", x: 222, y: 172, r: 40, d: 0.8 },
  { kind: "daisy", x: 380, y: 166, r: 42, d: 0.9 },
  { kind: "daisy", x: 116, y: 345, r: 33, d: 1.3 },
  { kind: "daisy", x: 486, y: 340, r: 35, d: 1.4 },
  { kind: "sun", x: 190, y: 292, r: 60, d: 0.45 },
  { kind: "sun", x: 412, y: 286, r: 62, d: 0.55 },
  { kind: "daisy", x: 226, y: 404, r: 31, d: 0.7 },
  { kind: "daisy", x: 374, y: 404, r: 31, d: 0.75 },
  { kind: "sun", x: 300, y: 392, r: 44, d: 0.35 },
  { kind: "sun", x: 300, y: 238, r: 80, d: 0.2 },
];

const BABYS_BREATH = [
  [252, 312], [350, 318], [160, 250], [440, 245], [266, 452], [336, 452],
  [196, 442], [406, 442], [300, 172], [150, 405], [452, 402], [258, 110], [344, 108],
];

const STEM_BASE_Y = 640;

function stemGeometry(x: number, y: number) {
  const bx = 300 + (x - 300) * 0.12;
  const cx = (x + bx) / 2 + (x - 300) * 0.18;
  const cy = (y + STEM_BASE_Y) / 2;
  return { bx, cx, cy, d: `M${bx},${STEM_BASE_Y} Q${cx},${cy} ${x},${y}` };
}

// point t (0..1) along a stem, measured from the base
function stemPoint(x: number, y: number, t: number) {
  const { bx, cx, cy } = stemGeometry(x, y);
  const u = 1 - t;
  return {
    px: u * u * bx + 2 * u * t * cx + t * t * x,
    py: u * u * STEM_BASE_Y + 2 * u * t * cy + t * t * y,
  };
}

const petalPath = (len: number) =>
  `M0,0 C${len * 0.28},${-len * 0.3} ${len * 0.2},${-len * 0.85} 0,${-len} C${-len * 0.2},${-len * 0.85} ${-len * 0.28},${-len * 0.3} 0,0Z`;

function Sunflower({ r }: { r: number }) {
  const n = 22;
  const step = 360 / n;
  const seedCount = 70;
  const spread = (r * 0.36) / Math.sqrt(seedCount);
  return (
    <g className="sunflower-spin">
      {Array.from({ length: n }, (_, i) => (
        <path
          key={`b${i}`}
          d={petalPath(r)}
          fill="url(#sunBack)"
          transform={`rotate(${i * step + step / 2})`}
        />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <path
          key={`f${i}`}
          d={petalPath(r * 0.86)}
          fill="url(#sunFront)"
          transform={`rotate(${i * step})`}
        />
      ))}
      <circle r={r * 0.4} fill="url(#sunCenter)" />
      {Array.from({ length: seedCount }, (_, k) => {
        const a = (k * 137.5 * Math.PI) / 180;
        const rad = spread * Math.sqrt(k);
        return (
          <circle
            key={`s${k}`}
            cx={Math.cos(a) * rad}
            cy={Math.sin(a) * rad}
            r={r * 0.022 + 0.6}
            fill={k % 2 ? "#2e1a0a" : "#6b3d17"}
          />
        );
      })}
    </g>
  );
}

function Daisy({ r }: { r: number }) {
  const n = 14;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-r * 0.55}
          rx={r * 0.2}
          ry={r * 0.48}
          fill="url(#daisyPetal)"
          stroke="#e9b100"
          strokeWidth={0.6}
          transform={`rotate(${(i * 360) / n})`}
        />
      ))}
      <circle r={r * 0.3} fill="url(#daisyCenter)" />
      <circle cx={-r * 0.08} cy={-r * 0.09} r={r * 0.09} fill="#fff" opacity={0.35} />
    </g>
  );
}

function Tulip({ r: s }: { r: number }) {
  return (
    <g>
      <ellipse cx={0} cy={-s * 0.55} rx={s * 0.32} ry={s * 0.52} fill="#e6a800" />
      <path
        d={`M0,${s * 0.05} C${-s * 0.5},0 ${-s * 0.56},${-s * 0.75} ${-s * 0.22},${-s * 1.02} C${-s * 0.05},${-s * 0.7} ${s * 0.12},${-s * 0.3} 0,${s * 0.05}Z`}
        fill="url(#tulipA)"
      />
      <path
        d={`M0,${s * 0.05} C${s * 0.5},0 ${s * 0.56},${-s * 0.75} ${s * 0.22},${-s * 1.02} C${s * 0.05},${-s * 0.7} ${-s * 0.12},${-s * 0.3} 0,${s * 0.05}Z`}
        fill="url(#tulipB)"
      />
      <path
        d={`M0,${s * 0.05} C${-s * 0.34},${-s * 0.1} ${-s * 0.3},${-s * 0.8} 0,${-s * 0.95} C${s * 0.3},${-s * 0.8} ${s * 0.34},${-s * 0.1} 0,${s * 0.05}Z`}
        fill="url(#tulipC)"
      />
    </g>
  );
}

function Leaf({ x, y, angle, scale = 1, delay }: { x: number; y: number; angle: number; scale?: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <g className="bloom" style={{ animationDelay: `${delay}s` }}>
        <path d="M0,0 C10,-13 30,-15 48,0 C30,13 10,11 0,0Z" fill="url(#leaf)" />
        <path d="M3,0 L42,0" stroke="#3d7a2c" strokeWidth={1} opacity={0.6} />
      </g>
    </g>
  );
}

function Bouquet() {
  return (
    <svg className="bouquet-svg" viewBox="0 0 600 680" aria-label="A bouquet of yellow flowers" role="img">
      <defs>
        <linearGradient id="sunBack" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e08e00" />
          <stop offset="1" stopColor="#ffc21a" />
        </linearGradient>
        <linearGradient id="sunFront" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f7b500" />
          <stop offset="1" stopColor="#ffe45c" />
        </linearGradient>
        <radialGradient id="sunCenter">
          <stop offset="0" stopColor="#8a5522" />
          <stop offset=".7" stopColor="#4a2a10" />
          <stop offset="1" stopColor="#2e1a0a" />
        </radialGradient>
        <linearGradient id="daisyPetal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffd43b" />
          <stop offset="1" stopColor="#fff5b0" />
        </linearGradient>
        <radialGradient id="daisyCenter">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="1" stopColor="#d97200" />
        </radialGradient>
        <linearGradient id="tulipA" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f0a800" />
          <stop offset="1" stopColor="#ffd84d" />
        </linearGradient>
        <linearGradient id="tulipB" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f5b800" />
          <stop offset="1" stopColor="#ffe98a" />
        </linearGradient>
        <linearGradient id="tulipC" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffc400" />
          <stop offset="1" stopColor="#fff2a8" />
        </linearGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4f8f3a" />
          <stop offset="1" stopColor="#8cc56a" />
        </linearGradient>
        <linearGradient id="paperFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7ee" />
          <stop offset="1" stopColor="#f0d6c0" />
        </linearGradient>
      </defs>

      <g className="bouquet">
        {/* back wrapping paper */}
        <path d="M140,445 Q300,395 460,445 L338,655 L262,655Z" fill="#f7e2cc" />
        <path d="M140,445 Q300,395 460,445" fill="none" stroke="#e9c9ad" strokeWidth={2} />

        {/* stems */}
        {BLOOMS.map((b, i) => (
          <path
            key={`stem${i}`}
            className="stem"
            pathLength={1}
            d={stemGeometry(b.x, b.y).d}
            fill="none"
            stroke="#4f8f3a"
            strokeWidth={b.kind === "sun" ? 6 : 4}
            strokeLinecap="round"
            style={{ animationDelay: `${Math.max(0, b.d - 0.4)}s` }}
          />
        ))}

        {/* leaves along the stems */}
        {BLOOMS.filter((b) => b.x !== 300).map((b, i) => {
          const { px, py } = stemPoint(b.x, b.y, 0.5);
          return (
            <Leaf
              key={`leaf${i}`}
              x={px}
              y={py}
              angle={b.x < 300 ? 205 : -25}
              scale={0.9}
              delay={b.d + 0.2}
            />
          );
        })}

        {/* baby's breath */}
        {BABYS_BREATH.map(([x, y], i) => (
          <g key={`bb${i}`} transform={`translate(${x} ${y})`}>
            <g className="bloom" style={{ animationDelay: `${1.5 + i * 0.05}s` }}>
              {[[0, 0], [7, -5], [-6, -6], [4, 7], [-7, 5]].map(([dx, dy], j) => (
                <circle key={j} cx={dx} cy={dy} r={3.4} fill="#fffbe6" opacity={0.95} />
              ))}
            </g>
          </g>
        ))}

        {/* flower heads */}
        {BLOOMS.map((b, i) => (
          <g key={`head${i}`} transform={`translate(${b.x} ${b.y})`}>
            <g className="bloom" style={{ animationDelay: `${b.d}s` }}>
              {b.kind === "sun" && <Sunflower r={b.r} />}
              {b.kind === "daisy" && <Daisy r={b.r} />}
              {b.kind === "tulip" && <Tulip r={b.r} />}
            </g>
          </g>
        ))}

        {/* big leaves peeking out of the paper */}
        <Leaf x={250} y={488} angle={205} scale={1.7} delay={0.3} />
        <Leaf x={350} y={488} angle={-25} scale={1.7} delay={0.3} />

        {/* front wrapping paper */}
        <path d="M168,470 L268,505 L292,668 L276,668Z" fill="#f3d2bf" />
        <path d="M432,470 L332,505 L308,668 L324,668Z" fill="#f3d2bf" />
        <path d="M205,490 Q300,468 395,490 L322,668 L278,668Z" fill="url(#paperFront)" />
        <path d="M300,480 L300,668" stroke="#ecd0b8" strokeWidth={1.5} />

        {/* ribbon */}
        <path d="M300,565 C268,538 240,548 246,567 C252,586 280,580 300,565Z" fill="#e4879b" />
        <path d="M300,565 C332,538 360,548 354,567 C348,586 320,580 300,565Z" fill="#e4879b" />
        <path d="M296,568 L276,618 L289,611 L297,623Z" fill="#c9657d" />
        <path d="M304,568 L324,618 L311,611 L303,623Z" fill="#c9657d" />
        <circle cx={300} cy={566} r={8} fill="#d8728a" />
      </g>
    </svg>
  );
}

function Butterfly({ style, fly }: { style: React.CSSProperties; fly: string }) {
  return (
    <div className="butterfly" style={{ ...style, ["--fly" as string]: fly }} aria-hidden="true">
      <svg viewBox="-20 -16 40 32">
        <g className="wing">
          <path d="M0,0 C-6,-16 -20,-16 -18,-4 C-17,2 -8,2 0,0Z" fill="#ffd23f" />
          <path d="M0,0 C-10,4 -16,12 -9,14 C-4,15 -1,7 0,0Z" fill="#f7b500" />
          <path d="M0,0 C6,-16 20,-16 18,-4 C17,2 8,2 0,0Z" fill="#ffd23f" />
          <path d="M0,0 C10,4 16,12 9,14 C4,15 1,7 0,0Z" fill="#f7b500" />
        </g>
        <ellipse cx={0} cy={2} rx={1.6} ry={8} fill="#4a2a10" />
        <path d="M0,-6 C-2,-11 -4,-13 -6,-14 M0,-6 C2,-11 4,-13 6,-14" stroke="#4a2a10" strokeWidth={0.8} fill="none" />
      </svg>
    </div>
  );
}

function SeptFlowers() {
  const petals = useRef(
    Array.from({ length: 22 }, () => ({
      left: Math.random() * 100,
      size: Math.random() * 8 + 9,
      dur: (Math.random() * 8 + 10).toFixed(1) + "s",
      delay: (-Math.random() * 18).toFixed(1) + "s",
      dx: (Math.random() * 80 - 40).toFixed(0) + "px",
    })),
  ).current;

  const glints = useRef(
    Array.from({ length: 16 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 45,
      size: Math.random() * 2 + 1.5,
      tw: (Math.random() * 3 + 2.5).toFixed(1) + "s",
    })),
  ).current;

  const meadowFlowers = useRef(
    Array.from({ length: 70 }, () => ({
      x: Math.random() * 1200,
      y: 200 + Math.random() * 95,
      r: Math.random() * 3 + 2.5,
      delay: (Math.random() * 5).toFixed(1) + "s",
    })),
  ).current;

  return (
    <section className="sept">
      <div className="sept-sun" aria-hidden="true" />
      <div className="cloud" style={{ top: "12%", animationDuration: "80s", animationDelay: "-20s" }} aria-hidden="true" />
      <div className="cloud" style={{ top: "26%", animationDuration: "110s", animationDelay: "-70s", transform: "scale(.7)" }} aria-hidden="true" />
      <div className="cloud" style={{ top: "6%", animationDuration: "95s", animationDelay: "-45s" }} aria-hidden="true" />
      {glints.map((g, i) => (
        <span
          key={i}
          className="glint"
          aria-hidden="true"
          style={{ left: `${g.left}%`, top: `${g.top}%`, width: g.size, height: g.size, ["--tw" as string]: g.tw }}
        />
      ))}

      <svg className="meadow" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fd27a" />
            <stop offset="1" stopColor="#5f9e4a" />
          </linearGradient>
        </defs>
        <path d="M0,120 C200,60 400,140 600,100 C800,60 1000,130 1200,90 L1200,300 L0,300Z" fill="#c5e09a" />
        <path d="M0,190 C250,130 450,210 700,170 C900,140 1050,190 1200,160 L1200,300 L0,300Z" fill="url(#grass)" />
        {meadowFlowers.map((f, i) => (
          <circle
            key={i}
            className="mf"
            cx={f.x}
            cy={f.y}
            r={f.r}
            fill={i % 3 ? "#ffd23f" : "#fff6c2"}
            style={{ animationDelay: f.delay }}
          />
        ))}
      </svg>

      <div className="sept-head">
        <h2>{CONFIG.septTitle}</h2>
        <p>
          {CONFIG.septNote} ♥
        </p>
      </div>

      <Bouquet />

      {petals.map((p, i) => (
        <span
          key={i}
          className="fall-petal"
          aria-hidden="true"
          style={{
            left: `${p.left}%`,
            ["--s" as string]: `${p.size}px`,
            ["--d" as string]: p.dur,
            ["--delay" as string]: p.delay,
            ["--dx" as string]: p.dx,
          }}
        />
      ))}

      <Butterfly style={{ left: "10%", top: "42%" }} fly="flyA" />
      <Butterfly style={{ right: "12%", top: "30%" }} fly="flyB" />
    </section>
  );
}

/* ============================================================================
   MAIN APP
============================================================================ */
const OPEN_THRESHOLD = 110; // px you must drag upward to open

export default function App() {
  const [opened, setOpened] = useState(false);
  const [tab, setTab] = useState<"letter" | "sept">("letter");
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

          <div className="tabs" role="tablist">
            <button
              role="tab"
              aria-selected={tab === "letter"}
              className={`tab ${tab === "letter" ? "active" : ""}`}
              onClick={() => setTab("letter")}
            >
              the letter ♥
            </button>
            <button
              role="tab"
              aria-selected={tab === "sept"}
              className={`tab sept-tab ${tab === "sept" ? "active" : ""}`}
              onClick={() => setTab("sept")}
            >
              {CONFIG.septTitle} ✿
            </button>
          </div>

          {tab === "sept" && <SeptFlowers />}

          {/* kept mounted while hidden so the song keeps playing */}
          <div
            className="grid"
            style={tab === "letter" ? undefined : { display: "none" }}
          >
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
