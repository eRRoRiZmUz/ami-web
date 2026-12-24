import { OrbView } from "./orb/view";
import type { HudPhase } from "./orb/orbStates";

const VERSION = "0.5.1"; // the published release of the terminal

const BROWSER_VERSION = "0.2.0"; // the published release of the browser

const REPO = "https://github.com/eRRoRiZmUz/ami-terminal";
const BROWSER = "https://github.com/eRRoRiZmUz/ami-browser";
const files = `${REPO}/releases/download/v${VERSION}/Ami-Terminal-${VERSION}`;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

const windows = /Windows/.test(navigator.userAgent);
for (const n of ["", "2"]) {
  $<HTMLAnchorElement>(`get-mac${n}`).href = `${files}-universal.dmg`;
  $<HTMLAnchorElement>(`get-win${n}`).href = `${files}-windows-x64-setup.exe`;
}
$(windows ? "get-win" : "get-mac").classList.add("main");
$("version").textContent = VERSION;
$<HTMLAnchorElement>("source").href = REPO;
$<HTMLAnchorElement>("get-browser").href = `${BROWSER}/releases/download/v${BROWSER_VERSION}/Ami-Browser-${BROWSER_VERSION}-arm64.dmg`;
$<HTMLAnchorElement>("browser-source").href = BROWSER;
$<HTMLAnchorElement>("all").href = `${REPO}/releases`;

// ── Language: the page is written in Mongolian, English replaces it ──

const en: Record<string, string> = {
  navFeatures: "Features",
  navUl: "Assistant",
  navInstall: "Install",
  navBrowser: "Browser",
  title: "The terminal, alive",
  lead: "Ami shows your projects, your computer's load and why a command failed in one window. Ask it something and it answers out loud. Free and open source.",
  getMac: "Download for Mac",
  getWin: "Download for Windows",
  ver: "Version",
  sizes: "macOS (Apple silicon, Intel) 6 MB, Windows 10, 11 (beta).",
  orbLabel: "Show the orb's next state",
  shotAlt: "The Ami Terminal window: tabs on top, projects on the left, commands in the middle, CPU, git and the Ami assistant on the right",
  featTitle: "For everyday work",
  f1t: "Start a project with one click",
  f1: "Add a folder and give it a command such as <code>npm run dev</code>. From then on one click opens the tab and starts the server.",
  f2t: "See what is running",
  f2: "CPU, memory, network, git changes and running servers stay in view on the right.",
  f3t: "Every project has its own tabs",
  f3: "Each project is an icon in the strip on the left. Click it to see its tabs. Tabs and split panes are still there when you open the app again.",
  f4t: "Find the command that failed",
  f4: "Every command has a coloured dot beside it: green when it worked, red when it failed. Point at the dot to copy the output, run the command again or let the Ami assistant explain it.",
  f5t: "Suggestions before you finish typing",
  f5: "In zsh and bash they come from your history, files, git branches and the scripts in <code>package.json</code>. Press the right arrow key to take one.",
  f6t: "English and Mongolian",
  f6: "Change the language, colours and font in the settings. vim, ssh and your own zsh or PowerShell setup work as before.",
  f7t: "Every action in one list",
  f7: "Type part of its name and press Enter to run it. You can also search the text in the terminal.",
  f8t: "Open file paths with a click",
  f8: "Hold Command (Ctrl on Windows) and click a web link or a file path in the output. Scripts and programs are not opened, only shown in their folder.",
  f9t: "Open from Finder",
  f9: "On a Mac you can open a folder or a <code>.command</code> file with Ami. The script doesn't run by itself, it waits in the command line.",
  ulTitle: "The Ami assistant stays on your computer",
  ul1: "Press the orb, ask in English, and it answers out loud. Read three sentences to teach it your voice and it ignores everyone else. It never runs a command: it puts it in the command line and leaves Enter to you.",
  ul2: "The models that listen, answer and speak all run on your computer. Your questions, terminal text and recordings are not sent to the internet. No account, no telemetry.",
  ul3: "The assistant is optional. It is a single download of about 5 GB. The answering model is small, so check what it tells you.",
  useTitle: "How much memory it uses",
  use2: "Server with speech recognition",
  use3: "While speaking",
  use4: "The answering model",
  useNote: "Measured on an M4 Mac with 16 GB of memory. The assistant doesn't start until your first question and stops when you quit the terminal. The voice and answering models give their memory back after a quiet minute.",
  insTitle: "Install",
  m1: "Open the file and drag Ami Terminal into Applications.",
  m2: "macOS will refuse to open it the first time, because Apple hasn't notarized the app yet.",
  m3: "Go to System Settings, Privacy &amp; Security and click Open Anyway. You only need to do this once.",
  w1: "Run the setup file. It doesn't need administrator rights.",
  w2: "If SmartScreen warns you, click More info, then Run anyway.",
  w3: "The Windows version is a beta. If something breaks, please report it on GitHub.",
  brTitle: "Ami Browser keeps home and work apart",
  brLead: "A web browser in which every space has its own tabs, history and sign-ins. Use one Google account at home and another at work. This is a trial version.",
  brAlt: "The Ami Browser window: address bar, tabs and spaces on the left, the open page on the right",
  b1t: "The window takes the colour of the page",
  b1: "The address bar, tabs and spaces are all on the left, in the colours of the page you have open.",
  b2t: "See who is signed in",
  b2: "Sign in to Google and the name and picture of the account appear on the space. You can change the name and colour of a space yourself.",
  brGet: "Install on a Mac",
  c1: "Open the file and drag Ami Browser into Applications.",
  c2: "If macOS refuses to open it the first time, go to System Settings, Privacy &amp; Security and click Open Anyway.",
  brButton: "Download Ami Browser",
  brSmall: "130 MB. A Mac with Apple silicon (M1 or later) and macOS 13 or later. No Windows version yet. It doesn't update itself, and protected video such as Netflix doesn't play. The menus are mostly in Mongolian.",
  brSource: "Source code of the browser",
  source: "Source code on GitHub",
  all: "All versions",
  credit: 'MIT License. The orb comes from <a href="https://github.com/codeWithNitish01/OpenUltron">OpenUltron</a>. Ami is not an official version of OpenUltron.',
};
const texts = [...document.querySelectorAll<HTMLElement>("[data-t]")].map((e) => ({ e, key: e.dataset.t!, mn: e.innerHTML }));
const mnOrbLabel = $("orb").getAttribute("aria-label")!;
const mnAlt = $<HTMLImageElement>("shot").alt;
const browserShot = document.querySelector<HTMLImageElement>("#browser img")!;
const mnBrowserAlt = browserShot.alt;

// ── The orb: each press shows what it does in the next state ──

const states: { phase: HudPhase; mn: string; en: string }[] = [
  { phase: "idle", mn: "Энэ бол Ami туслах. Дээр нь дараад үзээрэй.", en: "This is the Ami assistant. Press it." },
  { phase: "listening", mn: "Сонсож байна: таны дууны чангаар хөдөлнө.", en: "Listening: it moves with the loudness of your voice." },
  { phase: "thinking", mn: "Бодож байна: хариултаа бэлдэж байна.", en: "Thinking: it is working on the answer." },
  { phase: "speaking", mn: "Ярьж байна: хариултаа дуугаар хэлнэ.", en: "Speaking: it says the answer out loud." },
];
let state = 0;
// The site uses no microphone, so the loudness here is made up.
const level = () => Math.abs(Math.sin(performance.now() / 170) * Math.sin(performance.now() / 610)) * 0.8;
new OrbView($<HTMLCanvasElement>("orb-canvas"), { phase: () => states[state].phase, level }, 600, 90_000);

let lang: "mn" | "en" = "mn";
const showState = () => ($("orb-text").textContent = states[state][lang]);
$("orb").addEventListener("click", () => {
  state = (state + 1) % states.length;
  showState();
});

function setLang(to: "mn" | "en") {
  lang = to;
  document.documentElement.lang = to;
  for (const { e, key, mn } of texts) e.innerHTML = to === "mn" ? mn : en[key]; // only the texts above, nothing from outside
  $("orb").setAttribute("aria-label", to === "mn" ? mnOrbLabel : en.orbLabel);
  const shot = $<HTMLImageElement>("shot");
  shot.alt = to === "mn" ? mnAlt : en.shotAlt;
  browserShot.alt = to === "mn" ? mnBrowserAlt : en.brAlt;
  shot.src = `./shot-${to}.jpg`;
  $("lang").textContent = to === "mn" ? "English" : "Монгол";
  $("lang").lang = to === "mn" ? "en" : "mn";
  showState();
}
$("lang").addEventListener("click", () => {
  setLang(lang === "mn" ? "en" : "mn");
  try {
    localStorage.setItem("lang", lang);
  } catch {
    // private window: the choice lasts until the page closes
  }
});
let saved: string | null = null;
try {
  saved = localStorage.getItem("lang");
} catch {
  // same
}
setLang(saved === "en" ? "en" : "mn");
