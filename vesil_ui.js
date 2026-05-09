/**
 * Vesil UI Library - Internal Component Library
 * Provides reusable UI components for Vesil EI platform: cards, modals, loaders, user/mint profiles, charts, and more.
 * No external dependencies required (auto-injects Fonts + Tabler Icons).
 * 
 * Usage:
 *   VesilUI.createUserProfile(userData, container?) -> HTMLElement
 *   VesilUI.createMintProfile(mintData, container?) -> HTMLElement
 *   VesilUI.Modal.show(options)
 *   VesilUI.Loader.show() / .hide()
 *   and many low-level components: createScoreCard, createBehaviorList, etc.
 */
(function(global) {
    "use strict";

    // ----- ensure external assets (fonts + tabler icons) -----
    function ensureAssets() {
        // Google Fonts: Geist & Geist Mono
        if (!document.querySelector('link[href*="fonts.googleapis.com/css2?family=Geist"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@300;400;500&display=swap';
            document.head.appendChild(link);
        }
        // Tabler Icons Webfont
        if (!document.querySelector('link[href*="tabler-icons-webfont"]')) {
            const iconLink = document.createElement('link');
            iconLink.rel = 'stylesheet';
            iconLink.href = 'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css';
            document.head.appendChild(iconLink);
        }
    }

    // ----- full original CSS (extracted from index.php) with minor adjustments for component isolation -----
    const styleContent = `
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        *{-webkit-tap-highlight-color:transparent}
        button,a{outline:none}
        button:focus-visible,a:focus-visible{outline:2px solid rgba(255,255,255,.2);outline-offset:2px}
        :root{
          --bg:#09090b;--bg1:#0f0f12;--bg2:#141417;--bg3:#1a1a1f;--bg4:#202026;
          --line:rgba(255,255,255,.06);--line2:rgba(255,255,255,.09);
          --t1:#fafaf9;--t2:#a1a09e;--t3:#52524e;--t4:#3a3a36;
          --acc:#22c55e;--acc-d:rgba(34,197,94,.08);
          --pos:#22c55e;--pos-bg:rgba(34,197,94,.08);--pos-t:#4ade80;
          --neg:#ef4444;--neg-bg:rgba(239,68,68,.08);--neg-t:#f87171;
          --neu:#52524e;--neu-bg:rgba(82,82,78,.1);
          --flag:#8b5cf6;--flag-bg:rgba(139,92,246,.08);--flag-t:#a78bfa;
          --warn:#f59e0b;
          --r4:4px;--r6:6px;--r8:8px;--r12:12px;--r16:16px;
        }
        body{font-family:'Geist',system-ui,sans-serif;background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;line-height:1.5}
        .nav{position:sticky;top:0;z-index:99;display:flex;align-items:center;justify-content:space-between;padding:0 32px;height:52px;background:rgba(9,9,11,.92);backdrop-filter:blur(20px);border-bottom:1px solid var(--line)}
        .nav-brand{display:flex;align-items:center;gap:8px;text-decoration:none;color:var(--t1)}
        .nav-wordmark{font-size:.95rem;font-weight:600;letter-spacing:-.03em}
        .nav-right{display:flex;align-items:center;gap:12px}
        .nav-sep{width:1px;height:14px;background:var(--line2)}
        .nav-tag{font-size:.68rem;color:var(--t4);font-family:'Geist Mono',monospace;font-weight:300;letter-spacing:.02em}
        .wrap{max-width:1080px;margin:0 auto;padding:0 24px 80px}
        .crumb{display:flex;align-items:center;gap:5px;padding:20px 0 18px;font-size:.69rem;color:var(--t3);font-family:'Geist Mono',monospace;font-weight:300}
        .crumb a{color:var(--t3);text-decoration:none}
        .crumb a:hover{color:var(--t2)}
        .crumb i{font-size:9px;opacity:.4}
        .bento{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}
        .card{background:var(--bg2);border-radius:var(--r12);padding:20px 22px;overflow:hidden;position:relative}
        .lbl{font-size:.62rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--t3);margin-bottom:16px;display:flex;align-items:center;gap:5px}
        .lbl i{font-size:11px}
        .sp3{grid-column:span 3}.sp4{grid-column:span 4}.sp5{grid-column:span 5}
        .sp6{grid-column:span 6}.sp7{grid-column:span 7}.sp8{grid-column:span 8}.sp12{grid-column:span 12}
        .av{width:48px;height:48px;border-radius:var(--r8);background:var(--bg4);color:var(--t1);font-size:.95rem;font-weight:600;display:flex;align-items:center;justify-content:center;letter-spacing:-.02em;flex-shrink:0}
        .av.warn-av{background:rgba(239,68,68,.1)}
        .id-row{display:flex;gap:14px;align-items:flex-start}
        .id-name{font-size:1.1rem;font-weight:600;letter-spacing:-.04em;line-height:1.25}
        .id-un{font-size:.72rem;color:var(--t3);font-family:'Geist Mono',monospace;font-weight:300;margin-top:2px}
        .id-uid{font-size:.62rem;color:var(--t4);font-family:'Geist Mono',monospace;margin-top:8px}
        .id-pills{display:flex;flex-wrap:wrap;gap:5px;margin-top:16px}
        .pill{display:inline-flex;align-items:center;gap:4px;background:var(--bg3);border-radius:99px;padding:3px 10px;font-size:.69rem;color:var(--t2)}
        .pill i{font-size:10px}
        .pill.warn-pill{background:rgba(239,68,68,.08);color:var(--neg-t)}
        .sn{font-size:3.6rem;font-weight:700;letter-spacing:-.08em;line-height:1;color:var(--t1)}
        .sd{font-size:1rem;color:var(--t3);font-weight:300}
        .sc-chip{display:inline-flex;align-items:center;gap:4px;background:var(--pos-bg);color:var(--pos-t);border-radius:var(--r4);padding:3px 8px;font-size:.69rem;font-weight:500;margin-top:12px;font-family:'Geist Mono',monospace}
        .sc-chip i{font-size:11px}
        .bar{margin-top:14px;height:2px;border-radius:99px;background:var(--bg4)}
        .bar-f{height:100%;border-radius:99px;background:var(--pos)}
        .sc-pct{margin-top:9px;font-size:.71rem;color:var(--t3)}
        .sc-pct strong{color:var(--t2)}
        .tier-badge{display:inline-flex;align-items:center;gap:7px;background:var(--bg3);border-radius:var(--r8);padding:8px 12px;margin-bottom:12px}
        .tier-ic{font-size:13px;color:var(--warn);opacity:.8}
        .tier-name{font-size:.85rem;font-weight:600;letter-spacing:-.02em}
        .tier-desc{font-size:.75rem;color:var(--t2);line-height:1.6;font-weight:300}
        .pips{display:flex;gap:4px;margin-top:16px}
        .p{flex:1;height:2px;border-radius:99px;background:var(--bg4)}
        .p.on{background:var(--pos)}
        .p.on.neg{background:var(--neg)}
        .ch-wrap{height:96px;margin-top:4px;position:relative}
        svg.ch{width:100%;height:100%;overflow:visible}
        .ch-x{display:flex;justify-content:space-between;margin-top:6px}
        .ch-xl{font-size:.59rem;color:var(--t4);font-family:'Geist Mono',monospace;flex:1;text-align:center}
        .ch-stats{display:flex;align-items:baseline;gap:14px;margin-bottom:14px}
        .ch-cur{font-size:1.5rem;font-weight:700;letter-spacing:-.05em;color:var(--t1)}
        .ch-delta{font-size:.72rem;color:var(--pos);font-weight:500;display:flex;align-items:center;gap:3px;font-family:'Geist Mono',monospace}
        .ch-delta i{font-size:11px}
        .ch-range{font-size:.67rem;color:var(--t3);font-family:'Geist Mono',monospace;margin-left:auto}
        .ps-ok{display:inline-flex;align-items:center;gap:5px;background:var(--pos-bg);color:var(--pos-t);border-radius:var(--r4);padding:4px 9px;font-size:.72rem;font-weight:500;margin-bottom:16px}
        .ps-ok i{font-size:12px}
        .ps-warn{background:rgba(239,68,68,.1);color:var(--neg-t)}
        .pr{display:flex;align-items:center;gap:10px;margin-bottom:10px}
        .pr-lbl{font-size:.74rem;color:var(--t2);flex:1;min-width:0}
        .pr-bar{width:72px;flex-shrink:0;height:2px;border-radius:99px;background:var(--bg4)}
        .pr-fill{height:100%;border-radius:99px;background:var(--pos);opacity:.7}
        .pr-fill.w{background:var(--neg)}
        .pr-v{font-size:.63rem;color:var(--t3);font-family:'Geist Mono',monospace;width:24px;text-align:right}
        .ps-date{margin-top:14px;font-size:.62rem;color:var(--t4);font-family:'Geist Mono',monospace}
        .br{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--line)}
        .br:last-child{border-bottom:none;padding-bottom:0}
        .bi{width:26px;height:26px;border-radius:var(--r6);background:var(--bg3);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:12px}
        .bi.pos{color:var(--pos)}.bi.neg{color:var(--neg)}.bi.neu{color:var(--t3)}.bi.flag{color:var(--flag)}
        .bl{font-size:.77rem;flex:1;min-width:0;color:var(--t2)}
        .bn{font-size:.63rem;color:var(--t4);font-family:'Geist Mono',monospace;margin-right:4px}
        .bd{font-size:.69rem;font-weight:500;font-family:'Geist Mono',monospace;min-width:32px;text-align:right}
        .bd.pos{color:var(--pos)}.bd.neg{color:var(--neg)}.bd.neu{color:var(--t3)}.bd.flag{color:var(--flag)}
        .er{display:flex;align-items:flex-start;gap:10px;padding:7px 0;border-bottom:1px solid var(--line)}
        .er:last-child{border-bottom:none}
        .edot{width:5px;height:5px;border-radius:50%;flex-shrink:0;margin-top:6px}
        .edot.pos{background:var(--pos)}.edot.neg{background:var(--neg)}.edot.neu{background:var(--t4)}.edot.flag{background:var(--flag)}
        .e-dt{font-size:.62rem;color:var(--t4);font-family:'Geist Mono',monospace;flex-shrink:0;margin-top:4px;width:36px}
        .e-desc{font-size:.77rem;color:var(--t2);flex:1;min-width:0;line-height:1.5}
        .e-d{font-size:.68rem;font-weight:500;font-family:'Geist Mono',monospace;flex-shrink:0;margin-top:3px}
        .e-d.pos{color:var(--pos)}.e-d.neg{color:var(--neg)}.e-d.neu{color:var(--t4)}.e-d.flag{color:var(--flag)}
        .bdr{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)}
        .bdr:last-child{border-bottom:none}
        .bd-ic{width:32px;height:32px;border-radius:var(--r8);background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
        .bd-ic.gd i{color:#d97706}.bd-ic.pt i{color:#94a3b8}.bd-ic.sv i{color:#52524e}
        .bd-l{font-size:.78rem;flex:1;color:var(--t1)}
        .bd-t{font-size:.63rem;font-family:'Geist Mono',monospace;color:var(--t3)}
        .sg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
        .sc-b{background:var(--bg3);border-radius:var(--r8);padding:14px 10px;text-align:center}
        .sc-n{font-size:1.45rem;font-weight:700;letter-spacing:-.04em;line-height:1;margin-bottom:4px}
        .sc-n.pos{color:var(--pos)}.sc-n.neg{color:var(--neg)}.sc-n.flag{color:var(--flag)}.sc-n.def{color:var(--t1)}.sc-n.neu{color:var(--t2)}
        .sc-l{font-size:.62rem;color:var(--t3)}
        .static-note{grid-column:span 12;background:var(--bg2);border-radius:var(--r12);padding:16px 22px;display:flex;align-items:center;gap:12px}
        .static-note-icon{width:28px;height:28px;border-radius:var(--r6);background:rgba(245,158,11,.08);display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .static-note-icon i{font-size:13px;color:var(--warn)}
        .static-note-title{font-size:.6rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--warn);opacity:.65;margin-bottom:2px}
        .static-note-text{font-size:.77rem;color:var(--t3);line-height:1.5;font-weight:300}
        .st-table{width:100%;border-collapse:collapse;margin-top:4px}
        .st-table tr{border-bottom:1px solid var(--line)}
        .st-table tr:last-child{border-bottom:none}
        .st-table td{padding:8px 0;font-size:.77rem;vertical-align:middle}
        .st-table td:first-child{color:var(--t3);width:55%}
        .st-table td:last-child{color:var(--t2);font-family:'Geist Mono',monospace;font-size:.69rem;text-align:right}
        .mint-under-review{display:inline-flex;align-items:center;gap:5px;background:rgba(239,68,68,.08);color:var(--neg-t);border-radius:var(--r4);padding:4px 10px;font-size:.69rem;font-weight:500;margin-top:14px}
        .fm-overlay{position:fixed;inset:0;z-index:888;background:rgba(0,0,0,.7);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}
        .fm-overlay.open{opacity:1;visibility:visible}
        .fm-box{background:var(--bg2);border-radius:var(--r16);width:100%;max-width:640px;max-height:90vh;overflow-y:auto;transform:translateY(12px);transition:transform .3s ease}
        .fm-overlay.open .fm-box{transform:translateY(0)}
        .fm-head{padding:24px 24px 0;display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
        .fm-title-block{}
        .fm-eyebrow{font-size:.6rem;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--t4);font-family:'Geist Mono',monospace;margin-bottom:6px}
        .fm-title{font-size:1.15rem;font-weight:600;letter-spacing:-.04em;color:var(--t1);line-height:1.25}
        .fm-sub{font-size:.8rem;color:var(--t3);font-weight:300;margin-top:6px;line-height:1.6}
        .fm-close{width:28px;height:28px;border-radius:var(--r6);background:var(--bg3);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--t3)}
        .fm-close:hover{background:var(--bg4);color:var(--t2)}
        .fm-close i{font-size:14px}
        .fm-tabs{display:flex;gap:2px;padding:16px 24px 0}
        .fm-tab{padding:6px 14px;border-radius:var(--r6);font-size:.75rem;font-weight:500;cursor:pointer;border:none;background:transparent;color:var(--t3)}
        .fm-tab.active{background:var(--bg3);color:var(--t1)}
        .fm-body{padding:20px 24px 24px}
        .fm-feat{margin-bottom:20px}
        .fm-feat-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}
        .fm-feat-icon{width:32px;height:32px;border-radius:var(--r8);background:var(--bg3);display:flex;align-items:center;justify-content:center}
        .fm-feat-icon i{font-size:15px;color:var(--t2)}
        .fm-feat-name{font-size:.92rem;font-weight:600;letter-spacing:-.03em;color:var(--t1)}
        .fm-feat-desc{font-size:.78rem;color:var(--t2);line-height:1.65;font-weight:300;margin-left:42px}
        .fm-divider{height:1px;background:var(--line);margin:20px 0}
        .fm-footer{padding:0 24px 24px;display:flex;justify-content:flex-end}
        .fm-btn-close{padding:8px 20px;background:var(--bg3);border:none;border-radius:var(--r8);color:var(--t2);font-size:.78rem;font-weight:500;cursor:pointer}
        .fm-btn-close:hover{background:var(--bg4);color:var(--t1)}
        #vesil-loader-root{position:fixed;inset:0;z-index:9999;background:var(--bg);display:flex;align-items:center;justify-content:center;transition:opacity .5s ease, visibility .5s ease}
        .loader-logo{display:flex;flex-direction:column;align-items:center;gap:20px}
        .loader-wordmark{font-size:.88rem;font-weight:600;letter-spacing:-.03em;color:var(--t1)}
        .logo-v-path{stroke-dasharray:80;stroke-dashoffset:0;animation:trace-loop 1.8s cubic-bezier(.4,0,.2,1) infinite}
        @keyframes trace-loop{0%{stroke-dashoffset:80;opacity:1}45%{stroke-dashoffset:0;opacity:1}50%{stroke-dashoffset:0;opacity:1}95%{stroke-dashoffset:80;opacity:1}100%{stroke-dashoffset:80;opacity:1}}
        @media(max-width:820px){
            .bento{grid-template-columns:1fr 1fr}
            .sp3,.sp4,.sp5,.sp6,.sp7,.sp8,.sp12{grid-column:span 2}
            .sg{grid-template-columns:repeat(3,1fr)}
            .static-note{grid-column:span 2}
        }
        @media(max-width:500px){
            .bento{grid-template-columns:1fr}
            .sp3,.sp4,.sp5,.sp6,.sp7,.sp8,.sp12{grid-column:span 1}
            .sg{grid-template-columns:repeat(2,1fr)}
            .wrap{padding:0 14px 60px}
            .static-note{grid-column:span 1}
        }
    `;

    // inject styles
    function injectStyles() {
        if (document.getElementById('vesil-ui-styles')) return;
        const styleTag = document.createElement('style');
        styleTag.id = 'vesil-ui-styles';
        styleTag.textContent = styleContent;
        document.head.appendChild(styleTag);
    }

    // helper: create element with classes/attrs
    function ce(tag, className = '', attrs = {}) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        return el;
    }

    // escape (simple, safe for text)
    function esc(s) {
        if (!s) return '';
        return String(s).replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    // ----- Components -----
    const VesilUI = {};

    // ----- Loader (singleton) -----
    let loaderElement = null;
    function getLoaderElement() {
        if (!loaderElement) {
            loaderElement = ce('div', '');
            loaderElement.id = 'vesil-loader-root';
            loaderElement.innerHTML = `
                <div class="loader-logo">
                    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                        <path class="logo-v-path" d="M16 18L28 40L40 18" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                    </svg>
                </div>
            `;
            document.body.appendChild(loaderElement);
        }
        return loaderElement;
    }
    VesilUI.Loader = {
        show: function() {
            const el = getLoaderElement();
            el.style.opacity = '1';
            el.style.visibility = 'visible';
            el.style.pointerEvents = 'auto';
        },
        hide: function() {
            const el = getLoaderElement();
            if (!el) return;
            el.style.opacity = '0';
            el.style.visibility = 'hidden';
            el.style.pointerEvents = 'none';
        },
        setAutoHide: function(minDelay = 1000, maxDelay = 3000) {
            const wait = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
            setTimeout(() => this.hide(), wait);
        }
    };

    // ----- Modal (flexible version) -----
    let activeModal = null;
    VesilUI.Modal = {
        show: function(options = {}) {
            if (activeModal) this.close();
            const {
                title = 'Thông báo',
                subtitle = '',
                contentHtml = '',
                showCloseButton = true,
                onClose = null
            } = options;
            const overlay = ce('div', 'fm-overlay');
            const box = ce('div', 'fm-box');
            const head = ce('div', 'fm-head');
            const titleBlock = ce('div', 'fm-title-block');
            const eyebrow = ce('div', 'fm-eyebrow');
            eyebrow.textContent = 'Vesil EI';
            const titleEl = ce('div', 'fm-title');
            titleEl.textContent = title;
            titleBlock.appendChild(eyebrow);
            titleBlock.appendChild(titleEl);
            if (subtitle) {
                const subEl = ce('div', 'fm-sub');
                subEl.textContent = subtitle;
                titleBlock.appendChild(subEl);
            }
            const closeBtn = ce('button', 'fm-close');
            closeBtn.innerHTML = '<i class="ti ti-x"></i>';
            closeBtn.addEventListener('click', () => this.close());
            head.appendChild(titleBlock);
            if (showCloseButton) head.appendChild(closeBtn);
            const body = ce('div', 'fm-body');
            body.innerHTML = contentHtml;
            const footer = ce('div', 'fm-footer');
            const actionBtn = ce('button', 'fm-btn-close');
            actionBtn.textContent = 'Đóng';
            actionBtn.addEventListener('click', () => this.close());
            footer.appendChild(actionBtn);
            box.appendChild(head);
            box.appendChild(body);
            box.appendChild(footer);
            overlay.appendChild(box);
            document.body.appendChild(overlay);
            activeModal = overlay;
            requestAnimationFrame(() => overlay.classList.add('open'));
            this._currentOnClose = onClose;
        },
        close: function() {
            if (activeModal) {
                activeModal.classList.remove('open');
                setTimeout(() => {
                    if (activeModal && activeModal.parentNode) activeModal.parentNode.removeChild(activeModal);
                    if (this._currentOnClose && typeof this._currentOnClose === 'function') this._currentOnClose();
                    activeModal = null;
                }, 300);
            }
        }
    };

    // ---- UI Components ----
    VesilUI.createPill = function(text, icon = '', warn = false) {
        const pill = ce('span', `pill ${warn ? 'warn-pill' : ''}`);
        if (icon) {
            const i = ce('i', `ti ${icon}`);
            pill.appendChild(i);
        }
        pill.appendChild(document.createTextNode(` ${esc(text)}`));
        return pill;
    };

    VesilUI.createScoreCard = function(score, maxScore, delta, percentile) {
        const card = ce('div', 'card sp3');
        card.innerHTML = `<div class="lbl"><i class="ti ti-gauge"></i>Điểm đạo đức</div>
            <div class="sn">${esc(score)}<span class="sd"> /${esc(maxScore)}</span></div>
            <div class="sc-chip"><i class="ti ti-trending-up"></i>+${esc(delta)} tháng này</div>
            <div class="bar"><div class="bar-f" style="width: ${(score/maxScore)*100}%"></div></div>
            <div class="sc-pct">Top <strong>${100 - percentile}%</strong> toàn nền tảng</div>`;
        return card;
    };

    VesilUI.createTierCard = function(tier, level, description) {
        const card = ce('div', 'card sp4');
        const pipsDiv = ce('div', 'pips');
        for (let i = 1; i <= 5; i++) {
            const pip = ce('div', `p ${i <= level ? 'on' : ''}`);
            pipsDiv.appendChild(pip);
        }
        card.innerHTML = `<div class="lbl"><i class="ti ti-shield-check"></i>Cấp độ tín nhiệm</div>
            <div class="tier-badge"><i class="ti ti-star tier-ic"></i><span class="tier-name">${esc(tier)}</span></div>
            <div class="tier-desc">${esc(description)}</div>`;
        card.appendChild(pipsDiv);
        return card;
    };

    VesilUI.createBehaviorList = function(behaviors) {
        const container = ce('div', 'card sp6');
        container.innerHTML = `<div class="lbl"><i class="ti ti-list-check"></i>Hành vi ghi nhận</div>`;
        behaviors.forEach(b => {
            const row = ce('div', 'br');
            row.innerHTML = `<div class="bi ${b.t}"><i class="ti ${b.icon}"></i></div>
                <div class="bl">${esc(b.label)}</div>
                <div class="bn">${b.n}×</div>
                <div class="bd ${b.t}">${esc(b.d)}</div>`;
            container.appendChild(row);
        });
        return container;
    };

    VesilUI.createEventList = function(events) {
        const container = ce('div', 'card sp6');
        container.innerHTML = `<div class="lbl"><i class="ti ti-timeline"></i>Sự kiện gần đây</div>`;
        events.forEach(ev => {
            const row = ce('div', 'er');
            row.innerHTML = `<div class="e-dt">${esc(ev.date)}</div>
                <div class="edot ${ev.t}"></div>
                <div class="e-desc">${esc(ev.desc)}</div>
                <div class="e-d ${ev.t}">${esc(ev.d)}</div>`;
            container.appendChild(row);
        });
        return container;
    };

    VesilUI.createPsychProfile = function(psych, flagged) {
        const card = ce('div', 'card sp4');
        const statusClass = flagged ? 'ps-ok ps-warn' : 'ps-ok';
        const statusIcon = flagged ? 'ti-alert-triangle' : 'ti-circle-check';
        card.innerHTML = `<div class="lbl"><i class="ti ti-brain"></i>Đánh giá tâm lý</div>
            <div class="${statusClass}"><i class="ti ${statusIcon}"></i>${esc(psych.status)}</div>`;
        psych.items.forEach(it => {
            const row = ce('div', 'pr');
            row.innerHTML = `<div class="pr-lbl">${esc(it.l)}</div>
                <div class="pr-bar"><div class="pr-fill ${it.w ? 'w' : ''}" style="width:${it.v}%"></div></div>
                <div class="pr-v">${it.v}</div>`;
            card.appendChild(row);
        });
        const dateDiv = ce('div', 'ps-date');
        dateDiv.textContent = `Đánh giá lần cuối: ${esc(psych.assessed)}`;
        card.appendChild(dateDiv);
        return card;
    };

    VesilUI.createBadgeList = function(badges) {
        const container = ce('div', 'card sp4');
        container.innerHTML = `<div class="lbl"><i class="ti ti-award"></i>Huy hiệu</div>`;
        badges.forEach(b => {
            const row = ce('div', 'bdr');
            row.innerHTML = `<div class="bd-ic ${b.c}"><i class="ti ${b.icon}"></i></div>
                <div class="bd-l">${esc(b.label)}</div>
                <div class="bd-t">${esc(b.tier)}</div>`;
            container.appendChild(row);
        });
        return container;
    };

    VesilUI.createSummaryGrid = function(summary) {
        const card = ce('div', 'card sp8');
        card.innerHTML = `<div class="lbl"><i class="ti ti-chart-pie"></i>Tổng quan hành vi</div><div class="sg"></div>`;
        const grid = card.querySelector('.sg');
        const items = [
            { label: 'Tổng', value: summary.total, type: 'def' },
            { label: 'Tích cực', value: summary.pos, type: 'pos' },
            { label: 'Trung tính', value: summary.neu, type: 'neu' },
            { label: 'Tiêu cực', value: summary.neg, type: 'neg' },
            { label: 'Xem xét', value: summary.flag, type: 'flag' }
        ];
        items.forEach(it => {
            const block = ce('div', 'sc-b');
            block.innerHTML = `<div class="sc-n ${it.type}">${it.value.toLocaleString()}</div><div class="sc-l">${it.label}</div>`;
            grid.appendChild(block);
        });
        return card;
    };

    VesilUI.createIdentityCard = function(user, isMint = false) {
        const card = ce('div', 'card sp5');
        const avatarClass = isMint ? 'av warn-av' : 'av';
        let statusHtml = '';
        if (isMint) {
            statusHtml = `<div class="mint-under-review"><i class="ti ti-alert-triangle"></i>Hồ sơ đang trong hậu kiểm</div>`;
        }
        card.innerHTML = `<div class="lbl"><i class="ti ti-user-circle"></i>Danh tính</div>
            <div class="id-row"><div class="${avatarClass}">${esc(user.initials)}</div>
            <div><div class="id-name">${esc(user.name)}</div>
            <div class="id-un">${esc(user.username)}${isMint ? ' · ' + esc(user.field) : ''}</div>
            <div class="id-uid">${esc(user.id)}</div></div></div>
            <div class="id-pills"></div>${statusHtml}`;
        const pillsDiv = card.querySelector('.id-pills');
        if (isMint) {
            pillsDiv.appendChild(VesilUI.createPill('Đang xác minh', 'ti-clock-pause', true));
            pillsDiv.appendChild(VesilUI.createPill(user.region, 'ti-map-pin'));
            pillsDiv.appendChild(VesilUI.createPill(user.joined, 'ti-calendar'));
        } else {
            const onlinePill = VesilUI.createPill('Online', '', false);
            onlinePill.insertBefore(ce('span', '', { style: 'width:5px;height:5px;border-radius:50%;background:var(--pos);display:inline-block;margin-right:4px' }), onlinePill.firstChild);
            pillsDiv.appendChild(onlinePill);
            pillsDiv.appendChild(VesilUI.createPill(user.region, 'ti-map-pin'));
            pillsDiv.appendChild(VesilUI.createPill(new Date(user.joined).toLocaleDateString('vi-VN'), 'ti-calendar'));
        }
        return card;
    };

    VesilUI.createChartLine = function(data, labels, widthPercent = 100, height = 96) {
        const container = ce('div', 'card sp8');
        const maxVal = Math.max(...data);
        const minVal = Math.min(...data);
        const range = maxVal - minVal || 1;
        const H = height;
        const pad = 8;
        const points = [];
        const n = data.length;
        for (let i = 0; i < n; i++) {
            const x = (i / (n - 1)) * 100;
            const y = pad + ((maxVal - data[i]) / range) * (H - pad * 2);
            points.push(`${x},${y}`);
        }
        const polylinePoints = points.join(' ');
        const areaPoints = polylinePoints + ` 100,${H} 0,${H}`;
        container.innerHTML = `<div class="lbl"><i class="ti ti-chart-line"></i>Biến động điểm 12 tháng</div>
            <div class="ch-stats"><span class="ch-cur">${data[data.length-1]}</span>
            <span class="ch-delta"><i class="ti ti-arrow-up-right"></i>+${data[data.length-1] - data[0]}</span>
            <span class="ch-range">min ${minVal} · max ${maxVal}</span></div>
            <div class="ch-wrap"><svg class="ch" viewBox="0 0 100 ${H}" preserveAspectRatio="none">
            <defs><linearGradient id="gradChart" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#22c55e" stop-opacity=".12"/><stop offset="100%" stop-color="#22c55e" stop-opacity="0"/></linearGradient></defs>
            <polygon points="${areaPoints}" fill="url(#gradChart)"/>
            <polyline points="${polylinePoints}" fill="none" stroke="#22c55e" stroke-width="1.2" stroke-linejoin="round"/>
            <circle cx="100" cy="${points[points.length-1].split(',')[1]}" r="2.5" fill="#22c55e"/>
            </svg></div><div class="ch-x">${labels.map(l => `<div class="ch-xl">${esc(l)}</div>`).join('')}</div>`;
        return container;
    };

    VesilUI.createUserProfile = function(userData) {
        const wrapper = ce('div', 'bento');
        wrapper.appendChild(VesilUI.createIdentityCard(userData, false));
        wrapper.appendChild(VesilUI.createScoreCard(userData.score, userData.score_max, userData.score_delta, userData.percentile));
        wrapper.appendChild(VesilUI.createTierCard(userData.tier, userData.tier_level, 'Người dùng được cộng đồng đánh giá cao về tính nhất quán và minh bạch.'));
        wrapper.appendChild(VesilUI.createChartLine(userData.chart, userData.chart_labels));
        wrapper.appendChild(VesilUI.createPsychProfile(userData.psych, userData.psych_flag));
        wrapper.appendChild(VesilUI.createBehaviorList(userData.behaviors));
        wrapper.appendChild(VesilUI.createEventList(userData.events));
        wrapper.appendChild(VesilUI.createBadgeList(userData.badges));
        wrapper.appendChild(VesilUI.createSummaryGrid(userData.summary));
        return wrapper;
    };

    VesilUI.createMintProfile = function(mintData) {
        const wrapper = ce('div', 'bento');
        const staticNote = ce('div', 'static-note');
        staticNote.innerHTML = `<div class="static-note-icon"><i class="ti ti-clock-pause"></i></div>
            <div><div class="static-note-title">Hồ sơ tĩnh</div><div class="static-note-text">Không cập nhật realtime. Dữ liệu được lưu tại thời điểm ghi nhận và chưa qua xác minh đầy đủ.</div></div>`;
        wrapper.appendChild(staticNote);
        wrapper.appendChild(VesilUI.createIdentityCard(mintData, true));
        const statusCard = ce('div', 'card sp7');
        statusCard.innerHTML = `<div class="lbl"><i class="ti ti-info-circle"></i>Trạng thái hồ sơ</div><table class="st-table"></table>`;
        const table = statusCard.querySelector('.st-table');
        for (const [k, v] of Object.entries(mintData.status_items)) {
            const tr = ce('tr');
            tr.innerHTML = `<td>${esc(k)}</td><td>${esc(v)}</td>`;
            table.appendChild(tr);
        }
        const nowTr = ce('tr');
        nowTr.innerHTML = `<td>Tạo lúc</td><td>${new Date().toLocaleString('vi-VN')}</td>`;
        table.appendChild(nowTr);
        wrapper.appendChild(statusCard);
        wrapper.appendChild(VesilUI.createTierCard(mintData.tier, mintData.tier_level, 'Hồ sơ chưa được xác minh đầy đủ. Chỉ số tín nhiệm tạm thời bị tạm giữ.'));
        wrapper.appendChild(VesilUI.createBehaviorList(mintData.behaviors));
        wrapper.appendChild(VesilUI.createPsychProfile(mintData.psych, true));
        const timelineCard = ce('div', 'card sp8');
        timelineCard.innerHTML = `<div class="lbl"><i class="ti ti-timeline"></i>Diễn biến sự việc</div>`;
        mintData.timeline.forEach(ev => {
            const row = ce('div', 'er');
            row.innerHTML = `<div class="e-dt">${esc(ev.date)}</div><div class="edot ${ev.t}"></div><div class="e-desc">${esc(ev.desc)}</div><div class="e-d ${ev.t}">${esc(ev.d)}</div>`;
            timelineCard.appendChild(row);
        });
        wrapper.appendChild(timelineCard);
        return wrapper;
    };

    VesilUI.createNavbar = function(brand = 'Vesil', rightTag = 'EI') {
        const nav = ce('nav', 'nav');
        nav.innerHTML = `<a href="/" class="nav-brand"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 8L12 16L17 8" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/></svg><span class="nav-wordmark">${esc(brand)}</span></a>
            <div class="nav-right"><div class="nav-sep"></div><span class="nav-tag">${esc(rightTag)}</span></div>`;
        return nav;
    };

    VesilUI.createCrumb = function(items) {
        const crumb = ce('div', 'crumb');
        items.forEach((item, idx) => {
            if (idx > 0) {
                const sep = ce('i', 'ti ti-chevron-right');
                crumb.appendChild(sep);
            }
            if (item.url) {
                const a = ce('a', '');
                a.href = item.url;
                a.textContent = item.label;
                crumb.appendChild(a);
            } else {
                const span = ce('span', '');
                span.textContent = item.label;
                crumb.appendChild(span);
            }
        });
        return crumb;
    };

    VesilUI.createDeniedPage = function(extraMessage = '') {
        const denied = ce('div', 'denied');
        denied.innerHTML = `<div class="denied-icon"><i class="ti ti-ban"></i></div>
            <div class="denied-code">403 · Truy cập bị từ chối</div>
            <h1 class="denied-h">Không có quyền truy cập</h1>
            <p class="denied-sub">Trang này không dành cho công chúng. Bạn cần liên kết hồ sơ có thẩm quyền được cấp trực tiếp bởi Vesil EI. ${esc(extraMessage)}</p>
            <div class="denied-box"><div class="denied-box-head">Thông tin hệ thống</div>
            <div class="denied-row"><span>Thời gian</span><span>${new Date().toLocaleString('vi-VN')}</span></div>
            <div class="denied-row"><span>Nền tảng</span><span>Vesil EI v2</span></div>
            <div class="denied-row"><span>Trạng thái</span><span>Bị hạn chế</span></div>
            <div class="denied-row"><span>Phương thức truy cập</span><span>Liên kết trực tiếp</span></div></div>
            <p class="denied-footer">© ${new Date().getFullYear()} Vesil EI · Thông tin hạn chế</p>`;
        return denied;
    };

    // helper: render component into container
    VesilUI.render = function(container, component) {
        if (typeof container === 'string') container = document.querySelector(container);
        if (!container) return;
        container.innerHTML = '';
        container.appendChild(component);
    };

    // auto init
    function init() {
        ensureAssets();
        injectStyles();
    }
    init();

    // expose to global
    global.VesilUI = VesilUI;
})(window);