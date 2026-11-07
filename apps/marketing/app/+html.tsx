import { useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } =
    useServerDocumentContext();
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,300..600,0..1,0&display=block"
        />
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}

const darkVars = `
  --bg: #000000;
  --card: #1c1c1e;
  --card2: #2c2c2e;
  --raised: #3a3a3c;
  --text: #ffffff;
  --text2: #98989f;
  --sep: #38383a;
  --blue: #0b6fe0;
  --blueText: #4c9dff;
  --blueBg: #1b2d4f;
  --green: #30d158;
  --greenText: #30d158;
  --greenBg: #15301d;
  --greenCircle: #1f4a2a;
  --orangeText: #ffb340;
  --orangeSoft: #5c3b12;
  --red: #ff453a;
  --purple: #b9a3ff;
  --purpleBg: #2b2340;
  --dash: #636366;
  --glass: rgba(44, 44, 46, 0.86);
  --glassLine: rgba(255, 255, 255, 0.08);
  --shadow: none;
  --wshadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
  --wallDim: rgba(0, 0, 0, 0.45);
  --mark-0: #232d44;
  --mark-1: #1b437f;
  --mark-2: #2363c2;
  --mark-3: #2f82eb;
  --mark-4: #4da3ff;
  --sky-bg: #20313f;
  --sky-fg: #6cb8ee;
  --lilac-bg: #2f2840;
  --lilac-fg: #b39af0;
  --gray-bg: #2c2c2e;
  --gray-fg: #d1d1d6;
  --blue-bg: #1b2d4f;
  --blue-fg: #4c8ffa;
  --teal-bg: #1d3634;
  --teal-fg: #62c0ba;
  --green-bg: #1c3322;
  --green-fg: #5fc872;
  --orange-bg: #3a2a17;
  --orange-fg: #f5a04a;
  --pink-bg: #3a2028;
  --pink-fg: #f07a92;
  --yellow-bg: #38301a;
  --yellow-fg: #e2b630;
  color-scheme: dark;
`;

const globalStyles = `
:root {
  --font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;
  --display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif;
  --gutter: clamp(16px, 2.5vw, 24px);
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
  --bg: #f2f2f7;
  --card: #ffffff;
  --card2: #f2f2f7;
  --raised: #ffffff;
  --text: #000000;
  --text2: #6e6e73;
  --sep: #e5e5ea;
  --blue: #2f6fe4;
  --blueText: #2a66d6;
  --blueBg: #e3ecfd;
  --onBlue: #ffffff;
  --green: #34c759;
  --greenText: #1f7a35;
  --greenBg: #e8f6ec;
  --greenCircle: #cdeed5;
  --orange: #ff9f0a;
  --orangeText: #b35a00;
  --orangeSoft: #fbdcb0;
  --red: #ff3b30;
  --purple: #6e4ad6;
  --purpleBg: #efe9fb;
  --dash: #aeaeb2;
  --glass: rgba(255, 255, 255, 0.86);
  --glassLine: rgba(0, 0, 0, 0.06);
  --shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 6px 18px rgba(0, 0, 0, 0.06);
  --wshadow: 0 2px 6px rgba(0, 0, 0, 0.05), 0 16px 40px rgba(0, 0, 0, 0.1);
  --wallDim: transparent;
  --mark-0: #d8e0f0;
  --mark-1: #aaccff;
  --mark-2: #57a6ff;
  --mark-3: #1a8cff;
  --mark-4: #0066d9;
  --sky-bg: #dcebf8;
  --sky-fg: #5aa8e0;
  --lilac-bg: #ece5f9;
  --lilac-fg: #9f82e0;
  --gray-bg: #e5e5ea;
  --gray-fg: #3a3a3c;
  --blue-bg: #dbe7fc;
  --blue-fg: #3478f6;
  --teal-bg: #dcf0ee;
  --teal-fg: #4aa6a1;
  --green-bg: #e0f3e4;
  --green-fg: #4cb25f;
  --orange-bg: #fde9d4;
  --orange-fg: #e58a2b;
  --pink-bg: #fbe1e6;
  --pink-fg: #e0607a;
  --yellow-bg: #fbf0cc;
  --yellow-fg: #c99a12;
  color-scheme: light;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme=light]) {${darkVars}}
}
:root[data-theme=dark] {${darkVars}}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

html, body {
  margin: 0;
  padding: 0;
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: auto;
  overflow: auto;
}

#root {
  display: block;
  height: auto;
  min-height: 100vh;
}

.site { min-height: 100vh; overflow-x: clip; }

h1, h2, h3, p { margin: 0; }
p { text-wrap: pretty; }
button { font: inherit; }

a { color: var(--blueText); }
a:hover { color: var(--blue); }
:focus-visible { outline: 2px solid var(--blueText); outline-offset: 2px; }

.ms {
  font-family: 'Material Symbols Rounded';
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
  font-variation-settings: 'FILL' 1;
}

.tile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: var(--tile-bg);
  color: var(--tile-fg);
}
.tile-26 { width: 26px; height: 26px; border-radius: 7px; font-size: 16px; }
.tile-28 { width: 28px; height: 28px; border-radius: 8px; font-size: 17px; }
.tile-36 { width: 36px; height: 36px; border-radius: 10px; font-size: 20px; }
.tile-40 { width: 40px; height: 40px; border-radius: 11px; font-size: 22px; }
.t-sky { --tile-bg: var(--sky-bg); --tile-fg: var(--sky-fg); }
.t-lilac { --tile-bg: var(--lilac-bg); --tile-fg: var(--lilac-fg); }
.t-gray { --tile-bg: var(--gray-bg); --tile-fg: var(--gray-fg); }
.t-blue { --tile-bg: var(--blue-bg); --tile-fg: var(--blue-fg); }
.t-teal { --tile-bg: var(--teal-bg); --tile-fg: var(--teal-fg); }
.t-green { --tile-bg: var(--green-bg); --tile-fg: var(--green-fg); }
.t-orange { --tile-bg: var(--orange-bg); --tile-fg: var(--orange-fg); }
.t-pink { --tile-bg: var(--pink-bg); --tile-fg: var(--pink-fg); }
.t-yellow { --tile-bg: var(--yellow-bg); --tile-fg: var(--yellow-fg); }

.mark { display: block; flex: none; }
.app-icon {
  --mark-0: #d8e0f0;
  --mark-1: #aaccff;
  --mark-2: #57a6ff;
  --mark-3: #1a8cff;
  --mark-4: #0066d9;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: #ffffff;
}
.app-icon-40 { width: 40px; height: 40px; border-radius: 10px; border: 1px solid var(--sep); }
.app-icon-96 {
  width: 96px; height: 96px; border-radius: 22px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1), 0 12px 28px rgba(0, 0, 0, 0.16);
}
.app-icon-120 {
  width: 120px; height: 120px; border-radius: 28px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1), 0 18px 40px rgba(0, 0, 0, 0.18);
}

.pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 9999px;
  font-weight: 600;
  text-decoration: none;
  transition: filter 120ms var(--ease);
}
.pill:hover { filter: brightness(1.1); }

.badges { display: flex; flex-wrap: wrap; gap: 12px; }
.badges-center { justify-content: center; padding-top: 8px; }
.badge {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  height: 54px;
  min-width: 164px;
  padding: 0 18px;
  border-radius: 12px;
  background-color: #000000;
  border: 1px solid #a6a6a6;
  color: #ffffff;
  text-decoration: none;
  transition: background-color 120ms var(--ease);
}
.badge:hover { background-color: #1c1c1e; color: #ffffff; }
.badge-top { font-size: 11px; line-height: 1.15; font-weight: 500; letter-spacing: 0.01em; }
.badge-caps { font-size: 10px; line-height: 1.2; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; }
.badge-main { font-size: 22px; line-height: 1.1; font-weight: 600; letter-spacing: -0.02em; }

.header {
  max-width: 1120px;
  margin: 0 auto;
  padding: 20px var(--gutter);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.brand, .brand:hover {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  text-decoration: none;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.header-actions { display: flex; align-items: center; gap: 10px; }
.glass {
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 4px;
  border-radius: 9999px;
  background-color: var(--glass);
  border: 1px solid var(--glassLine);
  box-shadow: var(--shadow);
}
.icon-btn, .icon-btn:hover {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background-color: transparent;
  color: var(--text);
  text-decoration: none;
  cursor: pointer;
  font-size: 22px;
  transition: background-color 120ms var(--ease);
}
.icon-btn:hover { background-color: rgba(127, 127, 127, 0.16); }
.icon-btn[aria-current=page] { color: var(--blueText); }
.get, .get:hover {
  height: 48px;
  padding: 0 20px;
  font-size: 15px;
  background-color: var(--blue);
  color: var(--onBlue);
}

.card {
  min-width: 0;
  padding: clamp(22px, 3vw, 28px);
  border-radius: 32px;
  background-color: var(--card);
  box-shadow: var(--wshadow);
}
.eyebrow { font-size: 17px; font-weight: 700; color: var(--blueText); }
.card-label { font-size: 15px; font-weight: 700; color: var(--blueText); }
.card-title {
  font-family: var(--display);
  font-size: 26px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.card-body { font-size: 16px; line-height: 1.5; color: var(--text2); }
.lede { font-size: 19px; line-height: 1.5; color: var(--text2); }

.intro {
  flex: 1 1 440px;
  padding: clamp(24px, 4vw, 40px);
  border-radius: 36px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.intro h1 {
  font-family: var(--display);
  font-size: clamp(40px, 5.2vw, 64px);
  line-height: 1.02;
  font-weight: 700;
  letter-spacing: -0.035em;
}

.wall { position: relative; overflow: hidden; border-radius: clamp(32px, 4vw, 44px); }
.wall-layer { position: absolute; inset: 0; }
.wall-dim { background-color: var(--wallDim); }
.wall-content { position: relative; }
.wl { font-size: 13px; font-weight: 500; color: #ffffff; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45); }
.wl-lg { font-size: 15px; }
.wl-xl { font-size: 17px; }

.hero { max-width: 1200px; margin: 0 auto; padding: 8px 16px 0; }
.hero-wall { padding: clamp(16px, 4vw, 48px); }
.hero-body { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px; }
.hero-widgets { flex: 0 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 22px; }
.hero-widgets-row { display: flex; gap: 16px; }
.home-item { margin: 0; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.home-item-icon { flex: 1 1 120px; min-width: 0; height: 164px; justify-content: center; }

.widget {
  border-radius: 30px;
  background-color: var(--card);
  box-shadow: var(--wshadow);
  display: flex;
  flex-direction: column;
}
.widget-medium { width: 340px; max-width: 100%; padding: 16px 18px; gap: 8px; }
.widget-small { width: 164px; height: 164px; padding: 14px; gap: 5px; overflow: hidden; }
.widget-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.widget-app { font-size: 17px; font-weight: 700; color: var(--blueText); }
.widget-status { font-size: 14px; font-weight: 600; color: var(--text2); }
.widget-clear { display: flex; align-items: center; gap: 10px; font-size: 19px; font-weight: 700; }
.widget-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 9999px;
  background-color: var(--greenCircle);
  color: var(--green);
  font-size: 20px;
}
.widget-check .ms { font-variation-settings: 'FILL' 1, 'wght' 600; }
.widget-kicker { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text2); }
.widget-row { display: flex; align-items: center; gap: 12px; }
.widget-row-name { flex-grow: 1; font-size: 15px; font-weight: 600; }
.widget-row-due { font-size: 13px; font-weight: 600; color: var(--text2); }
.widget-small .widget-app { font-size: 15px; }
.widget-count { font-size: 15px; font-weight: 700; color: var(--greenText); }
.widget-badge {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 8px 0 3px;
  border-radius: 9999px;
  background-color: var(--greenBg);
  font-size: 11px;
  font-weight: 700;
  color: var(--greenText);
}
.widget-badge .ms { font-size: 16px; color: var(--green); }
.widget-small .widget-kicker { font-size: 10px; }
.widget-row-small { gap: 8px; min-width: 0; }
.widget-row-text { display: flex; flex-direction: column; min-width: 0; }
.widget-row-small .widget-row-name { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.widget-row-small .widget-row-due { font-size: 11px; }

.features {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(64px, 9vw, 112px) var(--gutter);
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.feature { flex: 1 1 280px; display: flex; flex-direction: column; gap: 16px; }
.feature-wide { flex: 2 1 560px; }
.feature .card-title { margin-top: auto; }

.zero { display: flex; align-items: baseline; gap: 10px; }
.zero-num {
  font-family: var(--display);
  font-size: 104px;
  line-height: 0.9;
  font-weight: 700;
  letter-spacing: -0.05em;
  color: var(--greenText);
}
.zero-label { font-size: 17px; font-weight: 600; color: var(--text2); }

.stat-head { display: flex; align-items: baseline; gap: 10px; }
.stat-pct { font-family: var(--display); font-size: 64px; line-height: 1; font-weight: 700; letter-spacing: -0.04em; }
.stat-label { font-size: 20px; color: var(--text2); }
.stat-pills { display: flex; gap: 3px; height: 20px; }
.stat-pills span { flex: 1 1 0; min-width: 2px; border-radius: 3px; }
.dot-skipped { background-color: var(--dash); }
.dot-onTime { background-color: var(--green); }
.dot-late { background-color: var(--orange); }
.dot-early { background-color: var(--blue); }
.lane { display: flex; flex-direction: column; gap: 6px; padding: 10px 0; }
.lane + .lane { border-top: 1px solid var(--sep); }
.lane-head { display: flex; align-items: center; gap: 12px; }
.lane-name { flex-grow: 1; font-size: 15px; font-weight: 500; }
.lane-pct { font-size: 15px; font-weight: 600; color: var(--text2); }
.lane-pct-late { color: var(--orangeText); }
.lane-track { position: relative; height: 14px; }
.lane-track::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 6px;
  height: 2px;
  border-radius: 1px;
  background-color: var(--sep);
}
.lane-dot { position: absolute; top: 3px; width: 8px; height: 8px; border-radius: 9999px; }
.lane-dot.dot-late { box-shadow: 0 0 0 4px var(--orangeSoft); }

.inset {
  padding: 6px;
  border-radius: 22px;
  background-color: var(--card2);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.inset-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: 16px;
  background-color: var(--raised);
}
.inset-row-top { align-items: flex-start; padding: 12px; }
.inset-row-top p { font-size: 16px; line-height: 1.55; }
.rhythm-text { flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.rhythm-name { font-size: 16px; font-weight: 600; }
.rhythm-repeat { display: inline-flex; align-items: center; gap: 5px; font-size: 14px; color: var(--text2); }
.rhythm-repeat .ms { font-size: 15px; }
.chip {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  height: 26px;
  padding: 0 10px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 600;
}
.chip-purple { background-color: var(--purpleBg); color: var(--purple); }
.chip-blue { background-color: var(--blueBg); color: var(--blueText); }

.data-rows { display: flex; flex-direction: column; gap: 10px; }
.data-row { display: flex; align-items: center; gap: 12px; }
.data-name { flex-grow: 1; font-size: 16px; font-weight: 500; }
.data-value { font-size: 14px; color: var(--text2); }

.details { flex: 1 1 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 32px; }
.details-text { flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.small-things {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px 16px;
}
.small-things li { display: flex; align-items: center; gap: 10px; font-size: 16px; color: var(--text2); }
.small-things .ms { font-size: 20px; color: var(--text); }
.tintgrid { flex: 1 1 420px; min-width: 0; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 10px; }
.tintgrid .tile { aspect-ratio: 1 / 1; border-radius: 12px; font-size: 24px; }

.download {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px clamp(64px, 9vw, 112px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  text-align: center;
}
.download-wall { width: 100%; padding: 64px 24px; }
.download-wall .wall-content { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.download h2 {
  margin-top: 20px;
  font-family: var(--display);
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.035em;
}

.page-hero {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 48px) var(--gutter) 0;
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 24px;
}
.page-hero .intro { justify-content: center; gap: 18px; }
.hero-aside { flex: 0 1 360px; display: flex; flex-direction: column; gap: 10px; }
.aside-title { font-size: 17px; font-weight: 700; color: var(--blueText); }
.aside-note { font-size: 15px; line-height: 1.5; color: var(--text2); }
.steps { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
.steps li { display: flex; align-items: center; gap: 14px; padding: 10px 0; }
.steps li + li { border-top: 1px solid var(--sep); }
.steps .tile-40 { border-radius: 10px; font-size: 23px; }
.step-text { flex-grow: 1; font-size: 16px; }
.step-text strong { font-weight: 600; }
.step-num { font-size: 14px; font-weight: 600; color: var(--text2); }

.narrow { max-width: 820px; margin: 0 auto; padding-left: var(--gutter); padding-right: var(--gutter); }
.faq-section { padding-top: clamp(64px, 9vw, 112px); padding-bottom: 40px; display: flex; flex-direction: column; gap: 20px; }
.stuck-section { padding-bottom: clamp(64px, 9vw, 112px); }
.section-title {
  padding: 0 4px;
  font-family: var(--display);
  font-size: clamp(28px, 3.4vw, 36px);
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.025em;
}
.faq { padding: 6px 0; overflow: hidden; }
.faq-item + .faq-item::before {
  content: '';
  display: block;
  height: 1px;
  margin-left: 72px;
  background-color: var(--sep);
}
.faq-q {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 18px;
  color: var(--text);
  cursor: pointer;
  transition: background-color 120ms var(--ease);
}
.faq-q::-webkit-details-marker { display: none; }
.faq-q:hover { background-color: rgba(127, 127, 127, 0.08); }
.faq-q-text { flex-grow: 1; font-size: 17px; font-weight: 600; line-height: 1.3; }
.faq-toggle { flex-shrink: 0; font-size: 22px; color: var(--text2); font-variation-settings: 'FILL' 0, 'wght' 400; }
details[open] .faq-toggle-closed, details:not([open]) .faq-toggle-open { display: none; }
.faq-a { padding: 0 18px 18px 72px; font-size: 16px; line-height: 1.55; color: var(--text2); }
.faq-a p + p { margin-top: 10px; }
.faq-a strong { color: var(--text); font-weight: 600; }

.callout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding: clamp(22px, 3vw, 32px);
  border-radius: 32px;
  background-color: var(--purpleBg);
}
.callout-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background-color: var(--card);
  color: var(--purple);
  font-size: 32px;
}
.callout-icon .ms { font-variation-settings: 'FILL' 0, 'wght' 300; }
.callout-text { flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.callout-text h2 { font-family: var(--display); font-size: 24px; line-height: 1.2; font-weight: 700; letter-spacing: -0.02em; }
.callout-text p { font-size: 16px; line-height: 1.55; color: var(--text2); }
.callout-text strong { font-weight: 600; color: var(--text); }

.tldr { gap: 14px; }
.tldr-head { display: flex; align-items: center; gap: 12px; }
.tldr-body { font-size: 16px; line-height: 1.55; color: var(--text2); }
.tldr-chips { margin: auto 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
.tldr-chips li {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 12px 0 6px;
  border-radius: 9999px;
  background-color: var(--greenBg);
  color: var(--greenText);
  font-size: 14px;
  font-weight: 600;
}
.tldr-chips .ms { font-size: 20px; color: var(--green); }

.policy-layout {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(48px, 7vw, 96px) var(--gutter) clamp(64px, 9vw, 112px);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 24px;
}
.toc { flex: 0 1 280px; padding: 22px 18px; display: flex; flex-direction: column; gap: 8px; }
.toc .card-label { padding: 0 6px; }
.toc ol { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
.toc a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 6px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  color: var(--text);
  text-decoration: none;
}
.toc a:hover { color: var(--blueText); }
.policy-main { flex: 1 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.policy { padding: clamp(22px, 3vw, 32px); display: flex; flex-direction: column; gap: 14px; }
.policy-contact { border-radius: 32px; background-color: var(--purpleBg); }
.policy-head { display: flex; align-items: center; gap: 14px; }
.policy-head h2 { font-family: var(--display); font-size: 24px; line-height: 1.2; font-weight: 700; letter-spacing: -0.02em; }
.policy-contact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background-color: var(--card);
  color: var(--purple);
  font-size: 22px;
}
.prose { display: flex; flex-direction: column; gap: 14px; font-size: 17px; line-height: 1.6; color: var(--text2); }
.prose strong { color: var(--text); font-weight: 600; }
.not-collected { margin: -4px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; line-height: 1.5; }
.not-collected li { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; }
.not-collected li + li { border-top: 1px solid var(--sep); }
.not-collected .ms { flex-shrink: 0; margin-top: 2px; font-size: 20px; color: var(--red); }
.updated { margin-top: 8px; padding: 0 8px; font-size: 14px; color: var(--text2); }

.footer {
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px var(--gutter) 40px;
  border-top: 1px solid var(--sep);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
  color: var(--text2);
}
.footer nav { display: flex; flex-wrap: wrap; gap: 20px; }
.lnk { color: var(--text2); text-underline-offset: 3px; }
.lnk:hover { color: var(--text); }

@media (max-width: 920px) {
  .hero-aside, .toc { flex-basis: 100%; }
  .hero-widgets { margin: 0 auto; }
  .toc ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 560px) {
  .hide-sm { display: none !important; }
  .tintgrid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .badge { height: 50px; min-width: 0; padding: 0 14px; }
  .badge-main { font-size: 20px; }
}
`;
