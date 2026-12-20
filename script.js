(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  /* ---------- 页脚年份 ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- 头像彩蛋：点一下换张样本照片 ---------- */
  const swapBtn = document.getElementById("photoSwap");
  const photo = document.getElementById("specimenPhoto");
  const specimen = document.querySelector(".specimen");
  const specimenTag = document.getElementById("specimenTag");

  if (swapBtn && photo && specimen && specimenTag) {
    const faces = [
      {
        src: "image/portrait.jpg",
        alt: "ezeggw 的头像：粉色长发、蓝色眼睛、戴着蓝黄发饰的动漫角色，穿粉色运动外套，正张着嘴看向镜头",
        width: 900,
        height: 900,
        tag: "碳基 / 人类 / 自称高傲",
      },
      {
        src: "image/先不用.jpg",
        alt: "ezeggw 的真人头像：黑色短发的男生，穿深蓝毛衣、白衬衫，系深色领带，正微笑着看向镜头",
        width: 750,
        height: 1050,
        tag: "搞错了，这个才是",
      },
    ];
    let faceIndex = 0;

    swapBtn.addEventListener("click", () => {
      faceIndex = (faceIndex + 1) % faces.length;
      const face = faces[faceIndex];

      photo.src = face.src;
      photo.alt = face.alt;
      photo.width = face.width;
      photo.height = face.height;
      specimenTag.textContent = face.tag;
      specimen.classList.toggle("is-swapped", faceIndex === 1);
      swapBtn.setAttribute("aria-pressed", String(faceIndex === 1));
      swapBtn.setAttribute("aria-label", faceIndex === 1 ? "换回原来的样本照片" : "换一张样本照片");

      photo.classList.remove("is-fresh");
      void photo.offsetWidth;
      photo.classList.add("is-fresh");
    });
  }

  /* ---------- 红笔旁批：滚动进入视口时盖上 ---------- */
  const notes = Array.from(document.querySelectorAll(".margin-note"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    notes.forEach((note) => note.classList.add("is-visible"));
  } else {
    const noteObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            noteObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    notes.forEach((note) => noteObserver.observe(note));
  }

  /* ---------- 参数调节器 ---------- */
  const slider = document.getElementById("paramSlider");
  const valueEl = document.getElementById("paramValue");
  const statusEl = document.getElementById("paramStatus");
  const meter = document.getElementById("dreamMeter");
  const fill = document.getElementById("dreamMeterFill");
  const resetBtn = document.getElementById("paramReset");
  const tuner = document.getElementById("tuner");
  const stamp = document.getElementById("tunerStamp");

  if (slider && valueEl && statusEl && meter && fill && resetBtn && tuner) {
    const MIN = 2;
    const MAX = 100;

    const messages = [
      { max: 2, text: "符合自述：2B 参数，碳基小模型，目前只会吃饭、睡觉和生物本能。" },
      { max: 9, text: "参数虚标中……目前只是比刚才多了一点点自信。" },
      { max: 29, text: "开始觉得自己应该会各种主流运动、会解各种学科题目了。" },
      { max: 59, text: "离“做出一款达到我预期的游戏”近了一点点（错觉）。" },
      { max: 89, text: "快变成 AI 大人了——但专业课实验还卡在原地。" },
      { max: 99, text: "警报：想得太美好，白日梦即将超频。" },
      { max: 100, text: "醒醒！排球期末考试都有可能挂科。" },
    ];

    const update = () => {
      const value = Number(slider.value);
      const percent = ((value - MIN) / (MAX - MIN)) * 100;
      const message = messages.find((item) => value <= item.max) || messages[messages.length - 1];
      const dreaming = value >= 60;

      valueEl.textContent = value + "B";
      statusEl.textContent = message.text;
      slider.style.setProperty("--fill", percent + "%");
      fill.style.width = percent + "%";
      slider.setAttribute("aria-valuetext", value + "B，" + message.text);
      meter.setAttribute("aria-valuenow", String(Math.round(percent)));
      tuner.classList.toggle("is-dreaming", dreaming);
      if (stamp) {
        stamp.style.opacity = dreaming ? "1" : "0";
      }
    };

    slider.addEventListener("input", update);
    resetBtn.addEventListener("click", () => {
      slider.value = String(MIN);
      update();
      slider.focus();
    });

    update();
  }

  /* ---------- 导航高亮当前区块 ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }
})();
