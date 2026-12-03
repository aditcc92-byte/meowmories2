import type React from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function triggerTactileClick(
  target: HTMLElement | null,
  event?: React.MouseEvent<HTMLElement> | MouseEvent
): void {
  if (!target || prefersReducedMotion()) return;

  target.classList.remove('is-click-pop');
  void target.offsetWidth;
  target.classList.add('is-click-pop');

  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.1;
  const clientX = event && 'clientX' in event ? event.clientX : 0;
  const clientY = event && 'clientY' in event ? event.clientY : 0;

  const x = clientX > 0 ? clientX - rect.left : rect.width / 2;
  const y = clientY > 0 ? clientY - rect.top : rect.height / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ink-ripple';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  ripple.style.backgroundColor =
    target.classList.contains('bg-matte') || target.classList.contains('bg-terracotta')
      ? 'rgba(250, 249, 247, 0.35)'
      : 'rgba(196, 109, 83, 0.28)';
  target.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 650);

  if (clientX > 0 && clientY > 0) {
    const spark = document.createElement('span');
    spark.className = 'click-ring-spark';
    spark.style.left = `${clientX}px`;
    spark.style.top = `${clientY}px`;
    document.body.appendChild(spark);
    window.setTimeout(() => spark.remove(), 500);
  }
}

export function pulseSectionHighlight(sectionId: string): void {
  if (prefersReducedMotion()) return;
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.classList.remove('section-highlight-pulse');
  void el.offsetWidth;
  el.classList.add('section-highlight-pulse');
  window.setTimeout(() => el.classList.remove('section-highlight-pulse'), 1100);
}

export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  window.setTimeout(() => pulseSectionHighlight(sectionId), 320);
}

export function bindTiltMouseHandlers(): {
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: (e: React.MouseEvent<HTMLElement>) => void;
} {
  return {
    onMouseMove: (e) => {
      if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.transform = '';
    },
  };
}
