'use strict';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let zh = false;
const t = (en, cn) => (zh ? cn : en);
const local = (pair) => t(...pair);
const number = (n) => String(n).padStart(2, '0');
function label(button, symbol, name) {
  button.setAttribute('aria-label', name);
  button.title = name;
  button.innerHTML = icon(symbol);
}
function options(parent, names, active, choose) {
  parent.innerHTML = names
    .map((name, i) => `<button aria-pressed="${i === active}">${name}</button>`)
    .join('');
  [...parent.children].forEach((button, i) => {
    button.onclick = () => {
      mark(parent, i);
      choose(i);
    };
  });
}
function mark(parent, active) {
  [...parent.children].forEach((el, i) => el.setAttribute('aria-pressed', active === i));
}

const bilingualElements = $$('[data-i18n], [data-zh]');
const english = new Map(bilingualElements.map((el) => [el, el.innerHTML]));
let currentCamera = 'head';
let copyReset;
const menuButton = $('#menu-toggle');
function updateMenuLabel() {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute(
    'aria-label',
    expanded ? t('Close navigation', '关闭导航') : t('Open navigation', '打开导航'),
  );
}
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  $('#main-nav').classList.toggle('is-open', open);
  menuButton.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  updateMenuLabel();
}
menuButton.addEventListener('click', () =>
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true'),
);
$$('#main-nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});
window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

// WAI-ARIA tabs: click and arrow / Home / End navigation share one state transition.
function wireTabs(selector, activate) {
  const tabs = $$(selector);
  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    activate(index);
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        select(next, true);
      }
    });
  });
}
function updateAttention() {
  const cameraLabel = currentCamera === 'head' ? t('head', '头部') : t('wrist', '腕部');
  $('#attention-baseline').src = `materials/images/attention-${currentCamera}-baseline.webp`;
  $('#attention-guided').src = `materials/images/attention-${currentCamera}-guided.webp`;
  $('#attention-baseline').alt = t(
    `Baseline ${cameraLabel}-camera attention`,
    `${cameraLabel}相机基线注意力`,
  );
  $('#attention-guided').alt = t(
    `Guided ${cameraLabel}-camera attention`,
    `${cameraLabel}相机引导后注意力`,
  );
  $('#attention-slider').setAttribute(
    'aria-label',
    t('Reveal guided attention', '调整引导后注意力的显示比例'),
  );
  updateSplit();
}
function updateSplit() {
  const value = Number($('#attention-slider').value);
  $('#attention-comparison').style.setProperty('--split', `${value}%`);
  $('#attention-percent').textContent = `${value} / ${100 - value}`;
  $('#attention-slider').setAttribute(
    'aria-valuetext',
    t(`${value}% guided attention`, `${value}% 引导后注意力`),
  );
}
$$('[data-camera]').forEach((button) =>
  button.addEventListener('click', () => {
    currentCamera = button.dataset.camera;
    $$('[data-camera]').forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)),
    );
    updateAttention();
  }),
);
$('#attention-slider').addEventListener('input', updateSplit);

$$('[data-worlds]').forEach((button) =>
  button.addEventListener('click', () => {
    $$('[data-worlds]').forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)),
    );
    $('#worlds').classList.toggle('single', button.dataset.worlds === '1');
    $('.collection-lines').classList.toggle('single', button.dataset.worlds === '1');
  }),
);

$('#copy-citation').addEventListener('click', async () => {
  const text = $('#citation-text').textContent;
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    // Local file previews may not expose the Clipboard API.
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(textarea);
    textarea.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    textarea.remove();
    $('#copy-citation').focus();
  }
  clearTimeout(copyReset);
  $('#copy-status').textContent = copied
    ? t('Citation copied.', '引用已复制。')
    : t('Select the citation text above to copy it manually.', '请选中上方引用文本手动复制。');
  copyReset = setTimeout(() => {
    $('#copy-status').textContent = '';
  }, 5000);
});

const progress = $('.reading-progress');
let scrollScheduled = false;
function updateProgress() {
  const length = document.documentElement.scrollHeight - window.innerHeight;
  const amount = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0;
  progress.style.transform = `scaleX(${amount})`;
  scrollScheduled = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(updateProgress);
    }
  },
  { passive: true },
);
window.addEventListener('resize', updateProgress, { passive: true });
if ('IntersectionObserver' in window) {
  const navigation = $$('#main-nav a');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          navigation.forEach((link) => {
            const active = link.hash === `#${entry.target.id}`;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
      });
    },
    { rootMargin: '-15% 0px -60% 0px' },
  );
  navigation.forEach((link) => {
    const target = $(link.hash);
    if (target) observer.observe(target);
  });
}
// Defer the full movie until requested. Without JavaScript the player keeps its native controls.
const retailDemo = $('#retail-demo');
const demoCover = $('.demo-cover');
retailDemo.controls = false;
demoCover.hidden = false;
demoCover.addEventListener('click', () => {
  demoCover.hidden = true;
  retailDemo.controls = true;
  retailDemo.focus({ preventScroll: true });
  retailDemo.play().catch((error) => {
    if (error.name === 'NotAllowedError') {
      retailDemo.controls = false;
      demoCover.hidden = false;
      demoCover.focus({ preventScroll: true });
    }
  });
});

// Native modal keeps keyboard focus within the current media or citation.
const modal = $('dialog'),
  body = $('#modal-body');
function show(kind, title, html) {
  modal.className = kind;
  $('#dialog-title').textContent = title;
  body.innerHTML = html;
  modal.showModal();
  document.documentElement.classList.add('locked');
  syncPlayback();
}
$('#dismiss').onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target !== modal) return;
  const rect = modal.getBoundingClientRect();
  if (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  )
    modal.close();
};
modal.onclose = () => {
  body.querySelector('video')?.pause();
  body.replaceChildren();
  document.documentElement.classList.remove('locked');
  syncPlayback();
};
$$('[data-demo]').forEach(
  (btn) =>
    (btn.onclick = () => {
      retailDemo.pause();
      show(
        'movie',
        t('Retail retrieval · Physical X2', '零售取物 · 真机实拍'),
        `<video controls playsinline autoplay muted preload="auto" poster="materials/images/poster.webp" src="assets/retrieval.mp4"></video>
     <a class="video-link" href="assets/retrieval.mp4" target="_blank" rel="noopener">${t('Open video', '打开视频')} ${icon('out')}</a>`,
      );
    }),
);
const citation = `@misc{zhang2026xmanvla,
  title = {{XMan-VLA}: Training and Execution Recipes for Everyday Humanoid Manipulation},
  author = {${authors.map((a) => a[0]).join(' and ')}},
  year = {2026},
  eprint = {2612.44350},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  doi = {10.48550/arXiv.2612.44350},
  url = {https://arxiv.org/abs/2612.44350}
}`;
$('#citation-text').textContent = citation;
function picture(src, title) {
  show(
    'picture',
    title,
    `<div class="zoom"><button aria-label="${t('Toggle magnification', '切换放大显示')}" aria-pressed="false"><img alt="${title}" src="materials/images/${src}.webp"></button></div>`,
  );
  const btn = $('.zoom button');
  if (src.startsWith('frame-')) btn.classList.add('single-frame');
  btn.onclick = (e) => {
    const ratio = e.detail ? e.offsetX / btn.offsetWidth : 0.5;
    const enlarged = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', enlarged);
    const canvas = $('.zoom');
    canvas.scrollLeft = ratio * (canvas.scrollWidth - canvas.clientWidth);
  };
}
function figure(i) {
  const title = [
    t('Full architecture', '方法总图'),
    ...stages.map((s) => local(s.name)),
    t('X-sim and physical X2 · Command replay', 'X-sim 与真机 · 控制指令回放'),
    t('Action-query attention · 10 products', '动作查询注意力 · 10 种商品'),
    t('Command replay · 17 joints and 2 grippers', '控制指令回放 · 17 个关节与 2 个夹爪'),
  ][i];
  picture('diagram-' + i, title);
}
$$('[data-figure]').forEach((btn) => (btn.onclick = () => figure(+btn.dataset.figure)));
// Zoom and step through the report's own drawings. The inline walk-through
// remains paused during inspection, and resumes at the selected step.
function traceFigure(stage, initial) {
  let step = initial,
    run = !reduce.matches,
    zoomed = innerWidth < 760;
  const s = stages[stage];
  const { width, height, steps } = regions[stage];
  show(
    'tracer',
    local(s.name),
    `
    <div class="drawing"><div class="paper-canvas" style="--figure-aspect:${width / height}">
      <img src="materials/images/diagram-${stage + 1}.webp" width="${width}" height="${height}" alt="${local(s.name)}">
      <svg class="figure-focus" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        <mask id="focus-mask">
          <rect width="100%" height="100%" fill="white"/>
          <use href="#focus-areas" fill="black"/>
        </mask>
        <rect width="100%" height="100%" fill="#233f6330" mask="url(#focus-mask)"/>
        <g class="focus-region"><g id="focus-areas"></g></g>
      </svg>
    </div></div>
    <div class="figure-timeline"></div>
    <div class="guide">
      <div class="guide-bar">
        <div class="control"><button id="figure-prev"></button><button id="figure-play"></button><button id="figure-next"></button></div>
        <span id="figure-counter" class="mono"></span>
        <button id="magnifier" class="text-link"></button>
      </div>
      <h4></h4><p></p>
    </div>`,
  );
  const canvas = $('.paper-canvas'),
    viewport = $('.drawing'),
    overlay = $('.figure-focus'),
    areas = $('#focus-areas');
  const play = $('#figure-play'),
    magnifier = $('#magnifier');
  const time = $('.figure-timeline').animate(
    [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
    { duration, fill: 'forwards' },
  );
  function center(smooth = false) {
    const target = areas.getBoundingClientRect();
    const origin = canvas.getBoundingClientRect();
    viewport.scrollTo({
      left: target.left - origin.left + (target.width - viewport.clientWidth) / 2,
      top: target.top - origin.top + (target.height - viewport.clientHeight) / 2,
      behavior: smooth && !reduce.matches ? 'smooth' : 'instant',
    });
  }
  function setZoom(value) {
    zoomed = value;
    canvas.classList.toggle('enlarged', zoomed);
    magnifier.innerHTML =
      (zoomed ? t('Fit figure', '适应窗口') : t('Enlarge', '放大')) + icon('expand');
    magnifier.setAttribute('aria-pressed', zoomed);
  }
  function playback() {
    label(play, run ? 'pause' : 'play', run ? t('Pause', '暂停') : t('Play', '播放'));
    if (run && !document.hidden && modal.open) time.play();
    else time.pause();
  }
  function move(n, auto) {
    step = (n + 4) % 4;
    run = auto;
    // Use the same shapes for the cutouts and the outlines. Fade in place so
    // a moving edge never sweeps across the labels between unrelated modules.
    const changing = areas.childElementCount > 0;
    areas.innerHTML = steps[step]
      .map(
        ([x, y, x2, y2]) =>
          `<rect x="${x}" y="${y}" width="${x2 - x}" height="${y2 - y}" rx="10" vector-effect="non-scaling-stroke"/>`,
      )
      .join('');
    // Bound magnification by the union of all highlighted modules in this step.
    const bounds = areas.getBBox();
    canvas.style.setProperty('--focus-limit', (100 * width) / (bounds.width + 48) + '%');
    canvas.style.setProperty('--focus-aspect', width / (bounds.height + 16));
    if (changing && !reduce.matches) overlay.animate([{ opacity: 0 }, { opacity: 1 }], 200);
    const data = s.steps[step];
    $('#figure-counter').textContent = number(step + 1) + ' / 04';
    $('.guide h4').textContent = local(data.title);
    $('.guide p').textContent = local(data.text);
    time.currentTime = 0;
    playback();
    center(changing);
  }
  label($('#figure-prev'), 'back', t('Previous step', '上一步'));
  label($('#figure-next'), 'next', t('Next step', '下一步'));
  $('#figure-prev').onclick = () => move(step - 1, false);
  $('#figure-next').onclick = () => move(step + 1, false);
  play.onclick = () => {
    if (time.currentTime >= duration) return move(0, true);
    run = !run;
    playback();
  };
  time.onfinish = () => {
    if (step < 3) move(step + 1, true);
    else {
      run = false;
      playback();
    }
  };
  magnifier.onclick = canvas.onclick = () => {
    setZoom(!zoomed);
    center();
  };
  setZoom(zoomed);
  const resize = new ResizeObserver(() => center());
  resize.observe(viewport);
  document.addEventListener('visibilitychange', playback);
  modal.addEventListener(
    'close',
    () => {
      resize.disconnect();
      time.cancel();
      document.removeEventListener('visibilitychange', playback);
      if (step !== initial) seek(stage * 4 + step, false);
    },
    { once: true },
  );
  move(initial, run);
}

// The three nodes use a shared clock. Wires, masks and signal traces all
// stop at their current positions on pause, loss of visibility or a modal.
const player = $('#player');
const roman = ['I', 'II', 'III'];
const total = stages.reduce((n, s) => n + s.steps.length, 0);
const duration = 7600;
let frame = 0,
  elapsed = 0,
  playing = !reduce.matches,
  onscreen = false,
  raf = 0,
  last = 0;
const clamp = (n) => Math.max(0, Math.min(1, n));
const diagramSVG = (html) =>
  `<svg class="signal" viewBox="0 0 144 104" fill="none" aria-hidden="true">${html}</svg>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const stroke = (d, w = 2, clr = 'currentColor') =>
  `<path class="stroke" pathLength="1" d="${d}" stroke-width="${w}" stroke="${clr}"/>`;
const layer = (a, b, y) =>
  `<path d="M72 ${y}l46 20-46 21-46-21Z" stroke="${a}" stroke-width="1.5" fill="${b}"/>`;
const photo = (name, cls = '') => `<img class="${cls}" src="materials/images/${name}.webp" alt="">`;
function graphic(key) {
  const dark = '#233f63',
    blue = '#29588a',
    light = '#a4c4e4';
  switch (key) {
    case 'corpus':
      return `<div class="hours">${['250 h', '30 h', '20 h'].map((n, i) => `<div><b>${t(['Human', 'Robot', 'Sim'][i], ['人体', '机器人', '仿真'][i])}</b><span>${n}</span><i style="--w:${[100, 12, 8][i]}%"></i></div>`).join('')}</div>`;
    case 'human':
    case 'x2':
      return photo(key + '-motion', 'silhouette');
    case 'arm':
      return photo('flow-arm', 'silhouette');
    case 'box':
    case 'heat':
    case 'contact':
    case 'retry':
    case 'reach':
      return photo('flow-' + key, 'capture');
    case 'grasp-height':
      return photo('frame-0-0', 'capture');
    case 'lift':
      return `<div class="lift-run">${repeat(4, (i) => photo('frame-0-' + i))}</div>`;
    case 'depth':
      return photo('flow-depth', 'capture');
    case 'views':
      return `<div class="views">${repeat(3, (i) => photo('flow-view-' + i))}</div>`;
    case 'match':
      return `<svg class="capture" viewBox="0 0 150 144" aria-hidden="true">
        <image href="materials/images/flow-shelf.webp" width="150" height="144"/>
        <rect class="focus-box" x="72" y="48" width="31" height="41" rx="2" pathLength="1" vector-effect="non-scaling-stroke"/>
      </svg>`;
    case 'caption':
    case 'pair':
      return `<div class="caption"><span>“${t('step and reach out', '迈步并伸手')}”</span>${key === 'pair' ? '<span>“　”</span>' : diagramSVG(stroke('M5 54C25 5 35 2 58 49S95 101 138 19', 4))}</div>`;
    case 'policy':
    case 'actor':
      return diagramSVG(
        layer(blue, light, 54) +
          layer(blue, '#e5efff', 33) +
          layer(blue, '#fff', 12) +
          stroke('M47 32l25 11 25-11') +
          stroke('M72 84V47', 1.5),
      );
    case 'wave':
      return diagramSVG(
        repeat(4, (i) =>
          stroke(
            `M7 ${65 + i * 5} C38 ${60 - i * 16} 44 ${5 + i * 12} 72 ${45 + i * 9} S117 ${45 - i * 9} 137 ${25 + i * 9}`,
            2,
            [blue, '#5686f7', '#8ba9ee', dark][i],
          ),
        ),
      );
    case 'merge':
      return diagramSVG(
        stroke('M8 18H36Q57 18 57 35V39Q57 52 79 52H136M8 86H36Q57 86 57 69V65Q57 52 79 52', 3) +
          stroke('M8 52H136M124 40L137 52L124 64', 3, dark),
      );
    case 'loss':
      return diagramSVG(
        stroke('M12 9V93H137', 1, dark) +
          stroke('M17 16C44 29 41 81 132 86', 3) +
          stroke('M17 16C47 40 88 31 132 44', 3, '#ff8e50'),
      );
    case 'patch':
    case 'mask':
    case 'chunk': {
      const size = key === 'patch' ? 16 : 10;
      return diagramSVG(
        repeat(size * size, (i) => {
          const x = i % size,
            y = Math.floor(i / size),
            u = 90 / size;
          const lit =
            key === 'patch'
              ? x > 4 && x < 9 && y > 2 && y < 13
              : key === 'mask'
                ? (i * 7) % 9 < 6
                : (i * 17) % 11 < 6;
          return `<rect x="${27 + x * u}" y="${7 + y * u}" width="${u - 1.6}" height="${u - 1.6}" rx=".7" fill="${lit ? blue : key === 'mask' ? '#dde1e9' : light}"/>`;
        }),
      );
    }
    default:
      return diagramSVG(
        repeat(3, (j) =>
          repeat(
            10,
            (i) =>
              `<rect x="${8 + 13 * i}" y="${17 + j * 26}" width="10.5" height="19" rx="2" fill="${i < j * 2 + 2 ? dark : key === 'queue' && i === j * 2 + 2 ? light : blue}"/>`,
          ),
        ),
      );
  }
}
function clock(progress) {
  $('#player').style.setProperty('--played', ((frame + progress) / total) * 100 + '%');
  const p = reduce.matches || (!playing && !elapsed) ? 1 : progress;
  const sequence = $('.lift-run');
  if (sequence)
    sequence.style.setProperty('--shot', Math.min(3, Math.floor(clamp((p - 0.55) / 0.4) * 4)));
  $$('.node').forEach((el, i) => {
    el.style.setProperty('--draw', clamp((p - i * 0.23) * 4.5));
    el.style.setProperty('--send', clamp((p - i * 0.23 - 0.12) * 6));
  });
}
function paintStep() {
  const stage = Math.floor(frame / 4),
    i = frame % 4;
  const step = stages[stage].steps[i];
  $('.step-text').setAttribute('aria-live', playing ? 'off' : 'polite');
  $$('.stage-tab').forEach((button, index) => {
    button.setAttribute('aria-selected', index === stage);
    button.tabIndex = index === stage ? 0 : -1;
  });
  player.setAttribute('aria-labelledby', 'stage-tab-' + stage);
  $('#frame-number').textContent =
    t('DATA FLOW', '数据流') + '  /  ' + number(frame + 1) + ' — ' + total;
  $('#source').onclick = () => traceFigure(stage, i);
  $('#step-id').textContent = t('Stage ', '阶段 ') + roman[stage] + '  /  ' + number(i + 1);
  $('#step-name').textContent = local(step.title);
  $('#explanation').textContent = local(step.text);
  $('#nodes').innerHTML = step.flow
    .map(
      ([key, en, cn], n) => `
    <div class="node">
      <div class="node-type">${t(['Input', 'Process', 'Output'][n], ['输入', '处理', '输出'][n])}</div>
      <div class="art">${graphic(key)}<i class="scan"></i></div>
      <b>${t(en, cn)}</b>
      ${n < 2 ? '<div class="wire"><i></i></div>' : ''}
    </div>`,
    )
    .join('');
  $$('#step-buttons button').forEach((btn, j) => {
    btn.textContent = number(j + 1);
    btn.setAttribute('aria-label', local(stages[stage].steps[j].title));
    btn.title = btn.getAttribute('aria-label');
  });
  mark($('#step-buttons'), i);
  $('#prev').disabled = !frame;
  $('#next-step').disabled = frame === total - 1;
  clock(elapsed / duration);
}
function tick(now) {
  if (last) elapsed += Math.min(100, now - last);
  last = now;
  if (elapsed >= duration) {
    if (frame === total - 1) {
      playing = false;
      clock(1);
      syncPlayback();
      return;
    }
    frame++;
    elapsed = 0;
    paintStep();
  } else clock(elapsed / duration);
  raf = requestAnimationFrame(tick);
}
function syncPlayback() {
  cancelAnimationFrame(raf);
  last = 0;
  label($('#toggle'), playing ? 'pause' : 'play', playing ? t('Pause', '暂停') : t('Play', '播放'));
  if (playing && onscreen && !document.hidden && !modal.open) raf = requestAnimationFrame(tick);
}
function seek(n, run = playing) {
  frame = Math.max(0, Math.min(total - 1, n));
  playing = run;
  elapsed = 0;
  paintStep();
  syncPlayback();
}
$('#toggle').onclick = () => {
  if (!playing && elapsed >= duration) return seek(0, true);
  playing = !playing;
  syncPlayback();
};
$('#prev').onclick = () => seek(frame - 1, false);
$('#next-step').onclick = () => seek(frame + 1, false);
$('#replay').onclick = () => seek(0, true);
player.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    seek(frame + (e.key === 'ArrowRight' ? 1 : -1), false);
    $('#step-buttons').children[frame % 4].focus({ preventScroll: true });
  }
});
new IntersectionObserver(
  (entries) => {
    onscreen = entries[0].intersectionRatio >= 0.32;
    syncPlayback();
  },
  { threshold: [0, 0.32] },
).observe(player);
document.addEventListener('visibilitychange', syncPlayback);
reduce.addEventListener('change', () => {
  playing = !reduce.matches;
  paintStep();
  syncPlayback();
});

// Live plots and expanded tables share the report values in materials/content.js.
let metric = 0,
  selected = 9,
  site = 0;
const format = (v, m) => (m === 2 ? v.toFixed(1) + ' s' : v + '%');
const configNames = () => [
  t('Direct fine-tuning', '直接微调'),
  t('Stage I', '阶段 I'),
  t('Stages I–II', '阶段 I–II'),
  t('Stages I–III', '阶段 I–III'),
];
function benchmark(m) {
  metric = m;
  const data = metrics[m];
  $('#definition').textContent = local(data.definition);
  $('#delta').textContent = local(data.gain);
  $('#insight').textContent = local(data.insight);
  const max = m === 2 ? 30 : 100;
  $('#bars').innerHTML =
    configNames()
      .map(
        (name, i) => `
    <div class="group">
      <div class="pillars">${models
        .map(({ name, values }, j) => {
          const v = values[i][m];
          return `<div class="bar-value series-${j}" style="--size:${(v / max) * 100}%;--delay:${i * 55 + j * 28}ms"><span><i class="sr">${name} </i>${m === 2 ? v.toFixed(1) + 's' : v + '%'}</span></div>`;
        })
        .join('')}</div>
      <div class="xlabel"><span>A${i}</span>${name}</div>
    </div>`,
      )
      .join('') +
    `<div class="axis">${repeat(5, (i) => `<span>${(max * (4 - i)) / 4}${m === 2 ? 's' : '%'}</span>`)}</div>`;
}
function tables() {
  const heading = `<thead><tr><th>${t('Configuration', '配置')}</th><th>${t('Ref.', '对照')}</th><th>${t('Success', '成功率')}</th><th>IF</th><th>${t('Time', '用时')}</th></tr></thead>`;
  const group = (title) => `<tr><th class="table-heading" colspan="5">${title}</th></tr>`;
  const row = (name, ref, values) =>
    `<tr><th scope="row">${name}</th><td>${ref}</td>${values.map((v, i) => `<td>${format(v, i)}</td>`).join('')}</tr>`;
  const staged = (values) =>
    values
      .map((arr, i) => row('A' + i + ' · ' + configNames()[i], i ? 'A' + (i - 1) : '—', arr))
      .join('');
  $('#benchmark-table').innerHTML =
    `<table>${heading}<tbody>${models.map((model) => group(model.name) + staged(model.values)).join('')}</tbody></table>`;
  $('#component-table').innerHTML =
    `<table>${heading}<tbody>${group('A · π₀.₅') + staged(models[2].values)}
    ${controls.map((block, i) => group('BCD'[i] + ' · ' + local(stages[i].name)) + block.map(([en, cn, s, f, d, ref]) => row(t(en, cn), ref || 'A3', [s, f, d])).join('')).join('')}</tbody></table>`;
}
function trace() {
  const x = (i) => 3 + (i * 94) / 9,
    y = (v) => ((105 - v) / 75) * 100;
  const coords = (col) => cumulative.map((r, i) => [x(i), y(r[col])].join(','));
  const line = (col) => `<polyline points="${coords(col).join(' ')}" class="line-${col}"/>`;
  $('#curve').innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <polygon points="${[...coords(3), ...coords(4).reverse()].join(' ')}"/>
    ${line(3)}${line(4)}</svg>
    ${[40, 60, 80, 100].map((v) => `<div class="rule" style="top:${y(v)}%"><span>${v}%</span></div>`).join('')}
    ${cumulative.map((r, i) => `<button style="left:${x(i)}%;" aria-label="${local(r)} · ${r[3]}% / ${r[4]}% / ${format(r[5], 2)}"><i style="top:${y(r[3])}%"></i><i style="top:${y(r[4])}%"></i><b>${['A0', 'A1', t('Attn', '注意力'), 'DA3', t('Mask', '掩码'), 'FK', 'A2', 'RTC', 'G0', 'A3'][i]}</b></button>`).join('')}`;
  $$('#curve button').forEach((btn, i) => (btn.onclick = () => readStep(i)));
  readStep(selected);
}
function readStep(i) {
  selected = Math.max(0, Math.min(cumulative.length - 1, i));
  const r = cumulative[selected],
    prior = cumulative[selected - 1];
  $('#index').textContent = number(selected + 1) + ' / 10';
  $('#left').disabled = selected === 0;
  $('#right').disabled = selected === 9;
  $$('#curve button').forEach((btn, i) => btn.setAttribute('aria-pressed', i === selected));
  $('#readout').innerHTML = `<h4>${local(r)}</h4>
    ${[t('Success', '成功率'), 'IF', t('Time', '用时')]
      .map((name, j) => {
        const d = prior ? +(r[j + 3] - prior[j + 3]).toFixed(1) : 0;
        const unit = j === 2 ? ' s' : t(' pp', ' 个百分点');
        const diff = prior ? (d > 0 ? '+' : '') + d.toFixed(j === 2 ? 1 : 0) + unit : '—';
        return `<div><span>${name}</span><b>${format(r[j + 3], j)}</b><small>${diff}</small></div>`;
      })
      .join('')}`;
}
$('#left').onclick = () => readStep(selected - 1);
$('#right').onclick = () => readStep(selected + 1);
$('#curve').onkeydown = (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  readStep(selected + (e.key === 'ArrowLeft' ? -1 : 1));
  $$('#curve button')[selected].focus({ preventScroll: true });
};

function field(i) {
  site = i;
  $('#task-panel').setAttribute('aria-labelledby', 'task-tab-' + i);
  $('#site-id').textContent = 'X2 / ' + number(i + 1);
  const data = sites[i];
  $('#site-title').textContent = local(data.title);
  $('#site-description').textContent = local(data.text);
  [$('#site'), $('#grasp')].forEach((el, k) => {
    el.alt =
      local(data.name) + ' · ' + t(['Physical X2', 'Grasp path'][k], ['真机全景', '抓取路径'][k]);
    el.src = `materials/images/scene-${i}-${k}.webp`;
  });
  const phases = t(['Approach', 'Grasp', 'Lift', 'Retract'], ['接近', '抓取', '提起', '回撤']);
  $('#sequence').innerHTML = phases
    .map((p, j) => `<button>${photo('frame-' + i + '-' + j)}<span>${j + 1}　${p}</span></button>`)
    .join('');
  $$('#sequence button').forEach(
    (btn, j) =>
      (btn.onclick = () => picture('frame-' + i + '-' + j, local(data.name) + ' · ' + phases[j])),
  );
}
$('#wrist-sequence').onclick = () =>
  show(
    'wrist-film',
    t('Physical X2 · Wrist camera', '真机 X2 · 腕部相机'),
    `<div class="film">${['000000', '000175', '000262', '000306'].map((n) => `<figure>${photo('real-wrist-' + n)}<figcaption>${t('Frame ', '帧 ')}${n}</figcaption></figure>`).join('')}</div>`,
  );

wireTabs('.stage-tab', (i) => seek(i * 4));
wireTabs('.task-tabs [role=tab]', field);
function setLanguage(next) {
  zh = next === 'zh';
  document.documentElement.lang = t('en', 'zh-CN');
  bilingualElements.forEach((el) => {
    el.innerHTML = zh
      ? el.dataset.zh || translations[el.dataset.i18n] || english.get(el)
      : english.get(el);
  });
  $('#language-toggle').innerHTML = t(
    '中文 <span aria-hidden="true">/ EN</span>',
    'EN <span aria-hidden="true">/ 中文</span>',
  );
  $('#language-toggle').setAttribute('aria-label', t('切换到中文', 'Switch to English'));
  $('#main-nav').setAttribute('aria-label', t('Main navigation', '主导航'));
  $('#stages').setAttribute('aria-label', t('Adaptation stages', '适配阶段'));
  $('#sites').setAttribute('aria-label', t('Retail settings', '真机场景'));
  $('.hero-robot').alt = t('AgiBot X2 walking in place', '灵犀 X2 原地行走');
  $('.attention .segmented-control').setAttribute(
    'aria-label',
    t('Attention camera', '注意力相机视角'),
  );
  $('.parallel-panel .segmented-control').setAttribute(
    'aria-label',
    t('Illustrated number of simulation workers', '示意图中的仿真进程数量'),
  );
  updateMenuLabel();
  updateAttention();
  $('#copy-status').textContent = '';
  label($('#dismiss'), 'close', t('Close', '关闭'));
  label($('#left'), 'back', t('Previous configuration', '上一个配置'));
  label($('#right'), 'next', t('Next configuration', '下一个配置'));
  label($('#prev'), 'back', t('Previous step', '上一步'));
  label($('#next-step'), 'next', t('Next step', '下一步'));
  label($('#replay'), 'again', t('Replay from Stage I', '从阶段 I 重播'));
  options($('#step-buttons'), [1, 2, 3, 4], frame % 4, (i) => seek(frame - (frame % 4) + i, false));
  paintStep();
  syncPlayback();
  options(
    $('#metrics'),
    metrics.map((m) => local(m.name)),
    metric,
    benchmark,
  );
  $('#legend').innerHTML = models
    .map(({ name }, i) => `<span class="series-${i}">${name}</span>`)
    .join('');
  benchmark(metric);
  trace();
  tables();
  field(site);
  try {
    localStorage.setItem('xmanip-language', next);
  } catch {}
}
$('#language-toggle').onclick = () => setLanguage(zh ? 'en' : 'zh');
try {
  zh = localStorage.getItem('xmanip-language') === 'zh';
} catch {}
setLanguage(zh ? 'zh' : 'en');
updateProgress();
