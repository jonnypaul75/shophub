
import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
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

export default function ReelPopup({
  url,
  title,
  onClose,
}: ReelPopupProps) {
  const isInstagram = url.includes("instagram.com");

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
        onClick={(e) => e.stopPropagation()}
      >
        <button className="reel-close" onClick={onClose} aria-label="Close reel">
          <X size={25} />
        </button>

        <div className={`reel-player ${isInstagram ? "reel-player-instagram" : ""}`}>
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
          ) : (
            <video
              src={url}
              controls
              autoPlay
              playsInline
            />
          )}
        </div>

        <div className="reel-details">
          <strong>{title}</strong>
          <a href={url} target="_blank" rel="noreferrer">
            View original <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
