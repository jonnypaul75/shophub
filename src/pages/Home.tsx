import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Play, ShoppingBag, ShieldCheck, Store, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { categories, products, shops } from "../data/sampleData";
import ProductCard from "../components/ProductCard";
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
      <section className="hero">
        <span className="hero-float-shape hero-float-one" aria-hidden="true" />
        <span className="hero-float-shape hero-float-two" aria-hidden="true" />
        <span className="hero-float-shape hero-float-three" aria-hidden="true" />
        <span className="hero-float-shape hero-float-four" aria-hidden="true" />
        <span className="hero-float-shape hero-float-five" aria-hidden="true" />
        <span className="hero-float-shape hero-float-six" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow"><span className="hero-eyebrow-dot" />A better way to shop local</span>
          <h1>Discover the best.<br /><span>Shop with confidence.</span></h1>
          <p>Explore handpicked products from quality-focused independent shops.</p>
          <div className="hero-actions">
            <Link to="/shops" className="primary-button hero-explore-button">
              <span>Explore shops</span>
              <span className="hero-button-icon"><ArrowRight size={18} /></span>
            </Link>
            <Link to="/products" className="hero-secondary-link hero-browse-button">
              <span>Browse products</span>
              <span className="hero-button-icon"><ArrowRight size={18} /></span>
            </Link>
          </div>
          <div className="hero-proof">
            <div className="hero-proof-avatars" aria-hidden="true">
              <span>SH</span>
              <span>LK</span>
              <span>RN</span>
            </div>
            <div><strong>2K+ happy shoppers</strong><span>Trusted local shopping</span></div>
          </div>
        </div>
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
          <div className="hero-play-label"><Play size={12} fill="currentColor" /> 0{activeVideo + 1} / 05</div>
          <div className="hero-rating"><strong>4.9</strong><span><b>★★★★★</b> Top rated</span></div>
          <div className="hero-image-badge">
            <div className="hero-badge-icon"><ShoppingBag size={18} /></div>
            <div><span>Local finds</span><strong>Curated daily</strong></div>
          </div>
        </div>
      </section>

      <section className="benefits home-reveal">
        <div><ShieldCheck /><strong>Curated quality</strong><span>Selected products and trusted shops</span></div>
        <div><Store /><strong>Independent brands</strong><span>Discover unique local businesses</span></div>
        <div><Truck /><strong>Shop-managed delivery</strong><span>Delivered in the shop's own packaging</span></div>
      </section>

      <section className="section home-reveal">
        <div className="section-heading home-reveal">
          <div><span className="eyebrow">Browse by interest</span><h2>Explore categories</h2></div>
          <Link to="/categories">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link to={`/products?category=${encodeURIComponent(category.name)}`} key={category.id} className="category-card">
              <img src={category.image} alt={category.name} />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-muted home-reveal">
        <div className="section-heading home-reveal">
          <div><span className="eyebrow">Chosen for quality</span><h2>Featured shops</h2></div>
          <Link to="/shops">Explore all <ArrowRight size={16} /></Link>
        </div>
        <div className="shop-grid">
          {shops.filter((shop) => shop.featured).map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      </section>

      <section className="section home-reveal">
        <div className="section-heading home-reveal">
          <div><span className="eyebrow">Popular right now</span><h2>Featured products</h2></div>
          <Link to="/products">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {products.filter((product) => product.featured).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}