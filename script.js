(function () {
  "use strict";

  const questions = window.QUIZ_QUESTIONS || [];
  const results = window.PERSONA_RESULTS || {};
  const resultOrder = ["night", "collector", "quiet", "atmosphere", "artist", "guardian", "explorer", "observer"];

  const state = {
    current: 0,
    answers: [],
    locked: false,
    resultKey: null,
    metrics: null,
    observer: null,
    timers: []
  };

  const screens = {
    landing: document.getElementById("landing-screen"),
    quiz: document.getElementById("quiz-screen"),
    analysis: document.getElementById("analysis-screen"),
    report: document.getElementById("report-screen")
  };

  const startButton = document.getElementById("start-button");
  const backButton = document.getElementById("back-button");
  const questionTitle = document.getElementById("question-title");
  const questionKicker = document.getElementById("question-kicker");
  const questionStage = document.getElementById("question-stage");
  const optionsContainer = document.getElementById("options-container");
  const progressCurrent = document.getElementById("progress-current");
  const progressBar = document.getElementById("progress-bar");
  const analysisProgress = document.getElementById("analysis-progress");
  const analysisStatus = document.getElementById("analysis-status");
  const saveButton = document.getElementById("save-button");
  const restartButton = document.getElementById("restart-button");
  const reportHomeLink = document.getElementById("report-home-link");
  const toast = document.getElementById("toast");

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function clearTimers() {
    state.timers.forEach(window.clearTimeout);
    state.timers = [];
  }

  function showScreen(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle("is-active", key === name);
    });
    window.scrollTo(0, 0);
  }

  function startQuiz() {
    clearTimers();
    state.current = 0;
    state.answers = [];
    state.locked = false;
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const item = questions[state.current];
    if (!item) return;

    state.locked = false;
    progressCurrent.textContent = pad(state.current + 1);
    progressBar.style.width = (((state.current + 1) / questions.length) * 100) + "%";
    questionKicker.textContent = "SCENE " + pad(state.current + 1);
    questionTitle.textContent = item.question;
    backButton.style.visibility = state.current === 0 ? "hidden" : "visible";

    optionsContainer.innerHTML = "";
    item.options.forEach(function (option, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      button.setAttribute("aria-label", String.fromCharCode(65 + index) + "，" + option.text);
      button.setAttribute("aria-pressed", state.answers[state.current] === index ? "true" : "false");
      if (state.answers[state.current] === index) button.classList.add("is-selected");
      button.innerHTML = '<span class="option-letter">' + String.fromCharCode(65 + index) + '</span><span>' + option.text + "</span>";
      button.addEventListener("click", function () {
        selectOption(index, button);
      });
      optionsContainer.appendChild(button);
    });

    questionStage.classList.remove("is-changing");
    void questionStage.offsetWidth;
    questionStage.classList.add("is-changing");
  }

  function selectOption(index, button) {
    if (state.locked) return;
    state.locked = true;
    state.answers[state.current] = index;

    Array.from(optionsContainer.children).forEach(function (optionButton) {
      optionButton.classList.remove("is-selected");
      optionButton.setAttribute("aria-pressed", "false");
    });
    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");

    const timer = window.setTimeout(function () {
      if (state.current < questions.length - 1) {
        state.current += 1;
        renderQuestion();
      } else {
        beginAnalysis();
      }
    }, 330);
    state.timers.push(timer);
  }

  function goBack() {
    if (state.current === 0 || state.locked) return;
    state.current -= 1;
    renderQuestion();
  }

  function calculateResult() {
    const scores = {};
    const traitTotals = { expression: 0, observation: 0, sensitivity: 0 };
    resultOrder.forEach(function (key) { scores[key] = 0; });

    state.answers.forEach(function (answerIndex, questionIndex) {
      const option = questions[questionIndex].options[answerIndex];
      Object.keys(option.types).forEach(function (key) {
        scores[key] += option.types[key];
      });
      Object.keys(traitTotals).forEach(function (trait) {
        traitTotals[trait] += option.traits[trait];
      });
    });

    let winner = resultOrder[0];
    resultOrder.forEach(function (key) {
      if (scores[key] > scores[winner]) winner = key;
    });

    const profile = results[winner];
    const count = state.answers.length || 1;
    const calculatedMetrics = {};
    Object.keys(traitTotals).forEach(function (trait) {
      const answerAverage = traitTotals[trait] / count;
      calculatedMetrics[trait] = Math.round(answerAverage * 0.46 + profile.baseMetrics[trait] * 0.54);
    });

    state.resultKey = winner;
    state.metrics = calculatedMetrics;
  }

  function beginAnalysis() {
    calculateResult();
    showScreen("analysis");
    analysisProgress.style.width = "0";
    analysisStatus.textContent = "读取你的表达习惯...";

    const steps = [
      { time: 80, width: 24, text: "读取你的表达习惯..." },
      { time: 620, width: 53, text: "比对你的社交距离..." },
      { time: 1180, width: 78, text: "识别你的情绪语言..." },
      { time: 1760, width: 100, text: "正在生成私人档案..." },
      { time: 2340, done: true }
    ];

    steps.forEach(function (step) {
      const timer = window.setTimeout(function () {
        if (step.done) {
          renderReport();
          showScreen("report");
          activateReportAnimations();
        } else {
          analysisProgress.style.width = step.width + "%";
          analysisStatus.textContent = step.text;
        }
      }, step.time);
      state.timers.push(timer);
    });
  }

  function renderReport() {
    const profile = results[state.resultKey];
    const resultIndex = resultOrder.indexOf(state.resultKey) + 1;
    const reportScreen = screens.report;
    reportScreen.style.setProperty("--report-accent", profile.colors.accent);
    reportScreen.style.setProperty("--report-ink", profile.colors.ink);
    reportScreen.style.setProperty("--report-secondary", profile.colors.secondary);

    document.getElementById("cover-symbol").textContent = profile.symbol;
    document.getElementById("report-persona-name").textContent = profile.name;
    document.getElementById("report-persona-en").textContent = profile.en;
    document.getElementById("report-persona-index").textContent = "NO. " + pad(resultIndex);
    document.getElementById("report-summary").textContent = profile.summary;
    document.getElementById("report-moments").textContent = profile.moments;
    document.getElementById("report-impression").textContent = profile.impression;
    document.getElementById("report-strength").textContent = profile.strength;
    document.getElementById("report-growth").textContent = profile.growth;
    document.getElementById("report-share").textContent = "“" + profile.share + "”";

    const today = new Date();
    document.getElementById("report-date").textContent =
      today.getFullYear() + "." + pad(today.getMonth() + 1) + "." + pad(today.getDate()) + " / ARCHIVE NO. " + String(Date.now()).slice(-6);

    const keywordList = document.getElementById("keyword-list");
    keywordList.innerHTML = profile.keywords.map(function (keyword, index) {
      return '<div class="keyword-item"><span>0' + (index + 1) + "</span>" + keyword + "</div>";
    }).join("");

    const metricLabels = { expression: "表达欲", observation: "观察力", sensitivity: "情绪感知" };
    const metricsContainer = document.getElementById("metrics-container");
    metricsContainer.innerHTML = Object.keys(metricLabels).map(function (trait) {
      const value = state.metrics[trait];
      return '<div class="metric"><div class="metric-head"><span>' + metricLabels[trait] + '</span><strong>' + value + '%</strong></div><div class="metric-track"><span data-value="' + value + '"></span></div></div>';
    }).join("");
  }

  function activateReportAnimations() {
    if (state.observer) state.observer.disconnect();
    const reveals = document.querySelectorAll("#report-screen .reveal");
    reveals.forEach(function (item) { item.classList.remove("is-visible"); });

    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (item) { item.classList.add("is-visible"); });
      animateMetrics();
      return;
    }

    state.observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        if (entry.target.id === "metrics-container") animateMetrics();
        state.observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    reveals.forEach(function (item) { state.observer.observe(item); });
  }

  function animateMetrics() {
    document.querySelectorAll(".metric-track span").forEach(function (bar) {
      window.requestAnimationFrame(function () {
        bar.style.width = bar.dataset.value + "%";
      });
    });
  }

  function roundedRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function drawLetterSpacedText(ctx, text, x, y, spacing) {
    let cursor = x;
    Array.from(text).forEach(function (char) {
      ctx.fillText(char, cursor, y);
      cursor += ctx.measureText(char).width + spacing;
    });
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text.replace(/\n/g, ""));
    let line = "";
    let lineY = y;
    chars.forEach(function (char) {
      const testLine = line + char;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, lineY);
        line = char;
        lineY += lineHeight;
      } else {
        line = testLine;
      }
    });
    if (line) ctx.fillText(line, x, lineY);
    return lineY;
  }

  async function saveShareImage() {
    const profile = results[state.resultKey];
    if (!profile) return;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const canvas = document.getElementById("share-canvas");
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#f5f0e8";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = profile.colors.accent;
    ctx.fillRect(0, 0, 86, height);
    ctx.fillStyle = profile.colors.ink;
    ctx.fillRect(86, 0, width - 86, 28);

    ctx.strokeStyle = "rgba(40,38,35,0.18)";
    ctx.lineWidth = 2;
    ctx.strokeRect(130, 82, 820, 1272);
    ctx.beginPath();
    ctx.moveTo(130, 244);
    ctx.lineTo(950, 244);
    ctx.moveTo(130, 1050);
    ctx.lineTo(950, 1050);
    ctx.stroke();

    ctx.fillStyle = profile.colors.ink;
    ctx.font = '500 28px "Microsoft YaHei", sans-serif';
    ctx.fillText("朋友圈里的你", 176, 155);
    ctx.font = '20px Georgia, serif';
    drawLetterSpacedText(ctx, "SOCIAL PERSONA REPORT", 176, 202, 5);

    ctx.fillStyle = profile.colors.accent;
    roundedRect(ctx, 745, 104, 150, 72, 36);
    ctx.fill();
    ctx.fillStyle = profile.colors.ink;
    ctx.font = '42px Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText(profile.symbol, 820, 154);
    ctx.textAlign = "left";

    ctx.fillStyle = profile.colors.ink;
    ctx.font = '400 94px "Songti SC", "SimSun", serif';
    ctx.fillText(profile.name, 176, 404);
    ctx.fillStyle = profile.colors.accent;
    ctx.font = '22px Georgia, serif';
    drawLetterSpacedText(ctx, profile.en, 180, 456, 4);

    ctx.fillStyle = profile.colors.ink;
    ctx.font = '400 47px "Songti SC", "SimSun", serif';
    const summaryBottom = wrapCanvasText(ctx, profile.summary, 176, 585, 700, 78);

    ctx.font = '22px "Microsoft YaHei", sans-serif';
    profile.keywords.forEach(function (keyword, index) {
      const x = 176 + index * 226;
      ctx.strokeStyle = profile.colors.accent;
      ctx.strokeRect(x, summaryBottom + 88, 178, 64);
      ctx.fillStyle = profile.colors.ink;
      ctx.textAlign = "center";
      ctx.fillText(keyword, x + 89, summaryBottom + 129);
    });
    ctx.textAlign = "left";

    const metricLabels = { expression: "表达欲", observation: "观察力", sensitivity: "情绪感知" };
    let metricY = 1085;
    Object.keys(metricLabels).forEach(function (trait) {
      const value = state.metrics[trait];
      ctx.fillStyle = profile.colors.ink;
      ctx.font = '20px "Microsoft YaHei", sans-serif';
      ctx.fillText(metricLabels[trait], 176, metricY);
      ctx.font = '24px Georgia, serif';
      ctx.textAlign = "right";
      ctx.fillText(value + "%", 896, metricY);
      ctx.textAlign = "left";
      ctx.fillStyle = "#ded7cc";
      ctx.fillRect(176, metricY + 18, 720, 8);
      ctx.fillStyle = profile.colors.accent;
      ctx.fillRect(176, metricY + 18, 720 * value / 100, 8);
      metricY += 74;
    });

    ctx.save();
    ctx.translate(48, 1190);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = profile.colors.ink;
    ctx.font = '18px Georgia, serif';
    drawLetterSpacedText(ctx, "PRIVATE ARCHIVE · 2026", 0, 0, 4);
    ctx.restore();

    ctx.fillStyle = profile.colors.secondary;
    ctx.font = '18px Georgia, serif';
    drawLetterSpacedText(ctx, "# 朋友圈里的你", 176, 1314, 3);
    ctx.fillStyle = "rgba(40,38,35,0.58)";
    ctx.font = '18px "Microsoft YaHei", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("探索你的隐藏社交人格", 896, 1314);
    ctx.textAlign = "left";

    const downloadLink = document.createElement("a");
    downloadLink.download = "朋友圈里的你-" + profile.name + ".png";
    downloadLink.href = canvas.toDataURL("image/png");
    downloadLink.click();
    showToast("分享图已保存");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    const timer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 1800);
    state.timers.push(timer);
  }

  function restart() {
    clearTimers();
    if (state.observer) state.observer.disconnect();
    state.current = 0;
    state.answers = [];
    state.resultKey = null;
    state.metrics = null;
    showScreen("landing");
  }

  startButton.addEventListener("click", startQuiz);
  backButton.addEventListener("click", goBack);
  saveButton.addEventListener("click", saveShareImage);
  restartButton.addEventListener("click", restart);
  reportHomeLink.addEventListener("click", function (event) {
    event.preventDefault();
    restart();
  });

  document.addEventListener("keydown", function (event) {
    if (!screens.quiz.classList.contains("is-active") || state.locked) return;
    const pressed = event.key.toUpperCase();
    const index = ["A", "B", "C", "D"].indexOf(pressed);
    if (index >= 0) {
      const button = optionsContainer.children[index];
      if (button) selectOption(index, button);
    }
  });

  if (!questions.length || !Object.keys(results).length) {
    startButton.disabled = true;
    startButton.querySelector("span").textContent = "内容载入失败";
  }
})();
