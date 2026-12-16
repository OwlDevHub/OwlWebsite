import { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCaretLeft,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import {
  faApple,
  faAndroid,
  faLinux,
  faMicrosoft,
} from "@fortawesome/free-brands-svg-icons";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getRandomBackground } from "../../utils/randomBackground";
import {
  getCachedVersion,
  getNewAppVersion,
  setCachedVersion,
} from "../../api/github_release";

const DOWNLOAD_BASE =
  "https://github.com/OwlDevHub/OWL_APP/releases/latest/download/";
const RELEASES_PAGE = "https://github.com/OwlDevHub/OWL_APP/releases";

const PLATFORMS = [
  {
    id: "windows",
    label: "WINDOWS",
    file: "owl.exe",
    icon: faMicrosoft,
    available: true,
  },
  {
    id: "mac",
    label: "MAC",
    file: "owl.dmg",
    icon: faApple,
    available: false,
  },
  {
    id: "linux",
    label: "LINUX",
    file: "owl.AppImage",
    icon: faLinux,
    available: true,
  },
  {
    id: "android",
    label: "ANDROID",
    file: "owl.apk",
    icon: faAndroid,
    available: false,
  },
];

const detectPlatform = () => {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X|iPhone|iPad/i.test(ua)) return "mac";
  if (/Linux/i.test(ua)) return "linux";
  return null;
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const DownloadPage = () => {
  const navigate = useNavigate();
  const [bgImage] = useState(() => getRandomBackground());
  const platform = useMemo(detectPlatform, []);
  const [version, setVersion] = useState(() => getCachedVersion());
  const [downloading, setDownloading] = useState(null);

  useEffect(() => {
    if (version) return undefined;
    let alive = true;
    getNewAppVersion()
      .then((tag) => {
        if (!alive || !tag) return;
        setVersion(tag);
        setCachedVersion(tag);
      })
      .catch(() => {
        // GitHub API can be rate-limited or offline - the page still works.
      });
    return () => {
      alive = false;
    };
  }, [version]);

  const handleDownload = (target) => {
    if (!target.available || downloading) return;
    setDownloading(target.id);
    window.location.href = `${DOWNLOAD_BASE}${target.file}`;
    window.setTimeout(() => setDownloading(null), 1500);
  };

  const platformLabel = PLATFORMS.find((p) => p.id === platform)?.label;
  const cleanVersion = version?.replace(/^v/i, "");

  return (
    <div className="hero hero--download" id="main-content">
      <div
        className="hero--download__bg"
        style={{ backgroundImage: `url(${bgImage})` }}
        aria-hidden="true"
      />
      <div className="hero--download__overlay" aria-hidden="true" />

      <div className="hero-text">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 variants={itemVariants}>
            <span className="download-span">DOWNLOAD</span> OWL
          </motion.h1>

          <motion.p className="download-hero__meta" variants={itemVariants}>
            {cleanVersion ? `Latest release v${cleanVersion}` : "Closed beta"}
            {platformLabel && <> · detected {platformLabel}</>}
          </motion.p>

          <motion.div className="hero-download" variants={itemVariants}>
            {PLATFORMS.map((target) => (
              <button
                key={target.id}
                type="button"
                className={`btn ${target.available ? "btn--primary" : "btn--secondary"}${
                  target.id === platform ? " btn--recommended" : ""
                }`}
                onClick={() => handleDownload(target)}
                disabled={!target.available || downloading === target.id}
                aria-label={
                  target.available
                    ? `Download OWL for ${target.label}`
                    : `OWL for ${target.label} is not available yet`
                }
              >
                {downloading === target.id ? (
                  <FontAwesomeIcon icon={faSpinner} spin />
                ) : (
                  <FontAwesomeIcon icon={target.icon} />
                )}{" "}
                {target.label}
              </button>
            ))}
          </motion.div>

          <motion.a
            className="download-hero__all"
            href={RELEASES_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
          >
            All releases <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </motion.a>
        </motion.div>
      </div>

      <button
        className="back_btn"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        <FontAwesomeIcon icon={faCaretLeft} />
      </button>
    </div>
  );
};

export default DownloadPage;
