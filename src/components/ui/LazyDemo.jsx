import React, {
  Suspense,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";

const AppDemo = React.lazy(() =>
  import("../../owl-demo/components").then((m) => ({ default: m.AppDemo })),
);

// The demo frame is hidden by CSS below these sizes, so don't mount the whole
// demo app (chart.js, timers, heavy DOM) where it can never be seen.
const canRenderDemo = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 769px) and (min-height: 701px)").matches;

const IDLE_DELAY = 250;

const LiveDemo = ({ defaultTab, onReady }) => {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return <AppDemo defaultTab={defaultTab} />;
};

const LazyDemo = ({ defaultTab, previewSrc, previewAlt = "" }) => {
  const ref = useRef(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [ready, setReady] = useState(false);
  const handleReady = useRef(() => setReady(true)).current;

  useEffect(() => {
    const el = ref.current;
    if (!el || !canRenderDemo()) return undefined;

    // Warm the demo module while the browser is idle: by the time the visitor
    // scrolls here the chunk is already downloaded and evaluated.
    const warm = () => {
      import("../../owl-demo/components").catch(() => {});
    };
    const idleId =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(warm, { timeout: 4000 })
        : window.setTimeout(warm, 2500);

    let timer = null;
    let armed = false;

    // Mounting the demo costs a long task (render + CSS + charts).
    // Doing it mid-scroll drops frames, so wait until scrolling has stopped.
    const armIdleMount = () => {
      armed = true;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (!armed) return;
        armed = false;
        startTransition(() => setNearViewport(true));
      }, IDLE_DELAY);
    };

    const onScroll = () => {
      if (armed) armIdleMount();
    };

    const io = new IntersectionObserver(
      (entries) => {
        // A fast scroll can jump the element fully past the viewport between
        // two observer ticks, so also mount once it is anywhere above us.
        const reached = entries.some(
          (e) => e.isIntersecting || e.boundingClientRect.top < 0,
        );
        if (reached) {
          io.disconnect();
          window.addEventListener("scroll", onScroll, { passive: true });
          armIdleMount();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
      if ("cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId);
      }
    };
  }, []);

  return (
    <div ref={ref} className="lazy-demo">
      {previewSrc && (
        <img
          className="lazy-demo__preview"
          src={previewSrc}
          alt={previewAlt}
          loading="lazy"
          decoding="async"
        />
      )}
      <div className={`lazy-demo__live${ready ? " is-ready" : ""}`}>
        {nearViewport && (
          <Suspense fallback={null}>
            <LiveDemo defaultTab={defaultTab} onReady={handleReady} />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default LazyDemo;
