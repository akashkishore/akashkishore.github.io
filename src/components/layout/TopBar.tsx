import { type JSX, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import MoonIcon from "../../assets/svgs/icons/moon.svg?react";
import SunIcon from "../../assets/svgs/icons/sun.svg?react";
import PlusIcon from "../../assets/svgs/icons/plus.svg?react";
import { siteContent } from "../../content/site";
import { useTheme } from "../../theme";

export function TopBar(): JSX.Element {
  const location = useLocation();
  const { pathname, hash } = location;
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileNavRef = useRef<HTMLDivElement | null>(null);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const toggleLabel = isDark ? "Light" : "Dark";
  const { label: currentLocationLabel, timeZone } = siteContent.currentLocation;

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, [timeZone]);

  const formattedDate = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "2-digit",
    timeZone,
  }).format(now);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (mobileNavRef.current?.contains(target)) {
        return;
      }
      if (toggleButtonRef.current?.contains(target)) {
        return;
      }
      setMenuOpen(false);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const formattedTime = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(now);

  const renderNavLinks = (linkClassName: (isActive: boolean) => string, onLinkClick?: () => void) =>
    siteContent.nav.map((item) => {
      const hashIndex = item.href.indexOf("#");
      let isActive = false;
      if (hashIndex >= 0) {
        const basePath = item.href.slice(0, hashIndex) || "/";
        const targetHash = item.href.slice(hashIndex);
        isActive = pathname === basePath && hash === targetHash;
      } else if (item.href === "/") {
        isActive = pathname === "/";
      } else {
        isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
      }

      return (
        <Link
          key={item.href}
          to={item.href}
          className={linkClassName(isActive)}
          onClick={onLinkClick}
        >
          {item.label}
        </Link>
      );
    });

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-neutral-200 bg-white/70 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/70">
      <div className="mx-auto flex h-12 max-w-[1400px] items-center justify-between px-5 text-sm">
        <div className="flex items-center gap-2">
          <Link to="/" className="font-semibold text-primary hover:underline underline-offset-4">
            ❤️ {siteContent.name}
          </Link>
        </div>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-4 text-muted lg:flex">
          {renderNavLinks(
            (isActive) =>
              `hover:underline underline-offset-4 ${isActive ? "font-semibold text-primary" : "text-muted"}`,
          )}
        </nav>
        <motion.button
          type="button"
          ref={toggleButtonRef}
          className="inline-flex items-center justify-center px-2 py-1 text-muted lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          animate={{ rotate: menuOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          <span className="sr-only">Open navigation</span>
          <PlusIcon className="h-5 w-5" aria-hidden="true" />
        </motion.button>
        <div className="hidden items-center gap-3 text-primary lg:flex">
          <span>
            {formattedDate} · {formattedTime} · {currentLocationLabel}
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 rounded px-2 py-1 text-xs uppercase tracking-[0.2em] text-muted hover:bg-neutral-100 dark:hover:bg-neutral-800"
            aria-label={`Switch to ${toggleLabel.toLowerCase()} mode`}
            aria-pressed={isDark}
          >
            {isDark ? (
              <SunIcon className="h-4 w-4 text-yellow-400" aria-hidden="true" />
            ) : (
              <MoonIcon className="h-4 w-4 text-blue-900" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 z-30 bg-black/40 lg:hidden"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              key="mobile-nav"
              ref={mobileNavRef}
              className="fixed top-12 left-0 right-0 z-40 border-b border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-[0_10px_30px_rgba(15,23,42,0.35)] lg:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <nav className="flex flex-col gap-3 px-5 py-4 text-primary">
                {renderNavLinks(
                  (isActive) => `text-base ${isActive ? "font-semibold text-primary" : "text-muted"}`,
                  () => setMenuOpen(false),
                )}
                <div className="mt-3 flex flex-col gap-2 border-t border-neutral-200 pt-3 text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  <span>
                    {formattedDate} · {formattedTime} · {currentLocationLabel}
                  </span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex w-min items-center gap-2 px-2 py-1 text-xs uppercase tracking-[0.2em] text-muted hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    aria-label={`Switch to ${toggleLabel.toLowerCase()} mode`}
                    aria-pressed={isDark}
                  >
                    {isDark ? (
                      <SunIcon className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                    ) : (
                      <MoonIcon className="h-4 w-4 text-blue-900" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
