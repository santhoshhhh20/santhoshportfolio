"use client";

/**
 * Cue Foundations · Phantom Gallery
 * ─────────────────────────────────
 * A draggable/throwable 3D-arc photo grid with cursor spotlight,
 * unique single-pass items (no repetition), and typewriter focus mode on click.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export type PhantomGalleryItem = {
  title: string;
  src: string;
  year: number | string;
  desc: string;
};

const DEFAULT_ITEMS: PhantomGalleryItem[] = [
  {
    title: "Hackathon Sprint",
    src: "/gallery/moment-1.jpg",
    year: 2025,
    desc: "Heads down shipping product features during a campus hackathon sprint at KIT Coimbatore.",
  },
  {
    title: "Mentor Review",
    src: "/gallery/moment-2.jpg",
    year: 2025,
    desc: "Walking mentors through system architecture and live product iterations with the team.",
  },
  {
    title: "Stage Felicitation",
    src: "/gallery/moment-3.jpg",
    year: 2024,
    desc: "Receiving academic recognition on stage — a milestone moment shared with family and mentors.",
  },
  {
    title: "Agentic Build",
    src: "/gallery/moment-4.jpg",
    year: 2025,
    desc: "Late-afternoon AI agent prototyping inside a packed developer hall — don't quit.",
  },
  {
    title: "Studio Check-In",
    src: "/gallery/moment-5.jpg",
    year: 2025,
    desc: "Quick thumbs-up behind the ring light between dev logs and product demos.",
  },
  {
    title: "Desk & Craft",
    src: "/gallery/moment-6.jpg",
    year: 2025,
    desc: "Where the SaaS builds take shape — code, books, trophies, and long nights at the desk.",
  },
  {
    title: "KIT Recognition",
    src: "/gallery/moment-7.jpg",
    year: 2025,
    desc: "Celebrating our achievement award on stage with the team at Kalaignar Karunanidhi Institute of Technology.",
  },
  {
    title: "Build with AI",
    src: "/gallery/moment-8.jpg",
    year: 2025,
    desc: "PromptWars x Rathinam Technical Campus — exploring next-gen AI workflows with Google for Developers.",
  },
  {
    title: "Smart Move Winners",
    src: "/gallery/moment-9.jpg",
    year: 2025,
    desc: "Certificates in hand after 24 hours of building at the Smart Move Hackathon.",
  },
  {
    title: "AWS Builder Challenge",
    src: "/gallery/moment-10.jpg",
    year: 2025,
    desc: "Team lineup at the AWS Builder wall — taking on cloud and AI challenges together.",
  },
  {
    title: "Deep Focus",
    src: "/gallery/moment-11.jpg",
    year: 2025,
    desc: "Over-the-shoulder view deep in code — turning ideas into production systems.",
  },
  {
    title: "Sync You Swarm",
    src: "/gallery/moment-12.jpg",
    year: 2025,
    desc: "Live 6-agent swarm dashboard and digital-twin transit telemetry running on MacBook Pro.",
  },
];

const CFG = {
  hoverColor: "#B600A8",
  cellPadding: 10,
  gap: 12,
  arcAmount: 0.55,
  arcMaxAngleDeg: 24,
  arcAxis: "horizontal" as "horizontal" | "vertical",
  edgeFade: 0.22,
  parallaxEnabled: true,
  parallaxStrength: 0.08,
  parallaxEase: 0.12,
  parallaxWhileDragging: false,
  inertiaEnabled: true,
  throwFriction: 0.92,
  throwVelocityScale: 1,
  throwMinSpeed: 80,
  throwMaxSpeed: 2200,
  zoomValue: 0.78,
  DRAG_THRESHOLD: 4,
  PRESS_ZOOM_DELAY: 120,
};

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

function getGridLayout(viewportW: number, itemCount: number) {
  const cols = viewportW < 640 ? 3 : 4;
  const rows = Math.ceil(itemCount / cols);
  const baseCellSize =
    viewportW < 640
      ? Math.max(104, Math.min(145, Math.floor((viewportW - 32) / cols)))
      : viewportW < 1024
        ? 176
        : 210;
  return { cols, rows, baseCellSize };
}

function getCenteredOffset(viewportW: number, viewportH: number, cols: number, rows: number, cellSize: number) {
  return {
    x: (viewportW - cols * cellSize) / 2,
    y: (viewportH - rows * cellSize) / 2,
  };
}

function computePinnedOffset(
  prevSize: number,
  nextSize: number,
  pivot: { x: number; y: number },
  prevOffset: { x: number; y: number }
) {
  const worldX = (pivot.x - prevOffset.x) / prevSize;
  const worldY = (pivot.y - prevOffset.y) / prevSize;
  return { x: pivot.x - worldX * nextSize, y: pivot.y - worldY * nextSize };
}

const toRad = (d: number) => (d * Math.PI) / 180;

function calcArcTransform(opts: {
  cellCenterX: number;
  cellCenterY: number;
  viewportW: number;
  viewportH: number;
  arcAxis: "horizontal" | "vertical";
  arcMaxAngleDeg: number;
  arcAmount: number;
}) {
  const { cellCenterX, cellCenterY, viewportW, viewportH, arcAxis, arcMaxAngleDeg, arcAmount } = opts;
  const maxAngle = toRad(arcMaxAngleDeg) * clamp(arcAmount, 0, 1);
  if (maxAngle === 0 || viewportW === 0 || viewportH === 0) {
    return { z: 0, yawDeg: 0, pitchDeg: 0, edgeFactor: 0 };
  }
  if (arcAxis === "horizontal") {
    const dx = (cellCenterX - viewportW / 2) / (viewportW / 2);
    const angle = dx * maxAngle;
    const radius = viewportW / (2 * Math.sin(Math.max(0.001, maxAngle)));
    const z = -radius * (Math.cos(angle) - 1);
    const yawDeg = -(angle * 180) / Math.PI;
    return { z, yawDeg, pitchDeg: 0, edgeFactor: Math.min(1, Math.abs(dx)) };
  } else {
    const dy = (cellCenterY - viewportH / 2) / (viewportH / 2);
    const angle = dy * maxAngle;
    const radius = viewportH / (2 * Math.sin(Math.max(0.001, maxAngle)));
    const z = -radius * (Math.cos(angle) - 1);
    const pitchDeg = (angle * 180) / Math.PI;
    return { z, yawDeg: 0, pitchDeg, edgeFactor: Math.min(1, Math.abs(dy)) };
  }
}

export interface PhantomGalleryProps {
  items?: PhantomGalleryItem[];
  className?: string;
}

export function PhantomGallery({ items = DEFAULT_ITEMS, className }: PhantomGalleryProps) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true
  );
  const [mobileItem, setMobileItem] = useState<PhantomGalleryItem | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const focusCardRef = useRef<HTMLDivElement>(null);
  const focusDimRef = useRef<HTMLDivElement>(null);
  const focusImgRef = useRef<HTMLImageElement>(null);
  const focusTitleRef = useRef<HTMLSpanElement>(null);
  const focusYearRef = useRef<HTMLSpanElement>(null);
  const focusDescRef = useRef<HTMLSpanElement>(null);
  const focusCaretRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!mobileItem) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileItem]);

  useEffect(() => {
    if (!isDesktop) return;
    const stageNode = stageRef.current;
    const gridNode = gridRef.current;
    const spotlightNode = spotlightRef.current;
    const focusDimNode = focusDimRef.current;
    const focusCardNode = focusCardRef.current;
    const focusImgNode = focusImgRef.current;
    const focusTitleNode = focusTitleRef.current;
    const focusYearNode = focusYearRef.current;
    const focusDescNode = focusDescRef.current;
    const focusCaretNode = focusCaretRef.current;

    if (
      !stageNode ||
      !gridNode ||
      !spotlightNode ||
      !focusDimNode ||
      !focusCardNode ||
      !focusImgNode ||
      !focusTitleNode ||
      !focusYearNode ||
      !focusDescNode ||
      !focusCaretNode ||
      items.length === 0
    ) {
      return;
    }

    const stage: HTMLDivElement = stageNode;
    const grid: HTMLDivElement = gridNode;
    const spotlightEl: HTMLDivElement = spotlightNode;
    const focusDim: HTMLDivElement = focusDimNode;
    const focusCard: HTMLDivElement = focusCardNode;
    const focusImg: HTMLImageElement = focusImgNode;
    const focusTitle: HTMLSpanElement = focusTitleNode;
    const focusYear: HTMLSpanElement = focusYearNode;
    const focusDesc: HTMLSpanElement = focusDescNode;
    const focusCaret: HTMLSpanElement = focusCaretNode;

    /* ------- Motion state ------- */
    let viewport = { w: stage.clientWidth, h: stage.clientHeight };
    let layout = getGridLayout(viewport.w, items.length);
    let baseCellSize = layout.baseCellSize;
    const initialOffset = getCenteredOffset(viewport.w, viewport.h, layout.cols, layout.rows, baseCellSize);

    let offset = { ...initialOffset };
    let targetOffset = { ...initialOffset };
    let inertia = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };
    let mouseOffset = { x: 0, y: 0 };
    let targetMouseOff = { x: 0, y: 0 };
    let currentCellSize = baseCellSize;
    let targetCellSize = baseCellSize;
    let isPressing = false;
    let isDragging = false;
    let inertiaActive = false;
    let pressPos = { x: 0, y: 0 };
    let startOffset = { x: 0, y: 0 };
    let lastMove = { x: 0, y: 0, t: performance.now() };
    let pressTimer: number | null = null;
    let lastTime = performance.now();
    let rafId = 0;
    let isVisible = true;

    function clampOffset(pt: { x: number; y: number }, cellSize: number) {
      const gridW = layout.cols * cellSize;
      const gridH = layout.rows * cellSize;
      const slackX = Math.max(cellSize * 0.85, viewport.w * 0.25);
      const slackY = Math.max(cellSize * 0.85, viewport.h * 0.2);
      const minX = Math.min(viewport.w - gridW - slackX, (viewport.w - gridW) / 2 - slackX);
      const maxX = Math.max(slackX, (viewport.w - gridW) / 2 + slackX);
      const minY = Math.min(viewport.h - gridH - slackY, (viewport.h - gridH) / 2 - slackY);
      const maxY = Math.max(slackY, (viewport.h - gridH) / 2 + slackY);
      return {
        x: clamp(pt.x, minX, maxX),
        y: clamp(pt.y, minY, maxY),
      };
    }

    /* ------- Cell cache (one cell per unique item) ------- */
    const cellCache: Record<number, HTMLDivElement> = {};

    function ensureCell(idx: number) {
      let el = cellCache[idx];
      if (!el) {
        el = document.createElement("div");
        el.className = "pg-cell";
        const thumb = document.createElement("div");
        thumb.className = "pg-thumb";
        const meta = document.createElement("div");
        meta.className = "pg-meta";
        const title = document.createElement("span");
        title.className = "pg-title";
        const year = document.createElement("span");
        year.className = "pg-year";
        meta.appendChild(title);
        meta.appendChild(year);
        el.appendChild(thumb);
        el.appendChild(meta);
        el.addEventListener("mouseenter", () => {
          el.style.backgroundColor = CFG.hoverColor;
        });
        el.addEventListener("mouseleave", () => {
          el.style.backgroundColor = "rgba(0,0,0,0.1)";
        });
        grid.appendChild(el);
        cellCache[idx] = el;
      }
      return el;
    }

    function render() {
      const cellWithGap = currentCellSize;

      for (let i = 0; i < items.length; i++) {
        const col = i % layout.cols;
        const row = Math.floor(i / layout.cols);
        const item = items[i];
        const el = ensureCell(i);

        const tileLeft = col * cellWithGap + offset.x + mouseOffset.x + inertia.x;
        const tileTop = row * cellWithGap + offset.y + mouseOffset.y + inertia.y;
        const cx = tileLeft + currentCellSize / 2;
        const cy = tileTop + currentCellSize / 2;

        const { z, yawDeg, pitchDeg, edgeFactor } = calcArcTransform({
          cellCenterX: cx,
          cellCenterY: cy,
          viewportW: viewport.w,
          viewportH: viewport.h,
          arcAxis: CFG.arcAxis,
          arcMaxAngleDeg: CFG.arcMaxAngleDeg,
          arcAmount: CFG.arcAmount,
        });
        const scale = 1 - CFG.edgeFade * (edgeFactor * edgeFactor);
        const opacity = 1 - 0.35 * (edgeFactor * CFG.arcAmount);

        el.style.left = tileLeft + "px";
        el.style.top = tileTop + "px";
        el.style.width = currentCellSize + "px";
        el.style.height = currentCellSize + "px";
        el.style.padding = CFG.cellPadding + "px";
        el.style.transform = `translate3d(0, 0, ${z}px) rotateY(${yawDeg}deg) rotateX(${pitchDeg}deg) scale(${scale})`;
        el.style.opacity = String(opacity);

        el.dataset.src = item.src;
        el.dataset.title = item.title;
        el.dataset.year = String(item.year);
        el.dataset.desc = item.desc;

        const thumb = el.querySelector<HTMLDivElement>(".pg-thumb");
        if (thumb) {
          if (thumb.dataset.src !== item.src) {
            thumb.style.backgroundImage = `url(${item.src})`;
            thumb.dataset.src = item.src;
          }
          thumb.style.marginBottom = CFG.gap + "px";
        }
        const [titleEl, yearEl] = el.querySelectorAll<HTMLSpanElement>(".pg-meta span");
        if (titleEl && titleEl.textContent !== item.title) titleEl.textContent = item.title;
        if (yearEl && yearEl.textContent !== String(item.year)) yearEl.textContent = String(item.year);
      }
    }

    /* ------- rAF loop ------- */
    function tick() {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      currentCellSize += (targetCellSize - currentCellSize) * 0.15;
      if (Math.abs(currentCellSize - targetCellSize) < 0.05) currentCellSize = targetCellSize;

      if (!isDragging) {
        offset.x += (targetOffset.x - offset.x) * 0.15;
        offset.y += (targetOffset.y - offset.y) * 0.15;
        if (Math.abs(offset.x - targetOffset.x) < 0.1) offset.x = targetOffset.x;
        if (Math.abs(offset.y - targetOffset.y) < 0.1) offset.y = targetOffset.y;
      }
      if (CFG.inertiaEnabled && inertiaActive) {
        const f = Math.pow(CFG.throwFriction, dt * 60);
        velocity.x *= f;
        velocity.y *= f;
        const speed = Math.hypot(velocity.x, velocity.y);
        if (speed < 1) {
          velocity.x = 0;
          velocity.y = 0;
          inertiaActive = false;
        } else {
          const nextInertiaX = inertia.x + velocity.x * dt;
          const nextInertiaY = inertia.y + velocity.y * dt;
          const total = clampOffset(
            { x: offset.x + nextInertiaX, y: offset.y + nextInertiaY },
            currentCellSize
          );
          inertia.x = total.x - offset.x;
          inertia.y = total.y - offset.y;
        }
      }
      const applyPa = CFG.parallaxEnabled && (CFG.parallaxWhileDragging || !isDragging);
      const paTx = applyPa ? targetMouseOff.x : 0;
      const paTy = applyPa ? targetMouseOff.y : 0;
      mouseOffset.x += (paTx - mouseOffset.x) * CFG.parallaxEase;
      mouseOffset.y += (paTy - mouseOffset.y) * CFG.parallaxEase;

      render();
      if (isVisible) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }
    rafId = requestAnimationFrame(tick);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    });
    visibilityObserver.observe(stage);

    /* ------- Interaction: pointer + spotlight ------- */
    function commitInertiaToBase() {
      offset = clampOffset({ x: offset.x + inertia.x, y: offset.y + inertia.y }, currentCellSize);
      targetOffset = { ...offset };
      inertia = { x: 0, y: 0 };
      inertiaActive = false;
    }

    function updateSpotlight(clientX: number, clientY: number) {
      const rect = stage.getBoundingClientRect();
      spotlightEl.style.setProperty("--mx", clientX - rect.left + "px");
      spotlightEl.style.setProperty("--my", clientY - rect.top + "px");
    }
    spotlightEl.style.setProperty("--mx", stage.clientWidth / 2 + "px");
    spotlightEl.style.setProperty("--my", stage.clientHeight / 2 + "px");

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (inertiaActive || inertia.x !== 0 || inertia.y !== 0) commitInertiaToBase();
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
      isPressing = true;
      isDragging = false;
      stage.classList.remove("dragging");
      lastMove = { x: e.clientX, y: e.clientY, t: performance.now() };
      velocity = { x: 0, y: 0 };
      pressPos = { x: e.clientX, y: e.clientY };
      startOffset = { ...offset };

      if (pressTimer) clearTimeout(pressTimer);
      pressTimer = window.setTimeout(() => {
        if (!isDragging && isPressing) {
          const rect = stage.getBoundingClientRect();
          const pivot = { x: rect.width / 2, y: rect.height / 2 };
          const newSize = baseCellSize * CFG.zoomValue;
          const visibleOff = { x: offset.x + inertia.x, y: offset.y + inertia.y };
          const pinned = computePinnedOffset(currentCellSize, newSize, pivot, visibleOff);
          targetCellSize = newSize;
          targetOffset = clampOffset(pinned, newSize);
        }
      }, CFG.PRESS_ZOOM_DELAY);
    };

    const onPointerMove = (e: PointerEvent) => {
      updateSpotlight(e.clientX, e.clientY);
      if (isPressing) {
        const now = performance.now();
        const dt = Math.max(0.001, (now - lastMove.t) / 1000);
        const dx = e.clientX - lastMove.x;
        const dy = e.clientY - lastMove.y;
        const vx = clamp((dx / dt) * CFG.throwVelocityScale, -CFG.throwMaxSpeed, CFG.throwMaxSpeed);
        const vy = clamp((dy / dt) * CFG.throwVelocityScale, -CFG.throwMaxSpeed, CFG.throwMaxSpeed);
        velocity.x = vx * 0.6 + velocity.x * 0.4;
        velocity.y = vy * 0.6 + velocity.y * 0.4;
        lastMove = { x: e.clientX, y: e.clientY, t: now };
      }
      const suppressPa = isPressing || isDragging;
      if (CFG.parallaxEnabled && (CFG.parallaxWhileDragging || !isDragging) && !suppressPa) {
        const rect = stage.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        targetMouseOff.x = (cx - mx) * CFG.parallaxStrength;
        targetMouseOff.y = (cy - my) * CFG.parallaxStrength;
      }
      if (!isPressing) return;
      const dx = e.clientX - pressPos.x;
      const dy = e.clientY - pressPos.y;
      if (!isDragging && Math.hypot(dx, dy) > CFG.DRAG_THRESHOLD) {
        isDragging = true;
        stage.classList.add("dragging");
        startOffset = { ...offset };
      }
      if (isDragging) {
        const clamped = clampOffset({ x: startOffset.x + dx, y: startOffset.y + dy }, currentCellSize);
        offset.x = clamped.x;
        offset.y = clamped.y;
        targetOffset = { ...offset };
      }
    };

    const endPress = (e?: PointerEvent) => {
      const wasDragging = isDragging;
      isPressing = false;
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      const speed = Math.hypot(velocity.x, velocity.y);
      if (CFG.inertiaEnabled && speed >= CFG.throwMinSpeed) inertiaActive = true;
      else {
        inertiaActive = false;
        inertia = { x: 0, y: 0 };
      }
      isDragging = false;
      stage.classList.remove("dragging");

      const rect = stage.getBoundingClientRect();
      const pivot = { x: rect.width / 2, y: rect.height / 2 };
      const visibleOff = { x: offset.x + inertia.x, y: offset.y + inertia.y };
      const pinnedBack = computePinnedOffset(currentCellSize, baseCellSize, pivot, visibleOff);
      targetMouseOff = { x: 0, y: 0 };
      targetCellSize = baseCellSize;
      targetOffset = clampOffset(pinnedBack, baseCellSize);

      if (!wasDragging && e && e.type === "pointerup") handleClick(e);
    };

    const onPointerLeave = () => {
      targetMouseOff = { x: 0, y: 0 };
    };

    /* ------- Focus mode + typewriter + 3D tilt ------- */
    let focusOn = false;
    let focusCell: HTMLDivElement | null = null;
    let tiltRafId = 0;

    let typeTimer: number | null = null;
    const stopTypewriter = () => {
      if (typeTimer) {
        clearTimeout(typeTimer);
        typeTimer = null;
      }
      focusCaret.hidden = true;
    };

    const typewriter = (snap: { title: string; year: string; desc: string }) => {
      stopTypewriter();
      focusTitle.textContent = "";
      focusYear.textContent = "";
      focusDesc.textContent = "";
      focusCaret.hidden = false;
      const parts = [
        { el: focusTitle, text: snap.title, speed: 60 },
        { el: focusYear, text: snap.year, speed: 45 },
        { el: focusDesc, text: snap.desc, speed: 22 },
      ];
      let pi = 0;
      let ci = 0;
      const step = () => {
        if (pi >= parts.length) {
          typeTimer = window.setTimeout(() => {
            focusCaret.hidden = true;
          }, 400);
          return;
        }
        const p = parts[pi];
        if (ci < p.text.length) {
          p.el.textContent += p.text[ci++];
          typeTimer = window.setTimeout(step, p.speed + Math.random() * 20);
        } else {
          pi++;
          ci = 0;
          typeTimer = window.setTimeout(step, 180);
        }
      };
      step();
    };

    function computeFinalSize() {
      const w = Math.min(Math.max(currentCellSize * 1.65, 280), window.innerWidth * 0.85, 380);
      const h = w * 1.25;
      return { w, h };
    }

    function openFocus(cell: HTMLDivElement) {
      const rect = cell.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const { w: finalW, h: finalH } = computeFinalSize();
      const initScale = rect.width / finalW;

      const snap = {
        src: cell.dataset.src || "",
        title: cell.dataset.title || "",
        year: cell.dataset.year || "",
        desc: cell.dataset.desc || "",
      };
      focusImg.src = snap.src;
      focusTitle.textContent = "";
      focusYear.textContent = "";
      focusDesc.textContent = "";

      focusCard.style.width = finalW + "px";
      focusCard.style.height = finalH + "px";
      focusCard.style.transition = "none";
      focusCard.style.left = cx + "px";
      focusCard.style.top = cy + "px";
      focusCard.style.transform = `perspective(1400px) translate(-50%, -50%) scale(${initScale})`;
      focusCard.style.opacity = "0";
      void focusCard.offsetHeight;
      focusCard.style.transition =
        "left 0.55s cubic-bezier(0.22, 1, 0.36, 1), " +
        "top 0.55s cubic-bezier(0.22, 1, 0.36, 1), " +
        "transform 0.6s cubic-bezier(0.34, 1.25, 0.64, 1), " +
        "opacity 0.3s ease";
      focusCard.style.opacity = "1";
      focusCard.style.left = window.innerWidth / 2 + "px";
      focusCard.style.top = window.innerHeight / 2 + "px";
      focusCard.style.transform = "perspective(1400px) translate(-50%, -50%) scale(1)";

      focusDim.classList.add("on");
      focusCard.classList.add("on");
      document.body.classList.add("pg-focused");
      focusOn = true;
      focusCell = cell;

      window.setTimeout(() => {
        if (!focusOn) return;
        typewriter(snap);
      }, 550);
    }

    function closeFocus() {
      if (!focusOn) return;
      stopTypewriter();
      cancelAnimationFrame(tiltRafId);
      const finalW = parseFloat(focusCard.style.width) || 320;
      let toLeft: number;
      let toTop: number;
      let toScale: number;
      if (focusCell && document.body.contains(focusCell)) {
        const rect = focusCell.getBoundingClientRect();
        toLeft = rect.left + rect.width / 2;
        toTop = rect.top + rect.height / 2;
        toScale = rect.width / finalW;
      } else {
        toLeft = window.innerWidth / 2;
        toTop = window.innerHeight / 2;
        toScale = 0.3;
      }
      focusCard.style.left = toLeft + "px";
      focusCard.style.top = toTop + "px";
      focusCard.style.transform = `perspective(1400px) translate(-50%, -50%) scale(${toScale})`;
      focusCard.style.opacity = "0";
      focusDim.classList.remove("on");
      document.body.classList.remove("pg-focused");
      window.setTimeout(() => focusCard.classList.remove("on"), 450);
      focusOn = false;
      focusCell = null;
    }

    function handleClick(e: PointerEvent) {
      if (focusOn) {
        closeFocus();
        return;
      }
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const cell = hit?.closest?.(".pg-cell");
      if (cell) openFocus(cell as HTMLDivElement);
    }

    /* 3D tilt on focus card */
    let tiltRX = 0;
    let tiltRY = 0;
    let tiltTX = 0;
    let tiltTY = 0;
    function tiltTick() {
      if (!focusOn) return;
      tiltRX += (tiltTX - tiltRX) * 0.14;
      tiltRY += (tiltTY - tiltRY) * 0.14;
      focusCard.style.transform = `perspective(1400px) translate(-50%, -50%) rotateX(${tiltRX}deg) rotateY(${tiltRY}deg) scale(1)`;
      tiltRafId = requestAnimationFrame(tiltTick);
    }

    const onTiltMove = (e: MouseEvent) => {
      if (!focusOn) return;
      const rect = focusCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const cl = (v: number) => Math.max(-1.4, Math.min(1.4, v));
      tiltTY = cl(dx) * 10;
      tiltTX = -cl(dy) * 10;
    };
    window.addEventListener("mousemove", onTiltMove);

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", endPress);
    stage.addEventListener("pointercancel", endPress);
    stage.addEventListener("pointerleave", onPointerLeave);
    focusCard.addEventListener("click", closeFocus);
    focusDim.addEventListener("click", closeFocus);

    const onResize = () => {
      viewport = { w: stage.clientWidth, h: stage.clientHeight };
      layout = getGridLayout(viewport.w, items.length);
      baseCellSize = layout.baseCellSize;
      targetCellSize = baseCellSize;
      const centered = getCenteredOffset(viewport.w, viewport.h, layout.cols, layout.rows, baseCellSize);
      offset = { ...centered };
      targetOffset = { ...centered };
      inertia = { x: 0, y: 0 };
      inertiaActive = false;
    };
    window.addEventListener("resize", onResize);
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(stage);

    /* When focus opens, kick the tilt loop */
    const focusObserver = new MutationObserver(() => {
      if (focusCard.classList.contains("on") && focusOn) {
        tiltRX = tiltRY = tiltTX = tiltTY = 0;
        tiltRafId = requestAnimationFrame(tiltTick);
      }
    });
    focusObserver.observe(focusCard, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(tiltRafId);
      stopTypewriter();
      focusObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.body.classList.remove("pg-focused");
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endPress);
      stage.removeEventListener("pointercancel", endPress);
      stage.removeEventListener("pointerleave", onPointerLeave);
      focusCard.removeEventListener("click", closeFocus);
      focusDim.removeEventListener("click", closeFocus);
      window.removeEventListener("mousemove", onTiltMove);
      window.removeEventListener("resize", onResize);
      for (const key in cellCache) cellCache[key].remove();
    };
  }, [items, isDesktop]);

  if (!isDesktop) {
    const mobileLightbox = mobileItem && (
      <div
        onClick={() => setMobileItem(null)}
        className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        aria-label={mobileItem.title}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
        >
          <button
            type="button"
            onClick={() => setMobileItem(null)}
            className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white border border-white/20"
            aria-label="Close memory preview"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="aspect-[4/5] w-full bg-zinc-900">
            <img
              src={mobileItem.src}
              alt={mobileItem.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-4 space-y-1.5 font-mono">
            <div className="flex items-center justify-between text-xs uppercase text-white font-semibold">
              <span>{mobileItem.title}</span>
              <span className="text-white/60">{mobileItem.year}</span>
            </div>
            <p className="text-xs leading-relaxed text-white/75">{mobileItem.desc}</p>
          </div>
        </div>
      </div>
    );

    return (
      <div className={cn("w-full px-4 py-2", className)}>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {items.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setMobileItem(item)}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-black/50 p-1.5 text-left backdrop-blur-sm transition-transform active:scale-[0.98]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-zinc-900">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-1.5 px-1 flex items-center justify-between gap-1 font-mono text-[10px] text-zinc-300">
                <span className="truncate font-semibold uppercase">{item.title}</span>
                <span className="shrink-0 text-zinc-500">{item.year}</span>
              </div>
            </button>
          ))}
        </div>
        {typeof document !== "undefined" && mobileLightbox
          ? createPortal(mobileLightbox, document.body)
          : mobileLightbox}
      </div>
    );
  }

  const focusOverlay = (
    <>
      <div id="pg-focus-dim" ref={focusDimRef}></div>
      <div id="pg-focus-card" ref={focusCardRef}>
        <img id="pg-focus-img" ref={focusImgRef} alt="" />
        <div className="pg-cap">
          <div className="pg-cap-head">
            <span ref={focusTitleRef}></span>
            <span ref={focusYearRef}></span>
          </div>
          <div className="pg-cap-desc">
            <span ref={focusDescRef}></span>
            <span ref={focusCaretRef} className="pg-caret" hidden></span>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className={cn("pg-root relative w-full h-[460px] sm:h-[75vh] sm:min-h-[560px] max-h-[820px] overflow-hidden bg-[#0C0C0C]", className)}>
      <div id="pg-stage" ref={stageRef}>
        <div id="pg-grid" ref={gridRef}></div>
      </div>
      <div id="pg-dim"></div>
      <div id="pg-spotlight" ref={spotlightRef}></div>
      <div id="pg-vignette"></div>

      {typeof document !== "undefined" ? createPortal(focusOverlay, document.body) : focusOverlay}

      <style>{`
        .pg-root #pg-stage {
          position: absolute; inset: 0; z-index: 1;
          background: transparent; overflow: hidden;
          touch-action: none; cursor: grab; user-select: none;
          perspective: 1000px; transform-style: preserve-3d;
        }
        .pg-root #pg-stage.dragging { cursor: grabbing; }
        .pg-root #pg-grid { position: absolute; width: 100%; height: 100%; transform-style: preserve-3d; }
        .pg-root .pg-cell {
          position: absolute;
          background-color: rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: background-color 0.3s ease;
          display: flex; flex-direction: column;
          box-sizing: border-box;
          transform-style: preserve-3d;
          will-change: transform, opacity;
          border-radius: 6px;
        }
        .pg-root .pg-thumb {
          flex: 1;
          background-size: cover; background-position: center;
          border-radius: 4px;
        }
        .pg-root .pg-meta {
          display: flex; justify-content: space-between; align-items: center;
          color: #9ca3af;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 11px;
        }
        .pg-root .pg-meta span:first-child { font-weight: 700; text-transform: uppercase; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 72%; }

        .pg-root #pg-dim {
          position: absolute; inset: 0; pointer-events: none; z-index: 2;
          background: rgba(0, 0, 0, 0.24);
        }
        .pg-root #pg-spotlight {
          position: absolute; inset: 0; pointer-events: none; z-index: 3;
          background: radial-gradient(
            circle 340px at var(--mx, 50%) var(--my, 50%),
            rgba(255, 255, 255, 0.55)  0%,
            rgba(255, 255, 255, 0.30)  25%,
            rgba(255, 255, 255, 0.08)  50%,
            rgba(0, 0, 0, 0)           65%,
            rgba(0, 0, 0, 0.30)        100%
          );
          mix-blend-mode: overlay;
          transition: background 0.05s linear;
        }
        .pg-root #pg-vignette {
          position: absolute; inset: 0; pointer-events: none; z-index: 4;
          background: radial-gradient(ellipse at center,
            transparent 45%,
            rgba(12,12,12,0.18) 72%,
            rgba(12,12,12,0.72) 100%);
        }

        #pg-focus-dim {
          position: fixed; inset: 0; pointer-events: none; z-index: 90;
          background: rgba(0, 0, 0, 0.78);
          opacity: 0;
          transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #pg-focus-dim.on { opacity: 1; pointer-events: auto; cursor: pointer; }

        #pg-focus-card {
          position: fixed; z-index: 91;
          border-radius: 10px; overflow: hidden;
          background: #18181b;
          opacity: 0; pointer-events: none;
          box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.85);
          transform-style: preserve-3d;
        }
        #pg-focus-card.on { pointer-events: auto; cursor: pointer; }
        #pg-focus-card img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transform: translateZ(0);
        }
        .pg-cap {
          position: absolute;
          left: 0; right: 0; bottom: 0;
          padding: 36px 20px 18px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.45) 65%, transparent 100%);
          display: flex; flex-direction: column; gap: 6px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          color: rgba(255, 255, 255, 0.95);
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0.02em;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.75);
        }
        .pg-cap-head {
          display: flex; justify-content: space-between; align-items: baseline;
          font-weight: 600;
          text-transform: uppercase;
        }
        .pg-cap-desc {
          font-size: 11px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.82);
          font-weight: 400;
        }
        .pg-caret {
          display: inline-block;
          width: 6px; height: 12px;
          background: rgba(255, 255, 255, 0.85);
          vertical-align: middle;
          margin-left: 2px;
          animation: pg-caret-blink 0.8s steps(1) infinite;
        }
        @keyframes pg-caret-blink { 50% { opacity: 0; } }

        body.pg-focused #pg-spotlight { opacity: 0; transition: opacity 0.4s ease; }
        body.pg-focused #pg-dim       { background: rgba(0, 0, 0, 0.72); transition: background 0.45s ease; }

        @media (prefers-reduced-motion: reduce) {
          .pg-root .pg-cell { transition: none !important; }
        }
      `}</style>
    </div>
  );
}

export default PhantomGallery;
