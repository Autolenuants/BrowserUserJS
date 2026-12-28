// ==UserScript==
// @name         AI 看板娘与额度监控 / AI Mascot Pet & Quota Monitor
// @name:en      AI Mascot Pet & Quota Monitor
// @name:zh-CN   AI 看板娘与额度监控
// @name:zh-TW   AI 看板娘與額度監控
// @name:zh      AI 看板娘与额度监控
// @namespace    https://github.com/Autolenuants/BrowserUserJS
// @homepageURL  https://github.com/Autolenuants/BrowserUserJS
// @supportURL   https://github.com/Autolenuants/BrowserUserJS/issues
// @downloadURL https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-mascot-pet-quota-monitor.user.js
// @updateURL   https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-mascot-pet-quota-monitor.user.js
// @version      1.1.1
// @description  Desktop mascot & quota monitor for ChatGPT, Gemini, and Claude with edge progress bar and quick account switcher.
// @description:en Desktop mascot & quota monitor for ChatGPT, Gemini, and Claude with edge progress bar and quick account switcher.
// @description:zh-CN 适配 ChatGPT / Gemini / Claude，分别显示 GPT 龙娘、Gemini 猫娘与 Claude 大小姐动态桌宠，支持多平台额度监控、边缘进度条、半隐藏气泡快捷切号
// @description:zh-TW 適配 ChatGPT / Gemini / Claude，分別顯示 GPT 龍娘、Gemini 貓娘與 Claude 大小姐動態桌寵，支援多平台額度監控、邊緣進度條、半隱藏氣泡快捷切號
// @description:zh 适配 ChatGPT / Gemini / Claude，分别显示 GPT 龙娘、Gemini 猫娘与 Claude 大小姐动态桌宠，支持多平台额度监控、边缘进度条、半隐藏气泡快捷切号
// @author       F1rstsnow
// @license      MIT
// @match        https://gemini.google.com/*
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @resource     sprite_chatgpt https://assets.petdex.dev/pets/gpt-bailong-0c0ba654fa67/sprite.webp
// @resource     sprite_gemini  https://assets.petdex.dev/pets/hakimi-a8a2cb9c609f/sprite.webp
// @resource     sprite_claude  https://assets.petdex.dev/pets/claude-daxiaojie-9559d32ae434/sprite.webp
// @connect      assets.petdex.dev
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_getResourceURL
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @run-at       document-start
// @noframes
// ==/UserScript==
// Sprites via Petdex (gpt-bailong #5308, claude-daxiaojie #5309, hakimi-2 #5310)
// Code license: MIT

(function () {
  "use strict";

  if (window.top !== window.self) return;

  const HOST = location.hostname.toLowerCase();
  const SITE = HOST.includes("gemini.google.com")
    ? "gemini"
    : HOST.includes("chatgpt.com") || HOST.includes("chat.openai.com")
      ? "chatgpt"
      : HOST.includes("claude.ai")
        ? "claude"
        : null;

  if (!SITE) return;

  const GUARD_KEY = "__AI_MASCOT_QUOTA_MOUNTED__";
  const win = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;

  const GEMINI_ICON_URL =
    "https://www.gstatic.com/lamda/images/gemini_sparkle_aurora_33f86dc0c0257da337c63.svg";
  const ICON_OPENAI =
    "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";
  const ICON_CLAUDE =
    "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z";

  const ICON_SWITCH_ACCOUNT =
    "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z";
  const ICON_REFRESH =
    "M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z";
  const ICON_SETTINGS =
    "M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.31-.07.63-.07.94s.02.63.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z";
  const ICON_CLOSE =
    "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z";
  const ICON_TOGGLE_BUBBLE =
    "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z";
  const ICON_TOGGLE_MASCOT =
    "M12 2a5 5 0 0 0-5 5v2H5a2 2 0 0 0-2 2v5a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-5a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5zm-2.5 9.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm5 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z";

  const CELL_W = 192;
  const CELL_H = 208;
  const BUBBLE_SIZE = 38;

  const DRAGON_ANIMATIONS = {
    idle: { row: 0, columns: 6, durations: [280, 110, 110, 140, 140, 320] },
    sleep: { row: 0, columns: 6, durations: [280, 110, 110, 140, 140, 320], speed: 0.35 },
    tired: { row: 6, columns: 6, durations: [150, 150, 150, 150, 150, 260], speed: 0.7 },
    low: { row: 5, columns: 8, durations: [140, 140, 140, 140, 140, 140, 140, 240] },
    depleted: { row: 5, columns: 8, durations: [140, 140, 140, 140, 140, 140, 140, 240], speed: 0.5 },
    thinking: { row: 6, columns: 6, durations: [150, 150, 150, 150, 150, 260] },
    working: { row: 7, columns: 6, durations: [120, 120, 120, 120, 120, 220] },
    complete: { row: 8, columns: 6, durations: [150, 150, 150, 150, 150, 280] },
    recover: { row: 4, columns: 5, durations: [140, 140, 140, 140, 280] },
    interact: { row: 3, columns: 4, durations: [140, 140, 140, 280] },
    "drag-right": { row: 1, columns: 8, durations: [120, 120, 120, 120, 120, 120, 120, 220] },
    "drag-left": { row: 2, columns: 8, durations: [120, 120, 120, 120, 120, 120, 120, 220] }
  };

  const FRAME_STABILIZE = {
    chatgpt: {
      1: [[6, 0], [7, 0], [11, 0], [7, 0], [4, 0], [7, 0], [11, 0], [4, 0]],
      2: [[1, 0], [3, 0], [-1, 0], [0, 0], [3, 0], [1, 0], [-1, 0], [3, 0]],
      3: [[-1, 0], [-1, 0], [-1, 0], [-1, 0]],
      4: [[0, 0], [0, 0], [1, 0], [0, 0], [0, 0]],
      5: [[1, 0], [1, 0], [2, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0]],
      6: [[0, 0], [0, 0], [0, 0], [-1, 1], [0, 0], [0, 0]],
      8: [[0, 0], [0, 0], [1, 0], [0, 0], [0, 0], [1, 0]]
    },
    gemini: {
      1: [[2, 0], [-1, 0], [4, 0], [3, 0], [5, 0], [-1, 0], [5, 0], [3, 0]],
      2: [[4, 0], [6, 0], [8, 0], [2, 0], [3, 0], [6, 0], [6, 0], [0, 0]],
      3: [[0, 0], [0, 0], [-2, 0], [0, 0]],
      4: [[1, 0], [2, 0], [1, 0], [1, 0], [1, 0]],
      5: [[2, 0], [2, 0], [2, -1], [1, 0], [1, -3], [1, 0], [1, 0], [2, 0]],
      6: [[2, 0], [3, 0], [2, -1], [2, -1], [2, -1], [2, 0]],
      7: [[3, 0], [3, 0], [3, 0], [3, 0], [3, 0], [3, 0]],
      8: [[6, 0], [5, 0], [4, 0], [3, 0], [3, 0], [3, 0]]
    },
    claude: {
      1: [[3, 0], [-5, 0], [2, 0], [5, 0], [-2, 0], [-7, 0], [2, 0], [1, 0]],
      2: [[-3, 0], [6, 0], [4, 0], [-3, 0], [8, 0], [9, 0], [3, 0], [-2, 0]],
      3: [[1, 0], [1, 0], [1, 0], [1, 0]],
      4: [[1, 0], [2, 0], [1, 0], [1, 0], [1, 0]],
      5: [[1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0]],
      6: [[1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0]],
      7: [[2, 0], [2, 0], [2, 0], [2, 0], [2, 0], [2, 0]],
      8: [[1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0]]
    }
  };

  const SPRITE_SOURCES = {
    chatgpt: {
      resource: "sprite_chatgpt",
      url: "https://assets.petdex.dev/pets/gpt-bailong-0c0ba654fa67/sprite.webp"
    },
    gemini: {
      resource: "sprite_gemini",
      url: "https://assets.petdex.dev/pets/hakimi-a8a2cb9c609f/sprite.webp"
    },
    claude: {
      resource: "sprite_claude",
      url: "https://assets.petdex.dev/pets/claude-daxiaojie-9559d32ae434/sprite.webp"
    }
  };

  const CHARACTER_PROFILES = {
    chatgpt: {
      id: "chatgpt",
      nameZh: "GPT 龙娘",
      nameEn: "GPT Dragon Girl",
      accentLight: "#0d8c6a",
      accentDark: "#2bb489",
      animations: DRAGON_ANIMATIONS,
      aboutZh: "素材：GPT 龙娘 · Petdex #5308",
      aboutEn: "Art: GPT Dragon Girl · Petdex #5308",
      restoredZh: "已恢复 GPT 龙娘",
      restoredEn: "GPT Dragon Girl restored",
      lowZh: "额度偏低，龙娘有点累了",
      lowEn: "Quota is low — the dragon is tired",
      depletedZh: "额度已耗尽，等待重置吧",
      depletedEn: "Quota depleted — waiting for reset",
      recoveredZh: "额度恢复了，龙娘精神多了！",
      recoveredEn: "Quota recovered — the dragon is happy again!"
    },
    gemini: {
      id: "gemini",
      nameZh: "Gemini 猫娘",
      nameEn: "Gemini Catgirl",
      accentLight: "#6d5ce7",
      accentDark: "#a78bfa",
      animations: DRAGON_ANIMATIONS,
      aboutZh: "素材：哈基米（Gemini 娘）by Julyfish · Petdex",
      aboutEn: "Art: Hakimi (Gemini) by Julyfish · Petdex",
      restoredZh: "已恢复 Gemini 猫娘",
      restoredEn: "Gemini Catgirl restored",
      lowZh: "额度偏低，猫娘有点困了",
      lowEn: "Quota is low — the cat is getting sleepy",
      depletedZh: "额度已耗尽，猫娘先打个盹",
      depletedEn: "Quota depleted — taking a quick nap",
      recoveredZh: "额度恢复啦，猫娘满血复活！",
      recoveredEn: "Quota recovered — full energy again!"
    },
    claude: {
      id: "claude",
      nameZh: "Claude 大小姐",
      nameEn: "Claude Miss",
      accentLight: "#c96442",
      accentDark: "#d97757",
      animations: DRAGON_ANIMATIONS,
      aboutZh: "素材：Claude 大小姐 by Julyfish · Petdex",
      aboutEn: "Art: Claude Miss by Julyfish · Petdex",
      restoredZh: "已恢复 Claude 大小姐",
      restoredEn: "Claude Miss restored",
      lowZh: "额度偏低，稍微休息一下吧",
      lowEn: "Quota is low — time for a short break",
      depletedZh: "额度已耗尽，等待窗口重置",
      depletedEn: "Quota depleted — waiting for reset",
      recoveredZh: "额度已恢复，可以继续了",
      recoveredEn: "Quota recovered — ready to continue"
    }
  };

  const SITE_NAME = { gemini: "Gemini", chatgpt: "ChatGPT", claude: "Claude" }[SITE];

  // --- 1. 底层网络拦截 (document-start) ---
  const netState = {
    geminiApiUrl: null,
    geminiAt: "",
    geminiLastAccountKey: "",
    gptToken: "",
    gptAccountId: "",
    gptWorkspaces: [],
    claudeOrgId: "",
    claudeOrgs: [],
    onFirstAuth: null
  };

  function extractUrl(input) {
    if (typeof input === "string") return input;
    if (input && typeof input.url === "string") return input.url;
    if (input && typeof input.href === "string") return input.href;
    return "";
  }

  function readHeader(headers, targetName) {
    if (!headers) return null;
    const lower = targetName.toLowerCase();
    if (typeof headers.get === "function") return headers.get(targetName) || headers.get(lower);
    if (Array.isArray(headers)) {
      for (const pair of headers) {
        if (pair && String(pair[0]).toLowerCase() === lower) return pair[1];
      }
      return null;
    }
    if (typeof headers === "object") {
      for (const k of Object.keys(headers)) {
        if (k.toLowerCase() === lower) return headers[k];
      }
    }
    return null;
  }

  function getWizValue(key) {
    try {
      if (win.WIZ_global_data && win.WIZ_global_data[key]) return String(win.WIZ_global_data[key]);
    } catch {}
    try {
      const reg = new RegExp(`"${key}"\\s*:\\s*"([^"]+)"`);
      for (let i = 0; i < document.scripts.length; i++) {
        const txt = document.scripts[i].textContent;
        if (txt && txt.includes(key)) {
          const m = txt.match(reg);
          if (m) return m[1];
        }
      }
    } catch {}
    return null;
  }

  function getGeminiAccountPrefix(pathname = location.pathname) {
    const pathMatch = (pathname || "").match(/^(\/u\/[^/]+)/);
    if (pathMatch) return pathMatch[1];
    if (/^\/(app|usage|gems|extensions|saved-info|updates)(\/|$)/.test(pathname || "")) return "";
    const ept = getWizValue("eptZe");
    if (ept) {
      const eptMatch = ept.match(/^(\/u\/[^/]+)/);
      if (eptMatch) return eptMatch[1];
    }
    return "";
  }

  function handleIntercept(rawUrl, init, requestObj) {
    if (!rawUrl) return;

    if (SITE === "gemini" && rawUrl.includes("batchexecute")) {
      try {
        const urlObj = new URL(rawUrl, location.href);
        if (urlObj.searchParams.get("rpcids") === "jSf9Qc") return;
        if (getGeminiAccountPrefix(urlObj.pathname) !== getGeminiAccountPrefix()) return;

        const body = init?.body;
        if (body) {
          const bodyStr =
            typeof body === "string"
              ? body
              : body instanceof URLSearchParams
                ? body.toString()
                : "";
          const atMatch = bodyStr.match(/(?:^|&)at=([^&]+)/);
          if (atMatch) {
            try {
              netState.geminiAt = decodeURIComponent(atMatch[1]);
            } catch {}
          }
        }

        urlObj.searchParams.set("rpcids", "jSf9Qc");
        urlObj.searchParams.set("rt", "c");
        const isFirst = !netState.geminiApiUrl;
        netState.geminiApiUrl = urlObj.toString();
        if (isFirst && netState.onFirstAuth) netState.onFirstAuth();
      } catch {}
      return;
    }

    if (SITE === "chatgpt" && rawUrl.includes("/backend-api/")) {
      try {
        const auth =
          readHeader(init?.headers, "authorization") ||
          readHeader(requestObj?.headers, "authorization");
        const accId =
          readHeader(init?.headers, "chatgpt-account-id") ||
          readHeader(requestObj?.headers, "chatgpt-account-id");
        if (auth && /^Bearer\s+/i.test(auth)) {
          const token = auth.replace(/^Bearer\s+/i, "").trim();
          if (token && token !== netState.gptToken) {
            const isFirst = !netState.gptToken;
            netState.gptToken = token;
            if (isFirst && netState.onFirstAuth) netState.onFirstAuth();
          }
        }
        if (accId) netState.gptAccountId = String(accId).trim();
      } catch {}
      return;
    }

    if (SITE === "claude" && rawUrl.includes("/api/organizations/")) {
      const m = rawUrl.match(/\/api\/organizations\/([0-9a-f-]{32,36})/i);
      if (m && m[1] && m[1] !== netState.claudeOrgId) {
        const isFirst = !netState.claudeOrgId;
        netState.claudeOrgId = m[1];
        if (isFirst && netState.onFirstAuth) netState.onFirstAuth();
      }
    }
  }

  const origFetch = win.fetch ? win.fetch.bind(win) : window.fetch.bind(window);
  try {
    win.fetch = async function (...args) {
      const reqObj = args[0] && typeof args[0] === "object" ? args[0] : null;
      handleIntercept(extractUrl(args[0]), args[1], reqObj);
      return origFetch(...args);
    };
  } catch {}

  try {
    const origXhrOpen = win.XMLHttpRequest.prototype.open;
    const origXhrSetHeader = win.XMLHttpRequest.prototype.setRequestHeader;
    const origXhrSend = win.XMLHttpRequest.prototype.send;

    win.XMLHttpRequest.prototype.open = function (method, url) {
      this._aiMascotUrl = extractUrl(url);
      this._aiMascotHeaders = {};
      handleIntercept(this._aiMascotUrl, null, null);
      return origXhrOpen.apply(this, arguments);
    };
    win.XMLHttpRequest.prototype.setRequestHeader = function (name, value) {
      if (this._aiMascotHeaders && name) {
        this._aiMascotHeaders[String(name).toLowerCase()] = value;
      }
      return origXhrSetHeader.apply(this, arguments);
    };
    win.XMLHttpRequest.prototype.send = function (body) {
      if (this._aiMascotUrl) {
        handleIntercept(this._aiMascotUrl, { headers: this._aiMascotHeaders, body }, null);
      }
      return origXhrSend.apply(this, arguments);
    };
  } catch {}

  // --- 2. 国际化文案 ---
  const I18N = {
    zh: {
      fiveHour: "5 小时",
      weekly: "每周",
      thirtyDay: "30 天",
      windowGeneric: "额度窗口",
      remaining: "剩余",
      resetIn: "重置于",
      lastSync: "最近同步",
      stale: "已过期",
      fresh: "有效",
      unknown: "未知",
      unavailable: "不可用",
      quotaTitle: "额度详情",
      noQuota: "暂无可用额度数据",
      noWindows: "当前账户未返回额度窗口",
      syncFailed: "同步失败",
      refresh: "刷新",
      refreshing: "刷新中…",
      settings: "设置",
      judgeHint: "状态按最低剩余额度窗口判断",
      soon: "即将重置",
      showPet: "切为看板娘",
      hidePet: "切为气泡",
      visible: "显示模式",
      modeBubble: "气泡",
      modeMascot: "看板娘",
      size: "大小",
      lockPosition: "锁定位置",
      resetPosition: "重置位置",
      animations: "动画",
      motionMode: "动作版本",
      motionEnhanced: "改版",
      motionOriginal: "原版",
      smoothMotion: "平滑插帧",
      showQuotaText: "显示额度角标",
      showBars: "显示进度条",
      refreshInterval: "刷新间隔",
      lowQuotaAlert: "低额度提醒",
      edgeBar: "边缘进度条",
      barTop: "顶部",
      barBottom: "底部",
      barHidden: "隐藏",
      theme: "主题",
      themeAuto: "跟随系统",
      themeLight: "浅色",
      themeDark: "深色",
      language: "语言",
      auto: "跟随浏览器",
      close: "关闭",
      switchAccount: "切换账号",
      accountSection: "账号",
      switchLogin: "切号登录",
      sec: "秒",
      min: "分钟",
      hours: "小时",
      days: "天",
      menuShow: "显示看板娘",
      menuHide: "隐藏看板娘",
      menuSettings: "看板娘设置",
      menuRefresh: "立即刷新额度",
      menuResetPos: "重置看板娘位置"
    },
    en: {
      fiveHour: "5-hour",
      weekly: "Weekly",
      thirtyDay: "30-day",
      windowGeneric: "Quota window",
      remaining: "left",
      resetIn: "Resets in",
      lastSync: "Last sync",
      stale: "Stale",
      fresh: "Fresh",
      unknown: "Unknown",
      unavailable: "Unavailable",
      quotaTitle: "Usage details",
      noQuota: "No quota data yet",
      noWindows: "No quota windows returned",
      syncFailed: "Sync failed",
      refresh: "Refresh",
      refreshing: "Refreshing…",
      settings: "Settings",
      judgeHint: "State follows the lowest remaining window",
      soon: "Resetting soon",
      showPet: "Switch to mascot",
      hidePet: "Switch to bubble",
      visible: "Mode",
      modeBubble: "Bubble",
      modeMascot: "Mascot",
      size: "Size",
      lockPosition: "Lock position",
      resetPosition: "Reset position",
      animations: "Animations",
      motionMode: "Motion",
      motionEnhanced: "Enhanced",
      motionOriginal: "Original",
      smoothMotion: "Smooth motion",
      showQuotaText: "Show quota badge",
      showBars: "Show progress bars",
      refreshInterval: "Refresh interval",
      lowQuotaAlert: "Low quota alerts",
      edgeBar: "Edge bar",
      barTop: "Top",
      barBottom: "Bottom",
      barHidden: "Off",
      theme: "Theme",
      themeAuto: "System",
      themeLight: "Light",
      themeDark: "Dark",
      language: "Language",
      auto: "Browser default",
      close: "Close",
      switchAccount: "Switch account",
      accountSection: "Accounts",
      switchLogin: "Sign in",
      sec: "s",
      min: "m",
      hours: "h",
      days: "d",
      menuShow: "Show Mascot",
      menuHide: "Hide Mascot",
      menuSettings: "Mascot Settings",
      menuRefresh: "Refresh Quota Now",
      menuResetPos: "Reset Mascot Position"
    }
  };

  function resolveLanguage(pref) {
    if (pref === "zh-CN" || pref === "en") return pref;
    const lang = (
      document.documentElement.lang ||
      (typeof navigator !== "undefined" ? navigator.language : "") ||
      ""
    ).toLowerCase();
    return lang.startsWith("zh") ? "zh-CN" : "en";
  }

  function t(pref, key) {
    const dict = resolveLanguage(pref) === "zh-CN" ? I18N.zh : I18N.en;
    return dict[key] ?? I18N.en[key] ?? key;
  }

  function resolveCharacterId() {
    return SITE;
  }

  function getCharacterProfile() {
    return CHARACTER_PROFILES[SITE] || CHARACTER_PROFILES.chatgpt;
  }

  function charLine(pref, field) {
    const p = getCharacterProfile();
    const isZh = resolveLanguage(pref) === "zh-CN";
    return p[field + (isZh ? "Zh" : "En")] || "";
  }

  function windowName(pref, minutes) {
    if (minutes === null || minutes === undefined) return t(pref, "windowGeneric");
    if (minutes <= 360) return t(pref, "fiveHour");
    if (minutes <= 11520) return t(pref, "weekly");
    if (minutes >= 4e4 && minutes <= 45e3) return t(pref, "thirtyDay");
    return `${minutes}${t(pref, "min")}`;
  }

  function formatDuration(pref, ms) {
    if (ms <= 0) return t(pref, "soon");
    const totalSec = Math.ceil(ms / 1e3);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const sep = resolveLanguage(pref) === "zh-CN" ? "" : " ";
    if (d > 0) return `${d}${t(pref, "days")}${sep}${h}${t(pref, "hours")}`;
    if (h > 0) return `${h}${t(pref, "hours")}${sep}${m}${t(pref, "min")}`;
    if (m > 0) return `${m}${t(pref, "min")}${sep}${s}${t(pref, "sec")}`;
    return `${s}${t(pref, "sec")}`;
  }

  function formatClock(pref, epochMs) {
    try {
      return new Intl.DateTimeFormat(resolveLanguage(pref), {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(epochMs));
    } catch {
      return new Date(epochMs).toLocaleString();
    }
  }

  // --- 3. 存储 ---
  const STORAGE_KEYS = {
    settings: `ai-mascot.settings.v1.${SITE}`,
    position: `ai-mascot.position.v1.${SITE}`,
    bubblePos: `ai-mascot.bubble.v1.${SITE}`,
    menuPos: `ai-mascot.menu.v1.${SITE}`,
    quotaCache: `ai-mascot.quotaCache.v1.${SITE}`,
    geminiAccounts: "ai_usage_gemini_accounts_v2"
  };

  const DEFAULT_SETTINGS = {
    visible: true,
    size: 168,
    locked: false,
    animations: true,
    motionMode: "original",
    smoothMotion: true,
    showQuotaText: true,
    showBars: true,
    refreshIntervalSec: 60,
    lowQuotaAlert: true,
    barPos: "top",
    themeMode: "auto",
    language: "auto"
  };

  function hasGM() {
    try {
      return typeof GM_getValue === "function" && typeof GM_setValue === "function";
    } catch {
      return false;
    }
  }

  function readValue(key, fallback) {
    try {
      if (hasGM()) return GM_getValue(key, fallback);
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeValue(key, value) {
    try {
      if (hasGM()) GM_setValue(key, value);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function asNumber(value, fallback, min, max) {
    const n = typeof value === "number" ? value : Number(value);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  function loadSettings() {
    const raw = readValue(STORAGE_KEYS.settings, {});
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SETTINGS };
    const lang = raw.language;
    const bp = raw.barPos;
    const tm = raw.themeMode;
    return {
      visible: typeof raw.visible === "boolean" ? raw.visible : DEFAULT_SETTINGS.visible,
      size: asNumber(raw.size, DEFAULT_SETTINGS.size, 96, 320),
      locked: typeof raw.locked === "boolean" ? raw.locked : DEFAULT_SETTINGS.locked,
      animations: typeof raw.animations === "boolean" ? raw.animations : DEFAULT_SETTINGS.animations,
      motionMode:
        raw.motionMode === "original" || raw.motionMode === "enhanced"
          ? raw.motionMode
          : DEFAULT_SETTINGS.motionMode,
      smoothMotion:
        typeof raw.smoothMotion === "boolean" ? raw.smoothMotion : DEFAULT_SETTINGS.smoothMotion,
      showQuotaText:
        typeof raw.showQuotaText === "boolean" ? raw.showQuotaText : DEFAULT_SETTINGS.showQuotaText,
      showBars: typeof raw.showBars === "boolean" ? raw.showBars : DEFAULT_SETTINGS.showBars,
      refreshIntervalSec: asNumber(raw.refreshIntervalSec, DEFAULT_SETTINGS.refreshIntervalSec, 30, 600),
      lowQuotaAlert:
        typeof raw.lowQuotaAlert === "boolean" ? raw.lowQuotaAlert : DEFAULT_SETTINGS.lowQuotaAlert,
      barPos: bp === "top" || bp === "bottom" || bp === "hidden" ? bp : "top",
      themeMode: tm === "auto" || tm === "light" || tm === "dark" ? tm : "auto",
      language: lang === "en" || lang === "zh-CN" || lang === "auto" ? lang : "auto"
    };
  }

  function saveSettings(settings) {
    writeValue(STORAGE_KEYS.settings, settings);
  }

  function encodeCornerPos(x, y, w, h) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxX = Math.max(0, vw - w);
    const maxY = Math.max(0, vh - h);
    const cx = clamp(x, 0, maxX);
    const cy = clamp(y, 0, maxY);
    const anchorH = cx + w / 2 >= vw / 2 ? "right" : "left";
    const anchorV = cy + h / 2 >= vh / 2 ? "bottom" : "top";
    const dx = anchorH === "right" ? Math.max(0, vw - w - cx) : Math.max(0, cx);
    const dy = anchorV === "bottom" ? Math.max(0, vh - h - cy) : Math.max(0, cy);
    return {
      x: Math.round(cx),
      y: Math.round(cy),
      h: anchorH,
      v: anchorV,
      dx: Math.round(dx),
      dy: Math.round(dy)
    };
  }

  function resolveCornerPos(pos, w, h, pad = 0) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxX = Math.max(pad, vw - w - pad);
    const maxY = Math.max(pad, vh - h - pad);
    if (
      pos &&
      (pos.h === "left" || pos.h === "right") &&
      (pos.v === "top" || pos.v === "bottom") &&
      Number.isFinite(pos.dx) &&
      Number.isFinite(pos.dy)
    ) {
      const rawX = pos.h === "right" ? vw - w - pos.dx : pos.dx;
      const rawY = pos.v === "bottom" ? vh - h - pos.dy : pos.dy;
      return {
        ...pos,
        x: Math.round(clamp(rawX, pad, maxX)),
        y: Math.round(clamp(rawY, pad, maxY))
      };
    }
    const enc = encodeCornerPos(pos?.x ?? pad, pos?.y ?? pad, w, h);
    return {
      ...enc,
      x: Math.round(clamp(enc.x, pad, maxX)),
      y: Math.round(clamp(enc.y, pad, maxY))
    };
  }

  function loadPosition() {
    const raw = readValue(STORAGE_KEYS.position, null);
    if (!raw || typeof raw !== "object") return null;
    if (!Number.isFinite(raw.x) || !Number.isFinite(raw.y)) return null;
    const base = { x: Number(raw.x), y: Number(raw.y) };
    if (
      (raw.h === "left" || raw.h === "right") &&
      (raw.v === "top" || raw.v === "bottom") &&
      Number.isFinite(raw.dx) &&
      Number.isFinite(raw.dy)
    ) {
      base.h = raw.h;
      base.v = raw.v;
      base.dx = Number(raw.dx);
      base.dy = Number(raw.dy);
    }
    return base;
  }

  function savePosition(pos) {
    writeValue(STORAGE_KEYS.position, pos);
  }

  function loadBubblePos() {
    const raw = readValue(STORAGE_KEYS.bubblePos, null);
    if (!raw || typeof raw !== "object") return null;
    return {
      side: raw.side === "left" ? "left" : "right",
      top: Number.isFinite(raw.top) ? Number(raw.top) : null,
      v: raw.v === "top" || raw.v === "bottom" ? raw.v : null,
      dy: Number.isFinite(raw.dy) ? Number(raw.dy) : null
    };
  }

  function saveBubblePos(pos) {
    writeValue(STORAGE_KEYS.bubblePos, pos);
  }

  function loadMenuPos() {
    const raw = readValue(STORAGE_KEYS.menuPos, null);
    if (!raw || typeof raw !== "object") return null;
    const x = Number(raw.x);
    const y = Number(raw.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    const base = { x, y };
    if (
      (raw.h === "left" || raw.h === "right") &&
      (raw.v === "top" || raw.v === "bottom") &&
      Number.isFinite(raw.dx) &&
      Number.isFinite(raw.dy)
    ) {
      base.h = raw.h;
      base.v = raw.v;
      base.dx = Number(raw.dx);
      base.dy = Number(raw.dy);
    }
    return base;
  }

  function saveMenuPos(pos) {
    writeValue(STORAGE_KEYS.menuPos, pos);
  }

  function defaultMenuPos() {
    const w = Math.min(228, window.innerWidth - 16);
    if (window.innerWidth < 768) {
      return encodeCornerPos(Math.max(8, Math.round((window.innerWidth - w) / 2)), 68, w, 160);
    }
    return encodeCornerPos(
      Math.max(10, window.innerWidth - w - 24),
      Math.max(64, Math.min(window.innerHeight - 460, 96)),
      w,
      160
    );
  }

  function loadQuotaCache() {
    const raw = readValue(STORAGE_KEYS.quotaCache, null);
    if (!raw || typeof raw !== "object" || typeof raw.updatedAt !== "number") return null;
    return raw;
  }

  function saveQuotaCache(cache) {
    writeValue(STORAGE_KEYS.quotaCache, cache);
  }

  // --- 4. 页面状态检测 (三端适配) ---
  const SITE_SELECTORS = {
    chatgpt: {
      prompt: '#prompt-textarea, textarea[placeholder], [contenteditable="true"][role="textbox"]',
      composerFallback: "form",
      stopButton:
        'button[data-testid="stop-button"], button[data-testid*="stop" i], button[aria-label*="Stop" i], button[aria-label*="停止"], button[title*="Stop" i], button[aria-label*="Cancel generation" i]',
      busy: '[data-is-streaming="true"], .result-streaming, main [aria-busy="true"]',
      lastMessage: 'article[data-turn="assistant"], [data-message-author-role="assistant"], article',
      appRoot: "#root, main"
    },
    gemini: {
      prompt: '.ql-editor, rich-textarea, [contenteditable="true"][role="textbox"], textarea',
      composerFallback: "input-container, form, main",
      stopButton:
        'button[aria-label*="Stop" i], button[aria-label*="停止"], button[aria-label*="取消"], button.stop, .stop-icon, mat-icon[data-mat-icon-name="stop"], mat-icon[fonticon="stop"], button[mattooltip*="Stop" i], button[mattooltip*="停止"]',
      busy: 'model-response [aria-busy="true"], .response-container-content[aria-busy="true"], .avatar_spinner_animation, .loading-indicator, mat-progress-bar',
      lastMessage: "model-response, message-content, .response-container",
      appRoot: "chat-app, main, body"
    },
    claude: {
      prompt: '[contenteditable="true"].ProseMirror, [contenteditable="true"][role="textbox"], textarea',
      composerFallback: "fieldset, form, main",
      stopButton:
        'button[aria-label*="Stop" i], button[aria-label*="停止"], button[data-testid*="stop" i], button[aria-label*="Cancel" i]',
      busy: '[data-is-streaming="true"], main [aria-busy="true"], [data-testid*="streaming" i]',
      lastMessage: '[data-is-streaming], .font-claude-response, .font-claude-message, [data-testid*="chat-message"]',
      appRoot: "main, body"
    }
  };

  const THINKING_RE = /^(?:thinking|reasoning|deep research|analyzing|pro thinking|正在思考|深度思考中?|思考中|推理中)/i;

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function hasVisibleSelector(root, selector) {
    if (!root || !selector) return false;
    const nodes = root.querySelectorAll(selector);
    for (let i = 0; i < nodes.length; i++) {
      if (isElementVisible(nodes[i])) return true;
    }
    return false;
  }

  class PageStatusDetector {
    constructor(options) {
      this.options = options;
      this.sel = SITE_SELECTORS[SITE] || SITE_SELECTORS.chatgpt;
      this.startDebounceMs = options.startDebounceMs ?? 200;
      this.endDebounceMs = options.endDebounceMs ?? 700;
      this.status = "idle";
      this.composerObserver = null;
      this.rootObserver = null;
      this.composer = null;
      this.pendingTimer = null;
      this.pendingTarget = null;
      this.scanTimer = null;
      this.pollTimer = null;
      this.destroyed = false;
    }

    start() {
      this.bind();
      this.scheduleScan(150);
      this.pollTimer = setInterval(() => {
        if (this.destroyed) return;
        if (!this.composer || !this.composer.isConnected) {
          this.bindComposer(true);
        }
        this.evaluate();
      }, 800);
    }

    destroy() {
      this.destroyed = true;
      this.composerObserver?.disconnect();
      this.rootObserver?.disconnect();
      if (this.pendingTimer !== null) clearTimeout(this.pendingTimer);
      if (this.scanTimer !== null) clearTimeout(this.scanTimer);
      if (this.pollTimer !== null) clearInterval(this.pollTimer);
    }

    rescan() {
      if (this.destroyed) return;
      this.bindComposer(true);
      this.scheduleScan(0);
    }

    bind() {
      const root = document.querySelector(this.sel.appRoot);
      if (root && !this.rootObserver) {
        this.rootObserver = new MutationObserver(() => {
          if (!this.composer || !this.composer.isConnected) {
            this.bindComposer(true);
          }
          this.scheduleScan(60);
        });
        this.rootObserver.observe(root, { childList: true, subtree: false });
      }
      this.bindComposer(false);
    }

    findComposer() {
      const prompt = document.querySelector(this.sel.prompt);
      if (prompt) {
        const form = prompt.closest("form, fieldset, input-container");
        if (form) return form;
        return prompt.parentElement?.parentElement ?? prompt;
      }
      return document.querySelector(this.sel.composerFallback);
    }

    bindComposer(force) {
      const next = this.findComposer();
      if (!force && next === this.composer && next?.isConnected) return;
      this.composerObserver?.disconnect();
      this.composerObserver = null;
      this.composer = next;
      if (!next) return;
      this.composerObserver = new MutationObserver(() => this.scheduleScan(40));
      this.composerObserver.observe(next, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["aria-label", "aria-busy", "title", "data-testid", "data-is-streaming", "disabled", "class"]
      });
    }

    scheduleScan(delay) {
      if (this.destroyed || this.scanTimer !== null) return;
      this.scanTimer = setTimeout(() => {
        this.scanTimer = null;
        this.evaluate();
      }, delay);
    }

    hasThinkingText(container) {
      if (!container) return false;
      const candidates = container.querySelectorAll("span, div, p, small, button");
      const limit = Math.min(candidates.length, 80);
      for (let i = 0; i < limit; i++) {
        const node = candidates[i];
        const text = (node.textContent ?? "").trim();
        if (text.length === 0 || text.length > 36) continue;
        if (THINKING_RE.test(text) && isElementVisible(node)) {
          return true;
        }
      }
      return false;
    }

    detect() {
      const composer = (this.composer && this.composer.isConnected) ? this.composer : this.findComposer();
      const hasStop = hasVisibleSelector(composer, this.sel.stopButton) || hasVisibleSelector(document, this.sel.stopButton);
      const hasBusy = hasVisibleSelector(document, this.sel.busy);
      if (!hasStop && !hasBusy) return "idle";

      const messages = this.sel.lastMessage ? document.querySelectorAll(this.sel.lastMessage) : [];
      const lastMsg = messages.length > 0 ? messages[messages.length - 1] : null;
      if (this.hasThinkingText(lastMsg) || this.hasThinkingText(composer)) {
        return "thinking";
      }
      return "generating";
    }

    evaluate() {
      const next = this.detect();
      if (next === this.status) {
        if (this.pendingTimer !== null) {
          clearTimeout(this.pendingTimer);
          this.pendingTimer = null;
          this.pendingTarget = null;
        }
        return;
      }
      if (this.pendingTimer !== null && this.pendingTarget === next) {
        return;
      }
      if (this.pendingTimer !== null) clearTimeout(this.pendingTimer);
      this.pendingTarget = next;
      const delay = next === "idle" ? this.endDebounceMs : this.startDebounceMs;
      this.pendingTimer = setTimeout(() => {
        this.pendingTimer = null;
        this.pendingTarget = null;
        const confirmed = this.detect();
        if (confirmed === this.status) return;
        if (confirmed === "idle" && next !== "idle") return;
        this.status = confirmed;
        this.options.onChange(confirmed);
      }, delay);
    }
  }

  // --- 5. 桌宠状态机 ---
  function quotaSeverity(quota) {
    if (!quota) return null;
    if (quota.exhausted) return 3;
    const min = quota.minRemaining;
    if (min === null || min === undefined) return null;
    if (min <= 0) return 3;
    if (min < 20) return 2;
    if (min < 50) return 1;
    return 0;
  }

  function quotaState(quota, now, idleSince) {
    const sev = quotaSeverity(quota);
    if (sev === null || sev === 0) {
      return now - idleSince > 5 * 60 * 1e3 ? "sleep" : "idle";
    }
    if (sev === 1) return "tired";
    if (sev === 2) return "low";
    return "depleted";
  }

  function resolveState(ctx) {
    if (ctx.dragging === "right") return "drag-right";
    if (ctx.dragging === "left") return "drag-left";
    if (ctx.transient && ctx.now < ctx.transient.until) return ctx.transient.name;
    if (ctx.work === "thinking") return "thinking";
    if (ctx.work === "generating") return "working";
    return quotaState(ctx.quota, ctx.now, ctx.idleSince);
  }

  class PetStateMachine {
    constructor(now = Date.now) {
      this.now = now;
      this.transient = null;
      this.work = "idle";
      this.dragging = null;
      this.quota = null;
      this.lastSeverity = null;
      this.current = "idle";
      this.currentSince = 0;
      this.idleSince = now();
    }

    setWork(status) {
      if (this.work === status) return;
      const previous = this.work;
      this.work = status;
      if (previous !== "idle" && status === "idle") {
        this.playTransient("complete", 1500);
      }
      this.idleSince = this.now();
      this.recompute(true);
    }

    setQuota(snapshot) {
      const prevSeverity = this.lastSeverity;
      const nextSeverity = quotaSeverity(snapshot);
      this.quota = snapshot;
      this.idleSince = this.now();
      if (
        prevSeverity !== null &&
        nextSeverity !== null &&
        nextSeverity < prevSeverity &&
        nextSeverity <= 1
      ) {
        this.playTransient("recover", 2200);
      }
      this.lastSeverity = nextSeverity;
      this.recompute(true);
    }

    setDragging(direction) {
      if (this.dragging === direction) return;
      this.dragging = direction;
      this.idleSince = this.now();
      this.recompute(true);
    }

    interact() {
      this.idleSince = this.now();
      this.playTransient("interact", 1500);
      this.recompute(true);
    }

    tick() {
      return this.recompute(false);
    }

    playTransient(name, durationMs) {
      this.transient = { name, until: this.now() + durationMs };
    }

    recompute(force) {
      const now = this.now();
      if (this.transient && now >= this.transient.until) this.transient = null;
      const next = resolveState({
        quota: this.quota,
        work: this.work,
        dragging: this.dragging,
        transient: this.transient,
        idleSince: this.idleSince,
        now
      });
      if (!force && next === this.current && this.current !== "sleep" && this.current !== "idle") {
        return this.current;
      }
      if (next !== this.current) {
        this.current = next;
        this.currentSince = now;
      }
      return this.current;
    }
  }

  // --- 6. 三端额度获取与账号切换 ---
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), Math.max(min, max));
  }

  function record(v) {
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  }

  function finiteNumber(v) {
    return typeof v === "number" && Number.isFinite(v) ? v : null;
  }

  function getGeminiAuthUser() {
    try {
      return new URLSearchParams(location.search).get("authuser");
    } catch {
      return null;
    }
  }

  function getCurrentGeminiIndex() {
    const m = getGeminiAccountPrefix().match(/^\/u\/(\d+)$/);
    if (m) return parseInt(m[1], 10);
    const au = getGeminiAuthUser();
    if (au !== null && /^\d+$/.test(au)) return parseInt(au, 10);
    return 0;
  }

  function getSavedGeminiAccounts() {
    let list = [0, 1];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.geminiAccounts);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          list = parsed.map((n) => parseInt(n, 10)).filter((n) => Number.isInteger(n) && n >= 0);
        }
      }
    } catch {}
    const cur = getCurrentGeminiIndex();
    if (!list.includes(cur)) list.push(cur);
    list = Array.from(new Set(list)).sort((a, b) => a - b);
    try {
      localStorage.setItem(STORAGE_KEYS.geminiAccounts, JSON.stringify(list));
    } catch {}
    return list;
  }

  function switchGeminiAccount(idx) {
    const num = parseInt(idx, 10);
    if (!Number.isInteger(num) || num < 0) return;
    const list = getSavedGeminiAccounts();
    if (!list.includes(num)) {
      list.push(num);
      list.sort((a, b) => a - b);
      try {
        localStorage.setItem(STORAGE_KEYS.geminiAccounts, JSON.stringify(list));
      } catch {}
    }
    location.href = `${location.origin}/u/${num}/app`;
  }

  async function fetchGeminiSnapshot(now) {
    const prefix = getGeminiAccountPrefix();
    const authuser = getGeminiAuthUser();
    const currentKey = `${prefix}|${authuser || ""}`;

    if (netState.geminiLastAccountKey && netState.geminiLastAccountKey !== currentKey) {
      netState.geminiApiUrl = null;
      netState.geminiAt = "";
    }
    netState.geminiLastAccountKey = currentKey;

    const badge = `No.${getCurrentGeminiIndex()}`;
    const token = getWizValue("SNlM0e") || netState.geminiAt;
    if (!token) throw new Error("等待页面初始化");

    let apiUrl = null;
    if (netState.geminiApiUrl) {
      try {
        const u = new URL(netState.geminiApiUrl);
        if (getGeminiAccountPrefix(u.pathname) === prefix) apiUrl = netState.geminiApiUrl;
      } catch {}
    }
    if (!apiUrl) {
      const urlObj = new URL(`${location.origin}${prefix}/_/BardChatUi/data/batchexecute`);
      urlObj.searchParams.set("rpcids", "jSf9Qc");
      urlObj.searchParams.set("source-path", location.pathname || "/app");
      const bl = getWizValue("cfb2h");
      const fsid = getWizValue("FdrFJe");
      if (bl) urlObj.searchParams.set("bl", bl);
      if (fsid) urlObj.searchParams.set("f.sid", fsid);
      if (authuser !== null) urlObj.searchParams.set("authuser", authuser);
      urlObj.searchParams.set("rt", "c");
      apiUrl = urlObj.toString();
    }

    const payload = new URLSearchParams({
      "f.req": '[[["jSf9Qc","[]",null,"generic"]]]',
      at: token
    });

    const res = await origFetch(apiUrl, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: payload.toString()
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    let text = await res.text();
    if (text.startsWith(")]}'")) text = text.substring(4);

    for (const line of text.split("\n")) {
      if (line.includes("jSf9Qc") && line.includes("wrb.fr")) {
        try {
          const parsedLine = JSON.parse(line);
          const innerRaw = parsedLine?.[0]?.[2];
          if (!innerRaw) continue;
          const quotas = JSON.parse(innerRaw)?.[1];
          if (!Array.isArray(quotas)) continue;

          const windows = [];
          for (const q of quotas) {
            if (q?.[2] === 1 && typeof q[1] === "number") {
              const used = clamp(q[1] * 100, 0, 100);
              const resetSec = q[3]?.[0]?.[0];
              windows.push({
                id: "gemini.5h",
                label: "5h",
                usedPercent: used,
                remainingPercent: Math.round((100 - used) * 10) / 10,
                windowMinutes: 300,
                resetAt: typeof resetSec === "number" ? resetSec * 1e3 : null
              });
            }
            if (q?.[2] === 2 && typeof q[1] === "number") {
              const used = clamp(q[1] * 100, 0, 100);
              const resetSec = q[3]?.[0]?.[0];
              windows.push({
                id: "gemini.weekly",
                label: "Weekly",
                usedPercent: used,
                remainingPercent: Math.round((100 - used) * 10) / 10,
                windowMinutes: 10080,
                resetAt: typeof resetSec === "number" ? resetSec * 1e3 : null
              });
            }
          }
          if (windows.length === 0) throw new Error("暂无配额数据");
          const validRemaining = windows.map((w) => w.remainingPercent).filter((v) => v !== null);
          const minRemaining = validRemaining.length ? Math.min(...validRemaining) : null;
          return {
            fetchedAt: now,
            planType: null,
            badge,
            allowed: true,
            limitReached: false,
            windows,
            minRemaining,
            exhausted: validRemaining.some((v) => v <= 0)
          };
        } catch (err) {
          if (err && err.message === "暂无配额数据") throw err;
        }
      }
    }
    throw new Error("暂无配额数据");
  }

  async function ensureGptToken(forceRefresh = false) {
    if (netState.gptToken && !forceRefresh) return netState.gptToken;
    try {
      const res = await origFetch(`${location.origin}/api/auth/session`, { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        if (data?.accessToken) {
          netState.gptToken = data.accessToken;
          return netState.gptToken;
        }
      }
    } catch {}
    return netState.gptToken || "";
  }

  async function loadGptWorkspaces() {
    const token = await ensureGptToken();
    if (!token) return netState.gptWorkspaces;
    try {
      const res = await origFetch(`${location.origin}/backend-api/accounts/check/v4-2023-04-27`, {
        method: "GET",
        credentials: "include",
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }
      });
      if (!res.ok) return netState.gptWorkspaces;
      const data = await res.json();
      const list = [];
      for (const [id, info] of Object.entries(data?.accounts || {})) {
        if (id === "default") continue;
        const plan = info?.account?.plan_type || "";
        const name =
          info?.account?.name || (plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : "个人");
        list.push({ id, label: name });
      }
      netState.gptWorkspaces = list;
      return list;
    } catch {
      return netState.gptWorkspaces;
    }
  }

  function parseGptWindow(raw, id, limitName) {
    const obj = record(raw);
    if (!obj) return null;
    const usedRaw =
      finiteNumber(obj.used_percent) ?? finiteNumber(obj.percent_used);
    const seconds = finiteNumber(obj.limit_window_seconds);
    let resetAt = null;
    if (typeof obj.reset_at === "number" && obj.reset_at > 0 && obj.reset_at < 1e12) {
      resetAt = Math.round(obj.reset_at * 1e3);
    } else if (typeof obj.reset_at === "string") {
      const p = Date.parse(obj.reset_at);
      if (!isNaN(p)) resetAt = p;
    } else if (typeof obj.reset_after_seconds === "number") {
      resetAt = Date.now() + obj.reset_after_seconds * 1e3;
    }
    const usedPercent = usedRaw === null ? null : clamp(usedRaw, 0, 100);
    const windowMinutes =
      seconds !== null && seconds > 0 && seconds < 1e8 ? Math.round(seconds / 60) : null;
    if (usedPercent === null && resetAt === null && windowMinutes === null) return null;

    let derivedLabel = "unknown";
    if (windowMinutes !== null && windowMinutes <= 360) derivedLabel = "5h";
    else if (windowMinutes !== null && windowMinutes <= 11520) derivedLabel = "Weekly";
    else if (windowMinutes !== null && windowMinutes >= 4e4 && windowMinutes <= 45e3) {
      derivedLabel = "30d";
    } else if (windowMinutes !== null) derivedLabel = `${windowMinutes}m`;

    return {
      id,
      label: derivedLabel,
      usedPercent,
      remainingPercent: usedPercent === null ? null : Math.round((100 - usedPercent) * 10) / 10,
      windowMinutes,
      resetAt,
      ...(limitName ? { limitName } : {})
    };
  }

  async function fetchChatGptSnapshot(now, isRetry = false) {
    const token = await ensureGptToken(isRetry);
    const headers = {
      Accept: "application/json",
      "x-openai-codex-pricing-chooser": "1"
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    if (netState.gptAccountId) headers["ChatGPT-Account-Id"] = netState.gptAccountId;

    const res = await origFetch(`${location.origin}/backend-api/wham/usage`, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers
    });

    if (res.status === 401 && !isRetry) {
      netState.gptToken = "";
      return fetchChatGptSnapshot(now, true);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const payload = await res.json();
    const root = record(payload) ?? {};
    const planType = typeof root.plan_type === "string" ? root.plan_type : null;
    const badge = planType ? planType.charAt(0).toUpperCase() + planType.slice(1) : "";

    const collectRateLimit = (rawRateLimit, prefix, limitName) => {
      const rl2 = record(rawRateLimit);
      if (!rl2) return [];
      const out = [];
      const primary = parseGptWindow(rl2.primary_window, `${prefix}.primary`, limitName);
      if (primary) out.push(primary);
      const secondary = parseGptWindow(rl2.secondary_window, `${prefix}.secondary`, limitName);
      if (secondary) out.push(secondary);
      return out;
    };

    const windows = [
      ...collectRateLimit(root.rate_limit, "codex"),
      ...collectRateLimit(root.code_review_rate_limit, "code-review")
    ];
    const extra = Array.isArray(root.additional_rate_limits) ? root.additional_rate_limits : [];
    extra.forEach((entry, index) => {
      const item = record(entry);
      if (!item) return;
      const name =
        typeof item.limit_name === "string" && item.limit_name.trim()
          ? item.limit_name.trim()
          : `extra-${index + 1}`;
      windows.push(...collectRateLimit(item.rate_limit, `extra.${index}`, name));
    });

    const seen = new Set();
    const unique = windows.filter((w) => {
      if (w.windowMinutes === null || w.resetAt === null) return true;
      const key = `${w.windowMinutes}:${w.resetAt}:${w.limitName ?? ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    const validRemaining = unique.map((w) => w.remainingPercent).filter((v) => v !== null);
    const minRemaining = validRemaining.length ? Math.min(...validRemaining) : null;
    const rl = record(root.rate_limit) ?? {};
    const allowed = rl.allowed !== false;
    const limitReached = rl.limit_reached === true;
    if (unique.length === 0 && !limitReached) throw new Error("暂无配额窗口数据");

    const exhausted =
      limitReached ||
      validRemaining.some((v) => v <= 0) ||
      (allowed === false && extra.some((e) => record(record(e)?.rate_limit)?.allowed === false));

    return {
      fetchedAt: now,
      planType,
      badge,
      allowed,
      limitReached,
      windows: unique,
      minRemaining,
      exhausted
    };
  }

  function getCookie(name) {
    const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
    return m ? decodeURIComponent(m[1]) : "";
  }

  async function loadClaudeOrgs() {
    try {
      const res = await origFetch(`${location.origin}/api/organizations`, {
        method: "GET",
        credentials: "include",
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        const orgs = await res.json();
        if (Array.isArray(orgs)) {
          netState.claudeOrgs = orgs
            .filter((o) => o?.uuid)
            .map((o) => ({ id: o.uuid, label: o.name || o.uuid.slice(0, 6) }));
          return netState.claudeOrgs;
        }
      }
    } catch {}
    return netState.claudeOrgs;
  }

  async function ensureClaudeOrgId() {
    if (netState.claudeOrgId) return netState.claudeOrgId;
    const cookieOrg = getCookie("lastActiveOrg");
    if (cookieOrg && /^[0-9a-f-]{32,36}$/i.test(cookieOrg)) {
      netState.claudeOrgId = cookieOrg;
      return netState.claudeOrgId;
    }
    const orgs = await loadClaudeOrgs();
    if (orgs.length > 0) {
      netState.claudeOrgId = orgs[0].id;
      return netState.claudeOrgId;
    }
    return "";
  }

  function parseClaudeWindow(winObj, id, label, windowMinutes, limitName) {
    if (!winObj || typeof winObj !== "object" || typeof winObj.utilization !== "number") return null;
    const used = clamp(winObj.utilization, 0, 100);
    let resetAt = null;
    if (winObj.resets_at) {
      const p = Date.parse(winObj.resets_at);
      if (!isNaN(p)) resetAt = p;
    }
    return {
      id,
      label,
      usedPercent: used,
      remainingPercent: Math.round((100 - used) * 10) / 10,
      windowMinutes,
      resetAt,
      ...(limitName ? { limitName } : {})
    };
  }

  async function fetchClaudeSnapshot(now) {
    const orgId = await ensureClaudeOrgId();
    if (!orgId) throw new Error("未获取到组织 ID");

    const res = await origFetch(`${location.origin}/api/organizations/${orgId}/usage`, {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const windows = [];
    const w5h = parseClaudeWindow(data?.five_hour, "claude.5h", "5h", 300);
    if (w5h) windows.push(w5h);
    const w7d = parseClaudeWindow(data?.seven_day, "claude.7d", "Weekly", 10080);
    if (w7d) windows.push(w7d);
    const wSonnet = parseClaudeWindow(
      data?.seven_day_sonnet,
      "claude.sonnet",
      "Sonnet",
      10080,
      "Sonnet 7d"
    );
    if (wSonnet) windows.push(wSonnet);
    const wOpus = parseClaudeWindow(data?.seven_day_opus, "claude.opus", "Opus", 10080, "Opus 7d");
    if (wOpus) windows.push(wOpus);

    if (windows.length === 0) throw new Error("暂无配额数据");

    const validRemaining = windows.map((w) => w.remainingPercent).filter((v) => v !== null);
    const minRemaining = validRemaining.length ? Math.min(...validRemaining) : null;
    const activeOrg = netState.claudeOrgs.find((o) => o.id === orgId);
    const badge = activeOrg ? activeOrg.label.slice(0, 10) : "";

    return {
      fetchedAt: now,
      planType: null,
      badge,
      allowed: true,
      limitReached: false,
      windows,
      minRemaining,
      exhausted: validRemaining.some((v) => v <= 0)
    };
  }

  // --- 7. QuotaMonitor ---
  const CHANNEL_NAME = `ai-mascot-quota-v1-${SITE}`;
  const MAX_BACKOFF_MS = 15 * 60 * 1e3;
  const BASE_BACKOFF_MS = 60 * 1e3;
  const CROSS_TAB_FRESH_MS = 15 * 1e3;
  const STALE_MULTIPLIER = 2.5;

  function isStale(snapshot, now, intervalSec) {
    if (!snapshot) return true;
    return now - snapshot.fetchedAt > Math.max(6e4, intervalSec * 1e3 * STALE_MULTIPLIER);
  }

  function computeBackoff(failureCount) {
    const exp = Math.min(Math.pow(2, Math.max(0, failureCount - 1)), 16);
    const base = Math.min(MAX_BACKOFF_MS, BASE_BACKOFF_MS * exp);
    return Math.min(MAX_BACKOFF_MS, Math.round(base * (0.9 + Math.random() * 0.2)));
  }

  class QuotaMonitor {
    constructor(options) {
      this.options = options;
      this.now = options.now ?? Date.now;
      this.snapshot = null;
      this.failureCount = 0;
      this.nextAllowedAt = 0;
      this.timer = null;
      this.inflight = null;
      this.destroyed = false;
      this.channel = null;
      this.restoreCache();
      this.openChannel();
    }

    isStale() {
      return isStale(this.snapshot, this.now(), this.options.refreshIntervalSec);
    }

    setIntervalSec(sec) {
      this.options.refreshIntervalSec = sec;
      this.emit();
      this.schedule();
    }

    start() {
      if (this.destroyed) return;
      this.emit();
      if (!this.snapshot || (this.isStale() && this.now() >= this.nextAllowedAt)) {
        void this.refresh(true);
      } else {
        this.schedule();
      }
    }

    refresh(force = false) {
      if (this.destroyed || this.inflight) return this.inflight ?? Promise.resolve();
      const now = this.now();
      if (!force && now < this.nextAllowedAt) return Promise.resolve();
      if (!force && this.snapshot && now - this.snapshot.fetchedAt < CROSS_TAB_FRESH_MS) {
        return Promise.resolve();
      }
      this.inflight = this.fetchOnce()
        .catch((error) => {
          this.failureCount += 1;
          this.nextAllowedAt = this.now() + computeBackoff(this.failureCount);
          const message = error instanceof Error ? error.message : String(error);
          this.emit(message);
        })
        .finally(() => {
          this.inflight = null;
          this.schedule();
        });
      return this.inflight;
    }

    onVisibilityChange(hidden) {
      if (hidden) {
        this.clearTimer();
        return;
      }
      const now = this.now();
      const needsRefresh =
        !this.snapshot ||
        isStale(this.snapshot, now, this.options.refreshIntervalSec) ||
        now - this.snapshot.fetchedAt > Math.min(6e4, this.options.refreshIntervalSec * 1e3);
      if (needsRefresh && now >= this.nextAllowedAt) void this.refresh();
      else this.schedule();
    }

    adoptCache(cache) {
      if (!cache || typeof cache.updatedAt !== "number") return;
      if (cache.snapshot && (!this.snapshot || cache.snapshot.fetchedAt > this.snapshot.fetchedAt)) {
        this.snapshot = cache.snapshot;
        this.failureCount = 0;
        this.nextAllowedAt = 0;
        this.emit();
        this.schedule();
        return;
      }
      if (!cache.snapshot && cache.nextAllowedAt > this.nextAllowedAt && cache.updatedAt > this.now() - 3e4) {
        this.nextAllowedAt = cache.nextAllowedAt;
        this.failureCount = cache.failureCount;
        this.schedule();
      }
    }

    destroy() {
      this.destroyed = true;
      this.clearTimer();
      this.channel?.close();
      this.channel = null;
    }

    async fetchOnce() {
      const now = this.now();
      let parsed;
      if (SITE === "gemini") parsed = await fetchGeminiSnapshot(now);
      else if (SITE === "chatgpt") parsed = await fetchChatGptSnapshot(now);
      else parsed = await fetchClaudeSnapshot(now);

      this.snapshot = parsed;
      this.failureCount = 0;
      this.nextAllowedAt = 0;
      this.persist();
      this.emit();
    }

    emit(error) {
      this.options.onUpdate(this.snapshot, this.isStale(), error);
    }

    persist() {
      const cache = {
        snapshot: this.snapshot,
        failureCount: this.failureCount,
        nextAllowedAt: this.nextAllowedAt,
        updatedAt: this.now()
      };
      saveQuotaCache(cache);
      try {
        this.channel?.postMessage(cache);
      } catch {}
    }

    restoreCache() {
      const cache = loadQuotaCache();
      if (cache) {
        this.snapshot = cache.snapshot;
        this.failureCount = cache.failureCount || 0;
        this.nextAllowedAt = cache.nextAllowedAt || 0;
      }
    }

    openChannel() {
      if (typeof BroadcastChannel === "undefined") return;
      try {
        this.channel = new BroadcastChannel(CHANNEL_NAME);
        this.channel.onmessage = (event) => this.adoptCache(event.data);
      } catch {
        this.channel = null;
      }
    }

    schedule() {
      this.clearTimer();
      if (this.destroyed || (typeof document !== "undefined" && document.hidden)) return;
      const now = this.now();
      let wait;
      if (now < this.nextAllowedAt) {
        wait = this.nextAllowedAt - now;
      } else if (!this.snapshot) {
        wait = 5e3;
      } else {
        const interval = Math.max(30, this.options.refreshIntervalSec) * 1e3;
        wait = Math.max(1e3, interval - (now - this.snapshot.fetchedAt));
        if (this.isStale()) wait = Math.min(wait, 1e4);
      }
      this.timer = setTimeout(() => void this.refresh(), wait);
    }

    clearTimer() {
      if (this.timer !== null) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }
  }

  // --- 8. 精灵播放器 (支持动态切换角色) ---
  const imageCache = new Map();

  function decodeImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Spritesheet failed to decode"));
      img.src = src;
    });
  }

  function fetchSpriteAsDataUri(url) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest !== "function") {
        reject(new Error("GM_xmlhttpRequest unavailable"));
        return;
      }
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "blob",
        onload: (res) => {
          if (res.status < 200 || res.status >= 300 || !res.response) {
            reject(new Error(`HTTP ${res.status}`));
            return;
          }
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === "string" && reader.result.startsWith("data:")) {
              resolve(reader.result);
            } else {
              reject(new Error("Blob decode failed"));
            }
          };
          reader.onerror = () => reject(new Error("FileReader error"));
          reader.readAsDataURL(res.response);
        },
        onerror: () => reject(new Error("Network error"))
      });
    });
  }

  async function resolveSpriteUri(charId) {
    const src = SPRITE_SOURCES[charId] || SPRITE_SOURCES.chatgpt;
    const cacheKey = `ai-mascot.spriteCache.v1.${charId}`;

    if (typeof GM_getResourceURL === "function") {
      try {
        const resUrl = await Promise.resolve(GM_getResourceURL(src.resource));
        if (typeof resUrl === "string" && resUrl.length > 0) return resUrl;
      } catch {}
    }

    const cached = readValue(cacheKey, "");
    if (typeof cached === "string" && cached.startsWith("data:image/")) {
      return cached;
    }

    const dataUri = await fetchSpriteAsDataUri(src.url);
    writeValue(cacheKey, dataUri);
    return dataUri;
  }

  function loadCharacterImage(charId) {
    if (imageCache.has(charId)) return imageCache.get(charId);
    const promise = resolveSpriteUri(charId)
      .then((uri) => decodeImage(uri))
      .catch((err) => {
        imageCache.delete(charId);
        throw err;
      });
    imageCache.set(charId, promise);
    return promise;
  }

  class SpritePlayer {
    constructor(canvas, image, animations, charId, getState) {
      this.canvas = canvas;
      this.image = image;
      this.animations = animations;
      this.charId = charId;
      this.getState = getState;
      canvas.width = CELL_W;
      canvas.height = CELL_H;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("2D canvas context unavailable");
      this.ctx = ctx;
      this.state = "idle";
      this.frame = 0;
      this.lastFrameAt = 0;
      this.rafId = null;
      this.animationsEnabled = true;
      this.motionMode = "original";
      this.smoothMotion = true;
      this.nextBlinkAt = performance.now() + 2600;
      this.blinkUntil = 0;
      this.destroyed = false;
      this.drawFrame(performance.now());
      this.loop();
    }

    setCharacter(image, animations, charId) {
      this.image = image;
      this.animations = animations;
      if (charId) this.charId = charId;
      this.frame = 0;
      this.lastFrameAt = 0;
      this.drawFrame();
    }

    setAnimationsEnabled(enabled) {
      if (this.animationsEnabled === enabled) return;
      this.animationsEnabled = enabled;
      this.frame = 0;
      this.lastFrameAt = 0;
      this.drawFrame(performance.now());
    }

    setMotionMode(mode) {
      const next = mode === "original" ? "original" : "enhanced";
      if (this.motionMode === next) return;
      this.motionMode = next;
      this.drawFrame(performance.now());
    }

    setSmoothMotion(enabled) {
      if (this.smoothMotion === enabled) return;
      this.smoothMotion = enabled;
      this.drawFrame(performance.now());
    }

    isOpaqueAt(clientX, clientY, alphaThreshold = 24) {
      const rect = this.canvas.getBoundingClientRect();
      if (
        rect.width <= 0 ||
        rect.height <= 0 ||
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return false;
      }
      const x = Math.min(CELL_W - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * CELL_W)));
      const y = Math.min(CELL_H - 1, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * CELL_H)));
      try {
        return this.ctx.getImageData(x, y, 1, 1).data[3] > alphaThreshold;
      } catch {
        return true;
      }
    }

    destroy() {
      this.destroyed = true;
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    drawFrame(now = performance.now()) {
      const spec = this.animations[this.state] || this.animations.idle;
      const col = this.frame % spec.columns;
      const ctx = this.ctx;
      const enhanced = this.motionMode === "enhanced";
      const smooth = enhanced && this.animationsEnabled && this.smoothMotion;
      ctx.clearRect(0, 0, CELL_W, CELL_H);

      if (!enhanced) {
        ctx.drawImage(this.image, col * CELL_W, spec.row * CELL_H, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
        return;
      }

      if (this.state === "idle" || this.state === "sleep") {
        const speed = this.state === "sleep" ? 0.45 : 1;
        const tSec = (now / 1000) * speed;

        if (smooth && now >= this.nextBlinkAt) {
          this.blinkUntil = now + 180;
          this.nextBlinkAt = now + 2600 + Math.random() * 2600;
        }
        const blinkRemaining = this.blinkUntil - now;

        if (this.charId === "gemini") {
          let deg;
          let isBlinking;
          if (smooth) {
            deg = Math.sin(tSec * 2.3) * 8.5 + Math.sin(tSec * 5.7) * 3.2;
            isBlinking = blinkRemaining > 20 && blinkRemaining < 160;
          } else {
            const tailAngles = [0, 6, 11, 4, -7, -10];
            deg = this.animationsEnabled ? tailAngles[col % tailAngles.length] : 0;
            isBlinking = this.animationsEnabled && col === 2;
          }

          ctx.save();
          ctx.translate(122, 155);
          ctx.rotate((deg * Math.PI) / 180);
          ctx.translate(-122, -155);
          ctx.beginPath();
          ctx.moveTo(118, 151);
          ctx.lineTo(126, 148);
          ctx.lineTo(134, 137);
          ctx.lineTo(154, 137);
          ctx.lineTo(154, 168);
          ctx.lineTo(118, 168);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, CELL_W, CELL_H);
          ctx.moveTo(124, 151);
          ctx.lineTo(133, 137);
          ctx.lineTo(154, 137);
          ctx.lineTo(154, 168);
          ctx.lineTo(124, 168);
          ctx.closePath();
          ctx.clip("evenodd");
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
          ctx.restore();

          if (isBlinking) {
            ctx.drawImage(this.image, 2 * CELL_W + 72, 60, 48, 19, 72, 60, 48, 19);
          }
          return;
        }

        if (this.charId === "chatgpt") {
          const wingSteps = [0, 4, 6.5, 2, -4, -6.5];
          const tailSteps = [0, -5, -7.5, -2, 5, 7.5];
          const wingDeg = smooth
            ? Math.sin(tSec * 2.1) * 6.5
            : this.animationsEnabled
              ? wingSteps[col % wingSteps.length]
              : 0;
          const tailDeg = smooth
            ? Math.sin(tSec * 1.8 - 0.7) * 7.5
            : this.animationsEnabled
              ? tailSteps[col % tailSteps.length]
              : 0;
          const breathY = smooth ? 1 + Math.sin(tSec * 2.1) * 0.007 : 1;

          ctx.save();
          if (breathY !== 1) {
            ctx.translate(CELL_W / 2, 196);
            ctx.scale(1, breathY);
            ctx.translate(-CELL_W / 2, -196);
          }

          ctx.save();
          ctx.translate(62, 102);
          ctx.rotate((wingDeg * Math.PI) / 180);
          ctx.translate(-62, -102);
          ctx.beginPath();
          ctx.moveTo(26, 88);
          ctx.lineTo(66, 88);
          ctx.lineTo(58, 120);
          ctx.lineTo(44, 136);
          ctx.lineTo(26, 136);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
          ctx.restore();

          ctx.save();
          ctx.translate(130, 102);
          ctx.rotate((-wingDeg * Math.PI) / 180);
          ctx.translate(-130, -102);
          ctx.beginPath();
          ctx.moveTo(124, 88);
          ctx.lineTo(166, 88);
          ctx.lineTo(166, 136);
          ctx.lineTo(146, 136);
          ctx.lineTo(134, 120);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
          ctx.restore();

          ctx.save();
          ctx.translate(128, 170);
          ctx.rotate((tailDeg * Math.PI) / 180);
          ctx.translate(-128, -170);
          ctx.beginPath();
          ctx.moveTo(126, 144);
          ctx.lineTo(160, 144);
          ctx.lineTo(160, 184);
          ctx.lineTo(126, 184);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, CELL_W, CELL_H);
          ctx.moveTo(26, 88);
          ctx.lineTo(60, 88);
          ctx.lineTo(52, 118);
          ctx.lineTo(44, 136);
          ctx.lineTo(26, 136);
          ctx.closePath();
          ctx.moveTo(130, 88);
          ctx.lineTo(166, 88);
          ctx.lineTo(166, 136);
          ctx.lineTo(146, 136);
          ctx.lineTo(138, 118);
          ctx.closePath();
          ctx.moveTo(132, 144);
          ctx.lineTo(160, 144);
          ctx.lineTo(160, 184);
          ctx.lineTo(132, 184);
          ctx.closePath();
          ctx.clip("evenodd");
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
          ctx.restore();

          let blinkCol = 0;
          if (smooth && blinkRemaining > 0) {
            blinkCol = blinkRemaining > 135 ? 2 : blinkRemaining > 45 ? 3 : 4;
          } else if (!smooth && this.animationsEnabled && (col === 2 || col === 3 || col === 4)) {
            blinkCol = col;
          }
          if (blinkCol > 0) {
            ctx.drawImage(this.image, blinkCol * CELL_W + 76, 73, 40, 12, 76, 72, 40, 12);
          }

          ctx.restore();
          return;
        }

        if (this.charId === "claude") {
          const breathY = smooth ? 1 + Math.sin(tSec * 2.0) * 0.011 : 1;
          const breathX = smooth ? 1 - Math.sin(tSec * 2.0) * 0.004 : 1;
          const sway = smooth ? Math.sin(tSec * 1.4) * 0.01 : 0;

          ctx.save();
          if (smooth) {
            ctx.translate(CELL_W / 2, 194);
            ctx.rotate(sway);
            ctx.scale(breathX, breathY);
            ctx.translate(-CELL_W / 2, -194);
          }
          ctx.drawImage(this.image, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);

          let blinkCol = 0;
          let isHalf = false;
          if (smooth && blinkRemaining > 0) {
            isHalf = blinkRemaining > 135 || blinkRemaining < 45;
            blinkCol = isHalf ? 2 : 3;
          } else if (!smooth && this.animationsEnabled && (col === 2 || col === 3 || col === 4)) {
            isHalf = col === 2 || col === 4;
            blinkCol = isHalf ? 2 : 3;
          }
          if (blinkCol > 0) {
            const rightSrcX = isHalf ? 100 : 99;
            ctx.drawImage(this.image, blinkCol * CELL_W + 82, 57, 9, 6, 83, 56, 9, 6);
            ctx.drawImage(this.image, blinkCol * CELL_W + rightSrcX, 55, 10, 6, 100, 54, 10, 6);
          }

          ctx.restore();
          return;
        }
      }

      const sx = col * CELL_W;
      const sy = spec.row * CELL_H;
      const stab = FRAME_STABILIZE[this.charId]?.[spec.row]?.[col];
      const ox = stab ? stab[0] : 0;
      const oy = stab ? stab[1] : 0;
      if (!smooth) {
        ctx.drawImage(this.image, sx, sy, CELL_W, CELL_H, ox, oy, CELL_W, CELL_H);
        return;
      }

      const tSec = now / 1000;
      let scaleY = 1;
      if (this.state === "working" || this.state === "thinking" || this.state === "interact" || this.state === "complete") {
        scaleY = 1 + Math.sin(tSec * 2.6) * 0.006;
      } else if (this.state === "tired" || this.state === "low" || this.state === "depleted") {
        scaleY = 1 + Math.sin(tSec * 1.6) * 0.005;
      }

      if (scaleY === 1) {
        ctx.drawImage(this.image, sx, sy, CELL_W, CELL_H, ox, oy, CELL_W, CELL_H);
        return;
      }
      ctx.save();
      ctx.translate(CELL_W / 2, CELL_H - 10);
      ctx.scale(1, scaleY);
      ctx.translate(-CELL_W / 2, -(CELL_H - 10));
      ctx.drawImage(this.image, sx, sy, CELL_W, CELL_H, ox, oy, CELL_W, CELL_H);
      ctx.restore();
    }

    loop = () => {
      if (this.destroyed) return;
      const now = performance.now();
      const nextState = this.getState();
      let dirty = false;
      if (nextState !== this.state) {
        this.state = nextState;
        this.frame = 0;
        this.lastFrameAt = 0;
        dirty = true;
      }
      const spec = this.animations[this.state] || this.animations.idle;
      if (this.animationsEnabled && !document.hidden) {
        const duration = spec.durations[this.frame % spec.durations.length] / (spec.speed ?? 1);
        if (this.lastFrameAt === 0 || now - this.lastFrameAt >= duration) {
          this.lastFrameAt = now;
          this.frame = (this.frame + 1) % spec.columns;
          dirty = true;
        }
        if (this.motionMode === "enhanced" && this.smoothMotion) dirty = true;
      }
      if (dirty) this.drawFrame(now);
      this.rafId = requestAnimationFrame(this.loop);
    };
  }

  // --- 9. Shadow DOM UI (看板娘 + 边缘进度条 + 半隐藏气泡 + 快捷切号面板) ---
  const STYLE = `
:host { all: initial; }
.host, .panel, .settings, .edge-bubble {
  font: 12px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
  color: var(--text);
  --bg: rgba(255, 255, 255, 0.96);
  --bg-soft: rgba(0, 0, 0, 0.05);
  --text: #1f1f1f;
  --muted: #5f6368;
  --border: rgba(0, 0, 0, 0.12);
  --accent: #1a73e8;
  --track: rgba(0, 0, 0, 0.08);
  --warn: #d97706;
  --danger: #d93025;
  --shadow: 0 6px 20px rgba(0, 0, 0, 0.16);
}
.host[data-theme="dark"], .panel[data-theme="dark"], .settings[data-theme="dark"], .edge-bubble[data-theme="dark"] {
  --bg: rgba(28, 29, 31, 0.95);
  --bg-soft: rgba(255, 255, 255, 0.08);
  --text: #ececec;
  --muted: #9aa0a6;
  --border: rgba(255, 255, 255, 0.14);
  --track: rgba(255, 255, 255, 0.12);
  --warn: #f0a83c;
  --danger: #f06a5e;
  --shadow: 0 6px 20px rgba(0, 0, 0, 0.52);
}
.edge-bar {
  position: fixed; left: 0; right: 0; top: 0; height: 3px;
  z-index: 2147483647; pointer-events: none; overflow: hidden;
  background: rgba(128, 128, 128, 0.12);
}
.edge-bar[hidden] { display: none !important; }
.edge-bar > i {
  position: relative; display: block; height: 100%; width: 0%;
  border-radius: 0 2px 2px 0; overflow: hidden;
  transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1), background 0.5s ease;
}
.edge-bar > i::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.55) 50%, transparent 100%);
  transform: translateX(-100%);
  animation: edgeBarSheen 3.2s ease-in-out infinite;
}
@keyframes edgeBarSheen {
  0% { transform: translateX(-100%); }
  45%, 100% { transform: translateX(100%); }
}
.edge-bubble {
  position: fixed; width: ${BUBBLE_SIZE}px; height: ${BUBBLE_SIZE}px;
  box-sizing: border-box; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: var(--bg); border: 1px solid var(--border);
  box-shadow: var(--shadow); backdrop-filter: blur(10px);
  z-index: 2147483645; cursor: pointer; user-select: none;
  touch-action: none; -webkit-tap-highlight-color: transparent;
}
.edge-bubble[hidden] { display: none !important; }
.edge-dot {
  position: absolute; right: 2px; bottom: 2px;
  width: 8px; height: 8px; border-radius: 50%;
  background: #22c55e; box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.35);
}
.host {
  position: fixed; z-index: 2147483000;
  pointer-events: none; user-select: none;
}
.host[hidden] { display: none !important; }
.pet { position: absolute; inset: 0; pointer-events: none; cursor: grab; touch-action: none; }
@media (pointer: coarse) { .pet { pointer-events: auto; } }
.pet.dragging { cursor: grabbing; }
.pet canvas { width: 100%; height: 100%; display: block; pointer-events: none; }
.pet:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
.badge {
  position: absolute; right: 0; bottom: calc(100% + 4px); min-width: 94px;
  padding: 4px 7px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--bg); backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  pointer-events: auto; cursor: pointer;
}
.badge[hidden], .panel[hidden], .settings[hidden], .bubble[hidden] { display: none !important; }
.brow { display: flex; align-items: center; justify-content: space-between; gap: 6px; white-space: nowrap; }
.brow + .brow { margin-top: 2px; }
.bname { color: var(--muted); font-size: 10px; }
.bval { font-weight: 600; font-variant-numeric: tabular-nums; font-size: 10px; }
.bar { height: 3px; border-radius: 2px; background: var(--track); overflow: hidden; margin-top: 2px; }
.bar > i { display: block; height: 100%; background: var(--accent); border-radius: 2px; transition: width 0.35s ease; }
.bar.low > i { background: var(--warn); }
.bar.empty > i { background: var(--danger); }
.bubble {
  position: absolute; right: calc(100% + 6px); bottom: 20%; max-width: 196px;
  padding: 6px 9px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--bg); backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12); pointer-events: none;
}
.panel, .settings {
  position: fixed; box-sizing: border-box; width: 228px; max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px); overflow-y: auto;
  padding: 9px 10px; border: 1px solid var(--border); border-radius: 12px;
  background: var(--bg); backdrop-filter: blur(14px);
  box-shadow: var(--shadow); pointer-events: auto; z-index: 2147483646;
}
.head { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 8px; cursor: move; touch-action: none; user-select: none; }
.head-left { display: flex; align-items: center; gap: 4px; min-width: 0; }
.title { font-size: 12px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plan-pill {
  font-size: 10px; padding: 1px 4px; border-radius: 4px;
  background: var(--bg-soft); color: var(--accent); font-weight: 600; white-space: nowrap;
}
.head-actions { display: flex; align-items: center; gap: 1px; flex-shrink: 0; }
.icon-svg-btn {
  width: 20px; height: 20px; padding: 0; border: none; border-radius: 6px;
  background: transparent; color: var(--muted); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
.icon-svg-btn:hover { background: var(--bg-soft); color: var(--text); }
.acct-bar {
  display: flex; flex-wrap: wrap; align-items: center; gap: 4px;
  padding: 4px; border-radius: 8px; background: var(--bg-soft); margin-bottom: 8px;
}
.acct-bar[hidden] { display: none !important; }
.acct-pill {
  border: none; border-radius: 6px; padding: 3px 7px; font-size: 11px;
  background: transparent; color: var(--muted); cursor: pointer; white-space: nowrap;
}
.acct-pill.active { background: var(--bg); color: var(--accent); font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,0.1); }
.btn {
  border: 1px solid var(--border); background: var(--bg-soft); color: var(--text);
  border-radius: 6px; cursor: pointer; font: inherit; padding: 4px 9px;
}
.btn:hover { border-color: var(--accent); }
.row { padding: 7px 0; border-top: 1px solid var(--border); }
.row:first-of-type { border-top: 0; }
.row-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.wname { font-weight: 600; }
.wrem { font-variant-numeric: tabular-nums; font-weight: 600; color: var(--accent); }
.wmeta { display: flex; justify-content: space-between; gap: 8px; color: var(--muted); font-size: 10.5px; margin-top: 3px; }
.bar.wide { height: 5px; margin-top: 5px; }
.foot { border-top: 1px solid var(--border); margin-top: 6px; padding-top: 8px; color: var(--muted); font-size: 10.5px; }
.actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.tag { display: inline-block; padding: 1px 5px; border-radius: 4px; font-size: 10px; background: var(--bg-soft); }
.tag.stale { color: var(--warn); }
.errline { color: var(--danger); margin-top: 4px; font-size: 10.5px; }
.setrow { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 5px 0; border-top: 1px solid var(--border); }
.setrow:first-of-type { border-top: 0; }
.setrow label { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.setrow input[type="checkbox"] {
  appearance: none; -webkit-appearance: none; box-sizing: border-box;
  position: relative; width: 32px; height: 18px; margin: 0; flex-shrink: 0;
  border-radius: 999px; background: var(--bg-soft);
  border: 1px solid var(--border); cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.setrow input[type="checkbox"]::after {
  content: ""; position: absolute; top: 2px; left: 2px;
  width: 12px; height: 12px; border-radius: 50%;
  background: var(--muted); transition: transform 0.2s ease, background 0.2s ease;
}
.setrow input[type="checkbox"]:checked {
  background: var(--accent); border-color: var(--accent);
}
.setrow input[type="checkbox"]:checked::after {
  transform: translateX(14px); background: #fff;
}
.setrow input[type="checkbox"]:disabled { cursor: not-allowed; }
.setrow input[type="range"] { width: 82px; accent-color: var(--accent); }
.setrow select {
  font: inherit; color: var(--text); background: var(--bg-soft);
  border: 1px solid var(--border); border-radius: 6px; padding: 2px 5px;
}
.seg-slider {
  position: relative; box-sizing: border-box; width: 118px; display: inline-grid;
  grid-template-columns: repeat(var(--n, 2), minmax(0, 1fr));
  padding: 2px; border-radius: 999px; background: var(--bg-soft);
  border: 1px solid var(--border); user-select: none; flex-shrink: 0;
}
.seg-slider-thumb {
  position: absolute; top: 2px; bottom: 2px; left: 2px;
  width: calc((100% - 4px) / var(--n, 2)); border-radius: 999px;
  background: var(--accent);
  transform: translateX(calc(var(--i, 0) * 100%));
  transition: transform 0.2s ease; pointer-events: none;
}
.seg-slider button {
  position: relative; z-index: 1; border: none; background: transparent;
  color: var(--muted); font: inherit; font-size: 10px; font-weight: 600;
  padding: 2px 2px; cursor: pointer; white-space: nowrap; text-align: center;
  transition: color 0.2s ease;
}
.seg-slider button.active { color: #fff; }
.seg-slider.disabled button { cursor: not-allowed; }
.about { font-size: 10px; color: var(--muted); margin-top: 8px; line-height: 1.4; }
`;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createSvgIcon(pathD, size = 14, fillColor = "currentColor") {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", fillColor);
    svg.setAttribute("aria-hidden", "true");
    svg.style.display = "block";
    svg.style.flexShrink = "0";
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", pathD);
    svg.appendChild(path);
    return svg;
  }

  function createSiteLogo(size = 16) {
    if (SITE === "gemini") {
      const img = document.createElement("img");
      img.src = GEMINI_ICON_URL;
      img.alt = "Gemini";
      img.draggable = false;
      Object.assign(img.style, {
        width: `${size}px`,
        height: `${size}px`,
        display: "block",
        flexShrink: "0",
        pointerEvents: "none",
        userSelect: "none"
      });
      return img;
    }
    if (SITE === "claude") return createSvgIcon(ICON_CLAUDE, size, "#D97757");
    return createSvgIcon(ICON_OPENAI, size, "currentColor");
  }

  class MascotUI {
    constructor(root, initialSettings, initialPosition, callbacks) {
      this.root = root;
      this.callbacks = callbacks;
      this.settings = { ...initialSettings };
      this.position = { ...initialPosition };
      this.bubblePos = loadBubblePos() || { side: "right", top: null };
      this.menuPos = loadMenuPos() || defaultMenuPos();
      this.menuDrag = null;
      this.isBubbleHovered = false;
      this.isAccountBarOpen = false;
      this.player = null;
      this.quota = null;
      this.stale = true;
      this.quotaError = undefined;
      this.refreshing = false;
      this.panelOpen = false;
      this.settingsOpen = false;
      this.bubbleTimer = null;
      this.countdownTimer = null;
      this.themeObserver = null;
      this.mediaQuery = null;
      this.pointerTarget = false;
      this.dragState = null;
      this.bubbleDrag = null;

      const style = el("style");
      style.textContent = STYLE;
      this.shadow = root.attachShadow({ mode: "open" });
      this.shadow.append(style);

      // 边缘进度条
      this.edgeBar = el("div", "edge-bar");
      this.edgeBarFill = el("i");
      this.edgeBarAnimated = false;
      this.edgeBar.append(this.edgeBarFill);

      // 桌宠隐藏时的半隐藏贴边气泡
      this.edgeBubble = el("div", "edge-bubble");
      this.edgeBubble.append(createSiteLogo(18));
      this.edgeDot = el("span", "edge-dot");
      this.edgeBubble.append(this.edgeDot);

      // 看板娘本体
      this.host = el("div", "host");
      this.pet = el("div", "pet");
      this.pet.tabIndex = 0;
      this.pet.setAttribute("role", "button");
      this.badge = el("div", "badge");
      this.bubble = el("div", "bubble");
      this.bubble.hidden = true;
      this.host.append(this.pet, this.badge, this.bubble);

      this.panel = el("section", "panel");
      this.panel.hidden = true;
      this.settingsEl = el("section", "settings");
      this.settingsEl.hidden = true;

      this.shadow.append(this.edgeBar, this.edgeBubble, this.host, this.panel, this.settingsEl);

      this.bindInteractions();
      this.applySettings();
      this.applyPosition();
      this.applyTheme();
      this.updateEdgeBar();
      this.updateEdgeBubbleLayout(false);
      this.renderBadge();

      document.addEventListener("pointermove", this.onPointerMoveGlobal, { passive: true });
      document.addEventListener("pointerdown", this.onPetFallbackPointerDown, true);
      document.addEventListener("pointerdown", this.onOutsidePointerDown);
      window.addEventListener("resize", this.onWindowResize, { passive: true });
      document.addEventListener("keydown", this.onKey);
    }

    onKey = (e) => {
      if (e.key === "Escape") {
        this.closePanel();
        this.closeSettings();
      }
    };

    onOutsidePointerDown = (e) => {
      if (!this.panelOpen && !this.settingsOpen) return;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (
        path.includes(this.panel) ||
        path.includes(this.settingsEl) ||
        path.includes(this.badge) ||
        path.includes(this.pet) ||
        path.includes(this.edgeBubble)
      ) {
        return;
      }
      this.closePanel();
      this.closeSettings();
    };

    onPointerMoveGlobal = (e) => {
      if (e.pointerType !== "mouse") return;
      if (this.dragState || !this.player || !this.settings.visible) return;
      const opaque = this.player.isOpaqueAt(e.clientX, e.clientY);
      if (opaque !== this.pointerTarget) {
        this.pointerTarget = opaque;
        this.pet.style.pointerEvents = opaque ? "auto" : "none";
      }
    };

    onPetFallbackPointerDown = (e) => {
      if (!this.settings.visible || this.dragState || !this.player) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (
        path.includes(this.pet) ||
        path.includes(this.badge) ||
        path.includes(this.panel) ||
        path.includes(this.settingsEl) ||
        path.includes(this.edgeBubble)
      ) {
        return;
      }
      if (!this.player.isOpaqueAt(e.clientX, e.clientY)) return;
      this.pet.style.pointerEvents = "auto";
      this.pointerTarget = true;
      this.beginPetPointer(e);
    };

    onWindowResize = () => {
      this.clampPosition();
      this.updateEdgeBubbleLayout(false);
      if (this.panelOpen) this.layoutPanel();
      if (this.settingsOpen) this.layoutSettings();
    };

    attachPlayer(canvas, image, animations, charId, getState) {
      this.pet.append(canvas);
      this.player = new SpritePlayer(canvas, image, animations, charId, getState);
      this.player.setAnimationsEnabled(this.settings.animations);
      this.player.setMotionMode(this.settings.motionMode);
      this.player.setSmoothMotion(this.settings.smoothMotion);
    }

    setCharacterAsset(image, animations, charId) {
      this.player?.setCharacter(image, animations, charId);
      this.applyTheme();
      if (this.panelOpen) this.renderPanel();
      if (this.settingsOpen) this.renderSettings();
    }

    setQuota(snapshot, stale, error) {
      this.quota = snapshot;
      this.stale = stale;
      this.quotaError = error;
      this.refreshing = false;
      this.renderBadge();
      this.updateEdgeBar();
      this.updateEdgeDot();
      if (this.panelOpen) this.renderPanel();
    }

    setRefreshing(active) {
      this.refreshing = active;
      this.updateEdgeDot();
      if (this.panelOpen) this.renderPanel();
    }

    updateSettings(next) {
      this.settings = { ...next };
      this.applySettings();
      this.applyTheme();
      this.updateEdgeBar();
      this.updateEdgeBubbleLayout(true);
      this.renderBadge();
      if (this.panelOpen) this.renderPanel();
      if (this.settingsOpen) this.renderSettings();
    }

    setPosition(pos) {
      this.position = { ...pos };
      this.applyPosition();
    }

    showBubble(message) {
      if (!this.settings.visible) return;
      this.bubble.textContent = message;
      this.bubble.hidden = false;
      if (this.bubbleTimer !== null) clearTimeout(this.bubbleTimer);
      this.bubbleTimer = setTimeout(() => {
        this.bubble.hidden = true;
      }, 3600);
    }

    togglePanel() {
      if (this.panelOpen) this.closePanel();
      else this.openPanel();
    }

    openPanel() {
      this.settingsOpen = false;
      this.settingsEl.hidden = true;
      this.panelOpen = true;
      this.panel.hidden = false;
      this.updateEdgeBubbleLayout(true);
      this.renderPanel();
      this.layoutPanel();
      if (this.countdownTimer === null) {
        this.countdownTimer = setInterval(() => {
          if (this.panelOpen && !document.hidden) this.updateCountdowns();
        }, 1e3);
      }
    }

    updateCountdowns() {
      const now = Date.now();
      const L = (k) => this.L(k);
      for (const node of this.panel.querySelectorAll("[data-reset-at]")) {
        const ts = Number(node.dataset.resetAt);
        if (!Number.isFinite(ts)) continue;
        node.textContent = ts > now ? `${L("resetIn")} ${formatDuration(this.settings.language, ts - now)}` : L("soon");
      }
    }

    closePanel() {
      this.panelOpen = false;
      this.panel.hidden = true;
      this.updateEdgeBubbleLayout(true);
      if (this.countdownTimer !== null && !this.settingsOpen) {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
      }
    }

    openSettings() {
      this.closePanel();
      this.settingsOpen = true;
      this.settingsEl.hidden = false;
      this.renderSettings();
      this.layoutSettings();
    }

    closeSettings() {
      this.settingsOpen = false;
      this.settingsEl.hidden = true;
      if (this.countdownTimer !== null) {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
      }
    }

    destroy() {
      this.player?.destroy();
      document.removeEventListener("pointermove", this.onPointerMoveGlobal);
      document.removeEventListener("pointerdown", this.onPetFallbackPointerDown, true);
      document.removeEventListener("pointerdown", this.onOutsidePointerDown);
      window.removeEventListener("resize", this.onWindowResize);
      document.removeEventListener("keydown", this.onKey);
      this.themeObserver?.disconnect();
      this.mediaQuery?.removeEventListener("change", this.applyTheme);
      if (this.bubbleTimer !== null) clearTimeout(this.bubbleTimer);
      if (this.countdownTimer !== null) clearInterval(this.countdownTimer);
    }

    L(key) {
      return t(this.settings.language, key);
    }

    getPrimaryRemaining() {
      const wins = this.quota?.windows ?? [];
      if (!wins.length) return null;
      const shortWin = wins.find((w) => w.windowMinutes !== null && w.windowMinutes <= 360);
      const picked = shortWin || wins[0];
      return picked && typeof picked.remainingPercent === "number" ? picked.remainingPercent : null;
    }

    updateEdgeBar() {
      if (this.settings.barPos === "hidden") {
        this.edgeBar.hidden = true;
        return;
      }
      this.edgeBar.hidden = false;
      if (this.settings.barPos === "bottom") {
        this.edgeBar.style.top = "auto";
        this.edgeBar.style.bottom = "0";
      } else {
        this.edgeBar.style.bottom = "auto";
        this.edgeBar.style.top = "0";
      }

      const rem = this.getPrimaryRemaining();
      if (rem === null) {
        this.edgeBarFill.style.width = "0%";
        return;
      }
      const pct = clamp(rem, 0, 100);
      const targetWidth = `${pct.toFixed(2)}%`;
      if (!this.edgeBarAnimated) {
        this.edgeBarAnimated = true;
        this.edgeBarFill.style.width = "0%";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            this.edgeBarFill.style.width = targetWidth;
          });
        });
      } else {
        this.edgeBarFill.style.width = targetWidth;
      }
      if (pct > 50) {
        this.edgeBarFill.style.background =
          "linear-gradient(90deg, #10b981 0%, #3b82f6 55%, #8b5cf6 100%)";
        this.edgeBarFill.style.boxShadow = "0 0 8px rgba(59, 130, 246, 0.55)";
      } else if (pct > 20) {
        this.edgeBarFill.style.background = "linear-gradient(90deg, #f59e0b 0%, #fb923c 100%)";
        this.edgeBarFill.style.boxShadow = "0 0 8px rgba(245, 158, 11, 0.55)";
      } else {
        this.edgeBarFill.style.background = "linear-gradient(90deg, #ef4444 0%, #f43f5e 100%)";
        this.edgeBarFill.style.boxShadow = "0 0 8px rgba(239, 68, 68, 0.65)";
      }
    }

    updateEdgeDot() {
      if (this.refreshing) {
        this.edgeDot.style.background = "#60a5fa";
      } else if (this.quotaError) {
        this.edgeDot.style.background = "#ef4444";
      } else if (!this.quota || this.stale) {
        this.edgeDot.style.background = "#f59e0b";
      } else {
        this.edgeDot.style.background = "#22c55e";
      }
    }

    updateEdgeBubbleLayout(animate = true) {
      this.edgeBubble.hidden = this.settings.visible;
      if (this.settings.visible || this.bubbleDrag) return;
      const side = this.bubblePos.side === "left" ? "left" : "right";
      const defaultTop = defaultPosition(BUBBLE_SIZE).y;
      let rawTop = defaultTop;
      if (this.bubblePos.v === "bottom" && Number.isFinite(this.bubblePos.dy)) {
        rawTop = window.innerHeight - BUBBLE_SIZE - this.bubblePos.dy;
      } else if (this.bubblePos.v === "top" && Number.isFinite(this.bubblePos.dy)) {
        rawTop = this.bubblePos.dy;
      } else if (typeof this.bubblePos.top === "number") {
        rawTop = this.bubblePos.top;
      }
      const top = clamp(rawTop, 40, window.innerHeight - BUBBLE_SIZE - 16);
      const expanded = this.panelOpen || this.isBubbleHovered;
      const left = expanded
        ? side === "left"
          ? 10
          : window.innerWidth - BUBBLE_SIZE - 10
        : side === "left"
          ? -BUBBLE_SIZE / 2
          : window.innerWidth - BUBBLE_SIZE / 2;

      this.edgeBubble.style.transition = animate
        ? "left 0.22s ease, opacity 0.22s ease"
        : "none";
      this.edgeBubble.style.left = `${Math.round(left)}px`;
      this.edgeBubble.style.top = `${Math.round(top)}px`;
      this.edgeBubble.style.opacity = expanded ? "1" : "0.68";
    }

    applySettings() {
      const ratio = CELL_W / CELL_H;
      this.host.style.width = `${Math.round(this.settings.size * ratio)}px`;
      this.host.style.height = `${this.settings.size}px`;
      this.host.hidden = !this.settings.visible;
      this.badge.hidden = !this.settings.showQuotaText || !this.settings.visible;
      this.pet.setAttribute("aria-label", charLine(this.settings.language, "name"));
      this.player?.setAnimationsEnabled(this.settings.animations);
      this.player?.setMotionMode(this.settings.motionMode);
      this.player?.setSmoothMotion(this.settings.smoothMotion);
      this.clampPosition();
    }

    applyPosition() {
      this.host.style.left = `${Math.round(this.position.x)}px`;
      this.host.style.top = `${Math.round(this.position.y)}px`;
    }

    clampPosition() {
      const w = this.host.offsetWidth || Math.round(this.settings.size * (CELL_W / CELL_H));
      const h = this.host.offsetHeight || this.settings.size;
      this.position = resolveCornerPos(this.position, w, h, 0);
      this.applyPosition();
    }

    resolveDark() {
      if (this.settings.themeMode === "dark") return true;
      if (this.settings.themeMode === "light") return false;
      const html = document.documentElement;
      const explicit = html.dataset.theme;
      if (explicit === "dark") return true;
      if (explicit === "light") return false;
      if (html.classList.contains("dark") || document.body?.classList.contains("dark-theme")) {
        return true;
      }
      if (!this.mediaQuery && typeof matchMedia === "function") {
        this.mediaQuery = matchMedia("(prefers-color-scheme: dark)");
        this.mediaQuery.addEventListener("change", this.applyTheme);
      }
      return this.mediaQuery?.matches ?? false;
    }

    applyTheme = () => {
      const dark = this.resolveDark();
      const themeVal = dark ? "dark" : "light";
      const profile = getCharacterProfile();
      const accent = dark ? profile.accentDark : profile.accentLight;
      for (const node of [this.host, this.panel, this.settingsEl, this.edgeBubble]) {
        node.dataset.theme = themeVal;
        node.style.setProperty("--accent", accent);
      }
    };

    bindInteractions() {
      if (!this.themeObserver && typeof MutationObserver !== "undefined") {
        this.themeObserver = new MutationObserver(this.applyTheme);
        this.themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme", "class"]
        });
      }

      this.badge.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openPanel();
      });

      // 半隐藏气泡交互
      this.edgeBubble.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        this.isBubbleHovered = true;
        this.updateEdgeBubbleLayout(true);
      });
      this.edgeBubble.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse") return;
        this.isBubbleHovered = false;
        this.updateEdgeBubbleLayout(true);
      });
      this.edgeBubble.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        e.stopPropagation();
        const rect = this.edgeBubble.getBoundingClientRect();
        this.edgeBubble.style.transition = "none";
        this.edgeBubble.style.opacity = "1";
        this.bubbleDrag = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origLeft: rect.left,
          origTop: rect.top,
          moved: false
        };
        try {
          this.edgeBubble.setPointerCapture(e.pointerId);
        } catch {}
      });
      this.edgeBubble.addEventListener("pointermove", (e) => {
        const d = this.bubbleDrag;
        if (!d || d.pointerId !== e.pointerId) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) d.moved = true;
        this.edgeBubble.style.left = `${clamp(d.origLeft + dx, 0, window.innerWidth - BUBBLE_SIZE)}px`;
        this.edgeBubble.style.top = `${clamp(d.origTop + dy, 0, window.innerHeight - BUBBLE_SIZE)}px`;
      });
      const finishBubbleDrag = (e) => {
        const d = this.bubbleDrag;
        if (!d || d.pointerId !== e.pointerId) return;
        this.bubbleDrag = null;
        try {
          this.edgeBubble.releasePointerCapture(e.pointerId);
        } catch {}
        if (!d.moved) {
          this.togglePanel();
        } else {
          const rect = this.edgeBubble.getBoundingClientRect();
          const side = rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right";
          const v = rect.top + BUBBLE_SIZE / 2 >= window.innerHeight / 2 ? "bottom" : "top";
          const dy = v === "bottom"
            ? Math.max(0, Math.round(window.innerHeight - BUBBLE_SIZE - rect.top))
            : Math.max(0, Math.round(rect.top));
          this.bubblePos = { side, top: Math.round(rect.top), v, dy };
          saveBubblePos(this.bubblePos);
          this.updateEdgeBubbleLayout(true);
        }
      };
      this.edgeBubble.addEventListener("pointerup", finishBubbleDrag);
      this.edgeBubble.addEventListener("pointercancel", finishBubbleDrag);

      // 桌宠拖拽与点击
      const onPetMove = (e) => {
        const drag = this.dragState;
        if (!drag || drag.pointerId !== e.pointerId) return;
        const dx = e.clientX - drag.startX;
        const dy = e.clientY - drag.startY;
        const threshold = e.pointerType === "touch" ? 12 : 6;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) > threshold) {
          drag.moved = true;
          this.pet.classList.add("dragging");
          this.pet.style.pointerEvents = "auto";
          this.callbacks.onDragDirection(dx >= 0 ? "right" : "left");
        }
        if (!drag.moved || this.settings.locked) return;
        const w = this.host.offsetWidth || Math.round(this.settings.size * (CELL_W / CELL_H));
        const h = this.host.offsetHeight || this.settings.size;
        this.position = encodeCornerPos(drag.originX + dx, drag.originY + dy, w, h);
        this.applyPosition();
        this.callbacks.onDragDirection(dx >= 0 ? "right" : "left");
      };

      const finishDrag = (e) => {
        const drag = this.dragState;
        if (!drag || drag.pointerId !== e.pointerId) return;
        this.dragState = null;
        window.removeEventListener("pointermove", onPetMove);
        window.removeEventListener("pointerup", finishDrag);
        window.removeEventListener("pointercancel", finishDrag);
        this.pet.classList.remove("dragging");
        this.callbacks.onDragDirection(null);
        try {
          this.pet.releasePointerCapture(e.pointerId);
        } catch {}
        if (drag.moved) {
          if (!this.settings.locked) this.callbacks.onPositionChange({ ...this.position });
        } else if (e.type === "pointerup") {
          this.callbacks.onInteract();
          this.togglePanel();
        }
      };

      this.beginPetPointer = (e) => {
        if (!this.settings.visible || (e.button !== 0 && e.pointerType === "mouse")) return;
        if (!this.player?.isOpaqueAt(e.clientX, e.clientY)) return;
        e.preventDefault();
        e.stopPropagation();
        try {
          this.pet.setPointerCapture(e.pointerId);
        } catch {}
        this.dragState = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          originX: this.position.x,
          originY: this.position.y,
          moved: false
        };
        window.addEventListener("pointermove", onPetMove);
        window.addEventListener("pointerup", finishDrag);
        window.addEventListener("pointercancel", finishDrag);
      };

      this.pet.addEventListener("pointerdown", (e) => this.beginPetPointer(e));
      this.pet.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.callbacks.onInteract();
          this.togglePanel();
        }
      });
    }

    renderBadge() {
      this.badge.replaceChildren();
      if (!this.settings.showQuotaText) return;
      const windows = (this.quota?.windows ?? []).filter((w) => w.remainingPercent !== null).slice(0, 2);
      const entries = windows.length
        ? windows
        : [
            { label: "5h", remainingPercent: null },
            { label: "Weekly", remainingPercent: null }
          ];
      const isZh = resolveLanguage(this.settings.language) === "zh-CN";
      for (const w of entries) {
        const row = el("div", "brow");
        const shortLabel = isZh
          ? w.label === "5h"
            ? "5h"
            : w.label === "Weekly"
              ? "周"
              : w.label
          : w.label;
        row.append(
          el("span", "bname", shortLabel),
          el("span", "bval", w.remainingPercent === null ? "?" : `${Math.round(w.remainingPercent)}%`)
        );
        this.badge.append(row);
        if (this.settings.showBars) {
          const rem = w.remainingPercent ?? 0;
          const bar = el("div", `bar${rem <= 0 && w.remainingPercent !== null ? " empty" : rem < 20 && w.remainingPercent !== null ? " low" : ""}`);
          const fill = el("i");
          fill.style.width = `${rem}%`;
          bar.append(fill);
          this.badge.append(bar);
        }
      }
      this.badge.title = this.L("quotaTitle");
    }

    clampMenuPos(refNode = this.panel) {
      const pad = 8;
      const w = Math.min(228, window.innerWidth - pad * 2);
      const h = (refNode && refNode.offsetHeight) || this.panel.offsetHeight || 160;
      this.menuPos = resolveCornerPos(this.menuPos, w, h, pad);
    }

    applyMenuPos() {
      const pad = 8;
      const left = `${this.menuPos.x}px`;
      const top = `${this.menuPos.y}px`;
      this.panel.style.left = left;
      this.panel.style.top = top;
      this.settingsEl.style.left = left;
      this.settingsEl.style.top = top;
      this.settingsEl.style.maxHeight = `${Math.max(160, window.innerHeight - this.menuPos.y - pad)}px`;
    }

    layoutPanel() {
      this.clampMenuPos(this.panel);
      this.applyMenuPos();
    }

    layoutSettings() {
      this.clampMenuPos(this.panel);
      this.applyMenuPos();
    }

    bindMenuDrag(headEl, activeNode) {
      headEl.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        if (e.target && e.target.closest && e.target.closest("button")) return;
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = this.menuPos.x;
        const origY = this.menuPos.y;
        const pointerId = e.pointerId;
        const pad = 8;
        const w = activeNode.offsetWidth || Math.min(228, window.innerWidth - pad * 2);
        const h = activeNode.offsetHeight || 160;

        const onMove = (ev) => {
          if (ev.pointerId !== pointerId) return;
          const maxX = Math.max(pad, window.innerWidth - w - pad);
          const maxY = Math.max(pad, window.innerHeight - h - pad);
          const nx = clamp(origX + (ev.clientX - startX), pad, maxX);
          const ny = clamp(origY + (ev.clientY - startY), pad, maxY);
          this.menuPos = encodeCornerPos(nx, ny, w, h);
          this.applyMenuPos();
        };

        const onEnd = (ev) => {
          if (ev.pointerId !== pointerId) return;
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onEnd);
          window.removeEventListener("pointercancel", onEnd);
          saveMenuPos(this.menuPos);
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onEnd);
        window.addEventListener("pointercancel", onEnd);
      });
    }

    async populateAccountBar(barEl) {
      barEl.replaceChildren();
      const addPill = (label, active, onClick) => {
        const btn = el("button", `acct-pill${active ? " active" : ""}`, label);
        btn.type = "button";
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          onClick();
        });
        barEl.append(btn);
      };

      if (SITE === "gemini") {
        const cur = getCurrentGeminiIndex();
        for (const idx of getSavedGeminiAccounts()) {
          addPill(`No.${idx}`, idx === cur, () => {
            if (idx !== cur) switchGeminiAccount(idx);
          });
        }
        addPill("+", false, () => {
          const ipt = prompt("请输入 Google 账号序号:", String(cur + 1));
          if (ipt !== null && /^\d+$/.test(ipt.trim())) switchGeminiAccount(parseInt(ipt.trim(), 10));
        });
      } else if (SITE === "claude") {
        const orgs = netState.claudeOrgs.length > 0 ? netState.claudeOrgs : await loadClaudeOrgs();
        for (const org of orgs) {
          const shortName = org.label.length > 10 ? org.label.slice(0, 10) + "…" : org.label;
          addPill(shortName, org.id === netState.claudeOrgId, () => {
            netState.claudeOrgId = org.id;
            document.cookie = `lastActiveOrg=${encodeURIComponent(org.id)}; path=/; domain=.claude.ai; secure; samesite=lax`;
            this.populateAccountBar(barEl);
            this.callbacks.onRefresh();
          });
        }
        addPill(this.L("switchLogin"), false, () => {
          location.href = "https://claude.ai/login";
        });
      } else if (SITE === "chatgpt") {
        const spaces =
          netState.gptWorkspaces.length > 0 ? netState.gptWorkspaces : await loadGptWorkspaces();
        for (const sp of spaces) {
          const shortName = sp.label.length > 10 ? sp.label.slice(0, 10) + "…" : sp.label;
          addPill(shortName, sp.id === netState.gptAccountId, () => {
            netState.gptAccountId = sp.id;
            this.populateAccountBar(barEl);
            this.callbacks.onRefresh();
          });
        }
        addPill(this.L("switchLogin"), false, () => {
          location.href = `${location.origin}/auth/login`;
        });
      }
      this.layoutSettings();
    }

    async cycleAccount() {
      if (SITE === "gemini") {
        const list = getSavedGeminiAccounts();
        const cur = getCurrentGeminiIndex();
        const pos = list.indexOf(cur);
        const nextIdx = list.length > 1 ? list[(pos + 1) % list.length] : cur + 1;
        switchGeminiAccount(nextIdx);
        return;
      }
      if (SITE === "claude") {
        const orgs = netState.claudeOrgs.length > 0 ? netState.claudeOrgs : await loadClaudeOrgs();
        if (orgs.length > 1) {
          const pos = orgs.findIndex((o) => o.id === netState.claudeOrgId);
          const next = orgs[(pos + 1) % orgs.length];
          netState.claudeOrgId = next.id;
          document.cookie = `lastActiveOrg=${encodeURIComponent(next.id)}; path=/; domain=.claude.ai; secure; samesite=lax`;
          this.setRefreshing(true);
          this.callbacks.onRefresh();
        } else {
          location.href = "https://claude.ai/login";
        }
        return;
      }
      if (SITE === "chatgpt") {
        const spaces =
          netState.gptWorkspaces.length > 0 ? netState.gptWorkspaces : await loadGptWorkspaces();
        if (spaces.length > 1) {
          const pos = spaces.findIndex((sp) => sp.id === netState.gptAccountId);
          const next = spaces[(pos + 1) % spaces.length];
          netState.gptAccountId = next.id;
          this.setRefreshing(true);
          this.callbacks.onRefresh();
        } else {
          location.href = `${location.origin}/auth/login`;
        }
      }
    }

    makeSvgBtn(pathD, title, onClick) {
      const btn = el("button", "icon-svg-btn");
      btn.type = "button";
      btn.title = title;
      btn.append(createSvgIcon(pathD, 14));
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        onClick();
      });
      return btn;
    }

    renderPanel() {
      const L = (k) => this.L(k);
      this.panel.replaceChildren();

      const head = el("div", "head");
      const headLeft = el("div", "head-left");
      headLeft.append(createSiteLogo(15));
      headLeft.append(el("span", "title", SITE_NAME));
      if (this.quota?.badge) {
        headLeft.append(el("span", "plan-pill", this.quota.badge));
      }

      const headActions = el("div", "head-actions");
      headActions.append(
        this.makeSvgBtn(
          this.settings.visible ? ICON_TOGGLE_BUBBLE : ICON_TOGGLE_MASCOT,
          this.settings.visible ? L("hidePet") : L("showPet"),
          () => {
            this.callbacks.onSettingsChange({ ...this.settings, visible: !this.settings.visible });
          }
        ),
        this.makeSvgBtn(ICON_SWITCH_ACCOUNT, L("switchAccount"), () => {
          void this.cycleAccount();
        }),
        this.makeSvgBtn(ICON_REFRESH, L("refresh"), () => {
          this.setRefreshing(true);
          this.callbacks.onRefresh();
        }),
        this.makeSvgBtn(ICON_SETTINGS, L("settings"), () => this.openSettings()),
        this.makeSvgBtn(ICON_CLOSE, L("close"), () => this.closePanel())
      );

      head.append(headLeft, headActions);
      this.bindMenuDrag(head, this.panel);
      this.panel.append(head);

      const windows = this.quota?.windows ?? [];
      const now = Date.now();
      if (windows.length === 0) {
        this.panel.append(el("div", "row", this.quota ? L("noWindows") : L("noQuota")));
      } else {
        for (const w of windows) {
          const row = el("div", "row");
          const rowHead = el("div", "row-head");
          const name = w.limitName
            ? w.limitName
            : w.windowMinutes !== null
              ? windowName(this.settings.language, w.windowMinutes)
              : w.label === "5h"
                ? L("fiveHour")
                : w.label === "Weekly"
                  ? L("weekly")
                  : L("windowGeneric");
          rowHead.append(
            el("span", "wname", name),
            el(
              "span",
              "wrem",
              w.remainingPercent === null
                ? L("unknown")
                : `${Math.round(w.remainingPercent)}% ${L("remaining")}`
            )
          );
          row.append(rowHead);

          if (this.settings.showBars) {
            const rem = w.remainingPercent ?? 0;
            const bar = el("div", `bar wide${rem <= 0 ? " empty" : rem < 20 ? " low" : ""}`);
            const fill = el("i");
            fill.style.width = `${rem}%`;
            bar.append(fill);
            row.append(bar);
          }

          const meta = el("div", "wmeta");
          const countdown =
            w.resetAt !== null && w.resetAt > now
              ? `${L("resetIn")} ${formatDuration(this.settings.language, w.resetAt - now)}`
              : L("unknown");
          const cdSpan = el("span", "", countdown);
          if (w.resetAt !== null) cdSpan.dataset.resetAt = String(w.resetAt);
          meta.append(
            cdSpan,
            el("span", "", w.resetAt !== null ? formatClock(this.settings.language, w.resetAt) : L("unknown"))
          );
          row.append(meta);
          this.panel.append(row);
        }
      }

      if (this.quotaError) {
        const foot = el("div", "foot");
        foot.append(el("div", "errline", `${L("syncFailed")}: ${this.quotaError}`));
        this.panel.append(foot);
      }
      this.layoutPanel();
    }

    renderSettings() {
      const L = (k) => this.L(k);
      this.settingsEl.replaceChildren();

      const head = el("div", "head");
      head.append(el("span", "title", `${SITE_NAME} · ${L("settings")}`));
      head.append(this.makeSvgBtn(ICON_CLOSE, L("close"), () => this.closeSettings()));
      this.bindMenuDrag(head, this.settingsEl);
      this.settingsEl.append(head);

      const patch = (partial) => {
        this.callbacks.onSettingsChange({ ...this.settings, ...partial });
      };

      const addCheck = (key, label, disabled = false) => {
        const row = el("div", "setrow");
        const id = `set-${key}`;
        const lab = el("label", undefined, label);
        lab.htmlFor = id;
        const input = el("input");
        input.type = "checkbox";
        input.id = id;
        input.checked = !disabled && Boolean(this.settings[key]);
        input.disabled = disabled;
        if (disabled) {
          row.style.opacity = "0.45";
          lab.style.cursor = "not-allowed";
        }
        input.addEventListener("change", () => patch({ [key]: input.checked }));
        row.append(lab, input);
        this.settingsEl.append(row);
      };

      const addSelect = (key, label, options, parser = (v) => v, disabled = false) => {
        const row = el("div", "setrow");
        const id = `set-${key}`;
        const lab = el("label", undefined, label);
        lab.htmlFor = id;
        const sel = el("select");
        sel.id = id;
        sel.disabled = disabled;
        if (disabled) {
          row.style.opacity = "0.45";
          lab.style.cursor = "not-allowed";
        }
        for (const [val, text] of options) {
          const opt = el("option", undefined, text);
          opt.value = String(val);
          opt.selected = String(this.settings[key]) === String(val);
          sel.append(opt);
        }
        sel.addEventListener("change", () => patch({ [key]: parser(sel.value) }));
        row.append(lab, sel);
        this.settingsEl.append(row);
      };

      const addSegment = (key, label, options, disabled = false) => {
        const row = el("div", "setrow");
        const lab = el("label", undefined, label);
        const seg = el("div", `seg-slider${disabled ? " disabled" : ""}`);
        seg.style.setProperty("--n", String(options.length));
        const curVal = this.settings[key];
        const curIdx = Math.max(0, options.findIndex(([val]) => val === curVal));
        seg.style.setProperty("--i", String(curIdx));
        seg.append(el("span", "seg-slider-thumb"));
        if (disabled) {
          row.style.opacity = "0.45";
          lab.style.cursor = "not-allowed";
        }
        options.forEach(([val, text], idx) => {
          const btn = el("button", idx === curIdx ? "active" : undefined, text);
          btn.type = "button";
          btn.disabled = disabled;
          btn.addEventListener("click", () => {
            if (!disabled && this.settings[key] !== val) patch({ [key]: val });
          });
          seg.append(btn);
        });
        row.append(lab, seg);
        this.settingsEl.append(row);
      };

      const isBubble = !this.settings.visible;
      addSegment("visible", L("visible"), [
        [false, L("modeBubble")],
        [true, L("modeMascot")]
      ]);
      addCheck("locked", L("lockPosition"), isBubble);
      addCheck("animations", L("animations"), isBubble);
      addSegment(
        "motionMode",
        L("motionMode"),
        [
          ["original", L("motionOriginal")],
          ["enhanced", L("motionEnhanced")]
        ],
        isBubble
      );
      addCheck("smoothMotion", L("smoothMotion"), isBubble || this.settings.motionMode !== "enhanced");
      addCheck("showQuotaText", L("showQuotaText"), isBubble);
      addCheck("showBars", L("showBars"));
      addCheck("lowQuotaAlert", L("lowQuotaAlert"), isBubble);

      addSegment("barPos", L("edgeBar"), [
        ["top", L("barTop")],
        ["bottom", L("barBottom")],
        ["hidden", L("barHidden")]
      ]);

      addSegment("themeMode", L("theme"), [
        ["auto", resolveLanguage(this.settings.language) === "zh-CN" ? "自动" : "Auto"],
        ["light", L("themeLight")],
        ["dark", L("themeDark")]
      ]);

      const sizeRow = el("div", "setrow");
      const sizeLab = el("label", undefined, `${L("size")} (${this.settings.size}px)`);
      sizeLab.htmlFor = "set-size";
      const sizeInput = el("input");
      sizeInput.type = "range";
      sizeInput.id = "set-size";
      sizeInput.min = "96";
      sizeInput.max = "320";
      sizeInput.step = "8";
      sizeInput.value = String(this.settings.size);
      sizeInput.disabled = isBubble;
      if (isBubble) {
        sizeRow.style.opacity = "0.45";
        sizeLab.style.cursor = "not-allowed";
      }
      sizeInput.addEventListener("input", () => patch({ size: Number(sizeInput.value) }));
      sizeRow.append(sizeLab, sizeInput);
      this.settingsEl.append(sizeRow);

      addSelect(
        "refreshIntervalSec",
        L("refreshInterval"),
        [30, 60, 120, 300, 600].map((s) => [s, `${s}${L("sec")}`]),
        Number
      );

      addSegment("language", L("language"), [
        ["auto", resolveLanguage(this.settings.language) === "zh-CN" ? "自动" : "Auto"],
        ["zh-CN", "中文"],
        ["en", "EN"]
      ]);

      const acctRow = el("div", "setrow");
      acctRow.style.flexDirection = "column";
      acctRow.style.alignItems = "stretch";
      acctRow.style.gap = "5px";
      acctRow.append(el("span", "bname", L("accountSection")));
      const acctBar = el("div", "acct-bar");
      acctBar.style.marginBottom = "0";
      acctRow.append(acctBar);
      this.settingsEl.append(acctRow);
      void this.populateAccountBar(acctBar);

      const actions = el("div", "actions");
      const reset = el("button", "btn", L("resetPosition"));
      reset.addEventListener("click", () => this.callbacks.onResetPosition());
      actions.append(reset);
      this.settingsEl.append(actions);
      this.settingsEl.append(
        el("div", "about", charLine(this.settings.language, "about"))
      );
      this.layoutSettings();
    }
  }

  // --- 10. 启动入口 ---
  function defaultPosition(size) {
    const w = Math.round(size * (CELL_W / CELL_H));
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 768) {
      return encodeCornerPos(Math.max(4, vw - w - 8), Math.max(64, Math.min(vh - size - 16, 68)), w, size);
    }
    const x = Math.max(8, vw - w - 20);
    const sel = SITE_SELECTORS[SITE];
    const prompt = sel ? document.querySelector(sel.prompt) : null;
    const composer = prompt?.closest("form, fieldset, input-container") || prompt;
    if (composer) {
      const rect = composer.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && x < rect.right + 16) {
        return encodeCornerPos(
          x,
          Math.max(64, Math.min(vh - size - 16, Math.round(rect.top - size - 16))),
          w,
          size
        );
      }
    }
    const bottomGap = vw < 1280 ? 140 : 32;
    return encodeCornerPos(x, Math.max(64, vh - size - bottomGap), w, size);
  }

  function registerMenu(caption, callback) {
    try {
      if (typeof GM_registerMenuCommand === "function") {
        GM_registerMenuCommand(caption, callback);
      }
    } catch {}
  }

  function boot() {
    if (!document.body) {
      requestAnimationFrame(boot);
      return;
    }
    if (window[GUARD_KEY] || document.getElementById("ai-mascot-quota-root")) return;
    window[GUARD_KEY] = true;

    let settings = loadSettings();
    const currentCharId = resolveCharacterId();

    const root = document.createElement("div");
    root.id = "ai-mascot-quota-root";
    document.documentElement.append(root);

    const machine = new PetStateMachine();
    let alertedDepletedKey = null;
    let alertedLowKey = null;

    const ui = new MascotUI(root, settings, loadPosition() ?? defaultPosition(settings.size), {
      onSettingsChange: (next) => {
        const wasVisible = settings.visible;
        settings = next;
        saveSettings(settings);
        ui.updateSettings(settings);
        monitor.setIntervalSec(settings.refreshIntervalSec);
        if (!wasVisible && settings.visible) {
          ui.showBubble(charLine(settings.language, "restored"));
        }
      },
      onPositionChange: (pos) => {
        if (pos) savePosition(pos);
      },
      onInteract: () => machine.interact(),
      onDragDirection: (dir) => machine.setDragging(dir),
      onRefresh: () => void monitor.refresh(true),
      onResetPosition: () => {
        const pos = defaultPosition(settings.size);
        ui.setPosition(pos);
        savePosition(pos);
        ui.bubblePos = { side: "right", top: null };
        saveBubblePos(ui.bubblePos);
        ui.updateEdgeBubbleLayout(true);
        ui.menuPos = defaultMenuPos();
        saveMenuPos(ui.menuPos);
        ui.applyMenuPos();
      }
    });

    const monitor = new QuotaMonitor({
      refreshIntervalSec: settings.refreshIntervalSec,
      onUpdate: (snapshot, stale, error) => {
        machine.setQuota(snapshot);
        ui.setQuota(snapshot, stale, error);
        if (settings.lowQuotaAlert && snapshot && !stale) {
          const severity = quotaSeverity(snapshot);
          const resetKey = String(snapshot.windows[0]?.resetAt ?? snapshot.fetchedAt);
          if (severity === 3 && alertedDepletedKey !== resetKey) {
            alertedDepletedKey = resetKey;
            ui.showBubble(charLine(settings.language, "depleted"));
          } else if (severity === 2 && alertedLowKey !== resetKey) {
            alertedLowKey = resetKey;
            ui.showBubble(charLine(settings.language, "low"));
          } else if (severity !== null && severity <= 1 && (alertedLowKey || alertedDepletedKey)) {
            alertedLowKey = null;
            alertedDepletedKey = null;
            ui.showBubble(charLine(settings.language, "recovered"));
          }
        }
      }
    });

    netState.onFirstAuth = () => {
      setTimeout(() => void monitor.refresh(true), 150);
    };

    const detector = new PageStatusDetector({
      onChange: (status) => machine.setWork(status)
    });

    registerMenu(t(settings.language, "menuShow"), () => {
      settings = { ...settings, visible: true };
      saveSettings(settings);
      ui.updateSettings(settings);
      ui.showBubble(charLine(settings.language, "restored"));
    });
    registerMenu(t(settings.language, "menuHide"), () => {
      settings = { ...settings, visible: false };
      saveSettings(settings);
      ui.updateSettings(settings);
    });
    registerMenu(t(settings.language, "menuSettings"), () => {
      ui.openSettings();
    });
    registerMenu(t(settings.language, "menuRefresh"), () => void monitor.refresh(true));
    registerMenu(t(settings.language, "menuResetPos"), () => {
      const pos = defaultPosition(settings.size);
      ui.setPosition(pos);
      savePosition(pos);
    });

    document.addEventListener("visibilitychange", () => {
      monitor.onVisibilityChange(document.hidden);
      if (!document.hidden) {
        detector.rescan();
        machine.tick();
      }
    });

    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEYS.quotaCache && e.newValue) {
        try {
          monitor.adoptCache(JSON.parse(e.newValue));
        } catch {}
      }
    });

    const initialProfile = CHARACTER_PROFILES[currentCharId];
    void loadCharacterImage(currentCharId)
      .then((image) => {
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        ui.attachPlayer(canvas, image, initialProfile.animations, currentCharId, () => machine.tick());
      })
      .catch(() => {
        root.remove();
        window[GUARD_KEY] = false;
        monitor.destroy();
        detector.destroy();
        ui.destroy();
      });

    detector.start();
    monitor.start();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
