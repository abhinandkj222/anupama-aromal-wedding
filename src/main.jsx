import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from 'react';

import { createRoot } from 'react-dom/client';

import {
  CalendarDays,
  Clock,
  MapPin,
  Volume2,
  VolumeX,
  RotateCcw,
  Check,
  X,
  Menu,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowDown,
} from 'lucide-react';

import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/jost/600.css';

import './style.css';

/* =========================================
   WEDDING DETAILS AND ASSETS
========================================= */

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const wedding = {
  bride: 'Anupama',
  groom: 'Aromal',
  initials: ['A', 'A'],
  date: '2027-01-20T10:30:00+05:30',
  dateLabel: 'Wednesday, 20 January 2027',
  shortDate: '20.01.2027',
  time: '10:30 AM – 11:30 AM',
  venue: 'Muziris Auditorium',
};

const images = {
  hero: asset('gallery/portrait.jpeg'),
  story: asset('gallery/couple-temple.webp'),
  curtain: asset('curtain.webp'),
  music: asset('music/wedding.mp3'),
};

const photos = [
  {
    src: asset('gallery/moment-1.webp'),
    alt: 'Anupama and Aromal smiling together',
  },
  {
    src: asset('gallery/moment-2.webp'),
    alt: 'A beautiful moment in the golden sunlight',
  },
  {
    src: asset('gallery/moment-3.jpeg'),
    alt: 'A cheerful memory together',
  },
  {
    src: asset('gallery/moment-4.webp'),
    alt: 'A wonderful day together',
  },
];

/* =========================================
   PREMIUM RESPONSIVE STYLES
========================================= */

const premiumStyles = String.raw`

/* ---------- GLOBAL ---------- */

:root {
  --gold: #dfbd85;
  --paper: #f6e9d7;
  --burgundy: #42111e;
  --dark: #230c13;
  --serif: "Cormorant Garamond", Georgia, serif;
  --nav-height: 76px;
}

html {
  width: 100%;
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--nav-height) + 18px);
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  width: 100%;
  min-width: 0;
  overflow-x: clip;
  background: var(--dark);
}

#root {
  width: 100%;
  min-height: 100vh;
  overflow-x: clip;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

img {
  display: block;
  max-width: 100%;
}

button,
a,
input,
textarea,
select {
  -webkit-tap-highlight-color: transparent;
}

button,
a {
  touch-action: manipulation;
}

button:disabled {
  opacity: .6;
  cursor: not-allowed;
}

section {
  min-width: 0;
  scroll-margin-top: 10px;
}

.section-pad {
  padding: clamp(65px, 8vw, 120px)
           clamp(20px, 7.5vw, 150px);
}

.eyebrow {
  font-size: clamp(.65rem, 1.1vw, .79rem);
  letter-spacing: .25em;
  line-height: 1.8;
}

.ornament {
  max-width: 100%;
}

.gold-button,
.outline-button {
  min-height: 49px;
  max-width: 100%;
  padding: 14px 23px;
  font-size: clamp(.68rem, 1vw, .78rem);
  line-height: 1.5;
  white-space: normal;
  text-align: center;
  gap: 10px;
}

.gold-button svg,
.outline-button svg {
  flex-shrink: 0;
}

.icon-button {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 99;
  background: linear-gradient(
    90deg,
    #9e6041,
    #e5bf85,
    #ffe6b5
  );
  transform-origin: left;
  transform: scaleX(0);
  pointer-events: none;
  box-shadow: 0 0 12px #dcb67c80;
}

/* ---------- NAVIGATION ---------- */

.nav {
  height: var(--nav-height);
  padding: 0 clamp(18px, 5vw, 85px);
  gap: 15px;
  background: linear-gradient(
    180deg,
    #210a13f5,
    #210a13b0
  );
  border-bottom: 1px solid #dbb78220;
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
}

.nav-brand {
  flex-shrink: 0;
  font-size: clamp(1.55rem, 2.5vw, 2rem);
  line-height: 1;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3vw, 42px);
}

.nav-links a {
  position: relative;
  font-size: .74rem;
  letter-spacing: .14em;
}

.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -7px;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transition: transform .3s ease;
}

.nav-links a:hover::after {
  transform: scaleX(1);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.music-playing {
  border-color: #dfbd85;
  box-shadow: 0 0 16px #dfbd8525;
}

.mobile-menu {
  display: none;
}

/* ---------- CURTAIN REVEAL ---------- */

.curtain-tap-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--serif);
  font-size: clamp(15px, 2.2vw, 21px);
  font-weight: 400;
  letter-spacing: 0.18em;
  color: #e8c68d;
  text-shadow: 0 0 18px #d4af3740;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  animation: gentle-glow 3s ease-in-out infinite;
}

@keyframes gentle-glow {
  0%, 100% { opacity: 0.65; }
  50% { opacity: 1; }
}

.opening .curtain-tap-text {
  animation: none;
  opacity: 0;
}

.entrance {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  cursor: pointer;
  touch-action: manipulation;
  isolation: isolate;
  user-select: none;
}

.curtain-panel {
  position: absolute;
  top: 0;
  width: 50.5%;
  height: 100%;
  background-image:
    linear-gradient(
      90deg,
      #0b02076e,
      transparent 17%,
      transparent 80%,
      #16040c55
    ),
    var(--curtain-image),
    repeating-linear-gradient(
      90deg,
      #17030c 0%,
      #3d0916 4%,
      #8b2437 9%,
      #4e0d1e 15%,
      #18030b 21%
    );
  background-size: 100% 100%, cover, 100% 100%;
  transition:
    transform 1.75s cubic-bezier(.62,.01,.24,1),
    filter 1.6s;
}

.curtain-left {
  left: 0;
  background-position: center, left center, center;
}

.curtain-right {
  right: 0;
  background-position: center, right center, center;
}

.opening {
  pointer-events: none;
}

.opening .curtain-left {
  transform: translateX(-104%) scaleX(.85);
}

.opening .curtain-right {
  transform: translateX(104%) scaleX(.85);
}

/* ---------- HERO SECTION ---------- */

.premium-hero {
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--nav-height) + 52px)
           clamp(25px, 8vw, 135px)
           100px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  text-align: left;
  position: relative;
  isolation: isolate;
}

.premium-hero .hero-ambient {
  position: absolute;
  inset: 0;
  z-index: -3;
  background: radial-gradient(
    ellipse at 73% 40%,
    #843b46 0%,
    #4a1427 38%,
    #260b17 72%,
    #180710 100%
  );
}

.premium-hero .hero-overlay {
  background:
    radial-gradient(
      ellipse at 22% 35%,
      #11030b27,
      transparent 55%
    ),
    linear-gradient(
      0deg,
      #1906109c,
      transparent 35%,
      transparent 80%,
      #19061030
    );
}

.premium-hero-layout {
  width: 100%;
  max-width: 1320px;
  margin: auto;
  display: grid;
  grid-template-columns:
    minmax(0, 1fr)
    minmax(0, .85fr);
  gap: clamp(35px, 7vw, 115px);
  align-items: center;
}

.premium-hero .hero-copy {
  position: relative;
  width: 100%;
  min-width: 0;
  max-width: 650px;
  text-align: left;
  z-index: 3;
}

.premium-hero .hero-copy .ornament {
  margin: 19px 0 24px;
}

.premium-hero h1 {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(4.25rem, 8.3vw, 8.8rem);
  line-height: .86;
  letter-spacing: -.045em;
  margin: 24px 0;
  color: #fff0db;
  text-shadow: 0 5px 32px #17050e50;
}

.premium-hero h1 span {
  display: block;
}

.premium-hero h1 em {
  color: #d9ac75;
  font-size: .44em;
  margin: 8px 0 10px 34%;
  line-height: 1;
}

.premium-hero .hero-intro {
  max-width: 480px;
  font-family: var(--serif);
  font-size: clamp(1.2rem, 1.8vw, 1.55rem);
  line-height: 1.6;
  margin: 30px 0 26px;
  color: #e9d4c4;
}

.premium-hero .gold-button {
  margin-top: 10px;
}

/* ---------- PREMIUM HERO PORTRAIT ---------- */

.hero-portrait-shell {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 490px;
  margin: 0 auto;
  padding: 13px 13px 23px;
  transform: translateY(35px) scale(.97);
  opacity: 0;
  transition:
    opacity 1.4s .5s,
    transform 1.8s .35s
    cubic-bezier(.2,.8,.2,1);
}

.is-open .hero-portrait-shell {
  opacity: 1;
  transform: none;
}

.portrait-aura {
  position: absolute;
  z-index: -1;
  inset: 4% -14% 8%;
  background: radial-gradient(
    ellipse,
    #dfa46d38,
    transparent 70%
  );
  filter: blur(25px);
  pointer-events: none;
}

.portrait-outline {
  position: absolute;
  inset: 0 0 11px;
  border: 1px solid #dcb67ca0;
  border-radius: 49% 49% 16px 16px /
                 35% 35% 2% 2%;
  pointer-events: none;
}

.hero-portrait {
  position: relative;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5.1;
  overflow: hidden;
  isolation: isolate;
  border-radius: 49% 49% 9px 9px /
                 34% 34% 1% 1%;
  border: 1px solid #dcb67c99;
  background: #d9bfa0;
  box-shadow:
    0 20px 65px #14050991,
    inset 0 0 30px #4b1520;
}

.hero-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 92%;
  animation:
    portrait-breathe 13s ease-in-out
    infinite alternate;
}

.portrait-shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    0deg,
    #1e06153a,
    transparent 20%,
    transparent 80%,
    #31092015
  );
}

.portrait-jewel {
  position: absolute;
  left: 50%;
  top: -13px;
  transform: translateX(-50%);
  font-size: 24px;
  color: #f4d7a0;
  text-shadow: 0 0 16px #efb76680;
}

.portrait-crest {
  position: absolute;
  width: 73px;
  height: 73px;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  display: grid;
  place-items: center;
  border: 1px solid #d9b57a;
  border-radius: 50%;
  background: #3c1123;
  box-shadow: 0 6px 20px #18050ea0;
}

.portrait-crest .monogram {
  font-size: 2.8rem;
  padding-right: 5px;
}

.portrait-crest .monogram span:first-child {
  transform: translateY(-4px);
}

.portrait-crest .monogram span:last-child {
  transform: translateY(4px);
}

.floating-sparkle {
  position: absolute;
  z-index: 3;
  color: #f6dcad;
  font-size: 21px;
  text-shadow: 0 0 18px #e4b878;
  pointer-events: none;
  animation: sparkle-float 4s ease-in-out infinite;
}

.floating-sparkle.one {
  top: 22%;
  left: -5px;
}

.floating-sparkle.two {
  bottom: 22%;
  right: -5px;
  animation-delay: 1.6s;
}

@keyframes portrait-breathe {
  from { transform: scale(1); }
  to { transform: scale(1.035); }
}

@keyframes sparkle-float {
  0%, 100% {
    transform: translateY(0) scale(.8);
    opacity: .4;
  }
  50% {
    transform: translateY(-9px) scale(1.1);
    opacity: 1;
  }
}

.premium-hero .hero-frame {
  inset: calc(var(--nav-height) + 15px)
         2.7% 25px;
}

.premium-hero .scroll-hint {
  left: 50%;
  right: auto;
  bottom: 38px;
  transform: translateX(-50%);
  text-align: center;
}

/* ---------- STORY SECTION ---------- */

.premium-story {
  display: grid;
  grid-template-columns:
    minmax(0, 1.15fr)
    minmax(0, .85fr);
  align-items: center;
  gap: clamp(35px, 8vw, 125px);
  min-height: 0;
}

.story-art {
  position: relative;
  width: 100%;
  max-width: 720px;
  min-width: 0;
  justify-self: center;
  padding: clamp(8px, 1.2vw, 15px);
  border: 1px solid #b78b62;
  box-shadow: 0 18px 58px #4e1b2520;
}

.story-art-frame {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: 1px solid #ceb18d;
  background: #ead4b6;
}

.story-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 1s ease;
}

.story-art:hover img {
  transform: scale(1.035);
}

.story-art-corner {
  width: 34px;
  height: 34px;
  position: absolute;
  display: grid;
  place-items: center;
  border: 1px solid #b78b62;
  color: #8d553b;
  background: #f2e4d2;
  font-size: 19px;
}

.story-art-corner.top-left {
  top: -10px;
  left: -10px;
}

.story-art-corner.bottom-right {
  bottom: -10px;
  right: -10px;
}

.story-copy,
.rsvp-left,
.rsvp-panel {
  min-width: 0;
}

.story h2,
.celebration h2,
.gallery .section-heading h2,
.rsvp h2 {
  font-family: var(--serif);
  font-size: clamp(2.8rem, 5.8vw, 5.8rem);
  line-height: 1.03;
  font-weight: 400;
  letter-spacing: -.035em;
  overflow-wrap: break-word;
}

.story-copy p,
.rsvp-left p {
  font-size: clamp(1rem, 1.25vw, 1.1rem);
  line-height: 1.85;
}

.story-copy .small-mono {
  margin-top: 27px;
}

/* ---------- SCRATCH INVITATION ---------- */

/* PREMIUM FLORAL REVEAL ANIMATION */

.scratch-card-outer {
  position: relative;
}

.scratch-floral-celebration {
  position: absolute;
  inset: 0;
  z-index: 10;
  pointer-events: none;
  overflow: visible;
}

.celebration-particle {
  position: absolute;
  top: 45%;
  left: 50%;
  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;

  animation: floral-burst
    var(--duration)
    cubic-bezier(.16, .75, .3, 1)
    var(--delay)
    both;
}

/* Rose petals */

.celebration-petal {
  width: clamp(9px, 2vw, 19px);
  height: clamp(13px, 3vw, 27px);

  background: linear-gradient(
    135deg,
    #ffffff55,
    var(--petal-color) 50%,
    #650b2c60
  );

  background-color: var(--petal-color);

  border-radius: 70% 30% 65% 35%;

  box-shadow: 0 3px 8px #73152e30;
}

/* Small flowers */

.celebration-flower {
  font-size: clamp(19px, 3vw, 32px);
  color: #b82f58;
  text-shadow: 0 3px 8px #9c1c3d35;
}

/* Golden sparkling particles */

.celebration-sparkle {
  font-size: clamp(10px, 2vw, 19px);
  color: #d5a350;

  text-shadow:
    0 0 8px #efcc85,
    0 0 18px #d4af37;
}

/* Flower burst and falling petals */

@keyframes floral-burst {
  0% {
    opacity: 0;
    transform:
      translate(0, 0)
      scale(0.2)
      rotate(0deg);
  }

  15% {
    opacity: 1;
  }

  50% {
    opacity: 1;

    transform:
      translate(
        calc(var(--dx) * min(42vw, 270px)),
        calc(var(--dy) * min(50vw, 280px))
      )
      scale(1.1)
      rotate(var(--rotation));
  }

  100% {
    opacity: 0;

    transform:
      translate(
        calc(var(--dx) * min(48vw, 330px)),
        calc(var(--dy) * 110px + 280px)
      )
      scale(0.6)
      rotate(calc(var(--rotation) + 190deg));
  }
}

/* Golden glow around the revealed card */

.scratch-card-outer:has(
  .scratch-floral-celebration
) {
  animation: golden-card-glow 2.8s ease-out both;
}

@keyframes golden-card-glow {
  0% {
    box-shadow: 0 20px 65px #512a281c;
  }

  30% {
    box-shadow:
      0 0 35px #e1b75b80,
      0 0 65px #efcf8545,
      0 20px 65px #512a281c;
  }

  100% {
    box-shadow: 0 20px 65px #512a281c;
  }
}

/* Wedding details reveal one by one */

.wedding-scratch-details[aria-hidden="false"]
  > * {
  animation: wedding-detail-entrance
    1s cubic-bezier(.2, .8, .2, 1)
    both;
}

.wedding-scratch-details[aria-hidden="false"]
  .scratch-day {
  animation-delay: 0.1s;
}

.wedding-scratch-details[aria-hidden="false"]
  .scratch-date {
  animation-delay: 0.25s;
}

.wedding-scratch-details[aria-hidden="false"]
  .scratch-time {
  animation-delay: 0.45s;
}

.wedding-scratch-details[aria-hidden="false"]
  .scratch-venue {
  animation-delay: 0.65s;
}

@keyframes wedding-detail-entrance {
  from {
    opacity: 0;
    transform: translateY(15px) scale(0.97);
    filter: blur(3px);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

/* Mobile performance optimization */

@media (max-width: 600px) {
  .celebration-particle:nth-child(n + 26) {
    display: none;
  }
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
  .scratch-floral-celebration {
    display: none;
  }

  .wedding-scratch-details[aria-hidden="false"]
    > * {
    animation: none;
  }
}

.scratch-celebration {
  position: relative;
  text-align: center;
  overflow: hidden;
  background: radial-gradient(
    ellipse at 50% 30%,
    #fbf0de,
    #ecdbc0
  );
}

.scratch-celebration .section-heading {
  max-width: 740px;
  margin: 0 auto 35px;
}

.scratch-celebration .section-heading p {
  font-family: var(--serif);
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  line-height: 1.5;
  letter-spacing: 0;
}

.scratch-invitation {
  width: 100%;
  max-width: 650px;
  margin: 45px auto 0;
}

.scratch-card-outer {
  position: relative;
  padding: clamp(7px, 1.4vw, 13px);
  border: 1px solid #b78b62;
  background: #f5e8d1;
  box-shadow: 0 20px 65px #512a281c;
}

.wedding-scratch-card {
  position: relative;
  isolation: isolate;
  border: 1px solid #c19a67;
  overflow: hidden;
  background: #fbf0df;
}

.wedding-scratch-details {
  min-height: 390px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 42px 20px;
  color: #4c1b27;
}

.scratch-day {
  color: #95633e;
  font-size: .78rem;
  letter-spacing: .23em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.scratch-date {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(2.5rem, 5.8vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -.04em;
  margin: 8px 0 12px;
  text-wrap: balance;
}

.scratch-label {
  display: block;
  font-size: .75rem;
  text-transform: uppercase;
  letter-spacing: .22em;
  color: #95633e;
  margin-top: 12px;
}

.scratch-time {
  font-family: var(--serif);
  font-size: clamp(1.5rem, 3.8vw, 2.15rem);
  line-height: 1.3;
  margin: 7px 0 15px;
}

.scratch-venue {
  font-family: var(--serif);
  font-size: clamp(1.55rem, 3.8vw, 2.2rem);
  line-height: 1.2;
  margin-top: 7px;
}

.wedding-details-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
  cursor: crosshair;
  user-select: none;
  z-index: 4;
  opacity: 1;
  transition: opacity .8s ease;
}

.wedding-details-canvas.revealed {
  opacity: 0;
  pointer-events: none;
}

.scratch-details-instruction {
  font-size: clamp(.85rem, 1.5vw, .97rem);
  color: #82634e;
  margin-top: 24px;
  line-height: 1.6;
}

.scratch-progress-track {
  margin: 14px auto 0;
  width: min(220px, 75%);
  height: 4px;
  background: #e1c9a7;
  border-radius: 5px;
  overflow: hidden;
}

.scratch-progress-fill {
  height: 100%;
  background: linear-gradient(
    90deg,
    #9e6846,
    #d4af70
  );
  transition: width .2s linear;
}

.scratch-calendar-reveal {
  margin-top: 25px;
  animation: content-reveal .8s both;
}

.calendar-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.calendar-actions .outline-button {
  color: #70452d;
  border-color: #b68d61;
}

.calendar-actions .gold-button {
  box-shadow: none;
}

@keyframes content-reveal {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---------- COUNTDOWN ---------- */

.count-section h2 {
  font-size: clamp(2.5rem, 5vw, 4.9rem);
  text-wrap: balance;
}

.countdown {
  display: grid;
  grid-template-columns:
    repeat(4, minmax(0, 1fr));
  width: 100%;
  max-width: 750px;
  margin: 38px auto;
}

.countdown > div {
  min-width: 0;
  padding: 5px 7px;
  gap: 10px;
}

.countdown strong {
  font-size: clamp(2.2rem, 6vw, 5rem);
}

.countdown span {
  font-size: clamp(.56rem, 1.3vw, .75rem);
  line-height: 1.4;
  letter-spacing: .12em;
}

/* ---------- ANIMATED GALLERY ---------- */

.gallery .section-heading {
  max-width: 700px;
  margin: auto;
}

.gallery .section-heading h2 {
  margin: 20px 0;
}

.gallery .section-heading p {
  font: italic clamp(1.15rem, 2vw, 1.45rem)
        var(--serif);
  color: #e6c7b1;
  letter-spacing: 0;
  line-height: 1.5;
}

.premium-gallery-grid {
  display: grid;
  grid-template-columns:
    repeat(4, minmax(0, 1fr));
  gap: clamp(13px, 2.1vw, 30px);
  align-items: start;
  width: 100%;
  max-width: 1320px;
  margin: 55px auto 20px;
  padding-bottom: 25px;
}

.premium-gallery-grid .gallery-tile {
  position: relative;
  display: block;
  min-width: 0;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 4.6;
  padding: 8px;
  border: 1px solid #c7a16e;
  background: linear-gradient(
    145deg,
    #794a45,
    #35101e 45%,
    #6f3f3b
  );
  box-shadow: 0 15px 45px #19040f50;
  overflow: visible;
  transition:
    opacity .9s ease,
    transform 1s cubic-bezier(.2,.7,.3,1),
    box-shadow .4s;
}

.premium-gallery-grid
.gallery-tile:nth-child(even) {
  margin-top: 42px;
}

.gallery-image-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid #d4ae7590;
  background: #260b18;
  clip-path: inset(12% 0 12% 0);
  transition: clip-path 1.25s
    cubic-bezier(.22,.8,.2,1);
}

.gallery-tile.visible .gallery-image-wrap {
  clip-path: inset(0);
}

.premium-gallery-grid .gallery-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 35%;
  transition: transform .85s
    cubic-bezier(.2,.8,.2,1);
}

.gallery-glint {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    112deg,
    transparent 35%,
    #fff0d22e 48%,
    transparent 64%
  );
  transform: translateX(-120%);
  transition: transform 1s ease;
}

.gallery-tile.visible .gallery-glint {
  animation: gallery-shimmer 1.8s .5s both;
}

@keyframes gallery-shimmer {
  from { transform: translateX(-120%); }
  to { transform: translateX(120%); }
}

.premium-gallery-grid .photo-expand {
  width: 36px;
  height: 36px;
  right: 16px;
  bottom: 16px;
  background: #260b18ba;
  opacity: .9;
}

.premium-gallery-grid
.gallery-tile:nth-child(2) {
  transition-delay: .08s;
}

.premium-gallery-grid
.gallery-tile:nth-child(3) {
  transition-delay: .16s;
}

.premium-gallery-grid
.gallery-tile:nth-child(4) {
  transition-delay: .24s;
}

@media (hover: hover) {
  .premium-gallery-grid .gallery-tile:hover {
    box-shadow:
      0 22px 55px #19040fb0,
      0 0 16px #c9956040;
  }

  .premium-gallery-grid .gallery-tile:hover img {
    transform: scale(1.075);
  }
}

/* ---------- FULLSCREEN PHOTO PREVIEW ---------- */

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #10060df7;
  padding: 65px 70px;
  animation: lightbox-in .25s ease;
  overscroll-behavior: contain;
}

.lightbox figure {
  width: 100%;
  min-width: 0;
  max-width: 1000px;
  max-height: 100%;
  gap: 14px;
}

.lightbox figure img {
  max-width: 100%;
  max-height: calc(100dvh - 160px);
  width: auto;
  height: auto;
  object-fit: contain;
}

.lightbox figcaption {
  font-size: .85rem;
  color: #dbbd8e;
  letter-spacing: .14em;
}

.lightbox-close {
  top: max(15px, env(safe-area-inset-top));
  right: 18px;
}

.lightbox-prev {
  left: 16px;
}

.lightbox-next {
  right: 16px;
}

@keyframes lightbox-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ---------- RSVP ---------- */

.rsvp {
  grid-template-columns:
    minmax(0, .9fr)
    minmax(0, 1fr);
  gap: clamp(35px, 8vw, 120px);
}

.rsvp-panel {
  width: 100%;
  padding: clamp(22px, 3.4vw, 48px);
}

.rsvp-panel input:not([type=radio]),
.rsvp-panel select,
.rsvp-panel textarea {
  width: 100%;
  min-width: 0;
  font-size: 16px;
  min-height: 47px;
}

.rsvp-panel label,
.rsvp-panel legend {
  line-height: 1.6;
}

.radio-label {
  min-height: 36px;
  cursor: pointer;
}

.rsvp-panel textarea {
  min-height: 100px;
}

.thanks h3 {
  overflow-wrap: anywhere;
}

footer {
  padding: 55px 20px
    calc(45px + env(safe-area-inset-bottom));
}

footer p {
  font-size: clamp(1.2rem, 2vw, 1.5rem);
}

/* ---------- SCROLL ANIMATIONS ---------- */

.appear {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 1s ease,
    transform 1s cubic-bezier(.2,.75,.25,1);
}

.appear.visible {
  opacity: 1;
  transform: none;
}

/* =========================================
   TABLETS AND SMALL LAPTOPS
========================================= */

@media (max-width: 1050px) {
  .premium-hero {
    padding-left: 5%;
    padding-right: 5%;
  }

  .premium-hero-layout {
    gap: 5vw;
  }

  .premium-hero h1 {
    font-size: clamp(4.4rem, 8vw, 7rem);
  }

  .premium-story {
    gap: 6%;
  }
}

@media (max-width: 900px) {

  :root {
    --nav-height: 68px;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 15px 22px 25px;
    background: #260e19fa;
    border-bottom: 1px solid #d7b47b66;
    box-shadow: 0 20px 30px #18051040;
    gap: 3px;
  }

  .nav-links.active {
    display: flex;
    animation: content-reveal .25s ease;
  }

  .nav-links a {
    text-align: center;
    padding: 14px 10px;
    min-height: 46px;
  }

  .nav-links a::after {
    display: none;
  }

  .mobile-menu {
    display: grid;
  }

  .premium-hero {
    padding: 105px 8% 80px;
  }

  .premium-hero-layout {
    display: flex;
    flex-direction: column;
    gap: 45px;
  }

  .hero-portrait-shell {
    order: 1;
    width: min(70%, 380px);
  }

  .premium-hero .hero-copy {
    order: 2;
    width: 100%;
    text-align: center;
    max-width: 650px;
  }

  .premium-hero .hero-copy .ornament {
    margin: 15px auto;
  }

  .premium-hero h1 {
    flex-direction: row;
    justify-content: center;
    align-items: baseline;
    flex-wrap: wrap;
    gap: .12em;
    font-size: clamp(3.2rem, 8vw, 5.5rem);
    line-height: .98;
  }

  .premium-hero h1 em {
    margin: 0;
    font-size: .6em;
  }

  .premium-hero .hero-intro {
    margin: 20px auto 24px;
  }

  .premium-hero .scroll-hint {
    display: none;
  }

  .premium-story {
    display: flex;
    flex-direction: column;
    gap: 45px;
  }

  .story-art {
    width: min(100%, 650px);
  }

  .story-copy {
    text-align: center;
    max-width: 650px;
  }

  .story-copy p {
    margin: 17px auto;
  }

  .story-copy .ornament {
    margin: 20px auto;
  }

  .story-copy .small-mono {
    justify-content: center;
  }

  .premium-gallery-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
    max-width: 680px;
  }

  .rsvp {
    grid-template-columns: minmax(0, 1fr);
    gap: 34px;
  }

  .rsvp-left {
    text-align: center;
  }

  .rsvp-left .ornament {
    margin: 20px auto;
  }

  .rsvp-left p {
    margin: 15px auto;
  }

  .rsvp-left .small-mono {
    display: flex;
    justify-content: center;
  }

  .rsvp-panel {
    max-width: 650px;
    margin: 0 auto;
  }
}

/* =========================================
   MOBILE PHONES
========================================= */

@media (max-width: 600px) {

  :root {
    --nav-height: 65px;
  }

  .nav {
    padding: 0 16px;
  }

  .nav-actions {
    gap: 7px;
  }

  .nav .icon-button {
    width: 42px;
    height: 42px;
  }

  .section-pad {
    padding: 64px 6%;
  }

  .premium-hero {
    padding: 94px 7% 65px;
  }

  .premium-hero-layout {
    gap: 38px;
  }

  .hero-portrait-shell {
    width: min(82%, 330px);
    padding: 9px 9px 17px;
  }

  .hero-portrait {
    height: auto;
    aspect-ratio: 4 / 5.1;
  }

  .portrait-crest {
    width: 56px;
    height: 56px;
    bottom: -10px;
  }

  .portrait-crest .monogram {
    font-size: 2.1rem;
  }

  .portrait-jewel {
    font-size: 17px;
    top: -10px;
  }

  .floating-sparkle {
    font-size: 15px;
  }

  .premium-hero h1 {
    flex-direction: column;
    align-items: center;
    gap: 3px;
    margin: 19px 0 17px;
    font-size: clamp(3.5rem, 12vw, 5rem);
    line-height: .95;
  }

  .premium-hero h1 em {
    font-size: .53em;
    margin: 1px 0;
  }

  .premium-hero .hero-intro {
    font-size: clamp(1.12rem, 4.5vw, 1.3rem);
    line-height: 1.55;
    max-width: 340px;
    margin: 17px auto 20px;
  }

  .premium-hero .gold-button {
    margin-top: 10px;
  }

  .premium-hero .hero-frame {
    inset: 77px 4% 19px;
  }

  .premium-story {
    gap: 38px;
  }

  .story-art {
    width: 96%;
    padding: 8px;
  }

  .story-art-corner {
    width: 28px;
    height: 28px;
    font-size: 15px;
  }

  .story h2,
  .celebration h2,
  .gallery .section-heading h2,
  .rsvp h2 {
    font-size: clamp(2.8rem, 10.5vw, 4rem);
  }

  .story-copy p,
  .rsvp-left p {
    font-size: 1rem;
    line-height: 1.75;
  }

  .scratch-invitation {
    margin-top: 30px;
  }

  .wedding-scratch-details {
    min-height: 360px;
    padding: 28px 12px;
  }

  .scratch-date {
    font-size: clamp(2.25rem, 8vw, 3.3rem);
  }

  .scratch-time {
    font-size: clamp(1.3rem, 5.5vw, 1.8rem);
  }

  .scratch-venue {
    font-size: clamp(1.45rem, 5.8vw, 1.95rem);
  }

  .calendar-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .calendar-actions a,
  .calendar-actions button {
    width: 100%;
  }

  .countdown strong {
    font-size: clamp(2.1rem, 9vw, 3.3rem);
  }

  .countdown span {
    font-size: .6rem;
    letter-spacing: .07em;
  }

  .premium-gallery-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-top: 28px;
    padding-bottom: 10px;
  }

  .premium-gallery-grid .gallery-tile {
    padding: 4px;
    aspect-ratio: 3 / 4.7;
  }

  .premium-gallery-grid
  .gallery-tile:nth-child(even) {
    margin-top: 20px;
  }

  .premium-gallery-grid .photo-expand {
    width: 29px;
    height: 29px;
    right: 9px;
    bottom: 9px;
  }

  .premium-gallery-grid .photo-expand svg {
    width: 14px;
    height: 14px;
  }

  .lightbox {
    padding: 60px 14px 100px;
  }

  .lightbox figure {
    max-width: 100%;
  }

  .lightbox figure img {
    max-height: calc(100dvh - 210px);
  }

  .lightbox-prev,
  .lightbox-next {
    top: auto;
    bottom: max(
      25px,
      env(safe-area-inset-bottom)
    );
    transform: none;
  }

  .lightbox-prev {
    left: calc(50% - 75px);
  }

  .lightbox-next {
    right: calc(50% - 75px);
  }

  .rsvp-panel {
    padding: 22px 18px;
  }

  .rsvp-panel form {
    gap: 19px;
  }

  .curtain-panel {
    background-size:
      100% 100%,
      auto 100%,
      170% 100%;
  }
}

/* ---------- VERY SMALL PHONES ---------- */

@media (max-width: 360px) {

  .nav {
    padding: 0 12px;
  }

  .nav-actions {
    gap: 5px;
  }

  .nav .icon-button {
    width: 40px;
    height: 40px;
  }

  .section-pad {
    padding: 55px 17px;
  }

  .premium-hero {
    padding-left: 18px;
    padding-right: 18px;
  }

  .premium-hero h1 {
    font-size: clamp(2.9rem, 12vw, 3.7rem);
  }

  .eyebrow {
    font-size: .61rem;
    letter-spacing: .19em;
  }

  .hero-portrait-shell {
    width: min(85%, 260px);
  }

  .countdown {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
    gap: 18px 0;
  }

  .countdown > div:nth-child(2) {
    border-right: 0;
  }

  .countdown strong {
    font-size: 2.9rem;
  }
}

/* ---------- LANDSCAPE MOBILE ---------- */

@media (max-height: 500px)
       and (orientation: landscape) {

  .premium-hero {
    padding-top: 100px;
    padding-bottom: 55px;
  }

  .premium-hero-layout {
    gap: 28px;
  }

  .hero-portrait-shell {
    max-width: 250px;
  }

  .lightbox {
    padding: 12px 60px;
  }

  .lightbox figure img {
    max-height: calc(100dvh - 65px);
  }

  .lightbox-prev,
  .lightbox-next {
    top: 50%;
    bottom: auto;
    transform: translateY(-50%);
  }

  .lightbox-prev {
    left: 8px;
  }

  .lightbox-next {
    right: 8px;
  }
}

/* ---------- LARGE DESKTOP ---------- */

@media (min-width: 1700px) {

  .premium-hero-layout {
    max-width: 1450px;
  }

  .hero-portrait-shell {
    max-width: 540px;
  }

  .premium-story,
  .rsvp {
    padding-left: max(8%, calc((100% - 1450px) / 2));
    padding-right: max(8%, calc((100% - 1450px) / 2));
  }
}

/* ---------- REDUCED MOTION ACCESSIBILITY ---------- */

@media (prefers-reduced-motion: reduce) {

  html {
    scroll-behavior: auto;
  }

  .appear {
    opacity: 1;
    transform: none;
  }

  .hero-portrait img,
  .gallery-glint,
  .floating-sparkle,
  .particles i {
    animation: none !important;
  }

  .gallery-image-wrap {
    clip-path: none;
  }
}

`;

/* =========================================
   BACKGROUND MUSIC
========================================= */

function useAmbient() {
  const [sound, setSound] = useState(false);

  const audioRef = useRef(null);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(images.music);

      audio.loop = true;
      audio.volume = 0.35;
      audio.preload = 'auto';

      audio.addEventListener('play', () => {
        setSound(true);
      });

      audio.addEventListener('pause', () => {
        setSound(false);
      });

      audio.addEventListener('error', () => {
        setSound(false);
      });

      audioRef.current = audio;
    }

    return audioRef.current;
  }, []);

  const start = useCallback(() => {
    const audio = getAudio();

    audio.play().catch((error) => {
      setSound(false);
      console.warn('Music could not play:', error);
    });
  }, [getAudio]);

  const stop = useCallback(() => {
    audioRef.current?.pause();
    setSound(false);
  }, []);

  const toggle = useCallback(() => {
    const audio = getAudio();

    if (audio.paused) {
      start();
    } else {
      stop();
    }
  }, [getAudio, start, stop]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return {
    sound,
    start,
    stop,
    toggle,
  };
}

/* =========================================
   GOLDEN FLOATING PARTICLES
========================================= */

const stars = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 73 + 17) % 100}%`,
  top: `${(index * 39 + 13) % 100}%`,
  size: index % 4 === 0 ? 3 : 1.5,
  delay: `${(index % 11) * 0.64}s`,
  duration: `${4 + (index % 5)}s`,
}));

function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {stars.map((star, index) => (
        <i
          key={index}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================
   ORNAMENTS AND MONOGRAM
========================================= */

function Ornament({ className = '' }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span />
      <i>✦</i>
      <span />
    </div>
  );
}

function Monogram({ className = '' }) {
  return (
    <div className={`monogram ${className}`} aria-label="Anupama and Aromal">
      <span>A</span>
      <b>&</b>
      <span>A</span>
    </div>
  );
}

/* =========================================
   SCROLL EFFECTS
========================================= */

function ScrollEffects({ opened, detailsRevealed }) {
  const progressRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;

      const progress = total > 0 ? Math.min(1, window.scrollY / total) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const portrait = document.querySelector('.hero-portrait-shell');

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (portrait) {
        if (window.innerWidth > 900 && !reducedMotion && opened) {
          const offset = Math.min(window.scrollY * 0.055, 28);

          portrait.style.translate = `0 ${offset}px`;
        } else {
          portrait.style.translate = '';
        }
      }

      frame = 0;
    };

    const handleScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    window.addEventListener('resize', handleScroll);

    update();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);

      if (frame) {
        cancelAnimationFrame(frame);
      }

      const portrait = document.querySelector('.hero-portrait-shell');

      if (portrait) {
        portrait.style.translate = '';
      }
    };
  }, [opened, detailsRevealed]);

  return (
    <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
  );
}

/* =========================================
   COUNTDOWN TIMER
========================================= */

function useCountdown() {
  const getRemaining = () =>
    Math.max(
      0,
      Math.floor((new Date(wedding.date).getTime() - Date.now()) / 1000),
    );

  const [remaining, setRemaining] = useState(getRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(getRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return [
    [Math.floor(remaining / 86400), 'Days'],
    [Math.floor((remaining % 86400) / 3600), 'Hours'],
    [Math.floor((remaining % 3600) / 60), 'Minutes'],
    [remaining % 60, 'Seconds'],
  ];
}

function Countdown() {
  const values = useCountdown();

  return (
    <div className="countdown" aria-label="Countdown to our wedding">
      {values.map(([number, label]) => (
        <div key={label}>
          <strong>{String(number).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================
   ADD TO CALENDAR
========================================= */

const googleCalendarUrl =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Anupama & Aromal - Wedding Muhurtham',
    dates: '20270120T050000Z/20270120T060000Z',
    details: 'Wedding ceremony of Anupama and Aromal.',
    location: wedding.venue,
    ctz: 'Asia/Kolkata',
  }).toString();

function downloadCalendar() {
  const timestamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

  const data = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Anupama Aromal//Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:anupama-aromal-wedding-2027',
    `DTSTAMP:${timestamp}`,
    'DTSTART:20270120T050000Z',
    'DTEND:20270120T060000Z',
    'SUMMARY:Anupama & Aromal - Wedding Muhurtham',
    'LOCATION:Muziris Auditorium',
    'DESCRIPTION:Wedding ceremony of Anupama and Aromal.',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');

  const blob = new Blob([data], {
    type: 'text/calendar;charset=utf-8',
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');

  link.href = url;
  link.download = 'anupama-aromal-wedding.ics';

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}

function CalendarActions() {
  return (
    <div className="calendar-actions">
      <a
        href={googleCalendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="gold-button"
      >
        <CalendarDays size={18} />
        Google Calendar
      </a>

      <button
        type="button"
        className="outline-button"
        onClick={downloadCalendar}
      >
        <CalendarDays size={18} />
        Apple / Other Calendar
      </button>
    </div>
  );
}

/* =========================================
   SCRATCH TO REVEAL WEDDING DETAILS
========================================= */

function WeddingScratchCard({ revealed, onReveal }) {
  const canvasRef = useRef(null);
  const cardRef = useRef(null);

  const drawing = useRef(false);
  const lastPoint = useRef(null);
  const lastCheck = useRef(0);
  const completed = useRef(false);

  const [progress, setProgress] = useState(0);

  const finish = useCallback(() => {
    if (completed.current) return;

    completed.current = true;
    drawing.current = false;

    setProgress(100);
    onReveal();
  }, [onReveal]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;

    if (!canvas || !card) return;

    let initialized = false;

    const drawCover = () => {
      if (completed.current) return;

      const width = card.clientWidth;
      const height = card.clientHeight;

      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      let previous = null;

      if (initialized) {
        previous = document.createElement('canvas');
        previous.width = canvas.width;
        previous.height = canvas.height;

        previous.getContext('2d').drawImage(canvas, 0, 0);
      }

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const ctx = canvas.getContext('2d');

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (previous) {
        ctx.drawImage(previous, 0, 0, width, height);

        return;
      }

      const gradient = ctx.createLinearGradient(0, 0, width, height);

      gradient.addColorStop(0, '#957044');
      gradient.addColorStop(0.18, '#d2ad76');
      gradient.addColorStop(0.38, '#f2d9a5');
      gradient.addColorStop(0.57, '#c39b63');
      gradient.addColorStop(0.78, '#e5c797');
      gradient.addColorStop(1, '#a77b48');

      ctx.fillStyle = gradient;

      ctx.fillRect(0, 0, width, height);

      // Subtle engraved texture.

      ctx.fillStyle = 'rgba(255,255,255,0.095)';

      for (let y = 8; y < height; y += 8) {
        for (let x = 8; x < width; x += 8) {
          ctx.fillRect(x, y, 1, 1);
        }
      }

      const padding = 13;

      ctx.strokeStyle = '#fff0caaa';
      ctx.lineWidth = 1;

      ctx.strokeRect(
        padding,
        padding,
        width - padding * 2,
        height - padding * 2,
      );

      ctx.strokeStyle = '#95683b70';

      ctx.strokeRect(19, 19, width - 38, height - 38);

      const cx = width / 2;
      const cy = height / 2;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = '#603b28';

      ctx.font = '24px Georgia';

      ctx.fillText('✦', cx, cy - 85);

      ctx.font = `${Math.min(43, width * 0.095)}px Georgia`;

      ctx.fillText('Our Special Day', cx, cy - 29);

      ctx.fillStyle = '#775030';

      ctx.font = `500 ${Math.min(14, width * 0.044)}px Arial`;

      ctx.fillText('SCRATCH TO REVEAL', cx, cy + 28);

      ctx.font = 'italic 15px Georgia';

      ctx.fillText('A beautiful moment awaits', cx, cy + 63);

      initialized = true;
    };

    drawCover();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(drawCover)
        : null;

    observer?.observe(card);

    // Fallback for older browsers.
    if (!observer) {
      window.addEventListener('resize', drawCover);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', drawCover);
    };
  }, []);

  const checkProgress = (force = false) => {
    const now = performance.now();

    if (!force && now - lastCheck.current < 120) {
      return;
    }

    lastCheck.current = now;

    const canvas = canvasRef.current;

    if (!canvas || completed.current) return;

    // Use a small sample canvas for mobile performance.

    const sample = document.createElement('canvas');

    sample.width = 90;
    sample.height = 70;

    const ctx = sample.getContext('2d', {
      willReadFrequently: true,
    });

    ctx.drawImage(canvas, 0, 0, sample.width, sample.height);

    const pixels = ctx.getImageData(0, 0, sample.width, sample.height).data;

    let scratched = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 110) {
        scratched++;
      }
    }

    const percentage = Math.round(
      (scratched / (sample.width * sample.height)) * 100,
    );

    setProgress(percentage);

    if (percentage >= 48) {
      finish();
    }
  };

  const scratch = (event, first = false) => {
    if (completed.current) return;

    const canvas = canvasRef.current;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const ctx = canvas.getContext('2d');

    ctx.save();

    ctx.setTransform(
      canvas.width / rect.width,
      0,
      0,
      canvas.height / rect.height,
      0,
      0,
    );

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const radius = event.pointerType === 'touch' ? 23 : 28;

    ctx.lineWidth = radius * 2;

    if (first || !lastPoint.current) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();

      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);

      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.restore();

    lastPoint.current = { x, y };

    checkProgress();
  };

  const handlePointerDown = (event) => {
    if (completed.current) return;

    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    event.preventDefault();

    drawing.current = true;

    event.currentTarget.setPointerCapture(event.pointerId);

    scratch(event, true);
  };

  const handlePointerMove = (event) => {
    if (!drawing.current) return;

    scratch(event);
  };

  const handlePointerUp = () => {
    drawing.current = false;
    lastPoint.current = null;

    checkProgress(true);
  };

  return (
    <div className="scratch-invitation appear">
      <div className="scratch-card-outer">
        {revealed && (
          <div className="scratch-floral-celebration" aria-hidden="true">
            {Array.from({ length: 40 }, (_, index) => {
              const angle = (index / 40) * Math.PI * 2;
              const distance = 0.5 + (index % 5) * 0.13;

              return (
                <span
                  key={index}
                  className={`celebration-particle ${
                    index % 5 === 0
                      ? 'celebration-flower'
                      : index % 3 === 0
                        ? 'celebration-sparkle'
                        : 'celebration-petal'
                  }`}
                  style={{
                    '--dx': Math.cos(angle) * distance,
                    '--dy': Math.sin(angle) * distance,
                    '--rotation': `${index * 73}deg`,
                    '--delay': `${(index % 8) * 0.07}s`,
                    '--duration': `${2.2 + (index % 5) * 0.3}s`,
                    '--petal-color': [
                      '#9d173e',
                      '#c84c69',
                      '#ed9da9',
                      '#e7b978',
                      '#b92650',
                    ][index % 5],
                  }}
                >
                  {index % 5 === 0 ? '✿' : index % 3 === 0 ? '✦' : ''}
                </span>
              );
            })}
          </div>
        )}
        <div ref={cardRef} className="wedding-scratch-card">
          <div className="wedding-scratch-details" aria-hidden={!revealed}>
            <div className="scratch-day">Wednesday</div>

            <div className="scratch-date">20 January 2027</div>

            <Ornament />

            <Clock size={25} strokeWidth={1.2} color="#95633e" />

            <span className="scratch-label">Muhurtham</span>

            <div className="scratch-time">{wedding.time}</div>

            <MapPin size={25} strokeWidth={1.2} color="#95633e" />

            <span className="scratch-label">Venue</span>

            <div className="scratch-venue">{wedding.venue}</div>
          </div>

          <canvas
            ref={canvasRef}
            className={`wedding-details-canvas ${revealed ? 'revealed' : ''}`}
            role="button"
            tabIndex={revealed ? -1 : 0}
            aria-hidden={revealed}
            aria-label={
              'Scratch with your finger or mouse. ' +
              'Press Enter to reveal wedding details.'
            }
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onLostPointerCapture={handlePointerUp}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                finish();
              }
            }}
          />
        </div>
      </div>

      {!revealed && (
        <>
          <p className="scratch-details-instruction">
            Gently scratch the golden surface to discover our wedding details.
          </p>

          <div
            className="scratch-progress-track"
            role="progressbar"
            aria-label="Scratch reveal progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.min(100, Math.round(progress / 0.48))}
          >
            <div
              className="scratch-progress-fill"
              style={{
                width: `${Math.min(100, progress / 0.48)}%`,
              }}
            />
          </div>
        </>
      )}

      {revealed && (
        <div className="scratch-calendar-reveal">
          <CalendarActions />
        </div>
      )}
    </div>
  );
}

/* =========================================
   PREMIUM PHOTO GALLERY
========================================= */

function Gallery() {
  const [selected, setSelected] = useState(null);

  const openerRef = useRef(null);
  const closeRef = useRef(null);
  const touchStartRef = useRef(null);

  const close = useCallback(() => {
    setSelected(null);

    requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  }, []);

  const step = useCallback((direction) => {
    setSelected((current) => {
      if (current === null) return null;

      return (current + direction + photos.length) % photos.length;
    });
  }, []);

  const lightboxOpen = selected !== null;

  useEffect(() => {
    if (!lightboxOpen) return;

    const oldOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        close();
      }

      if (event.key === 'ArrowLeft') {
        step(-1);
      }

      if (event.key === 'ArrowRight') {
        step(1);
      }

      if (event.key === 'Tab') {
        const controls = Array.from(
          document.querySelectorAll('.lightbox button'),
        );

        if (!controls.length) return;

        const first = controls[0];

        const last = controls[controls.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = oldOverflow;

      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxOpen, close, step]);

  return (
    <section id="gallery" className="gallery section-pad">
      <div className="section-heading appear">
        <div className="eyebrow">MEMORIES TO TREASURE</div>

        <Ornament />

        <h2>Our Gallery</h2>

        <p>A little glimpse of our journey together.</p>
      </div>

      <div className="gallery-grid premium-gallery-grid">
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            className={
              `gallery-photo gallery-tile ` + `gallery-tile-${index + 1} appear`
            }
            aria-label={`Enlarge ${photo.alt}`}
            onClick={(event) => {
              openerRef.current = event.currentTarget;
              setSelected(index);
            }}
          >
            <div className="gallery-image-wrap">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
              />

              <span className="gallery-glint" aria-hidden="true" />
            </div>

            <span className="photo-expand">
              <Maximize2 size={18} />
            </span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding photo gallery"
          onClick={close}
        >
          <button
            type="button"
            ref={closeRef}
            className="lightbox-close icon-button"
            aria-label="Close photo"
            onClick={(event) => {
              event.stopPropagation();
              close();
            }}
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="lightbox-prev icon-button"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
          >
            <ChevronLeft size={26} />
          </button>

          <figure
            onClick={(event) => {
              event.stopPropagation();
            }}
            onTouchStart={(event) => {
              touchStartRef.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (touchStartRef.current === null) {
                return;
              }

              const end = event.changedTouches[0].clientX;

              const difference = touchStartRef.current - end;

              if (Math.abs(difference) > 55) {
                step(difference > 0 ? 1 : -1);
              }

              touchStartRef.current = null;
            }}
          >
            <img src={photos[selected].src} alt={photos[selected].alt} />

            <figcaption aria-live="polite">
              {selected + 1} / {photos.length}
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-next icon-button"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </section>
  );
}

/* =========================================
   MAIN WEDDING APPLICATION
========================================= */

function App() {
  const [opened, setOpened] = useState(false);

  const [revealDone, setRevealDone] = useState(false);

  const [menu, setMenu] = useState(false);

  const [detailsRevealed, setDetailsRevealed] = useState(false);

  const [scratchKey, setScratchKey] = useState(0);

  const { sound, start, stop, toggle } = useAmbient();

  const [rsvp, setRsvp] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('anupama-aromal-rsvp'));

      if (saved?.name) {
        return saved;
      }
    } catch {}

    return {
      name: '',
      attend: 'joyfully accepting',
      guests: '1',
      message: '',
    };
  });

  const [submitted, setSubmitted] = useState(false);

  /* Curtain animation and body scroll lock. */

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';

    if (!opened) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const timer = setTimeout(
      () => {
        setRevealDone(true);
      },
      reducedMotion ? 50 : 1800,
    );

    return () => clearTimeout(timer);
  }, [opened]);

  /* Reveal sections as they enter the viewport. */

  useEffect(() => {
    if (!opened || !revealDone) return;

    const elements = document.querySelectorAll('.appear');

    if (!window.IntersectionObserver) {
      elements.forEach((element) => {
        element.classList.add('visible');
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -15px 0px',
      },
    );

    elements.forEach((element) => {
      if (!element.classList.contains('visible')) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [opened, revealDone, detailsRevealed]);

  /* Close the mobile navigation with Escape. */

  useEffect(() => {
    if (!menu) return;

    const closeMenu = (event) => {
      if (event.key === 'Escape') {
        setMenu(false);
      }
    };

    window.addEventListener('keydown', closeMenu);

    return () => {
      window.removeEventListener('keydown', closeMenu);
    };
  }, [menu]);

  /* Music begins directly from the curtain touch. */

  const open = () => {
    if (opened) return;

    start();

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });

    setOpened(true);
  };

  const revealDetails = useCallback(() => {
    setDetailsRevealed(true);
  }, []);

  /* Replay the entire invitation. */

  const replay = () => {
    stop();

    setMenu(false);
    setDetailsRevealed(false);
    setScratchKey((value) => value + 1);

    document.querySelectorAll('.appear.visible').forEach((element) => {
      element.classList.remove('visible');
    });

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });

    setRevealDone(false);
    setOpened(false);
  };

  /* Local RSVP storage. */

  const submit = (event) => {
    event.preventDefault();

    if (!rsvp.name.trim()) return;

    try {
      localStorage.setItem('anupama-aromal-rsvp', JSON.stringify(rsvp));
    } catch {}

    setSubmitted(true);
  };

  return (
    <>
      <style>{premiumStyles}</style>

      {/* =====================================
          MAIN INVITATION
      ===================================== */}

      <div
        className={`invitation-shell ${opened ? 'is-open' : ''}`}
        inert={!opened}
      >
        <ScrollEffects opened={opened} detailsRevealed={detailsRevealed} />

        {/* NAVIGATION */}

        <header className="nav">
          <a
            href="#home"
            className="nav-brand"
            aria-label="Invitation home"
            onClick={() => setMenu(false)}
          >
            <span>A</span>
            <i>&</i>
            <span>A</span>
          </a>

          <nav
            id="wedding-navigation"
            className={menu ? 'nav-links active' : 'nav-links'}
          >
            <a href="#home" onClick={() => setMenu(false)}>
              Invitation
            </a>

            <a href="#celebration" onClick={() => setMenu(false)}>
              Celebration
            </a>

            <a href="#gallery" onClick={() => setMenu(false)}>
              Gallery
            </a>

            <a href="#rsvp" onClick={() => setMenu(false)}>
              RSVP
            </a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-button replay"
              onClick={replay}
              aria-label="Replay curtain reveal"
              title="Replay invitation"
            >
              <RotateCcw size={18} />
            </button>

            <button
              type="button"
              className={`icon-button ${sound ? 'music-playing' : ''}`}
              onClick={toggle}
              aria-pressed={sound}
              aria-label={sound ? 'Pause music' : 'Play music'}
              title={sound ? 'Pause music' : 'Play music'}
            >
              {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>

            <button
              type="button"
              className="mobile-menu icon-button"
              aria-label="Toggle navigation menu"
              aria-expanded={menu}
              aria-controls="wedding-navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>

        <main>
          {/* =====================================
              HERO SECTION
          ===================================== */}

          <section id="home" className="hero premium-hero">
            <div className="hero-ambient" aria-hidden="true" />

            <div className="hero-overlay" aria-hidden="true" />

            <Particles />

            <div className="premium-hero-layout">
              <div className="hero-copy">
                <div className="eyebrow">TOGETHER WITH OUR FAMILIES</div>

                <Ornament />

                <h1>
                  <span>{wedding.bride}</span>
                  <em>&</em>
                  <span>{wedding.groom}</span>
                </h1>

                <p className="hero-intro">
                  We cordially invite you to share our joy and be a part of our
                  new beginning.
                </p>

                <a className="gold-button" href="#celebration">
                  Discover our wedding details
                  <ArrowDown size={15} />
                </a>
              </div>

              {/* HERO PORTRAIT */}

              <div className="hero-portrait-shell">
                <div className="portrait-aura" aria-hidden="true" />

                <div className="portrait-outline" aria-hidden="true" />

                <div className="hero-portrait">
                  <img
                    src={images.hero}
                    alt="Watercolour portrait of Anupama and Aromal"
                    fetchPriority="high"
                  />

                  <div className="portrait-shade" aria-hidden="true" />
                </div>

                <div className="portrait-jewel" aria-hidden="true">
                  ✦
                </div>

                <div className="floating-sparkle one" aria-hidden="true">
                  ✧
                </div>

                <div className="floating-sparkle two" aria-hidden="true">
                  ✦
                </div>

                <div className="portrait-crest">
                  <Monogram />
                </div>
              </div>
            </div>

            <div className="hero-frame" aria-hidden="true" />

            <a className="scroll-hint" href="#welcome">
              <span>SCROLL TO EXPLORE</span>
              <i />
            </a>
          </section>

          {/* =====================================
              OUR STORY SECTION
          ===================================== */}

          <section id="welcome" className="story section-pad premium-story">
            <div className="story-art appear">
              <div className="story-art-frame">
                <img
                  src={images.story}
                  alt="Anupama and Aromal sharing a beautiful moment"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="story-art-corner top-left" aria-hidden="true">
                ✦
              </div>

              <div className="story-art-corner bottom-right" aria-hidden="true">
                ✦
              </div>
            </div>

            <div className="story-copy appear">
              <div className="eyebrow">WITH LOVE & JOY</div>

              <Ornament />

              <h2>
                Our forever
                <br />
                <em>begins here.</em>
              </h2>

              <p>
                Every beautiful story has a beginning. As we step into our next
                chapter, we would be honoured to have you by our side.
              </p>

              <p>Your presence will make our celebration more special.</p>

              <Monogram className="small-mono" />
            </div>
          </section>

          {/* =====================================
              SCRATCH TO REVEAL
          ===================================== */}

          <section
            id="celebration"
            className={'celebration scratch-celebration section-pad'}
          >
            <div className="section-heading appear">
              <div className="eyebrow">OUR SPECIAL DAY</div>

              <Ornament />

              <h2>The Celebration</h2>

              <p>A special day, a beautiful beginning.</p>
            </div>

            <WeddingScratchCard
              key={scratchKey}
              revealed={detailsRevealed}
              onReveal={revealDetails}
            />
          </section>

          {/* COUNTDOWN ONLY AFTER SCRATCH REVEAL */}

          {detailsRevealed && (
            <section className="count-section section-pad">
              <Particles />

              <div className="appear">
                <div className="eyebrow">THE DAY WE SAY I DO</div>

                <h2>
                  Counting down to <em>forever.</em>
                </h2>

                <Ornament />

                <Countdown />

                <button
                  type="button"
                  className="outline-button"
                  onClick={downloadCalendar}
                >
                  <CalendarDays size={18} />
                  Add to calendar
                </button>
              </div>
            </section>
          )}

          {/* =====================================
              GALLERY
          ===================================== */}

          <Gallery />

          {/* =====================================
              RSVP SECTION
          ===================================== */}

          <section id="rsvp" className="rsvp section-pad">
            <div className="rsvp-left appear">
              <div className="eyebrow">KINDLY RESPOND</div>

              <Ornament />

              <h2>
                Will you
                <br />
                <em>join us?</em>
              </h2>

              <p>Our day would not be complete without you.</p>

              <Monogram className="small-mono" />
            </div>

            <div className="rsvp-panel appear">
              {submitted ? (
                <div className="thanks">
                  <div className="check-mark">
                    <Check size={32} />
                  </div>

                  <h3>Thank you, {rsvp.name}!</h3>

                  <p>Your response has been saved on this device.</p>

                  <button
                    type="button"
                    className="outline-button"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit response
                  </button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <label>
                    YOUR NAME
                    <input
                      required
                      autoComplete="name"
                      placeholder="Full name"
                      value={rsvp.name}
                      onChange={(event) => {
                        setRsvp({
                          ...rsvp,
                          name: event.target.value,
                        });
                      }}
                    />
                  </label>

                  {rsvp.attend === 'joyfully accepting' && (
                    <label>
                      NUMBER OF GUESTS
                      <select
                        value={rsvp.guests}
                        onChange={(event) => {
                          setRsvp({
                            ...rsvp,
                            guests: event.target.value,
                          });
                        }}
                      >
                        {[1, 2, 3, 4, 5].map((number) => (
                          <option key={number} value={String(number)}>
                            {number}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  <label>
                    YOUR MESSAGE (OPTIONAL)
                    <textarea
                      rows="3"
                      placeholder="A little note for the couple…"
                      value={rsvp.message}
                      onChange={(event) => {
                        setRsvp({
                          ...rsvp,
                          message: event.target.value,
                        });
                      }}
                    />
                  </label>

                  <button type="submit" className="gold-button full-button">
                    Save RSVP
                  </button>

                  <p className="demo-note">
                    Responses are saved on this device, not sent to the couple.
                  </p>
                </form>
              )}
            </div>
          </section>
        </main>

        {/* =====================================
            FOOTER
        ===================================== */}

        <footer>
          <Monogram />

          <p>
            With love, {wedding.bride} & {wedding.groom}
          </p>

          {detailsRevealed && (
            <div className="footer-date">{wedding.shortDate}</div>
          )}

          <button type="button" className="quiet-button" onClick={replay}>
            <RotateCcw size={15} />
            Replay our invitation
          </button>
        </footer>
      </div>

      {/* =====================================
          CURTAIN ONLY — NO TEXT OR BUTTONS
      ===================================== */}

      {!revealDone && (
        <div
          className={`entrance ${opened ? 'opening' : ''}`}
          style={{
            '--curtain-image': `url("${images.curtain}")`,
          }}
          role="button"
          aria-label="Touch anywhere to open the wedding invitation"
          tabIndex={opened ? -1 : 0}
          inert={opened}
          onClick={open}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              open();
            }
          }}
        >
          <div className="curtain-panel curtain-left" />

          <div className="curtain-panel curtain-right" />

          <div className="entrance-light" />
          <span className="curtain-tap-text">Tap to Reveal</span>
        </div>
      )}
    </>
  );
}

/* =========================================
   RENDER APPLICATION
========================================= */

createRoot(document.getElementById('root')).render(<App />);
