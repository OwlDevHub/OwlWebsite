import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightToBracket,
  faCircleInfo,
  faDownload,
  faFileLines,
  faHouse,
  faLayerGroup,
  faLink,
  faMagnifyingGlass,
  faMoon,
  faShieldHalved,
  faSun,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faTelegram } from "@fortawesome/free-brands-svg-icons";
import useTheme from "../../hooks/useTheme";
import { COMMAND_PALETTE_EVENT } from "../../utils/commandPalette";
import { scrollToSelector } from "../../utils/scrollTo";

const SCROLL_LOCK_EVENT = "owl:scroll-lock";
const SCROLL_UNLOCK_EVENT = "owl:scroll-unlock";

const isEditable = (el) =>
  el instanceof HTMLElement &&
  (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

const CommandPalette = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { themeName, toggleTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const restoreFocusRef = useRef(null);

  /* ---------- open / close lifecycle ---------- */
  useEffect(() => {
    if (!open) return undefined;

    restoreFocusRef.current = document.activeElement;
    setQuery("");
    setActiveIndex(0);

    document.documentElement.classList.add("cmdk-open");
    window.dispatchEvent(new Event(SCROLL_LOCK_EVENT));

    const rafId = requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("cmdk-open");
      window.dispatchEvent(new Event(SCROLL_UNLOCK_EVENT));
      if (restoreFocusRef.current instanceof HTMLElement) {
        restoreFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [open]);

  /* ---------- global shortcuts ---------- */
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "/" && !isEditable(e.target)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_EVENT, onOpenEvent);
    };
  }, []);

  /* ---------- commands ---------- */
  const goToSection = useCallback(
    (hash) => {
      const scroll = () => {
        const headerHeight =
          document.querySelector(".header, .mobile-header")?.offsetHeight ??
          56;
        scrollToSelector(hash, {
          offset: -headerHeight,
          immediate: Boolean(prefersReducedMotion),
        });
      };
      if (window.location.pathname === "/") {
        scroll();
      } else {
        navigate("/");
        // wait for the landing route to mount before scrolling
        requestAnimationFrame(() => requestAnimationFrame(scroll));
      }
    },
    [navigate, prefersReducedMotion],
  );

  const commands = useMemo(() => {
    const openExternal = (url) =>
      window.open(url, "_blank", "noopener,noreferrer");

    return [
      {
        id: "home",
        group: "Navigate",
        label: "Home",
        hint: "Landing page",
        icon: faHouse,
        keywords: "main start главная",
        action: () => navigate("/"),
      },
      {
        id: "features",
        group: "Navigate",
        label: "Features",
        hint: "What OWL can do",
        icon: faLayerGroup,
        keywords: "product фичи",
        action: () => goToSection("#features"),
      },
      {
        id: "pricing",
        group: "Navigate",
        label: "Pricing",
        hint: "Plans and prices",
        icon: faTag,
        keywords: "plans price tariffs тарифы цены",
        action: () => goToSection("#pricing"),
      },
      {
        id: "pricing-page",
        group: "Navigate",
        label: "Pricing plans",
        hint: "All plans & FAQ",
        icon: faTag,
        keywords: "compare billing yearly тарифы страница",
        action: () => navigate("/pricing"),
      },
      {
        id: "about",
        group: "Navigate",
        label: "About",
        hint: "About OWL",
        icon: faCircleInfo,
        keywords: "team research о проекте",
        action: () => goToSection("#about"),
      },
      {
        id: "join-beta",
        group: "Navigate",
        label: "Join Beta",
        hint: "Early access form",
        icon: faArrowRightToBracket,
        keywords: "download signup email бета",
        action: () => goToSection("#download_app"),
      },
      {
        id: "download-page",
        group: "Navigate",
        label: "Download page",
        hint: "Windows · Linux",
        icon: faDownload,
        keywords: "install скачать загрузка",
        action: () => navigate("/download"),
      },
      {
        id: "toggle-theme",
        group: "Actions",
        label:
          themeName === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme",
        hint: "Appearance",
        icon: themeName === "dark" ? faSun : faMoon,
        keywords: "dark light appearance тема",
        action: toggleTheme,
      },
      {
        id: "copy-link",
        group: "Actions",
        label: "Copy page link",
        hint: "To clipboard",
        icon: faLink,
        keywords: "url share ссылка",
        action: () => {
          navigator.clipboard?.writeText(window.location.href).catch(() => {});
        },
      },
      {
        id: "github",
        group: "Links",
        label: "GitHub",
        hint: "OwlDevHub",
        icon: faGithub,
        keywords: "code repo исходники",
        action: () => openExternal("https://github.com/OwlDevHub"),
      },
      {
        id: "telegram",
        group: "Links",
        label: "Community",
        hint: "Telegram",
        icon: faTelegram,
        keywords: "chat support сообщество",
        action: () => openExternal("https://t.me/W2N3098"),
      },
      {
        id: "terms",
        group: "Legal",
        label: "Terms of service",
        hint: "Legal",
        icon: faFileLines,
        keywords: "terms правила",
        action: () => navigate("/terms"),
      },
      {
        id: "privacy",
        group: "Legal",
        label: "Privacy policy",
        hint: "Legal",
        icon: faShieldHalved,
        keywords: "privacy data конфиденциальность",
        action: () => navigate("/privacy"),
      },
    ];
  }, [navigate, goToSection, themeName, toggleTheme]);

  /* ---------- filtering ---------- */
  const filtered = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return commands;
    return commands.filter((cmd) => {
      const haystack = [
        cmd.label,
        cmd.hint,
        cmd.group,
        cmd.keywords,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [commands, query]);

  const grouped = useMemo(() => {
    const groups = [];
    const byLabel = new Map();
    filtered.forEach((cmd, index) => {
      let group = byLabel.get(cmd.group);
      if (!group) {
        group = { label: cmd.group, items: [] };
        byLabel.set(cmd.group, group);
        groups.push(group);
      }
      group.items.push({ cmd, index });
    });
    return groups;
  }, [filtered]);

  const safeIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0));
  const activeCommand = filtered[safeIndex];

  useEffect(() => {
    if (!activeCommand) return;
    document
      .getElementById(`cmdk-item-${activeCommand.id}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeCommand]);

  const run = useCallback((cmd) => {
    if (!cmd) return;
    setOpen(false);
    cmd.action();
  }, []);

  const onInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i + 1) % filtered.length : 0,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(activeCommand);
    } else if (e.key === "Tab") {
      // The input is the only focusable control inside the dialog.
      e.preventDefault();
    }
  };

  const motionDuration = prefersReducedMotion ? 0 : 0.18;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            className="cmdk"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: motionDuration, ease: [0.16, 1, 0.3, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="cmdk-search">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="cmdk-search__icon"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                className="cmdk-input"
                type="text"
                placeholder="Search pages and actions…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-autocomplete="list"
                aria-activedescendant={
                  activeCommand ? `cmdk-item-${activeCommand.id}` : undefined
                }
              />
              <kbd className="cmdk-kbd">esc</kbd>
            </div>

            <div
              className="cmdk-list"
              id="cmdk-list"
              role="listbox"
              aria-label="Commands"
            >
              {filtered.length === 0 && (
                <div className="cmdk-empty">
                  No results for “{query.trim()}”
                </div>
              )}
              {grouped.map((group) => (
                <div key={group.label} className="cmdk-group">
                  <div className="cmdk-group-label" role="presentation">
                    {group.label}
                  </div>
                  {group.items.map(({ cmd, index }) => (
                    <div
                      key={cmd.id}
                      id={`cmdk-item-${cmd.id}`}
                      className="cmdk-item"
                      role="option"
                      aria-selected={index === safeIndex}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => run(cmd)}
                    >
                      <span className="cmdk-item__icon" aria-hidden="true">
                        <FontAwesomeIcon icon={cmd.icon} />
                      </span>
                      <span className="cmdk-item__label">{cmd.label}</span>
                      {cmd.hint && (
                        <span className="cmdk-item__hint">{cmd.hint}</span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="cmdk-footer" aria-hidden="true">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> navigate
              </span>
              <span>
                <kbd>↵</kbd> select
              </span>
              <span>
                <kbd>esc</kbd> close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
