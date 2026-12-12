import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

export const AGENT_COLORS = [
  '#ff4536',
  '#4aa3ff',
  '#ffd24a',
  '#3ddc84',
  '#c77dff',
  '#ff8fab',
  '#4de1d2',
  '#ffffff',
  '#ff9f43',
  '#8ab4ff',
] as const;

const TOTAL_DISPLAY_LAYERS = 252;
const HOLD_MS = 70;
const HERO_PAUSE_MS = 950;
const SCROLL_SPEED_PX = 115;

type RevealMode = 'rv' | 'type' | 'pop' | 'glitch' | 'photo';

interface AgentBlock {
  el: HTMLElement;
  label: string;
  mode: RevealMode;
  x: number;
  y: number;
}

interface SelectionBox {
  el: HTMLDivElement;
  fn: (() => void) | null;
  rect: (x: number, y: number, w: number, h: number) => void;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const jumpScroll = (y: number) => {
  try {
    window.scrollTo({ top: y, left: 0, behavior: 'instant' as ScrollBehavior });
  } catch {
    window.scrollTo(0, y);
  }
};

class AgentCursor {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  seed: number;
  tf: () => [number, number];
  k = 40;
  bow = 0;
  sx: number;
  sy: number;
  d0 = 1;
  idle = true;
  next = 0;
  done: (() => void) | null = null;
  el: HTMLDivElement;

  constructor(layer: HTMLElement, color: string, x: number, y: number) {
    this.x = x;
    this.y = y;
    this.sx = x;
    this.sy = y;
    this.seed = rand(0, 9);
    this.tf = () => [x, y];

    const el = document.createElement('div');
    el.className = 'agent-cursor';
    el.innerHTML = `<svg width="17" height="17" viewBox="0 0 16 16"><path d="M1 1l5.2 13.6 2-5.4 5.4-2z" fill="${color}" stroke="#000" stroke-width=".9" stroke-linejoin="round"/></svg>`;
    layer.appendChild(el);
    this.el = el;
    this.draw();
  }

  go(target: [number, number] | (() => [number, number]), opts: { k?: number; bow?: number } = {}) {
    const { k = 60, bow = 0.14 } = opts;
    this.tf = typeof target === 'function' ? target : () => target;
    const [tx, ty] = this.tf();
    this.k = k;
    this.sx = this.x;
    this.sy = this.y;
    this.d0 = Math.max(24, Math.hypot(tx - this.x, ty - this.y));
    this.bow = (Math.random() < 0.5 ? -1 : 1) * bow;
    this.idle = false;

    return new Promise<void>((resolve) => {
      this.done = resolve;
      window.setTimeout(() => {
        if (this.done === resolve) {
          this.done = null;
          resolve();
        }
      }, 3200);
    });
  }

  step(dt: number, t: number) {
    if (this.idle && t > this.next) {
      const p: [number, number] = [rand(30, window.innerWidth - 40), rand(70, window.innerHeight - 90)];
      this.tf = () => p;
      this.k = 14;
      this.bow = 0;
      this.sx = this.x;
      this.sy = this.y;
      this.d0 = 200;
      this.next = t + rand(1.4, 3);
    }

    let [tx, ty] = this.tf();
    const dist = Math.hypot(tx - this.x, ty - this.y);

    if (this.bow) {
      const prog = clamp(1 - dist / this.d0, 0, 1);
      const vx = tx - this.sx;
      const vy = ty - this.sy;
      const len = Math.hypot(vx, vy) || 1;
      const off = Math.sin(Math.PI * prog) * this.d0 * this.bow;
      tx += (-vy / len) * off;
      ty += (vx / len) * off;
    }

    const damping = 2 * Math.sqrt(this.k) * 0.82;
    this.vx += (this.k * (tx - this.x) - damping * this.vx) * dt;
    this.vy += (this.k * (ty - this.y) - damping * this.vy) * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (dist < 8 && Math.hypot(this.vx, this.vy) < 140 && this.done) {
      const resolve = this.done;
      this.done = null;
      resolve();
    }

    this.draw(Math.sin(t * 2.3 + this.seed) * 0.5, Math.cos(t * 1.9 + this.seed) * 0.5);
  }

  draw(jx = 0, jy = 0) {
    this.el.style.transform = `translate3d(${this.x + jx}px,${this.y + jy}px,0)`;
  }
}

export interface AgentTourController {
  status: 'building' | 'exploring';
  layersBuilt: number;
  totalLayers: number;
  activeAgents: number;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  skipTour: (scrollToTop?: boolean) => void;
  replayTour: () => void;
}

export function useAgentTour(initials: string, onBeforeReplay?: () => void): AgentTourController {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const runIdRef = useRef(0);
  const rafRef = useRef(0);
  const loopOnRef = useRef(false);
  const busyRef = useRef(false);
  const blocksRef = useRef<AgentBlock[]>([]);
  const cursorsRef = useRef<AgentCursor[]>([]);
  const boxesRef = useRef<SelectionBox[]>([]);
  const lastTRef = useRef(0);
  const onBeforeReplayRef = useRef(onBeforeReplay);
  onBeforeReplayRef.current = onBeforeReplay;

  const [status, setStatus] = useState<'building' | 'exploring'>('building');
  const [layersBuilt, setLayersBuilt] = useState(0);
  const [activeAgents, setActiveAgents] = useState(18);

  const collectBlocks = useCallback((): AgentBlock[] => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-agent-block="true"]'));
    const out: AgentBlock[] = nodes.map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        el,
        label: el.dataset.agentLabel || 'BLOCK',
        mode: (el.dataset.agentMode as RevealMode) || 'rv',
        x: rect.left,
        y: rect.top + window.scrollY,
      };
    });

    out.sort((a, b) => Math.round(a.y / 24) - Math.round(b.y / 24) || a.x - b.x);
    return out;
  }, []);

  const revealElement = useCallback((el: HTMLElement, mode: RevealMode) => {
    soundEngine.play('agentTick');
    const cleanup = () => {
      el.classList.remove('rv-rv', 'rv-type', 'rv-pop', 'rv-glitch');
      el.removeEventListener('animationend', cleanup);
    };

    if (mode === 'photo') {
      el.classList.add('portrait-gray');
      el.classList.remove('agent-pre');
      el.classList.add('rv-rv');
      window.setTimeout(() => el.classList.remove('portrait-gray'), 450);
    } else {
      el.classList.remove('agent-pre');
      el.classList.add(`rv-${mode}`);
    }

    el.addEventListener('animationend', cleanup);
    window.setTimeout(cleanup, 900);
  }, []);

  const finishTour = useCallback((scrollToTop = true) => {
    runIdRef.current += 1;
    loopOnRef.current = false;
    cancelAnimationFrame(rafRef.current);

    blocksRef.current.forEach((b) => {
      b.el.classList.remove('agent-pre', 'portrait-gray', 'rv-rv', 'rv-type', 'rv-pop', 'rv-glitch');
    });
    document.querySelectorAll<HTMLElement>('.agent-pre').forEach((el) => {
      el.classList.remove('agent-pre');
    });
    document.getElementById('hero-photo')?.classList.remove('portrait-gray');

    if (overlayRef.current) {
      overlayRef.current.innerHTML = '';
    }
    cursorsRef.current = [];
    boxesRef.current = [];

    document.documentElement.style.overflow = '';
    if (scrollToTop) {
      jumpScroll(0);
    }

    busyRef.current = false;
    setLayersBuilt(TOTAL_DISPLAY_LAYERS);
    setStatus('exploring');
  }, []);

  const startTour = useCallback(async () => {
    const layer = overlayRef.current;
    if (!layer) return;

    const id = ++runIdRef.current;
    busyRef.current = true;
    layer.innerHTML = '';
    cursorsRef.current = [];
    boxesRef.current = [];
    setStatus('building');
    setLayersBuilt(0);

    document.documentElement.style.overflow = 'hidden';
    jumpScroll(0);

    // Let layout settle before measuring block positions
    await sleep(40);
    if (id !== runIdRef.current) return;

    const allBlocks = collectBlocks();
    blocksRef.current = allBlocks;
    const total = Math.max(1, allBlocks.length);
    let built = 0;

    allBlocks.forEach((b) => b.el.classList.add('agent-pre'));

    const updateProgress = () => {
      const scaled = Math.min(TOTAL_DISPLAY_LAYERS, Math.round((built / total) * TOTAL_DISPLAY_LAYERS));
      setLayersBuilt(scaled);
    };

    const W = window.innerWidth;
    const H = window.innerHeight;

    // Centered initials core burst
    const core = document.createElement('div');
    core.className = 'agent-core';
    core.textContent = initials;
    layer.appendChild(core);

    const cursors = AGENT_COLORS.map(
      (col) => new AgentCursor(layer, col, W / 2 + rand(-34, 34), H / 2 + rand(-30, 30)),
    );
    cursorsRef.current = cursors;

    const mkBox = (label: string): SelectionBox => {
      const el = document.createElement('div');
      el.className = 'agent-selection';
      el.innerHTML = `<i></i><i></i><i></i><i></i><em>${label}</em>`;
      layer.appendChild(el);
      const box: SelectionBox = {
        el,
        fn: null,
        rect(x, y, w, h) {
          el.style.transform = `translate(${x}px,${y}px)`;
          el.style.width = `${Math.max(0, w)}px`;
          el.style.height = `${Math.max(0, h)}px`;
        },
      };
      boxesRef.current.push(box);
      return box;
    };

    const tickLoop = (t: number) => {
      if (!loopOnRef.current) return;
      const dt = Math.min(0.033, (t - lastTRef.current) / 1000 || 0.016);
      lastTRef.current = t;
      cursorsRef.current.forEach((c) => c.step(dt, t / 1000));
      boxesRef.current.forEach((b) => b.fn && b.fn());
      rafRef.current = requestAnimationFrame(tickLoop);
    };

    loopOnRef.current = true;
    lastTRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tickLoop);

    await sleep(320);
    if (id !== runIdRef.current) return;

    core.style.opacity = '0';
    core.style.scale = '0.4';

    for (let i = 0; i < 16; i++) {
      const sp = document.createElement('b');
      sp.className = 'agent-spark';
      sp.textContent = '+';
      sp.style.left = `${rand(20, W - 20)}px`;
      sp.style.top = `${rand(60, H - 60)}px`;
      sp.style.animationDelay = `${rand(0, 0.9)}s`;
      layer.appendChild(sp);
    }

    await Promise.all(
      cursors.map((c) => c.go([rand(30, W - 40), rand(70, H - 90)], { k: rand(65, 95), bow: 0.2 })),
    );
    if (id !== runIdRef.current) return;

    const workBlock = async (block: AgentBlock, cursor: AgentCursor) => {
      const el = block.el;
      const topLeft = (): [number, number] => {
        const r = el.getBoundingClientRect();
        return [r.left, r.top];
      };
      const bottomRight = (): [number, number] => {
        const r = el.getBoundingClientRect();
        return [r.right, r.bottom];
      };

      await cursor.go(topLeft, { k: 195 });
      if (id !== runIdRef.current) return;

      const box = mkBox(block.label);
      box.fn = () => {
        const r = el.getBoundingClientRect();
        box.rect(
          r.left,
          r.top,
          Math.min(Math.max(cursor.x, r.left), r.right) - r.left,
          Math.min(Math.max(cursor.y, r.top), r.bottom) - r.top,
        );
      };

      await cursor.go(bottomRight, { k: 235, bow: 0.03 });
      if (id !== runIdRef.current) return;

      box.fn = () => {
        const r = el.getBoundingClientRect();
        box.rect(r.left, r.top, r.width, r.height);
      };

      revealElement(el, block.mode);
      built += 1;
      updateProgress();

      window.setTimeout(() => {
        box.el.style.opacity = '0';
        window.setTimeout(() => {
          box.fn = null;
          box.el.remove();
          const idx = boxesRef.current.indexOf(box);
          if (idx > -1) boxesRef.current.splice(idx, 1);
        }, 300);
      }, HOLD_MS);

      cursor.idle = true;
      cursor.next = 0;
    };

    // Guided tour down the page while agents assemble entering blocks
    const pending = [...allBlocks];
    const working = new Set<AgentBlock>();
    const free = [...cursors];
    let pos = window.scrollY;
    let vel = 0;
    let last = performance.now();
    let stuck = 0;
    const t0 = last;
    const heroSet = new Set(
      allBlocks.filter((b) => b.el.getBoundingClientRect().top < window.innerHeight - 100),
    );
    let heroAt = 0;

    await new Promise<void>((resolve) => {
      const stepTour = (now: number) => {
        if (id !== runIdRef.current) return resolve();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const atEnd = pos >= maxScroll - 1;

        for (const block of [...pending]) {
          const rect = block.el.getBoundingClientRect();
          if (rect.bottom <= 30) {
            revealElement(block.el, block.mode);
            built += 1;
            updateProgress();
            pending.splice(pending.indexOf(block), 1);
            continue;
          }

          if (!free.length) continue;
          if (rect.top < (atEnd ? window.innerHeight : window.innerHeight - 95)) {
            pending.splice(pending.indexOf(block), 1);
            const cursor = free.shift()!;
            working.add(block);
            workBlock(block, cursor).then(() => {
              working.delete(block);
              free.push(cursor);
            });
          }
        }

        if (!pending.length && !working.size) {
          return resolve();
        }

        const nearTop = [...pending, ...working].some((b) => {
          const rect = b.el.getBoundingClientRect();
          return rect.top < 90 && rect.bottom > 0;
        });
        const anyAhead = pending.some((b) => b.el.getBoundingClientRect().top < window.innerHeight);

        if (!heroAt && ![...heroSet].some((b) => pending.includes(b) || working.has(b))) {
          heroAt = now;
        }
        const heroWait = (!heroAt || now - heroAt < HERO_PAUSE_MS) && now - t0 < 14000;

        let targetVel = SCROLL_SPEED_PX;
        if (nearTop) targetVel = 0;
        else if (!anyAhead && !working.size) targetVel = SCROLL_SPEED_PX * 4;
        if (heroWait) targetVel = 0;

        vel += (targetVel - vel) * Math.min(1, dt * 3);
        if (!atEnd) {
          pos = Math.min(maxScroll, pos + vel * dt);
          jumpScroll(pos);
        }

        if (Math.abs(window.scrollY - pos) > 65) {
          stuck += dt;
          if (stuck > 2) {
            finishTour(true);
            return resolve();
          }
        } else {
          stuck = 0;
        }

        requestAnimationFrame(stepTour);
      };

      requestAnimationFrame(stepTour);
    });

    if (id !== runIdRef.current) return;
    await sleep(140);

    cursors.forEach((c) => {
      c.idle = false;
      c.el.style.opacity = '0';
    });

    // Smoothly glide back to top
    await new Promise<void>((resolve) => {
      const y0 = window.scrollY;
      const dist = -y0;
      if (Math.abs(dist) < 4) return resolve();
      const duration = clamp(y0 * 0.25, 650, 1450);
      const start = performance.now();

      const animateBack = (now: number) => {
        if (id !== runIdRef.current) return resolve();
        const p = clamp((now - start) / duration, 0, 1);
        jumpScroll(y0 + dist * easeInOutCubic(p));
        if (p < 1) requestAnimationFrame(animateBack);
        else resolve();
      };
      requestAnimationFrame(animateBack);
    });

    if (id !== runIdRef.current) return;
    finishTour(false);
  }, [collectBlocks, finishTour, initials, revealElement]);

  // Subtle agent activity readout
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveAgents(Math.round(rand(12, 26)));
    }, 1600);
    return () => window.clearInterval(timer);
  }, []);

  // Auto-play on initial load (respecting prefers-reduced-motion)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setStatus('exploring');
      setLayersBuilt(TOTAL_DISPLAY_LAYERS);
      return;
    }

    let cancelled = false;
    const initialNodes = document.querySelectorAll<HTMLElement>('[data-agent-block="true"]');
    initialNodes.forEach((el) => el.classList.add('agent-pre'));
    document.documentElement.style.overflow = 'hidden';

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, sleep(1100)]).then(() => {
      if (!cancelled && !busyRef.current) {
        startTour();
      }
    });

    const safetyTimeout = window.setTimeout(() => {
      if (busyRef.current) finishTour(true);
    }, 90000);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimeout);
      runIdRef.current += 1;
      loopOnRef.current = false;
      cancelAnimationFrame(rafRef.current);
      document.documentElement.style.overflow = '';
    };
  }, [finishTour, startTour]);

  // Natural visitor handoff: scrolling or clicking outside the bottom bar gently hands control over
  useEffect(() => {
    if (status !== 'building') return;

    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 550);

    const handoff = (e: Event) => {
      if (!armed || !busyRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('#agent-tour-bar')) return;
      finishTour(false);
    };

    window.addEventListener('wheel', handoff, { passive: true });
    window.addEventListener('touchmove', handoff, { passive: true });
    window.addEventListener('pointerdown', handoff);

    return () => {
      window.clearTimeout(armTimer);
      window.removeEventListener('wheel', handoff);
      window.removeEventListener('touchmove', handoff);
      window.removeEventListener('pointerdown', handoff);
    };
  }, [status, finishTour]);

  const replayTour = useCallback(() => {
    finishTour(true);
    onBeforeReplayRef.current?.();
    window.setTimeout(() => {
      startTour();
    }, 80);
  }, [finishTour, startTour]);

  return {
    status,
    layersBuilt,
    totalLayers: TOTAL_DISPLAY_LAYERS,
    activeAgents,
    overlayRef,
    skipTour: finishTour,
    replayTour,
  };
}
