import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./components/layout/layout.css";
import HomePage from "./pages/home/HomePage";
import AboutUsPage from "./pages/about-us/AboutUsPage";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
import StudentWorks from "./pages/student-works/StudentWorks";

const navigablePaths = ["/", "/home", "/about", "/resources"];

type PageNavigationEvent = Event & {
  canIntercept: boolean;
  destination: { url: string; sameDocument: boolean };
  downloadRequest: string | null;
  formData: FormData | null;
  hashChange: boolean;
  hasUAVisualTransition: boolean;
  navigationType: "push" | "replace" | "reload" | "traverse";
  signal: AbortSignal;
  intercept(options: { focusReset: "manual"; handler: () => Promise<void> }): void;
  scroll(): void;
};

function normalizePath(pathname: string) {
  return pathname.replace(/\/$/, "") || "/";
}

function App() {
  const [page, setPage] = useState(() => {
    const path = normalizePath(window.location.pathname);
    return { path, fadeIn: path === "/about" || path === "/resources" };
  });
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const navigation = (window as Window & { navigation?: EventTarget }).navigation;
    document.title = page.path === "/about"
      ? "About Us | Adobe Student Ambassadors at the U"
      : "Adobe Student Ambassadors at the U";

    function navigate(event: Event) {
      const request = event as PageNavigationEvent;
      const path = normalizePath(new URL(request.destination.url).pathname);

      if (
        !request.canIntercept || request.hashChange || request.formData ||
        typeof request.downloadRequest === "string" || request.navigationType === "reload" ||
        (request.navigationType === "traverse" && !request.destination.sameDocument) ||
        path === page.path || !navigablePaths.includes(path)
      ) return;

      request.intercept({
        focusReset: "manual",
        async handler() {
          if (request.signal.aborted) return;

          // Commit the new content before the browser restores focus and scroll.
          flushSync(() => setPage({ path, fadeIn: !request.hasUAVisualTransition }));
          mainRef.current?.focus({ preventScroll: true });
          request.scroll();
        },
      });
    }

    navigation?.addEventListener("navigate", navigate);
    return () => navigation?.removeEventListener("navigate", navigate);
  }, [page.path]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader key={page.path} currentPath={page.path} />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <div key={page.path} className={page.fadeIn ? "page-enter" : undefined}>
          {page.path === "/about" && <AboutUsPage />}
          {(page.path === "/" || page.path === "/home") && <HomePage />}
          {page.path === "/resources" && <StudentWorks />}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
