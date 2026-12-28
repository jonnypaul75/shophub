
import { useEffect } from "react";
import { X } from "lucide-react";
// @ts-ignore CSS side-effect imports are handled by the app's bundler.
import "./ReelPopup.css";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

interface ReelPopupProps {
  url: string;
  title: string;
  onClose: () => void;
}

function getYouTubeEmbedUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, "");
    const videoId =
      hostname === "youtu.be"
        ? parsedUrl.pathname.slice(1)
        : hostname === "youtube.com"
          ? parsedUrl.pathname.startsWith("/shorts/")
            ? parsedUrl.pathname.split("/")[2]
            : parsedUrl.pathname === "/watch"
              ? parsedUrl.searchParams.get("v")
              : null
          : null;

    if (!videoId || !/^[\w-]{11}$/.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`;
  } catch {
    return null;
  }
}

export default function ReelPopup({
  url,
  title,
  onClose,
}: ReelPopupProps) {
  const isInstagram = url.includes("instagram.com");
  const youTubeEmbedUrl = getYouTubeEmbedUrl(url);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    if (!isInstagram) return;

    const processEmbeds = () => window.instgrm?.Embeds.process();
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]',
    );

    if (existingScript) {
      if (window.instgrm) {
        processEmbeds();
        return;
      }
      existingScript.addEventListener("load", processEmbeds);
      return () => existingScript.removeEventListener("load", processEmbeds);
    }

    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.addEventListener("load", processEmbeds);
    document.body.appendChild(script);

    return () => script.removeEventListener("load", processEmbeds);
  }, [isInstagram, url]);

  return (
    <div className="reel-overlay" onClick={onClose}>
      <div
        className="reel-popup"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="reel-close" onClick={onClose} aria-label="Close reel">
          <X size={25} />
        </button>

        <div
          className={`reel-player${isInstagram ? " reel-player-instagram" : ""}${youTubeEmbedUrl ? " reel-player-youtube" : ""}`}
        >
          {isInstagram ? (
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={url}
              data-instgrm-version="14"
            >
              <a href={url} target="_blank" rel="noreferrer">
                View this reel on Instagram
              </a>
            </blockquote>
          ) : youTubeEmbedUrl ? (
            <iframe
              src={youTubeEmbedUrl}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <video
              src={url}
              controls
              autoPlay
              playsInline
            />
          )}
        </div>

      </div>
    </div>
  );
}
