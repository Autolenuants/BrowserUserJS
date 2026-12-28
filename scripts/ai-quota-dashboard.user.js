// ==UserScript==
// @name         AI 额度看板
// @name:en      AI Quota Dashboard
// @namespace    https://github.com/Autolenuants/BrowserUserJS
// @version      1.0.1
// @description  适配 Gemini、ChatGPT、Claude 的剩余额度监控面板，支持贴边悬浮气泡、额度进度条、多账号切换与主题设置
// @description:en A compact quota dashboard for Gemini, ChatGPT, and Claude with a floating edge bubble, remaining-quota progress bar, account switching, and theme settings.
// @homepageURL  https://github.com/Autolenuants/BrowserUserJS
// @supportURL   https://github.com/Autolenuants/BrowserUserJS/issues
// @downloadURL https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-quota-dashboard.user.js
// @updateURL   https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-quota-dashboard.user.js
// @author       F1rstsnow
// @license      MIT
// @match        https://gemini.google.com/*
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @run-at       document-start
// @grant        unsafeWindow
// ==/UserScript==

(function() {
    'use strict';

    if (window.top !== window.self) return;

    const HOST = location.hostname.toLowerCase();
    const SITE = HOST.includes('gemini.google.com')
        ? 'gemini'
        : (HOST.includes('chatgpt.com') || HOST.includes('chat.openai.com'))
            ? 'chatgpt'
            : HOST.includes('claude.ai')
                ? 'claude'
                : null;

    if (!SITE) return;

    const PANEL_ID = 'ai-usage-panel';
    const BUBBLE_ID = 'ai-usage-bubble';
    const BAR_ID = 'ai-usage-bar';
    const BAR_FILL_ID = 'ai-usage-bar-fill';
    const STYLE_ID = 'ai-usage-style';
    const DEFAULT_INTERVAL = 60;
    const BUBBLE_SIZE = 38;
    const BUBBLE_MARGIN = 10;
    const BUBBLE_HIT_W = BUBBLE_SIZE + BUBBLE_MARGIN;

    const GEMINI_ICON_URL = 'https://www.gstatic.com/lamda/images/gemini_sparkle_aurora_33f86dc0c0257da337c63.svg';
    const ICON_OPENAI = 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z';
    const ICON_CLAUDE = 'M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z';

    const ICON_SWITCH_ACCOUNT = 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z';
    const ICON_REFRESH = 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z';
    const ICON_SETTINGS = 'M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.31-.07.63-.07.94s.02.63.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z';
    const ICON_CLOSE = 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z';

    const ICON_THEME_AUTO = 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z M12 4a8 8 0 0 0 0 16V4z';
    const ICON_THEME_LIGHT = 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M11 1h2v3.5h-2z M11 19.5h2V23h-2z M1 11h3.5v2H1z M19.5 11H23v2h-3.5z M4.93 3.51l2.47 2.48-1.41 1.41-2.48-2.47z M16.59 5.99l2.48-2.48 1.41 1.41-2.47 2.48z M4.93 20.49l-1.41-1.41 2.47-2.48 1.42 1.41z M19.07 19.07l-1.41 1.41-2.48-2.47 1.41-1.41z';
    const ICON_THEME_DARK = 'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z';

    const SITE_NAME = { gemini: 'Gemini', chatgpt: 'ChatGPT', claude: 'Claude' }[SITE];

    const STORAGE_INTERVAL = `ai_usage_interval_${SITE}`;
    const STORAGE_OPEN = `ai_usage_open_${SITE}`;
    const STORAGE_PANEL_POS = `ai_usage_panel_pos_${SITE}`;
    const STORAGE_BUBBLE_POS = `ai_usage_bubble_pos_${SITE}`;
    const STORAGE_BAR_POS = `ai_usage_bar_pos_${SITE}`;
    const STORAGE_THEME = `ai_usage_theme_${SITE}`;
    const STORAGE_GEMINI_ACCOUNTS = 'ai_usage_gemini_accounts';

    let pollInterval = parseInt(localStorage.getItem(STORAGE_INTERVAL), 10) || DEFAULT_INTERVAL;
    let isPanelOpen = localStorage.getItem(STORAGE_OPEN) === '1';
    let isAccountBarOpen = false;
    let isBubbleHovered = false;
    let themeMode = localStorage.getItem(STORAGE_THEME);
    if (!['auto', 'light', 'dark'].includes(themeMode)) themeMode = 'auto';
    let barPos = localStorage.getItem(STORAGE_BAR_POS) === 'bottom' ? 'bottom' : 'top';

    let pollingTimer = null;
    let isFetching = false;
    let hasLoadedData = false;
    let lastRemainingPct = null;

    let shortLabelNode, shortValNode, shortTimeNode;
    let longLabelNode, longValNode, longTimeNode;
    let statusNode, accountBadgeNode, accountBarNode;
    let bubbleInnerNode, bubbleDotNode, barTrackNode, barFillNode;
    let dragState = null;

    const themeRefs = {
        bubbleBtn: null,
        panel: null,
        titleRow: null,
        titleText: null,
        cards: [],
        labels: [],
        times: [],
        iconBtns: [],
        accountBar: null,
        accountBtns: [],
        barPosTrack: null,
        barPosBtns: {},
        themeTrack: null,
        themeBtns: {}
    };

    const THEMES = {
        dark: {
            bubbleBg: 'rgba(30, 31, 32, 0.92)',
            bubbleText: '#e8eaed',
            bubbleBorder: 'rgba(255, 255, 255, 0.16)',
            bubbleBorderOpen: 'rgba(138, 180, 248, 0.85)',
            bubbleShadow: '0 4px 12px rgba(0, 0, 0, 0.45)',
            panelBg: 'rgba(25, 25, 25, 0.95)',
            panelText: '#e8eaed',
            panelBorder: 'rgba(255, 255, 255, 0.12)',
            panelShadow: '0 6px 20px rgba(0, 0, 0, 0.55)',
            titleText: '#ffffff',
            divider: 'rgba(255, 255, 255, 0.12)',
            cardBg: 'rgba(255, 255, 255, 0.05)',
            labelText: '#9aa0a6',
            valText: '#8ab4f8',
            timeText: '#70757a',
            iconBtnText: '#9aa0a6',
            iconBtnHoverText: '#e8eaed',
            iconBtnHoverBg: 'rgba(255, 255, 255, 0.1)',
            badgeBg: 'rgba(138, 180, 248, 0.15)',
            badgeText: '#8ab4f8',
            trackBg: 'rgba(255, 255, 255, 0.06)',
            segActiveBg: 'rgba(138, 180, 248, 0.22)',
            segActiveText: '#8ab4f8',
            segActiveShadow: 'none',
            segInactiveText: '#9aa0a6',
            barTrackBg: 'rgba(255, 255, 255, 0.08)'
        },
        light: {
            bubbleBg: 'rgba(255, 255, 255, 0.95)',
            bubbleText: '#1f1f1f',
            bubbleBorder: 'rgba(0, 0, 0, 0.12)',
            bubbleBorderOpen: 'rgba(26, 115, 232, 0.75)',
            bubbleShadow: '0 4px 12px rgba(0, 0, 0, 0.16)',
            panelBg: 'rgba(255, 255, 255, 0.96)',
            panelText: '#1f1f1f',
            panelBorder: 'rgba(0, 0, 0, 0.1)',
            panelShadow: '0 6px 20px rgba(0, 0, 0, 0.16)',
            titleText: '#1f1f1f',
            divider: 'rgba(0, 0, 0, 0.08)',
            cardBg: 'rgba(0, 0, 0, 0.04)',
            labelText: '#5f6368',
            valText: '#1a73e8',
            timeText: '#80868b',
            iconBtnText: '#5f6368',
            iconBtnHoverText: '#1f1f1f',
            iconBtnHoverBg: 'rgba(0, 0, 0, 0.07)',
            badgeBg: 'rgba(26, 115, 232, 0.12)',
            badgeText: '#1a73e8',
            trackBg: 'rgba(0, 0, 0, 0.05)',
            segActiveBg: '#ffffff',
            segActiveText: '#1a73e8',
            segActiveShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
            segInactiveText: '#5f6368',
            barTrackBg: 'rgba(0, 0, 0, 0.06)'
        }
    };

    const darkMediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    const state = {
        geminiApiUrl: null,
        geminiAt: '',
        geminiLastAccountKey: '',
        gptToken: '',
        gptAccountId: '',
        gptWorkspaces: [],
        claudeOrgId: '',
        claudeOrgs: []
    };

    function extractUrl(input) {
        if (typeof input === 'string') return input;
        if (input && typeof input.url === 'string') return input.url;
        if (input && typeof input.href === 'string') return input.href;
        return '';
    }

    function readHeader(headers, targetName) {
        if (!headers) return null;
        const lower = targetName.toLowerCase();
        if (typeof headers.get === 'function') return headers.get(targetName) || headers.get(lower);
        if (Array.isArray(headers)) {
            for (const pair of headers) {
                if (pair && String(pair[0]).toLowerCase() === lower) return pair[1];
            }
            return null;
        }
        if (typeof headers === 'object') {
            for (const k of Object.keys(headers)) {
                if (k.toLowerCase() === lower) return headers[k];
            }
        }
        return null;
    }

    function handleIntercept(rawUrl, init, requestObj) {
        if (!rawUrl) return;

        if (SITE === 'gemini' && rawUrl.includes('batchexecute')) {
            try {
                const urlObj = new URL(rawUrl, location.href);
                if (urlObj.searchParams.get('rpcids') === 'jSf9Qc') return;
                if (getGeminiAccountPrefix(urlObj.pathname) !== getGeminiAccountPrefix()) return;

                const body = init?.body;
                if (body) {
                    const bodyStr = typeof body === 'string'
                        ? body
                        : (body instanceof URLSearchParams ? body.toString() : '');
                    const atMatch = bodyStr.match(/(?:^|&)at=([^&]+)/);
                    if (atMatch) {
                        try { state.geminiAt = decodeURIComponent(atMatch[1]); } catch (e) {}
                    }
                }

                urlObj.searchParams.set('rpcids', 'jSf9Qc');
                urlObj.searchParams.set('rt', 'c');
                const isFirst = !state.geminiApiUrl;
                state.geminiApiUrl = urlObj.toString();
                if (isFirst && !hasLoadedData) setTimeout(() => fetchUsage(true), 100);
            } catch (e) {}
            return;
        }

        if (SITE === 'chatgpt' && rawUrl.includes('/backend-api/')) {
            try {
                const auth = readHeader(init?.headers, 'authorization') || readHeader(requestObj?.headers, 'authorization');
                const accId = readHeader(init?.headers, 'chatgpt-account-id') || readHeader(requestObj?.headers, 'chatgpt-account-id');
                if (auth && /^Bearer\s+/i.test(auth)) {
                    const token = auth.replace(/^Bearer\s+/i, '').trim();
                    if (token && token !== state.gptToken) {
                        const isFirst = !state.gptToken;
                        state.gptToken = token;
                        if (isFirst && !hasLoadedData) setTimeout(() => fetchUsage(true), 100);
                    }
                }
                if (accId) state.gptAccountId = String(accId).trim();
            } catch (e) {}
            return;
        }

        if (SITE === 'claude' && rawUrl.includes('/api/organizations/')) {
            const m = rawUrl.match(/\/api\/organizations\/([0-9a-f-]{32,36})/i);
            if (m && m[1] && m[1] !== state.claudeOrgId) {
                const isFirst = !state.claudeOrgId;
                state.claudeOrgId = m[1];
                if (isFirst && !hasLoadedData) setTimeout(() => fetchUsage(true), 100);
            }
        }
    }

    const origFetch = win.fetch ? win.fetch.bind(win) : window.fetch.bind(window);
    win.fetch = async function(...args) {
        const reqObj = args[0] && typeof args[0] === 'object' ? args[0] : null;
        handleIntercept(extractUrl(args[0]), args[1], reqObj);
        return origFetch(...args);
    };

    const origXhrOpen = win.XMLHttpRequest.prototype.open;
    const origXhrSetHeader = win.XMLHttpRequest.prototype.setRequestHeader;
    const origXhrSend = win.XMLHttpRequest.prototype.send;

    win.XMLHttpRequest.prototype.open = function(method, url) {
        this._aiUsageUrl = extractUrl(url);
        this._aiUsageHeaders = {};
        handleIntercept(this._aiUsageUrl, null, null);
        return origXhrOpen.apply(this, arguments);
    };
    win.XMLHttpRequest.prototype.setRequestHeader = function(name, value) {
        if (this._aiUsageHeaders && name) this._aiUsageHeaders[String(name).toLowerCase()] = value;
        return origXhrSetHeader.apply(this, arguments);
    };
    win.XMLHttpRequest.prototype.send = function(body) {
        if (this._aiUsageUrl) handleIntercept(this._aiUsageUrl, { headers: this._aiUsageHeaders, body }, null);
        return origXhrSend.apply(this, arguments);
    };

    function getWizValue(key) {
        try {
            if (win.WIZ_global_data && win.WIZ_global_data[key]) return String(win.WIZ_global_data[key]);
        } catch (e) {}
        try {
            const reg = new RegExp(`"${key}"\\s*:\\s*"([^"]+)"`);
            for (let i = 0; i < document.scripts.length; i++) {
                const txt = document.scripts[i].textContent;
                if (txt && txt.includes(key)) {
                    const m = txt.match(reg);
                    if (m) return m[1];
                }
            }
        } catch (e) {}
        return null;
    }

    function getGeminiAccountPrefix(pathname = location.pathname) {
        const pathMatch = (pathname || '').match(/^(\/u\/[^/]+)/);
        if (pathMatch) return pathMatch[1];
        if (/^\/(app|usage|gems|extensions|saved-info|updates)(\/|$)/.test(pathname || '')) return '';
        const ept = getWizValue('eptZe');
        if (ept) {
            const eptMatch = ept.match(/^(\/u\/[^/]+)/);
            if (eptMatch) return eptMatch[1];
        }
        return '';
    }

    function getGeminiAuthUser() {
        try { return new URLSearchParams(location.search).get('authuser'); } catch (e) { return null; }
    }

    function getCurrentGeminiIndex() {
        const m = getGeminiAccountPrefix().match(/^\/u\/(\d+)$/);
        if (m) return parseInt(m[1], 10);
        const au = getGeminiAuthUser();
        if (au !== null && /^\d+$/.test(au)) return parseInt(au, 10);
        return 0;
    }

    function getSavedGeminiAccounts() {
        let list = [0, 1, 2];
        try {
            const raw = localStorage.getItem(STORAGE_GEMINI_ACCOUNTS);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) list = parsed.map(n => parseInt(n, 10)).filter(n => Number.isInteger(n) && n >= 0);
            }
        } catch (e) {}
        const cur = getCurrentGeminiIndex();
        if (!list.includes(cur)) list.push(cur);
        list = Array.from(new Set(list)).sort((a, b) => a - b);
        try { localStorage.setItem(STORAGE_GEMINI_ACCOUNTS, JSON.stringify(list)); } catch (e) {}
        return list;
    }

    function switchGeminiAccount(idx) {
        const num = parseInt(idx, 10);
        if (!Number.isInteger(num) || num < 0) return;
        const list = getSavedGeminiAccounts();
        if (!list.includes(num)) {
            list.push(num);
            list.sort((a, b) => a - b);
            try { localStorage.setItem(STORAGE_GEMINI_ACCOUNTS, JSON.stringify(list)); } catch (e) {}
        }
        location.href = `${location.origin}/u/${num}/app`;
    }

    async function fetchGeminiUsage() {
        const prefix = getGeminiAccountPrefix();
        const authuser = getGeminiAuthUser();
        const currentKey = `${prefix}|${authuser || ''}`;

        if (state.geminiLastAccountKey && state.geminiLastAccountKey !== currentKey) {
            state.geminiApiUrl = null;
            state.geminiAt = '';
            hasLoadedData = false;
        }
        state.geminiLastAccountKey = currentKey;

        const badge = prefix ? prefix.slice(1) : (authuser ? `u/${authuser}` : '');
        const token = getWizValue('SNlM0e') || state.geminiAt;
        if (!token) return { ok: false, badge, color: '#f59e0b', title: 'Token 提取失败' };

        let apiUrl = null;
        if (state.geminiApiUrl) {
            try {
                const u = new URL(state.geminiApiUrl);
                if (getGeminiAccountPrefix(u.pathname) === prefix) apiUrl = state.geminiApiUrl;
            } catch (e) {}
        }
        if (!apiUrl) {
            const urlObj = new URL(`${location.origin}${prefix}/_/BardChatUi/data/batchexecute`);
            urlObj.searchParams.set('rpcids', 'jSf9Qc');
            urlObj.searchParams.set('source-path', location.pathname || '/app');
            const bl = getWizValue('cfb2h');
            const fsid = getWizValue('FdrFJe');
            if (bl) urlObj.searchParams.set('bl', bl);
            if (fsid) urlObj.searchParams.set('f.sid', fsid);
            if (authuser !== null) urlObj.searchParams.set('authuser', authuser);
            urlObj.searchParams.set('rt', 'c');
            apiUrl = urlObj.toString();
        }

        const payload = new URLSearchParams({
            'f.req': '[[["jSf9Qc","[]",null,"generic"]]]',
            'at': token
        });

        const res = await origFetch(apiUrl, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
            body: payload.toString()
        });
        if (!res.ok) return { ok: false, badge, color: '#ef4444', title: `HTTP ${res.status}` };

        let text = await res.text();
        if (text.startsWith(")]}'")) text = text.substring(4);

        for (const line of text.split('\n')) {
            if (line.includes('jSf9Qc') && line.includes('wrb.fr')) {
                try {
                    const parsedLine = JSON.parse(line);
                    const innerRaw = parsedLine?.[0]?.[2];
                    if (!innerRaw) continue;
                    const quotas = JSON.parse(innerRaw)?.[1];
                    if (!Array.isArray(quotas)) continue;

                    let shortTerm = null, longTerm = null;
                    for (const q of quotas) {
                        if (q?.[2] === 1) shortTerm = q;
                        if (q?.[2] === 2) longTerm = q;
                    }
                    return {
                        ok: true,
                        badge,
                        short: shortTerm && typeof shortTerm[1] === 'number'
                            ? { label: '5小时剩余:', pct: shortTerm[1] * 100, resetTs: shortTerm[3]?.[0]?.[0] }
                            : null,
                        long: longTerm && typeof longTerm[1] === 'number'
                            ? { label: '本周剩余:', pct: longTerm[1] * 100, resetTs: longTerm[3]?.[0]?.[0] }
                            : null,
                        color: '#22c55e',
                        title: `同步成功: ${new Date().toLocaleTimeString()}`
                    };
                } catch (e) {}
            }
        }
        return { ok: false, badge, color: '#f59e0b', title: '暂无配额数据' };
    }

    async function ensureGptToken(forceRefresh = false) {
        if (state.gptToken && !forceRefresh) return state.gptToken;
        try {
            const res = await origFetch(`${location.origin}/api/auth/session`, { credentials: 'include' });
            if (res.ok) {
                const data = await res.json();
                if (data?.accessToken) {
                    state.gptToken = data.accessToken;
                    return state.gptToken;
                }
            }
        } catch (e) {}
        return state.gptToken || '';
    }

    async function loadGptWorkspaces() {
        const token = await ensureGptToken();
        if (!token) return [];
        try {
            const res = await origFetch(`${location.origin}/backend-api/accounts/check/v4-2023-04-27`, {
                method: 'GET',
                credentials: 'include',
                headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
            });
            if (!res.ok) return state.gptWorkspaces;
            const data = await res.json();
            const list = [];
            for (const [id, info] of Object.entries(data?.accounts || {})) {
                if (id === 'default') continue;
                const plan = info?.account?.plan_type || '';
                const name = info?.account?.name || (plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : '个人');
                list.push({ id, label: name });
            }
            state.gptWorkspaces = list;
            return list;
        } catch (e) {
            return state.gptWorkspaces;
        }
    }

    function formatWindowLabel(seconds, fallbackLabel) {
        if (!seconds || !Number.isFinite(seconds)) return fallbackLabel;
        if (seconds >= 500000) return '本周剩余:';
        if (seconds >= 82800 && seconds <= 90000) return '24小时剩余:';
        if (seconds >= 3600) return `${Math.round(seconds / 3600)}小时剩余:`;
        return '窗口剩余:';
    }

    function parseGptWindow(winObj, fallbackLabel) {
        if (!winObj || typeof winObj !== 'object') return null;
        const pct = typeof winObj.used_percent === 'number'
            ? winObj.used_percent
            : (typeof winObj.percent_used === 'number' ? winObj.percent_used : null);
        if (pct === null) return null;

        let resetTs = null;
        if (typeof winObj.reset_at === 'number') resetTs = winObj.reset_at;
        else if (typeof winObj.reset_at === 'string') {
            const p = Date.parse(winObj.reset_at);
            if (!isNaN(p)) resetTs = Math.floor(p / 1000);
        } else if (typeof winObj.reset_after_seconds === 'number') {
            resetTs = Math.floor(Date.now() / 1000) + winObj.reset_after_seconds;
        }

        return {
            label: formatWindowLabel(winObj.limit_window_seconds, fallbackLabel),
            pct,
            resetTs,
            windowSec: winObj.limit_window_seconds || 0
        };
    }

    async function fetchChatGptUsage(isRetry = false) {
        const token = await ensureGptToken(isRetry);
        if (!token) return { ok: false, badge: '', color: '#f59e0b', title: '等待会话初始化' };

        const headers = { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' };
        if (state.gptAccountId) headers['ChatGPT-Account-Id'] = state.gptAccountId;

        const res = await origFetch(`${location.origin}/backend-api/wham/usage`, {
            method: 'GET',
            credentials: 'include',
            headers
        });

        if (res.status === 401 && !isRetry) {
            state.gptToken = '';
            return fetchChatGptUsage(true);
        }
        if (res.status === 429) return { ok: false, badge: '', color: '#f59e0b', title: 'HTTP 429' };
        if (!res.ok) return { ok: false, badge: '', color: '#f59e0b', title: `HTTP ${res.status}` };

        const data = await res.json();
        const plan = data?.plan_type ? String(data.plan_type) : '';
        const badge = plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : '';
        const rl = data?.rate_limit || data?.code_review_rate_limit;
        if (!rl) return { ok: false, badge, color: '#f59e0b', title: '暂无配额数据' };

        const w1 = parseGptWindow(rl.primary_window, '5小时剩余:');
        const w2 = parseGptWindow(rl.secondary_window, '本周剩余:');
        let shortData = w1, longData = w2;
        if (w1 && !w2 && w1.windowSec >= 500000) { shortData = null; longData = w1; }
        if (!shortData && !longData) return { ok: false, badge, color: '#f59e0b', title: '暂无配额数据' };

        return {
            ok: true,
            badge,
            short: shortData,
            long: longData,
            color: '#22c55e',
            title: `同步成功: ${new Date().toLocaleTimeString()}`
        };
    }

    function getCookie(name) {
        const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
        return m ? decodeURIComponent(m[1]) : '';
    }

    async function loadClaudeOrgs() {
        try {
            const res = await origFetch(`${location.origin}/api/organizations`, {
                method: 'GET',
                credentials: 'include',
                headers: { 'Accept': 'application/json' }
            });
            if (res.ok) {
                const orgs = await res.json();
                if (Array.isArray(orgs)) {
                    state.claudeOrgs = orgs.filter(o => o?.uuid).map(o => ({
                        id: o.uuid,
                        label: o.name || o.uuid.slice(0, 6)
                    }));
                    return state.claudeOrgs;
                }
            }
        } catch (e) {}
        return state.claudeOrgs;
    }

    async function ensureClaudeOrgId() {
        if (state.claudeOrgId) return state.claudeOrgId;
        const cookieOrg = getCookie('lastActiveOrg');
        if (cookieOrg && /^[0-9a-f-]{32,36}$/i.test(cookieOrg)) {
            state.claudeOrgId = cookieOrg;
            return state.claudeOrgId;
        }
        const orgs = await loadClaudeOrgs();
        if (orgs.length > 0) {
            state.claudeOrgId = orgs[0].id;
            return state.claudeOrgId;
        }
        return '';
    }

    function parseClaudeWindow(winObj, label) {
        if (!winObj || typeof winObj !== 'object' || typeof winObj.utilization !== 'number') return null;
        let resetTs = null;
        if (winObj.resets_at) {
            const p = Date.parse(winObj.resets_at);
            if (!isNaN(p)) resetTs = Math.floor(p / 1000);
        }
        return { label, pct: winObj.utilization, resetTs };
    }

    async function fetchClaudeUsage() {
        const orgId = await ensureClaudeOrgId();
        if (!orgId) return { ok: false, badge: '', color: '#f59e0b', title: '未获取到组织 ID' };

        const res = await origFetch(`${location.origin}/api/organizations/${orgId}/usage`, {
            method: 'GET',
            credentials: 'include',
            headers: { 'Accept': 'application/json' }
        });
        if (res.status === 429) return { ok: false, badge: '', color: '#f59e0b', title: 'HTTP 429' };
        if (!res.ok) return { ok: false, badge: '', color: '#ef4444', title: `HTTP ${res.status}` };

        const data = await res.json();
        const shortData = parseClaudeWindow(data?.five_hour, '5小时剩余:');
        const longData = parseClaudeWindow(data?.seven_day, '本周剩余:')
            || parseClaudeWindow(data?.seven_day_sonnet, '本周 Sonnet:')
            || parseClaudeWindow(data?.seven_day_opus, '本周 Opus:');

        if (!shortData && !longData) return { ok: false, badge: '', color: '#f59e0b', title: '暂无配额数据' };

        return {
            ok: true,
            badge: '',
            short: shortData,
            long: longData,
            color: '#22c55e',
            title: `同步成功: ${new Date().toLocaleTimeString()}`
        };
    }

    function el(tag, styles = {}, text = '') {
        const e = document.createElement(tag);
        Object.assign(e.style, styles);
        if (text) e.textContent = text;
        return e;
    }

    function createSvgIcon(pathD, size = 12, fillColor = 'currentColor') {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('fill', fillColor);
        svg.setAttribute('aria-hidden', 'true');
        svg.style.display = 'block';
        svg.style.flexShrink = '0';
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', pathD);
        svg.appendChild(path);
        return svg;
    }

    function createSiteLogo(size = 16) {
        if (SITE === 'gemini') {
            const img = el('img', {
                width: size + 'px',
                height: size + 'px',
                display: 'block',
                flexShrink: '0',
                pointerEvents: 'none',
                userSelect: 'none'
            });
            img.src = GEMINI_ICON_URL;
            img.alt = 'Gemini';
            img.draggable = false;
            return img;
        }
        if (SITE === 'claude') return createSvgIcon(ICON_CLAUDE, size, '#D97757');
        return createSvgIcon(ICON_OPENAI, size, 'currentColor');
    }

    function clamp(val, min, max) {
        return Math.min(Math.max(val, min), Math.max(min, max));
    }

    function loadJson(key) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (e) { return null; }
    }

    function saveJson(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function getResolvedTheme() {
        if (themeMode === 'light' || themeMode === 'dark') return themeMode;
        return darkMediaQuery && darkMediaQuery.matches ? 'dark' : 'light';
    }

    function ensureStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = [
            '@keyframes ai-usage-bar-flow{0%{background-position:200% 0}100%{background-position:0% 0}}',
            '@keyframes ai-usage-bar-shimmer{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}',
            '@keyframes ai-usage-bar-pulse{0%,100%{opacity:1;filter:brightness(1)}50%{opacity:0.8;filter:brightness(1.25)}}',
            `#${BAR_FILL_ID}{position:relative;overflow:hidden}`,
            `#${BAR_FILL_ID}::after{content:"";position:absolute;inset:0;width:36%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent);animation:ai-usage-bar-shimmer 2.8s ease-in-out infinite;pointer-events:none}`
        ].join('');
        (document.head || document.documentElement).appendChild(style);
    }

    function updateProgressBar() {
        if (!barTrackNode || !barFillNode) return;
        if (barPos === 'bottom') {
            barTrackNode.style.top = 'auto';
            barTrackNode.style.bottom = '0';
        } else {
            barTrackNode.style.bottom = 'auto';
            barTrackNode.style.top = '0';
        }

        if (lastRemainingPct === null) {
            barFillNode.style.width = '0%';
            return;
        }

        const rem = clamp(lastRemainingPct, 0, 100);
        barFillNode.style.width = rem.toFixed(2) + '%';

        if (rem > 50) {
            barFillNode.style.backgroundImage = 'linear-gradient(90deg, #10b981 0%, #06b6d4 25%, #3b82f6 50%, #8b5cf6 75%, #10b981 100%)';
            barFillNode.style.boxShadow = '0 0 8px rgba(59, 130, 246, 0.55)';
            barFillNode.style.animation = 'ai-usage-bar-flow 6s linear infinite';
        } else if (rem > 20) {
            barFillNode.style.backgroundImage = 'linear-gradient(90deg, #f59e0b 0%, #fde047 28%, #f97316 58%, #fb7185 82%, #f59e0b 100%)';
            barFillNode.style.boxShadow = '0 0 10px rgba(245, 158, 11, 0.7)';
            barFillNode.style.animation = 'ai-usage-bar-flow 4.5s linear infinite';
        } else {
            barFillNode.style.backgroundImage = 'linear-gradient(90deg, #dc2626 0%, #fb7185 28%, #f43f5e 52%, #e879f9 78%, #dc2626 100%)';
            barFillNode.style.boxShadow = '0 0 12px rgba(244, 63, 94, 0.85)';
            barFillNode.style.animation = 'ai-usage-bar-flow 3s linear infinite, ai-usage-bar-pulse 1.8s ease-in-out infinite';
        }
    }

    function updateBubbleLayout(animate = true) {
        const bubble = document.getElementById(BUBBLE_ID);
        if (!bubble || !bubbleInnerNode || (dragState && dragState.type === 'bubble')) return;

        const saved = loadJson(STORAGE_BUBBLE_POS);
        const side = saved?.side === 'left' ? 'left' : 'right';
        const defaultTop = Math.max(60, window.innerHeight - BUBBLE_SIZE - 96);
        const top = clamp(typeof saved?.top === 'number' ? saved.top : defaultTop, 40, window.innerHeight - BUBBLE_SIZE - 40);

        const wrapperLeft = side === 'left' ? 0 : (window.innerWidth - BUBBLE_HIT_W);
        bubble.style.right = 'auto';
        bubble.style.bottom = 'auto';
        bubble.style.left = Math.round(wrapperLeft) + 'px';
        bubble.style.top = Math.round(top) + 'px';

        const expanded = isPanelOpen || isBubbleHovered;
        const innerX = side === 'left'
            ? (expanded ? BUBBLE_MARGIN : -BUBBLE_SIZE / 2)
            : (expanded ? 0 : BUBBLE_HIT_W - BUBBLE_SIZE / 2);

        bubbleInnerNode.style.transition = animate
            ? 'transform 0.22s ease, opacity 0.22s ease, border-color 0.2s, background 0.2s'
            : 'none';
        bubbleInnerNode.style.transform = `translateX(${Math.round(innerX)}px)`;
        bubbleInnerNode.style.opacity = expanded ? '1' : '0.68';
    }

    function applyTheme() {
        const t = THEMES[getResolvedTheme()];

        if (barTrackNode) barTrackNode.style.background = t.barTrackBg;

        if (themeRefs.bubbleBtn) {
            themeRefs.bubbleBtn.style.background = t.bubbleBg;
            themeRefs.bubbleBtn.style.color = t.bubbleText;
            themeRefs.bubbleBtn.style.borderColor = isPanelOpen ? t.bubbleBorderOpen : t.bubbleBorder;
            themeRefs.bubbleBtn.style.boxShadow = t.bubbleShadow;
        }

        if (themeRefs.panel) {
            themeRefs.panel.style.background = t.panelBg;
            themeRefs.panel.style.color = t.panelText;
            themeRefs.panel.style.borderColor = t.panelBorder;
            themeRefs.panel.style.boxShadow = t.panelShadow;
        }
        if (themeRefs.titleRow) themeRefs.titleRow.style.borderBottomColor = t.divider;
        if (themeRefs.titleText) themeRefs.titleText.style.color = t.titleText;

        if (accountBadgeNode) {
            accountBadgeNode.style.background = t.badgeBg;
            accountBadgeNode.style.color = t.badgeText;
        }

        themeRefs.cards.forEach(c => { c.style.background = t.cardBg; });
        themeRefs.labels.forEach(l => { l.style.color = t.labelText; });
        themeRefs.times.forEach(tm => { tm.style.color = t.timeText; });
        themeRefs.iconBtns.forEach(b => {
            b.style.color = t.iconBtnText;
            b.style.background = 'transparent';
        });

        if (shortValNode) shortValNode.style.color = t.valText;
        if (longValNode) longValNode.style.color = t.valText;

        if (themeRefs.accountBar) themeRefs.accountBar.style.background = t.trackBg;
        themeRefs.accountBtns.forEach(({ btn, active }) => {
            btn.style.background = active ? t.segActiveBg : 'transparent';
            btn.style.color = active ? t.segActiveText : t.segInactiveText;
            btn.style.fontWeight = active ? '600' : '400';
            btn.style.boxShadow = active ? t.segActiveShadow : 'none';
        });

        if (themeRefs.barPosTrack) themeRefs.barPosTrack.style.background = t.trackBg;
        Object.entries(themeRefs.barPosBtns).forEach(([pos, btn]) => {
            const active = pos === barPos;
            btn.style.background = active ? t.segActiveBg : 'transparent';
            btn.style.color = active ? t.segActiveText : t.segInactiveText;
            btn.style.fontWeight = active ? '600' : '400';
            btn.style.boxShadow = active ? t.segActiveShadow : 'none';
        });

        if (themeRefs.themeTrack) themeRefs.themeTrack.style.background = t.trackBg;
        Object.entries(themeRefs.themeBtns).forEach(([mode, btn]) => {
            const active = mode === themeMode;
            btn.style.background = active ? t.segActiveBg : 'transparent';
            btn.style.color = active ? t.segActiveText : t.segInactiveText;
            btn.style.fontWeight = active ? '600' : '400';
            btn.style.boxShadow = active ? t.segActiveShadow : 'none';
        });
    }

    function setThemeMode(mode) {
        themeMode = mode;
        try { localStorage.setItem(STORAGE_THEME, mode); } catch (e) {}
        applyTheme();
    }

    function setBarPos(pos) {
        barPos = pos === 'bottom' ? 'bottom' : 'top';
        try { localStorage.setItem(STORAGE_BAR_POS, barPos); } catch (e) {}
        updateProgressBar();
        applyTheme();
    }

    if (darkMediaQuery) {
        const onChange = () => { if (themeMode === 'auto') applyTheme(); };
        if (darkMediaQuery.addEventListener) darkMediaQuery.addEventListener('change', onChange);
        else if (darkMediaQuery.addListener) darkMediaQuery.addListener(onChange);
    }

    function clampPanelPosition() {
        const panel = document.getElementById(PANEL_ID);
        if (!panel || panel.style.display === 'none') return;
        const rect = panel.getBoundingClientRect();
        const pad = 10;
        const maxLeft = window.innerWidth - rect.width - pad;
        const maxTop = window.innerHeight - rect.height - pad;
        const saved = loadJson(STORAGE_PANEL_POS);
        if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
            panel.style.right = 'auto';
            panel.style.left = clamp(saved.left, pad, maxLeft) + 'px';
            panel.style.top = clamp(saved.top, pad, maxTop) + 'px';
        } else {
            panel.style.left = 'auto';
            panel.style.right = '14px';
            panel.style.top = '60px';
        }
    }

    async function renderAccountBar() {
        if (!accountBarNode) return;
        accountBarNode.style.display = isAccountBarOpen ? 'flex' : 'none';
        if (!isAccountBarOpen) return;

        accountBarNode.textContent = '';
        themeRefs.accountBtns = [];

        function addPill(label, active, onClick) {
            const b = el('button', {
                border: 'none',
                borderRadius: '6px',
                padding: '4px 7px',
                fontSize: '11px',
                lineHeight: '1.2',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                outline: 'none',
                WebkitTapHighlightColor: 'transparent'
            }, label);
            b.type = 'button';
            b.dataset.action = '1';
            b.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
            themeRefs.accountBtns.push({ btn: b, active });
            accountBarNode.appendChild(b);
        }

        if (SITE === 'gemini') {
            const cur = getCurrentGeminiIndex();
            for (const idx of getSavedGeminiAccounts()) {
                addPill(`u/${idx}`, idx === cur, () => { if (idx !== cur) switchGeminiAccount(idx); });
            }
            addPill('+', false, () => {
                const ipt = prompt('请输入账号序号:', String(cur + 1));
                if (ipt !== null && /^\d+$/.test(ipt.trim())) switchGeminiAccount(parseInt(ipt.trim(), 10));
            });
        } else if (SITE === 'claude') {
            const orgs = state.claudeOrgs.length > 0 ? state.claudeOrgs : await loadClaudeOrgs();
            for (const org of orgs) {
                const shortName = org.label.length > 10 ? org.label.slice(0, 10) + '…' : org.label;
                addPill(shortName, org.id === state.claudeOrgId, () => {
                    state.claudeOrgId = org.id;
                    document.cookie = `lastActiveOrg=${encodeURIComponent(org.id)}; path=/; domain=.claude.ai; secure; samesite=lax`;
                    renderAccountBar();
                    fetchUsage(true);
                });
            }
            addPill('切号登录', false, () => { location.href = 'https://claude.ai/login'; });
        } else if (SITE === 'chatgpt') {
            const spaces = state.gptWorkspaces.length > 0 ? state.gptWorkspaces : await loadGptWorkspaces();
            for (const sp of spaces) {
                const shortName = sp.label.length > 10 ? sp.label.slice(0, 10) + '…' : sp.label;
                addPill(shortName, sp.id === state.gptAccountId, () => {
                    state.gptAccountId = sp.id;
                    renderAccountBar();
                    fetchUsage(true);
                });
            }
            addPill('切号登录', false, () => { location.href = `${location.origin}/auth/login`; });
        }

        applyTheme();
        clampPanelPosition();
    }

    function setStatus(color, titleText) {
        if (statusNode) {
            statusNode.style.color = color;
            statusNode.title = titleText;
        }
        if (bubbleDotNode) {
            bubbleDotNode.style.background = color;
        }
    }

    function setBadge(label) {
        if (!accountBadgeNode) return;
        if (label) {
            accountBadgeNode.textContent = label;
            accountBadgeNode.style.display = 'inline-block';
        } else {
            accountBadgeNode.style.display = 'none';
        }
    }

    function setPanelOpen(open) {
        isPanelOpen = open;
        try { localStorage.setItem(STORAGE_OPEN, isPanelOpen ? '1' : '0'); } catch (e) {}
        updatePanelVisibility();
    }

    function updatePanelVisibility() {
        const panel = document.getElementById(PANEL_ID);
        if (!panel) return;
        panel.style.display = isPanelOpen ? 'block' : 'none';
        applyTheme();
        updateBubbleLayout(true);
        if (isPanelOpen) clampPanelPosition();
    }

    function openSettings() {
        const cur = localStorage.getItem(STORAGE_INTERVAL) || pollInterval;
        const ipt = prompt(`请输入 ${SITE_NAME} 采集周期:`, cur);
        if (ipt && !isNaN(ipt) && parseInt(ipt, 10) > 0) {
            pollInterval = parseInt(ipt, 10);
            localStorage.setItem(STORAGE_INTERVAL, pollInterval);
            startPolling();
        }
    }

    function initUI() {
        if (!document.body) return;

        ensureStyle();

        if (!document.getElementById(BAR_ID)) {
            barTrackNode = el('div', {
                position: 'fixed',
                left: '0',
                right: '0',
                top: '0',
                height: '3px',
                zIndex: '2147483647',
                pointerEvents: 'none',
                overflow: 'visible'
            });
            barTrackNode.id = BAR_ID;

            barFillNode = el('div', {
                height: '100%',
                width: '0%',
                borderRadius: '0 2px 2px 0',
                backgroundSize: '200% 100%',
                animation: 'ai-usage-bar-flow 6s linear infinite',
                transition: 'width 0.5s ease, box-shadow 0.4s ease'
            });
            barFillNode.id = BAR_FILL_ID;
            barTrackNode.appendChild(barFillNode);
            document.body.appendChild(barTrackNode);
        }

        if (!document.getElementById(BUBBLE_ID)) {
            const bubbleWrap = el('div', {
                position: 'fixed',
                width: BUBBLE_HIT_W + 'px',
                height: BUBBLE_SIZE + 'px',
                zIndex: '2147483645',
                cursor: 'pointer',
                userSelect: 'none',
                touchAction: 'none',
                WebkitTapHighlightColor: 'transparent',
                background: 'transparent',
                overflow: 'visible'
            });
            bubbleWrap.id = BUBBLE_ID;
            bubbleWrap.title = `${SITE_NAME} 剩余额度`;

            bubbleInnerNode = el('div', {
                position: 'absolute',
                top: '0',
                left: '0',
                width: BUBBLE_SIZE + 'px',
                height: BUBBLE_SIZE + 'px',
                boxSizing: 'border-box',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid transparent',
                backdropFilter: 'blur(10px)'
            });

            bubbleInnerNode.appendChild(createSiteLogo(18));

            bubbleDotNode = el('span', {
                position: 'absolute',
                right: '2px',
                bottom: '2px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#aa0000',
                boxShadow: '0 0 0 1.5px rgba(0, 0, 0, 0.35)'
            });
            bubbleInnerNode.appendChild(bubbleDotNode);
            bubbleWrap.appendChild(bubbleInnerNode);

            bubbleWrap.addEventListener('pointerenter', (e) => {
                if (e.pointerType !== 'mouse') return;
                isBubbleHovered = true;
                updateBubbleLayout(true);
            });
            bubbleWrap.addEventListener('pointerleave', (e) => {
                if (e.pointerType !== 'mouse') return;
                isBubbleHovered = false;
                updateBubbleLayout(true);
            });

            bubbleWrap.addEventListener('pointerdown', (e) => {
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                const innerRect = bubbleInnerNode.getBoundingClientRect();
                bubbleWrap.style.left = innerRect.left + 'px';
                bubbleWrap.style.top = innerRect.top + 'px';
                bubbleInnerNode.style.transition = 'none';
                bubbleInnerNode.style.transform = 'translateX(0px)';
                bubbleInnerNode.style.opacity = '1';
                dragState = {
                    type: 'bubble',
                    el: bubbleWrap,
                    pointerId: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    origLeft: innerRect.left,
                    origTop: innerRect.top,
                    moved: false
                };
                try { bubbleWrap.setPointerCapture(e.pointerId); } catch (err) {}
            });

            themeRefs.bubbleBtn = bubbleInnerNode;
            document.body.appendChild(bubbleWrap);
            updateBubbleLayout(false);
        }

        if (!document.getElementById(PANEL_ID)) {
            themeRefs.cards = [];
            themeRefs.labels = [];
            themeRefs.times = [];
            themeRefs.iconBtns = [];
            themeRefs.accountBtns = [];
            themeRefs.barPosBtns = {};
            themeRefs.themeBtns = {};

            const panel = el('div', {
                position: 'fixed',
                top: '60px',
                right: '14px',
                boxSizing: 'border-box',
                padding: '12px 14px',
                borderRadius: '14px',
                fontFamily: 'sans-serif',
                fontSize: '13px',
                minWidth: '225px',
                border: '1px solid transparent',
                backdropFilter: 'blur(12px)',
                zIndex: '2147483646',
                userSelect: 'none',
                touchAction: 'none',
                cursor: 'grab',
                display: isPanelOpen ? 'block' : 'none',
                transition: 'background 0.2s, border-color 0.2s, color 0.2s'
            });
            panel.id = PANEL_ID;
            themeRefs.panel = panel;

            const titleRow = el('div', {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                borderBottom: '1px solid transparent',
                paddingBottom: '8px',
                marginBottom: '10px'
            });
            themeRefs.titleRow = titleRow;

            const titleLeft = el('div', { display: 'flex', alignItems: 'center', gap: '5px' });
            titleLeft.appendChild(createSiteLogo(16));

            const titleText = el('span', { fontWeight: 'bold', fontSize: '13px' }, '剩余额度');
            themeRefs.titleText = titleText;
            titleLeft.appendChild(titleText);

            accountBadgeNode = el('span', {
                display: 'none',
                fontSize: '10px',
                padding: '1px 5px',
                borderRadius: '4px',
                lineHeight: '1.3'
            });
            statusNode = el('span', { color: '#aa0000', fontSize: '11px', title: '初始化...' }, '●');
            titleLeft.appendChild(accountBadgeNode);
            titleLeft.appendChild(statusNode);

            const actionGroup = el('div', { display: 'flex', alignItems: 'center', gap: '2px' });

            function makeFlatIconBtn(pathD, title, onClick) {
                const b = el('button', {
                    width: '24px',
                    height: '24px',
                    padding: '0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'transparent',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    outline: 'none',
                    WebkitTapHighlightColor: 'transparent',
                    transition: 'background 0.15s, color 0.15s'
                });
                b.type = 'button';
                b.title = title;
                b.dataset.action = '1';
                b.appendChild(createSvgIcon(pathD, 14));
                b.addEventListener('mouseenter', () => {
                    const t = THEMES[getResolvedTheme()];
                    b.style.background = t.iconBtnHoverBg;
                    b.style.color = t.iconBtnHoverText;
                });
                b.addEventListener('mouseleave', () => {
                    const t = THEMES[getResolvedTheme()];
                    b.style.background = 'transparent';
                    b.style.color = t.iconBtnText;
                });
                b.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
                themeRefs.iconBtns.push(b);
                return b;
            }

            actionGroup.appendChild(makeFlatIconBtn(ICON_SWITCH_ACCOUNT, '切换账号', () => {
                isAccountBarOpen = !isAccountBarOpen;
                renderAccountBar();
            }));
            actionGroup.appendChild(makeFlatIconBtn(ICON_REFRESH, '立即刷新', () => fetchUsage(true)));
            actionGroup.appendChild(makeFlatIconBtn(ICON_SETTINGS, '设置周期', openSettings));
            actionGroup.appendChild(makeFlatIconBtn(ICON_CLOSE, '收起看板', () => setPanelOpen(false)));

            titleRow.appendChild(titleLeft);
            titleRow.appendChild(actionGroup);
            panel.appendChild(titleRow);

            accountBarNode = el('div', {
                display: 'none',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '4px',
                padding: '4px',
                borderRadius: '8px',
                marginBottom: '8px'
            });
            accountBarNode.dataset.action = '1';
            themeRefs.accountBar = accountBarNode;
            panel.appendChild(accountBarNode);

            function createSec(labelName) {
                const sec = el('div', { marginBottom: '8px', padding: '8px 10px', borderRadius: '8px' });
                const row = el('div', { display: 'flex', justifyContent: 'space-between', marginBottom: '4px' });
                const labelEl = el('span', {}, labelName);
                const val = el('span', { fontWeight: 'bold' }, '--%');
                row.appendChild(labelEl);
                row.appendChild(val);
                const time = el('div', { fontSize: '11px', textAlign: 'left' }, '刷新: --');
                sec.appendChild(row);
                sec.appendChild(time);
                panel.appendChild(sec);
                themeRefs.cards.push(sec);
                themeRefs.labels.push(labelEl);
                themeRefs.times.push(time);
                return { labelEl, val, time };
            }

            const sData = createSec('5小时剩余:');
            shortLabelNode = sData.labelEl;
            shortValNode = sData.val;
            shortTimeNode = sData.time;

            const lData = createSec('本周剩余:');
            longLabelNode = lData.labelEl;
            longValNode = lData.val;
            longTimeNode = lData.time;

            const barPosTrack = el('div', {
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                padding: '3px',
                borderRadius: '8px',
                marginBottom: '6px'
            });
            barPosTrack.dataset.action = '1';
            themeRefs.barPosTrack = barPosTrack;

            for (const opt of [{ pos: 'top', label: '进度条: 顶部' }, { pos: 'bottom', label: '进度条: 底部' }]) {
                const btn = el('button', {
                    flex: '1',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 5px',
                    fontSize: '11px',
                    lineHeight: '1.2',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    outline: 'none',
                    WebkitTapHighlightColor: 'transparent'
                }, opt.label);
                btn.type = 'button';
                btn.dataset.action = '1';
                btn.addEventListener('click', (e) => { e.stopPropagation(); setBarPos(opt.pos); });
                themeRefs.barPosBtns[opt.pos] = btn;
                barPosTrack.appendChild(btn);
            }
            panel.appendChild(barPosTrack);

            const themeTrack = el('div', {
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                padding: '3px',
                borderRadius: '8px'
            });
            themeTrack.dataset.action = '1';
            themeRefs.themeTrack = themeTrack;

            for (const opt of [
                { mode: 'auto', label: '跟随系统', icon: ICON_THEME_AUTO },
                { mode: 'light', label: '浅色', icon: ICON_THEME_LIGHT },
                { mode: 'dark', label: '深色', icon: ICON_THEME_DARK }
            ]) {
                const btn = el('button', {
                    flex: opt.mode === 'auto' ? '1.35' : '1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '3px',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 5px',
                    fontSize: '11px',
                    lineHeight: '1.2',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    outline: 'none',
                    WebkitTapHighlightColor: 'transparent'
                });
                btn.type = 'button';
                btn.dataset.action = '1';
                btn.appendChild(createSvgIcon(opt.icon, 11));
                btn.appendChild(el('span', {}, opt.label));
                btn.addEventListener('click', (e) => { e.stopPropagation(); setThemeMode(opt.mode); });
                themeRefs.themeBtns[opt.mode] = btn;
                themeTrack.appendChild(btn);
            }
            panel.appendChild(themeTrack);

            panel.addEventListener('pointerdown', (e) => {
                if (e.target.closest('[data-action]')) return;
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                const rect = panel.getBoundingClientRect();
                panel.style.right = 'auto';
                panel.style.left = rect.left + 'px';
                panel.style.top = rect.top + 'px';
                panel.style.cursor = 'grabbing';
                dragState = {
                    type: 'panel',
                    el: panel,
                    pointerId: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    origLeft: rect.left,
                    origTop: rect.top,
                    moved: false
                };
                try { panel.setPointerCapture(e.pointerId); } catch (err) {}
            });

            document.body.appendChild(panel);
        }

        updateProgressBar();
        updatePanelVisibility();
    }

    window.addEventListener('pointerdown', (e) => {
        if (!isPanelOpen) return;
        const target = e.target;
        if (target && (target.closest('#' + PANEL_ID) || target.closest('#' + BUBBLE_ID))) return;
        setPanelOpen(false);
    });

    window.addEventListener('pointermove', (e) => {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) dragState.moved = true;

        const w = dragState.type === 'bubble' ? BUBBLE_SIZE : dragState.el.getBoundingClientRect().width;
        const h = dragState.type === 'bubble' ? BUBBLE_SIZE : dragState.el.getBoundingClientRect().height;
        const pad = dragState.type === 'bubble' ? 0 : 8;
        dragState.el.style.left = clamp(dragState.origLeft + dx, pad, window.innerWidth - w - pad) + 'px';
        dragState.el.style.top = clamp(dragState.origTop + dy, pad, window.innerHeight - h - pad) + 'px';
    });

    function finishDrag(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const { type, el: targetEl, pointerId, moved } = dragState;
        try { targetEl.releasePointerCapture(pointerId); } catch (err) {}
        dragState = null;

        if (type === 'bubble') {
            if (!moved) {
                setPanelOpen(!isPanelOpen);
            } else {
                const rect = bubbleInnerNode.getBoundingClientRect();
                const side = (rect.left + rect.width / 2) < window.innerWidth / 2 ? 'left' : 'right';
                saveJson(STORAGE_BUBBLE_POS, { side, top: Math.round(rect.top) });
                updateBubbleLayout(true);
            }
        } else if (type === 'panel') {
            targetEl.style.cursor = 'grab';
            const rect = targetEl.getBoundingClientRect();
            saveJson(STORAGE_PANEL_POS, { left: Math.round(rect.left), top: Math.round(rect.top) });
        }
    }

    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);

    window.addEventListener('resize', () => {
        updateBubbleLayout(false);
        clampPanelPosition();
    });

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) fetchUsage(false);
    });

    const observer = new MutationObserver(() => {
        if (!document.body) return;
        if (!document.getElementById(PANEL_ID) || !document.getElementById(BUBBLE_ID) || !document.getElementById(BAR_ID)) {
            initUI();
            if (shortValNode) fetchUsage(false);
        }
    });

    function formatTime(ts) {
        if (!ts || !Number.isFinite(ts)) return '--';
        const ms = ts > 1e12 ? ts : ts * 1000;
        return new Date(ms).toLocaleString('zh-CN', {
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    async function fetchUsage(manual = false) {
        if (!shortValNode || !longValNode) return;
        if (!manual && document.hidden) return;
        if (isFetching) return;
        isFetching = true;

        setStatus('#60a5fa', '同步中...');

        try {
            let result;
            if (SITE === 'gemini') result = await fetchGeminiUsage();
            else if (SITE === 'chatgpt') result = await fetchChatGptUsage();
            else if (SITE === 'claude') result = await fetchClaudeUsage();
            if (!result) return;

            setBadge(result.badge || '');

            if (result.ok) {
                hasLoadedData = true;

                if (result.short) {
                    const shortRem = clamp(100 - result.short.pct, 0, 100);
                    shortLabelNode.textContent = result.short.label || '5小时剩余:';
                    shortValNode.textContent = shortRem.toFixed(2) + '%';
                    shortTimeNode.textContent = '刷新: ' + formatTime(result.short.resetTs);
                } else {
                    shortValNode.textContent = '--%';
                    shortTimeNode.textContent = '刷新: --';
                }

                if (result.long) {
                    const longRem = clamp(100 - result.long.pct, 0, 100);
                    longLabelNode.textContent = result.long.label || '本周剩余:';
                    longValNode.textContent = longRem.toFixed(2) + '%';
                    longTimeNode.textContent = '刷新: ' + formatTime(result.long.resetTs);
                } else {
                    longValNode.textContent = '--%';
                    longTimeNode.textContent = '刷新: --';
                }

                const primaryUsed = result.short ? result.short.pct : (result.long ? result.long.pct : null);
                if (primaryUsed !== null) {
                    lastRemainingPct = clamp(100 - primaryUsed, 0, 100);
                    updateProgressBar();
                }
            }

            setStatus(result.color || '#f59e0b', result.title || '未知状态');
        } catch (err) {
            setStatus('#ef4444', '网络连接失败');
        } finally {
            isFetching = false;
        }
    }

    function startPolling() {
        if (pollingTimer) clearInterval(pollingTimer);
        pollingTimer = setInterval(() => fetchUsage(false), pollInterval * 1000);
    }

    function boot() {
        if (document.body) {
            initUI();
            observer.observe(document.body, { childList: true, subtree: true });
            fetchUsage(true);
            startPolling();
        } else {
            requestAnimationFrame(boot);
        }
    }

    boot();

})();