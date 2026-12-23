import { useEffect } from 'react';

const canScrollInside = (target: EventTarget | null, deltaY: number): boolean => {
  let element = target instanceof HTMLElement ? target : null;

  while (element && element !== document.body) {
    const style = window.getComputedStyle(element);
    const scrollable = /(auto|scroll)/.test(style.overflowY) && element.scrollHeight > element.clientHeight + 1;

    if (scrollable) {
      const canMoveDown = deltaY > 0 && element.scrollTop + element.clientHeight < element.scrollHeight - 1;
      const canMoveUp = deltaY < 0 && element.scrollTop > 1;
      if (canMoveDown || canMoveUp) return true;
    }

    element = element.parentElement;
  }

  return false;
};

const SmoothScroll = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    if (reducedMotion.matches || !finePointer.matches) return;

    let targetY = window.scrollY;
    let frameId = 0;
    let animating = false;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampTarget = (value: number) => Math.min(maxScroll(), Math.max(0, value));

    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      animating = false;
      targetY = window.scrollY;
    };

    const animate = () => {
      const distance = targetY - window.scrollY;
      if (Math.abs(distance) < 0.6) {
        window.scrollTo(0, targetY);
        frameId = 0;
        animating = false;
        return;
      }

      window.scrollTo(0, window.scrollY + distance * 0.24);
      frameId = window.requestAnimationFrame(animate);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || canScrollInside(event.target, event.deltaY)) return;

      const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 18
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? window.innerHeight
          : 1;
      const delta = event.deltaY * multiplier;
      if (!delta) return;

      event.preventDefault();
      targetY = clampTarget((animating ? targetY : window.scrollY) + delta * 1.08);

      if (!animating) {
        animating = true;
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const onScroll = () => {
      if (!animating) targetY = window.scrollY;
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', stop, { passive: true });
    window.addEventListener('keydown', stop);

    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', stop);
    };
  }, []);

  return null;
};

export default SmoothScroll;
