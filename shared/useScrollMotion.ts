import { useEffect, useRef, type RefObject } from "react";

export function useScrollMotion(root: RefObject<HTMLDivElement | null>, locked: boolean) {
  const lockedRef = useRef(locked);
  useEffect(() => { lockedRef.current = locked; }, [locked]);

  useEffect(() => {
    const site = root.current;
    if (!site) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};

    const setup = () => {
      dispose();
      if (preference.matches) return;
      const targets = Array.from(site.querySelectorAll<HTMLElement>("[data-reveal]"));
      let observer: IntersectionObserver | undefined;
      let resetObserver: IntersectionObserver | undefined;
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-revealed");

          }
        }, { threshold: 0 });
        resetObserver = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting && !entry.target.contains(document.activeElement)) {
              entry.target.classList.remove("is-revealed");
            }
          }
        }, { threshold: 0, rootMargin: "60px 0px 60px 0px" });
        site.classList.add("motion-ready");
        targets.forEach((element) => {
          observer?.observe(element);
          resetObserver?.observe(element);
        });
      }

      let frame = 0;
      let target = window.scrollY;
      let current = target;
      let previous = 0;
      const clamp = (value: number) => Math.max(0, Math.min(value, document.documentElement.scrollHeight - window.innerHeight));
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        current = target = window.scrollY;
      };
      const tick = (time: number) => {
        if (lockedRef.current || document.body.style.overflow === "hidden") { stop(); return; }
        const dt = previous ? Math.min(time - previous, 50) : 16.7;
        previous = time;
        target = clamp(target);
        current += (target - current) * (1 - Math.exp(-dt / 105));
        if (Math.abs(target - current) < 0.7) {
          window.scrollTo({ top: target, behavior: "instant" });
          stop();
          return;
        }
        window.scrollTo({ top: current, behavior: "instant" });
        frame = requestAnimationFrame(tick);
      };
      const wheel = (event: WheelEvent) => {
        if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey || lockedRef.current || document.body.style.overflow === "hidden" || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const node = event.target instanceof Element ? event.target : null;
        if (node?.closest(".modal-backdrop, dialog, input, textarea, select, [contenteditable], iframe")) return;
        for (let el = node; el && el !== site; el = el.parentElement) {
          if (el instanceof HTMLElement && el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return;
        }
        const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
        if (!delta) return;
        event.preventDefault();
        if (!frame) current = target = window.scrollY;
        target = clamp(target + delta);
        if (!frame) frame = requestAnimationFrame(tick);
      };
      const focus = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        let element = event.target.closest("[data-reveal]");
        while (element) {
          element.classList.add("is-revealed");
          element = element.parentElement?.closest("[data-reveal]") ?? null;
        }
      };
      window.addEventListener("wheel", wheel, { passive: false });
      window.addEventListener("keydown", stop);
      window.addEventListener("pointerdown", stop);
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("hashchange", stop);
      site.addEventListener("focusin", focus);
      dispose = () => {
        stop();
        observer?.disconnect();
        resetObserver?.disconnect();
        site.classList.remove("motion-ready");
        targets.forEach((element) => element.classList.remove("is-revealed"));
        window.removeEventListener("wheel", wheel);
        window.removeEventListener("keydown", stop);
        window.removeEventListener("pointerdown", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("hashchange", stop);
        site.removeEventListener("focusin", focus);
      };
    };
    setup();
    preference.addEventListener("change", setup);
    return () => { preference.removeEventListener("change", setup); dispose(); };
  }, [root]);
}
