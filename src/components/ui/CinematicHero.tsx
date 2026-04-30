import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }
  .cinematic-hero-root {
    --cinematic-blue: #3013B8;
    --cinematic-violet: #8773A5;
    position: relative;
    min-height: calc(100svh - 84px);
    overflow: hidden;
    isolation: isolate;
    background:
      radial-gradient(circle at 50% 14%, rgba(48, 19, 184, 0.36), transparent 28%),
      radial-gradient(circle at 24% 26%, rgba(135, 115, 165, 0.18), transparent 24%),
      radial-gradient(circle at 78% 30%, rgba(48, 19, 184, 0.18), transparent 24%),
      linear-gradient(180deg, rgba(8, 8, 12, 0.96) 0%, rgba(5, 5, 8, 0.98) 58%, rgba(3, 3, 4, 1) 100%);
  }
  .cinematic-hero-root::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 9rem;
    pointer-events: none;
    z-index: 2;
    background: linear-gradient(180deg, rgba(3, 3, 4, 0) 0%, rgba(3, 3, 4, 0.78) 72%, rgba(3, 3, 4, 0.96) 100%);
  }
  .cinematic-inner {
    position: relative;
    z-index: 3;
    width: min(calc(100% - 2rem), 1240px);
    margin: 0 auto;
    padding: 4rem 0 4.5rem;
  }
  .cinematic-hero-root::before {
    content: "";
    position: absolute;
    pointer-events: none;
    z-index: 1;
    filter: blur(70px);
    opacity: 0.95;
  }
  .cinematic-hero-root::before {
    top: 4%;
    left: -8%;
    width: 32rem;
    height: 32rem;
    border-radius: 45% 55% 57% 43% / 41% 47% 53% 59%;
    background:
      radial-gradient(circle at 34% 38%, rgba(48, 19, 184, 0.45), transparent 20%),
      radial-gradient(circle at 60% 52%, rgba(135, 115, 165, 0.24), transparent 30%);
  }
  .cinematic-hero-root > .cinematic-bottom-orb {
    position: absolute;
    right: -8%;
    bottom: -6%;
    width: 28rem;
    height: 28rem;
    border-radius: 61% 39% 42% 58% / 46% 56% 44% 54%;
    z-index: 1;
    pointer-events: none;
    filter: blur(70px);
    opacity: 0.95;
    background:
      radial-gradient(circle at 44% 38%, rgba(135, 115, 165, 0.26), transparent 22%),
      radial-gradient(circle at 62% 58%, rgba(48, 19, 184, 0.3), transparent 32%);
  }
  .film-grain {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 4;
    opacity: 0.05;
    mix-blend-mode: overlay;
    background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }
  .bg-grid-theme {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: 0.38;
    background-size: 56px 56px;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
    mask-image: radial-gradient(ellipse at center, black 0%, transparent 72%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 72%);
  }
  .cinematic-orb {
    position: absolute;
    border-radius: 999px;
    pointer-events: none;
    z-index: 1;
    filter: blur(54px);
  }
  .cinematic-orb-left {
    top: 18%;
    left: 12%;
    width: 16rem;
    height: 16rem;
    background: rgba(48, 19, 184, 0.34);
  }
  .cinematic-orb-right {
    top: 34%;
    right: 10%;
    width: 14rem;
    height: 14rem;
    background: rgba(135, 115, 165, 0.24);
  }
  .cinematic-title-block {
    text-align: center;
    max-width: 980px;
    margin: 0 auto 2rem;
  }
  .text-3d-matte {
    color: #ffffff;
    text-shadow: 0 10px 30px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(255, 255, 255, 0.06);
  }
  .text-silver-matte {
    background: linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    transform: translateZ(0);
    filter: drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.45)) drop-shadow(0px 2px 4px rgba(255, 255, 255, 0.08));
  }
  .cinematic-title-line {
    display: block;
    text-align: center;
    white-space: nowrap;
  }
  .cinematic-title {
    margin: 0;
    font-size: clamp(2.9rem, 6vw, 5.8rem);
    line-height: 0.96;
    letter-spacing: -0.055em;
    font-weight: 800;
  }
  .cinematic-highlight {
    color: #d9d3ff;
  }
  .cinematic-subtitle {
    margin: 1.15rem auto 0;
    max-width: 44ch;
    color: rgba(255, 255, 255, 0.72);
    font-size: clamp(1.02rem, 1.8vw, 1.2rem);
    line-height: 1.7;
  }
  .premium-depth-card {
    background: linear-gradient(145deg, #162C6D 0%, #0A101D 100%);
    box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.9), 0 20px 40px -20px rgba(0, 0, 0, 0.8), inset 0 1px 2px rgba(255, 255, 255, 0.2), inset 0 -2px 4px rgba(0, 0, 0, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.04);
    position: relative;
  }
  .cinematic-card {
    position: relative;
    overflow: hidden;
    width: min(100%, 1160px);
    min-height: 660px;
    margin: 0 auto;
    padding: 2rem 2rem 1.5rem;
    border-radius: 40px;
  }
  .card-sheen {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: 50;
    background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06) 0%, transparent 40%);
    mix-blend-mode: screen;
    transition: opacity 0.3s ease;
  }
  .cinematic-card-content {
    position: relative;
    z-index: 5;
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(300px, 1fr) minmax(0, 0.65fr);
    gap: 1.5rem;
    align-items: center;
    min-height: 100%;
  }
  .text-card-silver-matte {
    background: linear-gradient(180deg, #FFFFFF 0%, #A1A1AA 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    transform: translateZ(0);
    filter: drop-shadow(0px 12px 24px rgba(0,0,0,0.8)) drop-shadow(0px 4px 8px rgba(0,0,0,0.6));
  }
  .cinematic-copy { max-width: 330px; }
  .cinematic-copy {
    padding-top: 1.2rem;
  }
  .cinematic-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    padding: 0.5rem 0.85rem;
    border-radius: 999px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.82);
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .cinematic-copy h2 {
    margin: 0 0 1rem;
    font-size: clamp(2rem, 3vw, 3rem);
    line-height: 1.02;
    letter-spacing: -0.04em;
  }
  .cinematic-copy p {
    margin: 0;
    color: rgba(221, 229, 255, 0.72);
    line-height: 1.7;
  }
  .cinematic-copy-actions {
    display: flex;
    flex-wrap: nowrap;
    gap: 0.9rem;
    margin-top: 1.4rem;
  }
  .cinematic-copy-actions .btn-modern-light,
  .cinematic-copy-actions .btn-modern-dark {
    white-space: nowrap;
  }
  .cinematic-brand {
    position: relative;
    z-index: 12;
    justify-self: end;
    text-align: right;
  }
  .cinematic-brand-mark {
    display: block;
    font-size: clamp(3.4rem, 6vw, 6rem);
    line-height: 0.9;
    font-weight: 900;
    letter-spacing: -0.09em;
  }
  .cinematic-brand-small {
    display: block;
    margin-top: 0.9rem;
    color: rgba(255,255,255,0.58);
    font-size: 0.92rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .cinematic-device-col {
    position: relative;
    min-height: 600px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cinematic-laptop {
    position: absolute;
    width: 520px;
    max-width: 100%;
    transform: perspective(1600px) rotateX(12deg) rotateY(-8deg);
    z-index: 1;
  }
  .cinematic-laptop-screen {
    padding: 1rem;
    border-radius: 26px;
    background: linear-gradient(180deg, #101828 0%, #04070f 100%);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255,255,255,0.08);
  }
  .cinematic-laptop-ui {
    min-height: 292px;
    border-radius: 18px;
    overflow: hidden;
    background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01)), #060913;
  }
  .cinematic-laptop-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.95rem 1rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    background: rgba(255,255,255,0.03);
  }
  .cinematic-toolbar-dots {
    display: flex;
    gap: 0.35rem;
  }
  .cinematic-toolbar-dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255,255,255,0.22);
  }
  .cinematic-toolbar-title {
    width: 120px;
    height: 10px;
    border-radius: 999px;
    background: linear-gradient(90deg, rgba(48,19,184,0.7), rgba(135,115,165,0.45));
  }
  .cinematic-laptop-body {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 1rem;
    padding: 1rem;
  }
  .cinematic-laptop-copy,
  .cinematic-laptop-side {
    padding: 1rem;
    border-radius: 18px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.04);
  }
  .cinematic-line-lg,
  .cinematic-line-md,
  .cinematic-line-sm,
  .cinematic-bar {
    display: block;
    border-radius: 999px;
    background: rgba(255,255,255,0.1);
  }
  .cinematic-line-lg { height: 18px; width: 88%; margin-bottom: 0.7rem; }
  .cinematic-line-md { height: 10px; width: 100%; margin-bottom: 0.55rem; }
  .cinematic-line-sm { height: 10px; width: 70%; }
  .cinematic-cta-pill {
    width: 148px;
    height: 42px;
    margin-top: 1.4rem;
    border-radius: 14px;
    background: linear-gradient(145deg, rgba(48,19,184,1), rgba(135,115,165,0.76));
    box-shadow: 0 16px 30px rgba(48, 19, 184, 0.28);
  }
  .cinematic-side-chart {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: end;
    gap: 0.65rem;
    min-height: 148px;
  }
  .cinematic-bar {
    background: linear-gradient(180deg, rgba(135,115,165,0.9), rgba(48,19,184,0.8));
    border-radius: 14px 14px 8px 8px;
  }
  .cinematic-bar:nth-child(1) { height: 58px; }
  .cinematic-bar:nth-child(2) { height: 96px; }
  .cinematic-bar:nth-child(3) { height: 126px; }
  .cinematic-bar:nth-child(4) { height: 82px; }
  .cinematic-mini-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
    margin-top: 1rem;
  }
  .cinematic-mini-grid div {
    min-height: 70px;
    border-radius: 16px;
    background: linear-gradient(145deg, rgba(48,19,184,0.24), rgba(255,255,255,0.02)), rgba(255,255,255,0.03);
  }
  .cinematic-laptop-base {
    width: 94%;
    height: 18px;
    margin: -1px auto 0;
    border-radius: 0 0 24px 24px;
    background: linear-gradient(180deg, rgba(198,202,214,0.9), rgba(104,107,122,0.66));
  }
  .iphone-bezel {
    position: relative;
    z-index: 3;
    width: 280px;
    height: 580px;
    border-radius: 3rem;
    background-color: #111;
    box-shadow: inset 0 0 0 2px #52525B, inset 0 0 0 7px #000, 0 40px 80px -15px rgba(0,0,0,0.9), 0 15px 25px -5px rgba(0,0,0,0.7);
    transform-style: preserve-3d;
  }
  .hardware-btn {
    position: absolute;
    background: linear-gradient(90deg, #404040 0%, #171717 100%);
    box-shadow: -2px 0 5px rgba(0,0,0,0.8), inset -1px 0 1px rgba(255,255,255,0.15), inset 1px 0 2px rgba(0,0,0,0.8);
    border-left: 1px solid rgba(255,255,255,0.05);
    z-index: 0;
  }
  .hardware-btn-left-1 { top: 120px; left: -3px; width: 3px; height: 25px; border-radius: 6px 0 0 6px; }
  .hardware-btn-left-2 { top: 160px; left: -3px; width: 3px; height: 45px; border-radius: 6px 0 0 6px; }
  .hardware-btn-left-3 { top: 220px; left: -3px; width: 3px; height: 45px; border-radius: 6px 0 0 6px; }
  .hardware-btn-right-1 { top: 170px; right: -3px; width: 3px; height: 70px; border-radius: 0 6px 6px 0; transform: scaleX(-1); }
  .cinematic-phone-screen {
    position: absolute;
    inset: 7px;
    overflow: hidden;
    border-radius: 2.5rem;
    background: #050914;
    box-shadow: inset 0 0 15px rgba(0,0,0,1);
    color: #fff;
    z-index: 10;
  }
  .screen-glare {
    position: absolute;
    inset: 0;
    z-index: 40;
    pointer-events: none;
    background: linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%);
  }
  .cinematic-phone-notch {
    position: absolute;
    top: 5px;
    left: 50%;
    width: 100px;
    height: 28px;
    transform: translateX(-50%);
    border-radius: 999px;
    background: #000;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: end;
    padding-right: 0.85rem;
    box-shadow: inset 0 -1px 2px rgba(255,255,255,0.1);
  }
  .cinematic-phone-notch::after {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 8px rgba(34,197,94,0.8);
    animation: cinematicPulse 2.2s ease-in-out infinite;
  }
  .cinematic-phone-ui {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 3rem 1.25rem 2rem;
  }
  .cinematic-phone-topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  .cinematic-phone-meta {
    display: flex;
    flex-direction: column;
  }
  .cinematic-phone-meta small {
    color: rgba(191, 213, 255, 0.55);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    font-size: 0.62rem;
    font-weight: 800;
    margin-bottom: 0.25rem;
  }
  .cinematic-phone-meta strong {
    font-size: 1.15rem;
    color: #fff;
    letter-spacing: -0.03em;
  }
  .cinematic-avatar {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(255,255,255,0.06);
    color: rgba(255,255,255,0.9);
    border: 1px solid rgba(255,255,255,0.08);
    font-weight: 800;
    font-size: 0.85rem;
  }
  .widget-depth {
    background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
    box-shadow: 0 10px 20px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.05), inset 0 -1px 1px rgba(0,0,0,0.5);
    border: 1px solid rgba(255,255,255,0.03);
  }
  .cinematic-phone-ring {
    position: relative;
    width: 176px;
    height: 176px;
    margin: 0 auto 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    filter: drop-shadow(0 15px 25px rgba(0,0,0,0.8));
  }
  .progress-ring {
    transform: rotate(-90deg);
    transform-origin: center;
    stroke-dasharray: 402;
    stroke-dashoffset: 402;
    stroke-linecap: round;
  }
  .cinematic-counter {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: absolute;
    z-index: 10;
  }
  .counter-val {
    color: #fff;
    font-size: 2.5rem;
    font-weight: 800;
    letter-spacing: -0.08em;
  }
  .cinematic-counter-label {
    color: rgba(191, 213, 255, 0.55);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.52rem;
    font-weight: 800;
    margin-top: 0.25rem;
  }
  .cinematic-widget-stack {
    display: grid;
    gap: 0.75rem;
  }
  .cinematic-widget {
    display: flex;
    align-items: center;
    padding: 0.9rem;
    border-radius: 18px;
  }
  .cinematic-widget-icon {
    width: 2.5rem;
    height: 2.5rem;
    margin-right: 0.75rem;
    border-radius: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 0 1px 1px rgba(255,255,255,0.08);
  }
  .cinematic-widget-icon svg {
    width: 1rem;
    height: 1rem;
  }
  .cinematic-widget-icon.blue {
    background: linear-gradient(to bottom right, rgba(59,130,246,0.2), rgba(37,99,235,0.06));
    border: 1px solid rgba(96,165,250,0.18);
    color: #60a5fa;
  }
  .cinematic-widget-icon.green {
    background: linear-gradient(to bottom right, rgba(16,185,129,0.2), rgba(5,150,105,0.06));
    border: 1px solid rgba(52,211,153,0.18);
    color: #34d399;
  }
  .cinematic-widget-lines {
    flex: 1;
  }
  .cinematic-widget-lines span {
    display: block;
    border-radius: 999px;
    background: rgba(255,255,255,0.1);
  }
  .cinematic-widget-lines span:first-child {
    width: 5rem;
    height: 0.5rem;
    margin-bottom: 0.55rem;
  }
  .cinematic-widget-lines span:last-child {
    width: 7rem;
    height: 0.38rem;
    background: rgba(82, 98, 129, 0.8);
  }
  .cinematic-homebar {
    position: absolute;
    bottom: 0.5rem;
    left: 50%;
    width: 120px;
    height: 4px;
    transform: translateX(-50%);
    border-radius: 999px;
    background: rgba(255,255,255,0.2);
  }
  .floating-ui-badge {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.9rem 1rem;
    border-radius: 18px;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 100%);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -1px 1px rgba(0,0,0,0.5);
    z-index: 30;
  }
  .cinematic-badge-left { top: 18%; left: 2%; }
  .cinematic-badge-right { bottom: 14%; right: 0%; }
  .cinematic-badge-icon {
    width: 2.8rem;
    height: 2.8rem;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(145deg, rgba(48,19,184,0.25), rgba(135,115,165,0.16));
    border: 1px solid rgba(255,255,255,0.1);
    color: #fff;
    font-size: 1rem;
  }
  .cinematic-badge-icon svg {
    width: 1.1rem;
    height: 1.1rem;
  }
  .cinematic-badge-left .cinematic-badge-icon svg {
    width: 1.4rem;
    height: 1.4rem;
  }
  .cinematic-badge-left .cinematic-badge-icon,
  .cinematic-badge-icon.large-star {
    font-size: 1.45rem;
  }
  .cinematic-badge-right .cinematic-badge-icon {
    font-size: 0;
    color: transparent;
  }
  .cinematic-badge-right .cinematic-badge-icon::before {
    content: "";
    width: 1.35rem;
    height: 1.35rem;
    display: block;
    background-position: center;
    background-repeat: no-repeat;
    background-size: contain;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23ffffff' stroke-width='1.8' viewBox='0 0 24 24'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M8 3v3'/%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M16 3v3'/%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M4 8h16'/%3E%3Crect width='16' height='14' x='4' y='5' rx='2'/%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M8 12h3'/%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M8 16h6'/%3E%3C/svg%3E");
  }
  .cinematic-badge-copy strong,
  .cinematic-badge-copy span {
    display: block;
  }
  .cinematic-badge-copy strong {
    color: #fff;
    font-size: 1rem;
    line-height: 1.1;
  }
  .cinematic-badge-copy span {
    margin-top: 0.2rem;
    color: rgba(191, 213, 255, 0.6);
    font-size: 0.78rem;
  }
  .cinematic-cta-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.1rem;
    margin-top: 1.6rem;
    text-align: center;
  }
  .btn-modern-light {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 54px;
    padding: 0.95rem 1.5rem;
    border-radius: 14px;
    font-size: 0.95rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .btn-modern-light {
    background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
    color: #0F172A;
    box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.1), 0 12px 24px -4px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .btn-modern-light:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 6px 12px -2px rgba(0,0,0,0.15), 0 20px 32px -6px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .cinematic-offers {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.25rem;
    margin-bottom: 1.4rem;
  }
  .cinematic-offers-intro {
    text-align: center;
    margin: 1.4rem 0 1.8rem;
    background: transparent;
  }
  .cinematic-offers-section {
    margin: 2.8rem 0 3rem;
    background: transparent;
    box-shadow: none;
    border: 0;
  }
  .cinematic-offers-intro h2 {
    margin: 0 0 0.45rem;
    color: #ffffff;
    font-size: clamp(2rem, 3vw, 3rem);
    line-height: 0.96;
    letter-spacing: -0.055em;
    font-weight: 800;
  }
  .cinematic-offers-intro p {
    margin: 0;
    color: rgba(255,255,255,0.68);
    font-size: 0.98rem;
    line-height: 1.6;
  }
  .cinematic-offer {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 190px;
    padding: 1rem 1.2rem;
    border-radius: 22px;
    background-image:
      linear-gradient(135deg, rgba(48, 19, 184, 0.48) 0%, rgba(22, 44, 109, 0.4) 38%, rgba(10, 16, 29, 0.92) 100%),
      linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow:
      0 18px 36px rgba(0,0,0,0.2),
      inset 0 1px 1px rgba(255,255,255,0.05),
      inset 0 -1px 1px rgba(0,0,0,0.18);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    color: #ffffff;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .cinematic-offer-button {
    appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
    font: inherit;
    border: 1px solid rgba(255,255,255,0.08);
    background-color: transparent;
    background-image:
      linear-gradient(135deg, rgba(48, 19, 184, 0.48) 0%, rgba(22, 44, 109, 0.4) 38%, rgba(10, 16, 29, 0.92) 100%),
      linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%);
    box-shadow:
      0 18px 36px rgba(0,0,0,0.2),
      inset 0 1px 1px rgba(255,255,255,0.05),
      inset 0 -1px 1px rgba(0,0,0,0.18);
  }
  .cinematic-offer-button:hover {
    transform: translateY(-2px);
  }
  .cinematic-offer-button.is-active {
    background-image:
      linear-gradient(135deg, rgba(48, 19, 184, 0.48) 0%, rgba(22, 44, 109, 0.4) 38%, rgba(10, 16, 29, 0.92) 100%),
      linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%);
    border-color: #8773A5;
    box-shadow:
      0 22px 40px rgba(0,0,0,0.24),
      0 0 0 1px rgba(135, 115, 165, 0.28),
      inset 0 1px 1px rgba(255,255,255,0.06),
      inset 0 -1px 1px rgba(0,0,0,0.18);
  }
  .cinematic-offer-detail {
    max-width: 1080px;
    margin: 0.8rem auto 1.4rem;
    padding: 1.75rem 1.9rem;
    position: relative;
    border-radius: 24px;
    background:
      linear-gradient(135deg, rgba(48, 19, 184, 0.42) 0%, rgba(22, 44, 109, 0.34) 38%, rgba(10, 16, 29, 0.92) 100%),
      linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow:
      0 18px 36px rgba(0,0,0,0.2),
      inset 0 1px 1px rgba(255,255,255,0.05),
      inset 0 -1px 1px rgba(0,0,0,0.18);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    text-align: left;
  }
  .cinematic-offer-detail-media {
    position: absolute;
    right: -42rem;
    bottom: -13rem;
    pointer-events: none;
  }
  .cinematic-offer-detail-media img {
    width: min(100%, 780px);
    height: auto;
    object-fit: contain;
  }
  .cinematic-offer-detail-media-referencement {
    position: absolute;
    right: 1.4rem;
    bottom: 1rem;
    display: block;
    width: auto;
    margin-top: 0;
  }
  .cinematic-offer-detail-media-crm {
    right: -7.5rem;
    bottom: -3rem;
  }
  .cinematic-offer-detail-media-formation {
    right: -19rem;
    bottom: -12rem;
  }
  .cinematic-offer-detail-media-referencement img {
    width: 207px;
  }
  .cinematic-offer-detail-media-referencement img[src="/assets/img/CRM et IA.webp"] {
    width: 621px;
  }
  .cinematic-offer-detail-media-referencement img[src="/assets/img/digitalisation.webp"] {
    width: 621px;
  }
  .cinematic-offer-detail-media-referencement img[src="/assets/img/formation.webp"] {
    width: 900px;
  }
  .cinematic-offer-detail h3 {
    margin: 0 0 0.8rem;
    color: #ffffff;
    font-size: clamp(1.55rem, 2.2vw, 2rem);
    line-height: 1.02;
    letter-spacing: -0.04em;
    font-weight: 800;
  }
  .cinematic-offer-detail p {
    margin: 0;
    color: rgba(221, 229, 255, 0.74);
    font-size: 1.04rem;
    line-height: 1.8;
  }
  .cinematic-offer-points {
    display: grid;
    gap: 0.8rem;
    margin-top: 1.35rem;
    margin-left: 1.25rem;
    max-width: calc(100% - 280px);
  }
  .cinematic-offer-point {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    position: relative;
    padding-left: 1rem;
    color: #ffffff;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .cinematic-offer-point::before {
    content: none;
  }
  .cinematic-offer-point::after {
    content: "";
    width: 0.64rem;
    height: 0.64rem;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    border-radius: 999px;
    background: #dcd7ff;
    flex-shrink: 0;
  }
  .cinematic-offer-link {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    margin-top: 1.45rem;
    margin-left: 1.25rem;
    min-height: 46px;
    padding: 0.8rem 1.2rem;
    border-radius: 14px;
    color: #0F172A;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    text-decoration: none;
    background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
    box-shadow:
      0 0 0 1px rgba(0,0,0,0.05),
      0 2px 4px rgba(0,0,0,0.1),
      0 12px 24px -4px rgba(0,0,0,0.3),
      inset 0 1px 1px rgba(255,255,255,1),
      inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .cinematic-offer-link svg {
    width: 1rem;
    height: 1rem;
  }
  .cinematic-offer-link:hover {
    transform: translateY(-2px);
    box-shadow:
      0 0 0 1px rgba(0,0,0,0.05),
      0 6px 12px -2px rgba(0,0,0,0.15),
      0 20px 32px -6px rgba(0,0,0,0.4),
      inset 0 1px 1px rgba(255,255,255,1),
      inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .cinematic-services {
    max-width: 900px;
    margin: 0 auto;
    color: rgba(255,255,255,0.68);
    font-size: 0.95rem;
    letter-spacing: 0.02em;
    text-align: center;
  }
  @keyframes cinematicPulse {
    0%, 100% { opacity: 0.9; transform: scale(1); }
    50% { opacity: 0.55; transform: scale(0.92); }
  }
  @media (max-width: 1100px) {
    .cinematic-card {
      min-height: 0;
      padding: 1.5rem;
    }
    .cinematic-card-content {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    .cinematic-brand {
      justify-self: center;
      text-align: center;
      order: 1;
    }
    .cinematic-device-col {
      order: 2;
      min-height: 560px;
    }
    .cinematic-copy {
      order: 3;
      max-width: 640px;
      text-align: center;
      margin: 0 auto;
    }
    .cinematic-copy-actions {
      justify-content: center;
    }
  }

  @media (max-width: 640px) {
    .cinematic-copy-actions {
      flex-wrap: wrap;
    }
  }
  @media (max-width: 768px) {
    .cinematic-inner {
      padding: 2.5rem 0 3.25rem;
    }
    .cinematic-title-line {
      white-space: normal;
    }
    .cinematic-card {
      border-radius: 28px;
    }
    .cinematic-device-col {
      min-height: 500px;
    }
    .cinematic-laptop {
      width: 420px;
      transform: perspective(1600px) rotateX(10deg) rotateY(-4deg);
    }
    .iphone-bezel {
      width: 238px;
      height: 490px;
    }
    .cinematic-phone-ui {
      padding: 2.75rem 1rem 1.8rem;
    }
    .cinematic-phone-ring {
      width: 150px;
      height: 150px;
      margin-bottom: 1.5rem;
    }
    .floating-ui-badge {
      position: static;
      width: min(100%, 320px);
      margin: 0 auto 0.8rem;
    }
    .cinematic-offers {
      width: 100%;
    }
    .cinematic-offer,
    .btn-modern-light {
      width: 100%;
      max-width: 320px;
    }
    .cinematic-offer-detail {
      padding: 1.35rem;
    }
    .cinematic-offer-detail-media {
      position: static;
      margin-top: 1rem;
      display: flex;
      justify-content: center;
    }
    .cinematic-offer-detail-media img {
      width: min(100%, 220px);
    }
    .cinematic-offer-points {
      gap: 0.65rem;
      max-width: 100%;
    }
    .cinematic-offer-point {
      width: 100%;
    }
  }
`;

type CinematicHeroProps = {
  className?: string;
};

type OfferId =
  | "site-web"
  | "referencement"
  | "digitalisation"
  | "crm-ia"
  | "formation";

type OfferConfig = {
  id: OfferId;
  label: string;
  title: string;
  description: ReactNode;
  href: string;
};

const SERVICES_LINE = "Creation de site Web - SEO ・GEO・LLMo・ SEA・SM・data・CRM";

const OFFER_POINTS = [
  "Approche professionnelle",
  "Resultats mesurables",
  "Support dedie"
] as const;

const OFFERS: OfferConfig[] = [
  {
    id: "site-web",
    label: "Site web",
    title: "Creation de site web sur mesure",
    description:
      "Sites vitrines, e-commerce et plateformes metier concus pour convertir, charger vite et evoluer durablement.",
    href: "/services"
  },
  {
    id: "referencement",
    label: "Referencement",
    title: "Referencement naturel et payant (Google + IA)",
    description:
      "Strategie SEO, SEA et GEO pour etre visible sur Google et retenu dans les reponses des IA generatives.",
    href: "/referencement"
  },
  {
    id: "digitalisation",
    label: "Digitalisation",
    title: "Digitalisation d'entreprise",
    description: (
      <>
        Optimisation du parcours client, des points de vente digitaux et des processus internes
        <br />
        pour gagner en efficacite.
      </>
    ),
    href: "/services"
  },
  {
    id: "crm-ia",
    label: "CRM & IA",
    title: "Automatisations IA sur mesure",
    description: (
      <>
        Automatisations personnalisees pour leads, contenus, reporting et taches repetitives
        <br />
        a forte valeur business.
      </>
    ),
    href: "/contact"
  },
  {
    id: "formation",
    label: "Formation",
    title: "Formation IA et referencement",
    description: (
      <>
        Formation actionnable sur l'ecosysteme IA, les fondamentaux SEO/GEO et la mise en oeuvre
        <br />
        dans votre equipe.
      </>
    ),
    href: "/contact"
  }
];

function ArrowIcon() {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.75l2.87 5.82 6.43.94-4.65 4.53 1.1 6.4L12 17.42 6.25 20.44l1.1-6.4L2.7 9.51l6.43-.94L12 2.75z" />
    </svg>
  );
}

function OfferDetail({ offer }: { offer: OfferConfig }) {
  return (
    <div className="cinematic-offer-detail">
      <h3>{offer.title}</h3>
      <p>{offer.description}</p>

      {offer.id === "site-web" ? (
        <div className="cinematic-offer-detail-media" aria-hidden="true">
          <img src="/assets/img/ecran.webp" alt="" />
        </div>
      ) : null}

      <div className="cinematic-offer-points">
        {OFFER_POINTS.map((point) => (
          <span className="cinematic-offer-point" key={point}>
            {point}
          </span>
        ))}
      </div>

      {offer.id === "referencement" ? (
        <div
          className="cinematic-offer-detail-media cinematic-offer-detail-media-referencement"
          aria-hidden="true"
        >
          <img src="/assets/img/chatgpt.webp" alt="" />
        </div>
      ) : null}

      {offer.id === "digitalisation" ? (
        <div
          className="cinematic-offer-detail-media cinematic-offer-detail-media-referencement"
          aria-hidden="true"
        >
          <img src="/assets/img/digitalisation.webp" alt="" />
        </div>
      ) : null}

      {offer.id === "crm-ia" ? (
        <div
          className="cinematic-offer-detail-media cinematic-offer-detail-media-referencement cinematic-offer-detail-media-crm"
          aria-hidden="true"
        >
          <img src="/assets/img/CRM et IA.webp" alt="" />
        </div>
      ) : null}

      {offer.id === "formation" ? (
        <div
          className="cinematic-offer-detail-media cinematic-offer-detail-media-referencement cinematic-offer-detail-media-formation"
          aria-hidden="true"
        >
          <img src="/assets/img/formation.webp" alt="" />
        </div>
      ) : null}

      <Link className="cinematic-offer-link" to={offer.href}>
        En savoir plus
        <ArrowIcon />
      </Link>
    </div>
  );
}

export function CinematicHero({ className = "" }: CinematicHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const [activeOffer, setActiveOffer] = useState<OfferId | null>(null);
  const activeOfferConfig = OFFERS.find((offer) => offer.id === activeOffer) ?? null;

  const toggleOffer = (offerId: OfferId) => {
    setActiveOffer((value) => (value === offerId ? null : offerId));
  };

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      cancelAnimationFrame(requestRef.current);

      requestRef.current = requestAnimationFrame(() => {
        if (mainCardRef.current && mockupRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          const mouseX = event.clientX - rect.left;
          const mouseY = event.clientY - rect.top;

          mainCardRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
          mainCardRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

          const xVal = (event.clientX / window.innerWidth - 0.5) * 2;
          const yVal = (event.clientY / window.innerHeight - 0.5) * 2;

          gsap.to(mockupRef.current, {
            rotationY: xVal * 10,
            rotationX: -yVal * 10,
            ease: "power3.out",
            duration: 1
          });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(
        [
          ".cinematic-title-block",
          ".cinematic-card",
          ".cinematic-copy",
          ".cinematic-brand",
          ".floating-ui-badge",
          ".cinematic-cta-block"
        ],
        { autoAlpha: 0 }
      );

      gsap.set(".cinematic-title-block", { y: 40, filter: "blur(14px)" });
      gsap.set(".cinematic-card", { y: 80, scale: 0.94 });
      gsap.set([".cinematic-copy", ".cinematic-brand"], { y: 32 });
      gsap.set(".floating-ui-badge", { y: 24, scale: 0.94 });
      gsap.set(".cinematic-cta-block", { y: 20 });

      const intro = gsap.timeline({ delay: 0.15 });

      intro
        .to(".cinematic-title-block", {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "expo.out"
        })
        .to(
          ".cinematic-card",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.25,
            ease: "expo.out"
          },
          "-=0.65"
        )
        .to(
          [".cinematic-copy", ".cinematic-brand"],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12
          },
          "-=0.8"
        )
        .to(
          ".floating-ui-badge",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.3)",
            stagger: 0.14
          },
          "-=0.55"
        )
        .to(
          ".cinematic-cta-block",
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out"
          },
          "-=0.45"
        );

      gsap.to(".cinematic-card", {
        yPercent: -5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to(".bg-grid-theme", {
        opacity: 0.2,
        scale: 1.08,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className={`cinematic-hero-root ${className}`.trim()}
      style={{ perspective: "1500px" }}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="bg-grid-theme" aria-hidden="true" />
      <div className="cinematic-orb cinematic-orb-left" aria-hidden="true" />
      <div className="cinematic-orb cinematic-orb-right" aria-hidden="true" />
      <div className="cinematic-bottom-orb" aria-hidden="true" />

      <div className="cinematic-inner">
        <div className="cinematic-title-block gsap-reveal">
          <h1 className="cinematic-title text-3d-matte">
            <span className="cinematic-title-line">
              Un site web <span className="cinematic-highlight">sur-mesure</span>
            </span>
            <span className="cinematic-title-line">pour vos ambitions</span>
          </h1>
          <p className="cinematic-subtitle">
            Une presence digitale pensée pour convertir, performer
            et vous distinguer durablement.
          </p>
        </div>

        <div ref={mainCardRef} className="cinematic-card premium-depth-card gsap-reveal">
          <div className="card-sheen" aria-hidden="true" />

          <div className="cinematic-card-content">
            <div className="cinematic-copy gsap-reveal">
              <h2 className="text-card-silver-matte">SEO, GEO, IA et conversion.</h2>
              <p>
                Nous concevons des sites web visibles et rapides, avec une
                execution orientee business, visibilite locale et acquisition durable.
              </p>
              <div className="cinematic-copy-actions">
                <Link className="btn-modern-light" to="/contact">
                  Nous contacter
                </Link>
              </div>
            </div>

            <div className="cinematic-device-col">
              <div className="floating-ui-badge cinematic-badge-left gsap-reveal">
                <span className="cinematic-badge-icon" aria-hidden="true">
                  <StarIcon />
                </span>
                <div className="cinematic-badge-copy">
                  <strong>5.0 avis</strong>
                  <span>Retour client</span>
                </div>
              </div>

              <div className="cinematic-laptop" aria-hidden="true">
                <div className="cinematic-laptop-screen">
                  <div className="cinematic-laptop-ui">
                    <div className="cinematic-laptop-toolbar">
                      <div className="cinematic-toolbar-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="cinematic-toolbar-title" />
                    </div>

                    <div className="cinematic-laptop-body">
                      <div className="cinematic-laptop-copy">
                        <span className="cinematic-line-lg" />
                        <span className="cinematic-line-md" />
                        <span className="cinematic-line-md" />
                        <span className="cinematic-line-sm" />
                        <div className="cinematic-cta-pill" />
                      </div>

                      <div className="cinematic-laptop-side">
                        <div className="cinematic-side-chart">
                          <span className="cinematic-bar" />
                          <span className="cinematic-bar" />
                          <span className="cinematic-bar" />
                          <span className="cinematic-bar" />
                        </div>
                        <div className="cinematic-mini-grid">
                          <div />
                          <div />
                          <div />
                          <div />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="cinematic-laptop-base" />
              </div>

              <div ref={mockupRef} className="iphone-bezel mockup-scroll-wrapper">
                <div className="hardware-btn hardware-btn-left-1" aria-hidden="true" />
                <div className="hardware-btn hardware-btn-left-2" aria-hidden="true" />
                <div className="hardware-btn hardware-btn-left-3" aria-hidden="true" />
                <div className="hardware-btn hardware-btn-right-1" aria-hidden="true" />

                <div className="cinematic-phone-screen">
                  <div className="screen-glare" aria-hidden="true" />
                  <div className="cinematic-phone-notch" aria-hidden="true" />

                  <div className="cinematic-phone-ui">
                    <div className="cinematic-phone-topbar">
                      <div className="cinematic-phone-meta">
                        <small>Aujourd'hui</small>
                        <strong>Performance</strong>
                      </div>
                      <span className="cinematic-avatar">WF</span>
                    </div>

                    <div className="cinematic-phone-ring">
                      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
                        <circle cx="88" cy="88" r="64" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                        <circle className="progress-ring" cx="88" cy="88" r="64" fill="none" stroke="#8773A5" strokeWidth="12" />
                      </svg>

                      <div className="cinematic-counter">
                        <span className="counter-val">500</span>
                        <span className="cinematic-counter-label">sites crees</span>
                      </div>
                    </div>

                    <div className="cinematic-widget-stack">
                      <div className="cinematic-widget widget-depth">
                        <span className="cinematic-widget-icon blue" aria-hidden="true">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </span>
                        <div className="cinematic-widget-lines">
                          <span />
                          <span />
                        </div>
                      </div>

                      <div className="cinematic-widget widget-depth">
                        <span className="cinematic-widget-icon green" aria-hidden="true">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div className="cinematic-widget-lines">
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>

                    <div className="cinematic-homebar" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="floating-ui-badge cinematic-badge-right gsap-reveal">
                <span className="cinematic-badge-icon" aria-hidden="true" />
                <div className="cinematic-badge-copy">
                  <strong>7 jours</strong>
                  <span>Livraison annoncee</span>
                </div>
              </div>
            </div>

            <div className="cinematic-brand gsap-reveal">
              <span className="cinematic-brand-mark text-card-silver-matte">WebFitYou</span>
              <span className="cinematic-brand-small">Une agence digitale pensee pour vous</span>
            </div>
          </div>

        </div>
        <p className="cinematic-services">
          {SERVICES_LINE}
        </p>

        <div className="cinematic-cta-block gsap-reveal">
          <div className="cinematic-offers-section">
            <div className="cinematic-offers-intro">
              <h2>Nos services</h2>
              <p>Tout ce dont vous avez besoin pour developper votre activite en ligne</p>
            </div>

            <div className="cinematic-offers">
              {OFFERS.map((offer) => (
                <button
                  key={offer.id}
                  type="button"
                  className={`cinematic-offer cinematic-offer-button${activeOffer === offer.id ? " is-active" : ""}`}
                  aria-expanded={activeOffer === offer.id}
                  onClick={() => toggleOffer(offer.id)}
                >
                  {offer.label}
                </button>
              ))}
            </div>

            {activeOfferConfig ? <OfferDetail offer={activeOfferConfig} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
