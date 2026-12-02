import { useRouter } from "next/router";
import { useLayoutEffect, useRef, type ReactNode } from "react";

function pagePath(url: string) {
  return url.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
}

export function PageContent({ children }: { children: ReactNode }) {
  const { asPath, events } = useRouter();
  const path = pagePath(asPath);
  const previousPath = useRef(path);
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const main = mainRef.current!;
    if (previousPath.current !== path) {
      if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
        main.dataset.motion = window.location.hash ? "enter-anchor" : "enter";
      }
      previousPath.current = path;
    }

    let pendingUrl: string | undefined;
    function start(url: string) {
      pendingUrl = url;
      if (pagePath(url) !== path) main.dataset.motion = "leave";
      else delete main.dataset.motion;
    }
    function cancel(_error: unknown, url: string) {
      if (url === pendingUrl) delete main.dataset.motion;
    }
    events.on("routeChangeStart", start);
    events.on("routeChangeError", cancel);
    return () => {
      events.off("routeChangeStart", start);
      events.off("routeChangeError", cancel);
    };
  }, [path, events]);

  return (
    <main
      key={path}
      id="main"
      className="app-main"
      ref={mainRef}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === "page-enter")
          delete event.currentTarget.dataset.motion;
      }}
    >
      {children}
    </main>
  );
}
