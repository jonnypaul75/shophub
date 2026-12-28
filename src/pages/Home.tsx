import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { shops } from "../data/sampleData";
import ShopCard from "../components/ShopCard";

export default function Home() {
  const heroVideos = [
    {
      title: "Paying at a local shop",
      src: "https://assets.mixkit.co/videos/15914/15914-720.mp4",
      poster: "https://assets.mixkit.co/videos/15914/15914-thumb-720-1.jpg",
    },
    {
      title: "Browsing an online shop",
      src: "https://assets.mixkit.co/videos/42136/42136-720.mp4",
      poster: "https://assets.mixkit.co/videos/42136/42136-thumb-720-0.jpg",
    },
    {
      title: "Shopping bags and local finds",
      src: "https://assets.mixkit.co/videos/6302/6302-720.mp4",
      poster: "https://assets.mixkit.co/videos/6302/6302-thumb-720-0.jpg",
    },
    {
      title: "Browsing clothes in a store",
      src: "https://assets.mixkit.co/videos/23327/23327-720.mp4",
      poster: "https://assets.mixkit.co/videos/23327/23327-thumb-720-2.jpg",
    },
    {
      title: "Exploring a clothing store",
      src: "https://assets.mixkit.co/videos/49381/49381-720.mp4",
      poster: "https://assets.mixkit.co/videos/49381/49381-thumb-720-3.jpg",
    },
  ];
  const [activeVideo, setActiveVideo] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveVideo((current) => (current + 1) % heroVideos.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [heroVideos.length]);

  useEffect(() => {
    const videos = document.querySelectorAll<HTMLVideoElement>(".hero-video");
    videos.forEach((video, index) => {
      if (index === activeVideo) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeVideo]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".home-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="hero home-video-hero">
        <div className="hero-image hero-video-carousel">
          {heroVideos.map((video, index) => (
            <video
              key={video.src}
              className={`hero-video ${activeVideo === index ? "active" : ""}`}
              src={video.src}
              poster={video.poster}
              muted
              loop
              playsInline
              autoPlay={activeVideo === index}
              preload={index === 0 ? "metadata" : "none"}
              aria-label={video.title}
            />
          ))}
          <div className="hero-video-shade" />
          <button
            type="button"
            className="hero-carousel-button previous"
            onClick={() => setActiveVideo((activeVideo - 1 + heroVideos.length) % heroVideos.length)}
            aria-label="Previous video"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="hero-carousel-button next"
            onClick={() => setActiveVideo((activeVideo + 1) % heroVideos.length)}
            aria-label="Next video"
          >
            <ChevronRight size={18} />
          </button>
          <div className="hero-video-dots" aria-label="Choose showcase video">
            {heroVideos.map((video, index) => (
              <button
                type="button"
                key={video.src}
                className={activeVideo === index ? "active" : ""}
                onClick={() => setActiveVideo(index)}
                aria-label={`Show: ${video.title}`}
                aria-current={activeVideo === index ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-reveal">
        <div className="section-heading home-reveal">
          <div><span className="eyebrow">Discover independent stores</span><h2>Explore shops</h2></div>
          <Link to="/shops">Explore all <ArrowRight size={16} /></Link>
        </div>
        <div className="shop-grid">
          {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      </section>
    </>
  );
}