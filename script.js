const translations = {
  zh: {
    brand: "江懿宸",
    navAbout: "關於",
    navLife: "亮點",
    navContact: "聯絡",
    eyebrow: "來自桃園的學生 / 桌球愛好者",
    heroTitle: "江懿宸",
    heroLine: "我是來自桃園的江懿宸，喜歡在球桌上練反應，也喜歡把日常整理成有節奏的作品。",
    heroCta: "聯絡我",
    heroAlt: "看看故事",
    statHeight: "公分，敏捷型選手",
    statYears: "年桌球練習經驗",
    statClassRank: "班際第三",
    statClubs: "桌球賽代表成績",
    aboutEyebrow: "ABOUT",
    aboutTitle: "把專注力練成自己的節奏。",
    schoolZeroLabel: "國小",
    schoolZero: "大勇國小",
    schoolZeroText: "國小三年級開始接觸桌球，第一次感受到速度、旋轉與專注力的魅力，也養成穩定練習的習慣。",
    schoolOneLabel: "國中",
    schoolOne: "大成國中",
    schoolOneText: "帶著國小累積的桌球基礎進入國中，在社團與班級活動中練習表達，也更懂得把每一次失誤拆成下一球的調整。",
    schoolTwoLabel: "高中",
    schoolTwo: "桃園高中",
    schoolTwoText: "對資訊、影像剪輯與簡報設計產生興趣，喜歡把複雜想法整理成清楚、有畫面感的內容。",
    personalityLabel: "個性",
    personality: "冷靜觀察，快速出手。",
    personalityText: "江懿宸是一位來自桃園的學生，從國小三年級開始打桌球，週末常在球館練習反手快撥，平日會記錄訓練筆記、整理歌單、研究手機攝影與網頁動態效果。",
    lifeEyebrow: "HIGHLIGHTS",
    lifeTitle: "看這裡，畫重點。",
    featureOneTitle: "桌球節奏",
    featureOneText: "最喜歡中近台快速相持，座右銘是「先站穩，再加速」。",
    featureTwoTitle: "影像與設計",
    featureTwoText: "擅長用手機拍攝短片，偏好乾淨構圖、強烈節奏與俐落轉場。",
    featureThreeTitle: "學習計畫",
    featureThreeText: "正在學 HTML、CSS、JavaScript，想做出能被朋友真的使用的小工具。",
    featureFourTitle: "班際成績",
    featureFourText: "在班際桌球賽拿下第三名，把平常訓練的反應、穩定度與節奏感發揮在比賽中。",
    timelineEyebrow: "PROFILE",
    timelineTitle: "一張電子名片，放進更多細節。",
    timelineOne: "國小三年級開始打桌球，從基本動作、腳步與發球練起。",
    timelineTwo: "進入桃園高中，嘗試把運動紀錄做成短影音。",
    timelineThree: "開始學前端網頁，目標是做出有速度感又好讀的作品集。",
    contactEyebrow: "CONTACT",
    contactTitle: "想聊天、打球、或一起做點東西？",
    contactText: "歡迎透過以下方式聯絡，一起交流桌球、學習或創作計畫。",
    footer: "© 2026 江懿宸。All rights reserved."
  },
  en: {
    brand: "CHIANG YICHEN",
    navAbout: "About",
    navLife: "Highlights",
    navContact: "Contact",
    eyebrow: "Student from Taoyuan / Table tennis fan",
    heroTitle: "CHIANG YICHEN",
    heroLine: "I am CHIANG YICHEN from Taoyuan. I train my reflexes at the table and turn everyday moments into sharp, rhythmic work.",
    heroCta: "Contact Me",
    heroAlt: "Explore Story",
    statHeight: "cm, agile-style player",
    statYears: "years of table tennis practice",
    statClassRank: "3rd Place",
    statClubs: "inter-class table tennis result",
    aboutEyebrow: "ABOUT",
    aboutTitle: "Turning focus into a personal rhythm.",
    schoolZeroLabel: "Elementary",
    schoolZero: "Da Yong Elementary School",
    schoolZeroText: "Started playing table tennis in third grade, discovering the pull of speed, spin, and focus while building a steady practice habit.",
    schoolOneLabel: "Junior High",
    schoolOne: "Da Cheng Junior High",
    schoolOneText: "Entered junior high with years of table tennis practice from elementary school, building expression through clubs and class activities while learning to turn every miss into the next adjustment.",
    schoolTwoLabel: "Senior High",
    schoolTwo: "Taoyuan Senior High School",
    schoolTwoText: "Developed an interest in information tech, video editing, and presentation design, with a taste for clear and visual storytelling.",
    personalityLabel: "Personality",
    personality: "Observe calmly. Move quickly.",
    personalityText: "Yichen is a student from Taoyuan who started table tennis in third grade, practices backhand counters on weekends, keeps training notes, curates playlists, and explores mobile photography plus web motion design.",
    lifeEyebrow: "HIGHLIGHTS",
    lifeTitle: "The key points, in motion.",
    featureOneTitle: "Table Tennis Rhythm",
    featureOneText: "He loves fast mid-close rallies. His motto: stabilize first, accelerate next.",
    featureTwoTitle: "Video and Design",
    featureTwoText: "He enjoys shooting short videos on a phone, favoring clean composition, punchy pacing, and crisp transitions.",
    featureThreeTitle: "Learning Plan",
    featureThreeText: "He is learning HTML, CSS, and JavaScript to build small tools his friends would actually use.",
    featureFourTitle: "Inter-Class Result",
    featureFourText: "Placed third in the inter-class table tennis tournament, bringing training, reaction speed, stability, and rhythm into the match.",
    timelineEyebrow: "PROFILE",
    timelineTitle: "A digital card with extra detail.",
    timelineOne: "Started playing table tennis in third grade, beginning with basic strokes, footwork, and serves.",
    timelineTwo: "Entered Taoyuan Senior High and began turning sports records into short videos.",
    timelineThree: "Started front-end learning with the goal of making fast, readable portfolio work.",
    contactEyebrow: "CONTACT",
    contactTitle: "Want to talk, play, or build something?",
    contactText: "Reach out for table tennis, learning, or creative projects.",
    footer: "© 2026 CHIANG YICHEN. All rights reserved."
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const langToggle = document.querySelector("#langToggle");
const savedTheme = localStorage.getItem("theme") || "dark";
let currentLanguage = localStorage.getItem("language") || "zh";

root.dataset.theme = savedTheme;
root.lang = currentLanguage === "zh" ? "zh-Hant" : "en";

function setLanguage(language) {
  currentLanguage = language;
  root.lang = language === "zh" ? "zh-Hant" : "en";
  localStorage.setItem("language", language);
  langToggle.textContent = language === "zh" ? "EN" : "繁";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[language][key];
  });

  document.title = language === "zh" ? "江懿宸 | 個人電子名片" : "CHIANG YICHEN | Digital Card";
}

function toggleTheme() {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);

  if (window.gsap) {
    gsap.fromTo(
      "body",
      { filter: "brightness(1.25) saturate(1.35)" },
      { filter: "brightness(1) saturate(1)", duration: 0.45, ease: "power2.out" }
    );
  }
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "zh" ? "en" : "zh");
  animateTextSwap();
});

themeToggle.addEventListener("click", toggleTheme);
setLanguage(currentLanguage);

function animateTextSwap() {
  if (!window.gsap) return;
  gsap.from("[data-i18n]", {
    y: 10,
    opacity: 0,
    duration: 0.34,
    stagger: 0.008,
    ease: "power2.out"
  });
}

function initGsap() {
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".brand, .site-nav a, .actions button", {
    y: -18,
    opacity: 0,
    duration: 0.7,
    stagger: 0.06,
    ease: "power3.out"
  });

  gsap.from(".hero-copy > *", {
    y: 44,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power3.out"
  });

  gsap.from(".portrait", {
    scale: 0.82,
    rotateX: 18,
    rotateY: -26,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out"
  });

  gsap.to(".orbital-one", { y: 18, x: 10, repeat: -1, yoyo: true, duration: 2.8, ease: "sine.inOut" });
  gsap.to(".orbital-one", { rotate: -6, repeat: -1, yoyo: true, duration: 4.2, ease: "sine.inOut" });
  gsap.to(".orbital-two", { y: -20, x: -12, rotate: 6, repeat: -1, yoyo: true, duration: 3.4, ease: "sine.inOut" });
  gsap.to(".orbital-three", { y: 14, x: 16, rotate: 8, repeat: -1, yoyo: true, duration: 2.4, ease: "sine.inOut" });
  gsap.to(".art-ring-one", { rotate: 384, duration: 28, repeat: -1, ease: "none" });
  gsap.to(".art-ring-two", { rotate: -398, duration: 22, repeat: -1, ease: "none" });

  document.querySelectorAll(".reveal").forEach((item) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: "top 82%" },
      y: 70,
      opacity: 0,
      rotateX: 8,
      duration: 0.9,
      ease: "power3.out"
    });
  });

  gsap.from(".feature-card", {
    scrollTrigger: { trigger: ".feature-rail", start: "top 78%" },
    y: 100,
    opacity: 0,
    stagger: 0.11,
    duration: 0.95,
    ease: "back.out(1.3)"
  });

  gsap.to(".portrait", {
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    yPercent: 12,
    rotateY: 10,
    scale: 0.94
  });

  document.querySelectorAll(".stat-number").forEach((number) => {
    if (!number.dataset.count) return;
    const target = Number(number.dataset.count);
    gsap.to(number, {
      scrollTrigger: { trigger: number, start: "top 86%", once: true },
      textContent: target,
      duration: 1.4,
      ease: "power2.out",
      snap: { textContent: 1 }
    });
  });
}

function initMotionField() {
  const canvas = document.querySelector("#motionField");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const pointer = { x: 0, y: 0, active: false };
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function seedParticles() {
    particles.length = 0;
    const count = Math.min(90, Math.floor(window.innerWidth / 18));
    for (let index = 0; index < count; index += 1) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: Math.random() * 2.2 + 0.8,
        hue: Math.random() > 0.5 ? 190 : 318
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((p, index) => {
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
      }

      if (p.x < -20) p.x = window.innerWidth + 20;
      if (p.x > window.innerWidth + 20) p.x = -20;
      if (p.y < -20) p.y = window.innerHeight + 20;
      if (p.y > window.innerHeight + 20) p.y = -20;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 140 && distance > 0) {
          p.x += dx / distance;
          p.y += dy / distance;
        }
      }

      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, 0.45)`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = index + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const distance = Math.hypot(p.x - other.x, p.y - other.y);
        if (distance < 118) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(130, 230, 255, ${0.12 - distance / 1000})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    seedParticles();
  });

  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  resize();
  seedParticles();
  draw();
}

window.addEventListener("load", () => {
  initGsap();
  initMotionField();
});
