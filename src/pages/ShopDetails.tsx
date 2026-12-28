
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Star, Play, Sparkles } from "lucide-react";

import { products, shops } from "../data/sampleData";
import ProductCard from "../components/ProductCard";
import ReelPopup from "../components/ReelPopup";

interface SelectedVideo {
  url: string;
  title: string;
}

interface SampleVideo {
  id: number;
  title: string;
  url: string;
  thumbnail: string;
}

// Original four Instagram Reels - unchanged URLs and titles
const instagramReels = [
  {
    id: 1,
    title: "Latest Collection",
    shopName: "Fashion Store",
    url: "https://www.instagram.com/reel/DbYMt8NBVkX/",
    thumbnail:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "New Arrivals",
    shopName: "Style Boutique",
    url: "https://www.instagram.com/reel/DbYMt8NBVkX/",
    thumbnail:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Trending Products",
    shopName: "Lifestyle Store",
    url: "https://www.instagram.com/reel/DbYMt8NBVkX/",
    thumbnail:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Shop Highlights",
    shopName: "Premium Collection",
    url: "https://www.instagram.com/reel/DbYMt8NBVkX/",
    thumbnail:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&auto=format&fit=crop",
  },
];

// Four YouTube sample videos with dummy thumbnails
const youtubeVideos: SampleVideo[] = [
  {
    id: 1,
    title: "New Collection Showcase",
    url: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
    thumbnail:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Product Highlights",
    url: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    thumbnail:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Product Review & Demo",
    url: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
    thumbnail:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Shop Special Collection",
    url: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop",
  },
];

export default function ShopDetails() {
  const { id } = useParams();

  const [selectedVideo, setSelectedVideo] =
    useState<SelectedVideo | null>(null);

  const shop = shops.find(
    (item) => item.id === Number(id)
  );

  if (!shop) {
    return <div className="empty-state">Shop not found.</div>;
  }

  const shopProducts = products.filter(
    (product) => product.shopId === shop.id
  );

  return (
    <>
      <style>{`

        /* =====================================
           SHOP DETAILS PAGE
        ===================================== */

        .shop-details-page {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px 60px;
          min-height: 100vh;
          background: #fff;
          color: var(--text);
          overflow-x: clip;
        }

        .shop-details-page * {
          box-sizing: border-box;
        }

        /* =====================================
           SHOP BANNER
        ===================================== */

        .shop-details-page .shop-detail-banner {
          width: 100%;
          height: 260px;
          overflow: hidden;
          border-radius: 16px;
          margin: 20px 0 22px;
        }

        .shop-details-page .shop-detail-banner img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        /* =====================================
           SHOP HEADER
        ===================================== */

        .shop-details-page .shop-detail-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 38px;
        }

        .shop-details-page .shop-detail-header > img {
          width: 95px;
          height: 95px;
          flex-shrink: 0;
          object-fit: cover;
          border-radius: 16px;
          border: 1px solid #e8eaed;
          background: white;
        }

        .shop-details-page .shop-detail-header h1 {
          margin: 0 0 7px;
          font-family: "Manrope", sans-serif;
          font-size: 25px;
          font-weight: 800;
          color: var(--text);
        }

        .shop-details-page .shop-detail-header p {
          margin: 0 0 12px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
        }

        .shop-details-page .shop-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 18px;
          color: var(--muted);
          font-size: 13px;
        }

        .shop-details-page .shop-meta span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .shop-details-page .shop-meta span:first-child {
          color: #d99a22;
        }

        /* =====================================
           SECTION HEADINGS
        ===================================== */

        .shop-details-page .shop-content-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 22px;
        }

        .shop-details-page .shop-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .shop-details-page .shop-content-heading h2 {
          color: var(--text);
          font-family: "Manrope", sans-serif;
          font-size: 29px;
          font-weight: 800;
          margin: 10px 0 7px;
          letter-spacing: -1px;
        }

        .shop-details-page .shop-content-heading p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
        }

        .shop-details-page .shop-video-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          white-space: nowrap;
        }

        .shop-details-page .shop-video-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(232, 168, 62, 0.15);
        }

        /* =====================================
           INSTAGRAM REELS
        ===================================== */

        .shop-details-page .shop-reels-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          width: 100%;
          min-width: 0;
          margin-bottom: 45px;
          overflow-y: hidden;
          overscroll-behavior-y: none;
        }

        .shop-details-page .shop-reel-card {
          position: relative;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          padding: 0;
          border: 2px solid transparent;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          background:
            linear-gradient(#fff, #fff) padding-box,
            linear-gradient(135deg, #f4c95d, #e85b62 55%, #8b5cf6) border-box;
          box-shadow: 0 8px 26px rgba(26, 38, 32, 0.08);
          background-size: 100% 100%, 250% 250%;
          background-position: center, 0% 50%;
          animation: shopReelBorderFlow 8s ease-in-out infinite;
          transition: transform 0.35s cubic-bezier(0.2, 0.75, 0.25, 1), box-shadow 0.35s ease;
          text-align: left;
        }

        .shop-details-page .shop-reel-card:nth-child(2) {
          animation-delay: -2s;
        }

        .shop-details-page .shop-reel-card:nth-child(3) {
          animation-delay: -4s;
        }

        .shop-details-page .shop-reel-card:nth-child(4) {
          animation-delay: -6s;
        }

        @keyframes shopReelBorderFlow {
          0%, 100% {
            background-position: center, 0% 50%;
          }
          50% {
            background-position: center, 100% 50%;
          }
        }

        .shop-details-page .shop-reel-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 22px 42px rgba(73, 35, 38, 0.18), 0 0 24px rgba(232, 91, 98, 0.12);
        }

        .shop-details-page .shop-reel-card:focus-visible {
          outline: 3px solid var(--primary);
          outline-offset: 3px;
        }

        .shop-details-page .shop-reel-video {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 16;
          overflow: hidden;
          overscroll-behavior: none;
          background: linear-gradient(145deg, #251d20, #111);
        }

        .shop-details-page .shop-reel-watch {
          position: absolute;
          z-index: 1;
          top: 12px;
          right: 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 11px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 999px;
          background: rgba(22, 20, 28, 0.72);
          box-shadow: 0 5px 18px rgba(0, 0, 0, 0.2);
          color: #fff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.6px;
          pointer-events: none;
          backdrop-filter: blur(10px);
          transition: transform 0.25s ease, background-color 0.25s ease;
        }

        .shop-details-page .shop-reel-watch svg {
          color: #ffd86f;
        }

        .shop-details-page .shop-reel-card:hover .shop-reel-watch,
        .shop-details-page .shop-reel-card:focus-visible .shop-reel-watch {
          transform: scale(1.06);
          background: rgba(22, 20, 28, 0.9);
        }

        .shop-details-page .shop-reel-embed {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
          overflow: hidden;
          pointer-events: none;
          background: #111;
        }

        .shop-details-page .shop-reel-info {
          min-height: 76px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 6px;
          background: linear-gradient(180deg, #fff, #fdfcfb);
        }

        .shop-details-page .shop-reel-info strong {
          overflow: hidden;
          color: var(--text);
          font-size: 14px;
          font-weight: 800;
          letter-spacing: -0.2px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .shop-details-page .shop-reel-info span {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted);
          font-size: 12px;
          font-weight: 600;
        }

        .shop-details-page .shop-reel-info span::before {
          width: 6px;
          height: 6px;
          flex: 0 0 6px;
          border-radius: 50%;
          background: var(--primary);
          content: "";
        }

        .shop-details-page .shop-reel-card:active {
          transform: translateY(-1px) scale(0.99);
        }

        @media (prefers-reduced-motion: reduce) {
          .shop-details-page .shop-reel-card {
            animation: none;
            transition: none;
          }
        }

        /* =====================================
           YOUTUBE VIDEOS
        ===================================== */

        .shop-details-page .shop-youtube-grid {
          display: flex;
          flex-wrap: nowrap;
          overflow-x: auto;
          overflow-y: hidden;
          gap: 20px;
          width: 100%;
          min-width: 0;
          margin: 0 0 50px;
          padding: 3px 2px 12px;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .shop-details-page .shop-youtube-grid::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        .shop-details-page .shop-youtube-card {
          flex: 0 0 280px;
          min-width: 0;
          padding: 0;
          border: 0;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
          cursor: pointer;
          text-align: left;
          scroll-snap-align: start;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.07);
          transition: transform 0.3s ease,
                      box-shadow 0.3s ease;
        }

        .shop-details-page .shop-youtube-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(159, 31, 46, 0.18);
        }

        .shop-details-page .shop-youtube-card:focus-visible {
          outline: 3px solid var(--primary);
          outline-offset: 3px;
        }

        .shop-details-page .shop-youtube-thumbnail {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #111;
        }

        .shop-details-page .shop-youtube-thumbnail img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .shop-details-page .shop-youtube-card:hover
        .shop-youtube-thumbnail img {
          transform: scale(1.05);
        }

        .shop-details-page .shop-youtube-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(0, 0, 0, 0.12);
          pointer-events: none;
        }

        .shop-details-page .shop-youtube-play {
          width: 50px;
          height: 50px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 50%;
          color: white;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(5px);
        }

        .shop-details-page .shop-youtube-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 13px 15px;
        }

        .shop-details-page .shop-youtube-info strong {
          color: var(--text);
          font-size: 14px;
          font-weight: 700;
        }

        .shop-details-page .shop-youtube-info span {
          color: var(--muted);
          font-size: 12px;
        }

        /* =====================================
           PRODUCTS
        ===================================== */

        .shop-details-page .shop-products-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin: 35px 0 22px;
        }

        .shop-details-page .shop-products-heading h2 {
          font-family: "Manrope", sans-serif;
          color: var(--text);
          font-size: 29px;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0;
        }

        .shop-details-page .shop-products-heading a {
          color: var(--primary);
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
        }

        .shop-details-page .product-grid {
          margin-top: 20px;
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 900px) {
          .shop-details-page .shop-reels-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 600px) {
          .shop-details-page {
            padding: 0 18px 45px;
          }

          .shop-details-page .shop-detail-banner {
            height: 180px;
            margin-top: 12px;
          }

          .shop-details-page .shop-detail-header {
            align-items: flex-start;
            gap: 13px;
            margin-bottom: 30px;
          }

          .shop-details-page .shop-detail-header > img {
            width: 72px;
            height: 72px;
          }

          .shop-details-page .shop-detail-header h1 {
            font-size: 20px;
          }

          .shop-details-page .shop-detail-header p {
            font-size: 13px;
          }

          .shop-details-page .shop-meta {
            gap: 10px;
          }

          .shop-details-page .shop-content-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 18px;
          }

          .shop-details-page .shop-content-heading h2 {
            font-size: 24px;
            letter-spacing: -0.6px;
          }

          /* INSTAGRAM HORIZONTAL SCROLL */

          .shop-details-page .shop-reels-grid {
            display: flex;
            flex-wrap: nowrap;
            overflow-x: auto;
            overflow-y: hidden;
            gap: 14px;
            padding: 3px 2px 12px;
            margin-bottom: 35px;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }

          .shop-details-page .shop-reels-grid::-webkit-scrollbar {
            display: none;
            width: 0;
            height: 0;
          }

          .shop-details-page .shop-reel-card {
            flex: 0 0 190px;
            width: 190px;
            scroll-snap-align: start;
            transform: none;
          }

          .shop-details-page .shop-reel-card:hover {
            transform: none;
          }

          /* YOUTUBE HORIZONTAL SCROLL */

          .shop-details-page .shop-youtube-grid {
            gap: 14px;
            margin-bottom: 35px;
          }

          .shop-details-page .shop-youtube-card {
            flex-basis: 260px;
          }

          .shop-details-page .shop-products-heading h2 {
            font-size: 24px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 380px) {
          .shop-details-page .shop-reel-card {
            flex-basis: 165px;
            width: 165px;
          }

          .shop-details-page .shop-youtube-card {
            flex-basis: 230px;
          }
        }

      `}</style>

      <section className="shop-details-page">

        {/* SHOP BANNER */}

        <div className="shop-detail-banner">
          <img src={shop.banner} alt={shop.name} />
        </div>

        {/* SHOP INFORMATION */}

        <div className="shop-detail-header">
          <img src={shop.logo} alt={shop.name} />

          <div>
            <h1>{shop.name}</h1>

            <p>{shop.description}</p>

            <div className="shop-meta">
              <span>
                <Star size={15} fill="currentColor" />
                {shop.rating}
              </span>

              <span>
                <MapPin size={15} />
                {shop.location}
              </span>

              <span>{shop.deliveryTime}</span>
            </div>
          </div>
        </div>

        {/* =====================================
            INSTAGRAM REELS
        ===================================== */}

        <div className="shop-content-heading">
          <div>
            <span className="shop-eyebrow">
              <Sparkles size={15} />
              SHOP THE LATEST
            </span>

            <h2>Trending Reels</h2>

            <p>
              Watch the latest collections and highlights from this shop.
            </p>
          </div>

          <span className="shop-video-label">
            <span className="shop-video-dot" />
            Instagram Reels
          </span>
        </div>

        <div className="shop-reels-grid">
          {instagramReels.map((reel) => (
            <div
              role="button"
              tabIndex={0}
              className="shop-reel-card"
              key={reel.id}
              onClick={() =>
                setSelectedVideo({
                  url: reel.url,
                  title: reel.title,
                })
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedVideo({
                    url: reel.url,
                    title: reel.title,
                  });
                }
              }}
              aria-label={`Watch ${reel.title}`}
            >
              <div className="shop-reel-video">
                <iframe
                  className="shop-reel-embed"
                  src={`${reel.url.replace(/\/$/, "")}/embed/captioned`}
                  title={`${reel.title} Instagram Reel`}
                  loading="lazy"
                  allow="autoplay; encrypted-media"
                  scrolling="no"
                />
                <span className="shop-reel-watch" aria-hidden="true">
                  <Play size={12} fill="currentColor" />
                  <span>OPEN REEL</span>
                </span>
              </div>

              <div className="shop-reel-info">
                <strong>{reel.title}</strong>
                <span>{shop.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* =====================================
            YOUTUBE VIDEOS
        ===================================== */}

        <div className="shop-content-heading">
          <div>
            <span className="shop-eyebrow">
              <Sparkles size={15} />
              WATCH & DISCOVER
            </span>

            <h2>YouTube Videos</h2>

            <p>
              Explore product videos, demonstrations and shop highlights.
            </p>
          </div>

          <span className="shop-video-label">
            <span className="shop-video-dot" />
            YouTube
          </span>
        </div>

        <div className="shop-youtube-grid">
          {youtubeVideos.map((video) => (
            <button
              type="button"
              className="shop-youtube-card"
              key={video.id}
              onClick={() =>
                setSelectedVideo({
                  url: video.url,
                  title: video.title,
                })
              }
              aria-label={`Watch ${video.title}`}
            >
              <div className="shop-youtube-thumbnail">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                />

                <div className="shop-youtube-overlay">
                  <div className="shop-youtube-play">
                    <Play size={23} fill="currentColor" />
                  </div>
                </div>
              </div>

              <div className="shop-youtube-info">
                <strong>{video.title}</strong>
                <span>{shop.name}</span>
              </div>
            </button>
          ))}
        </div>

        {/* =====================================
            SHOP PRODUCTS
        ===================================== */}

        <div className="shop-products-heading">
          <h2>Products from this shop</h2>

          <Link to="/products">
            All products
          </Link>
        </div>

        <div className="product-grid">
          {shopProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* =====================================
            VIDEO POPUP
        ===================================== */}

        {selectedVideo && (
          <ReelPopup
            url={selectedVideo.url}
            title={selectedVideo.title}
            onClose={() => setSelectedVideo(null)}
          />
        )}

      </section>
    </>
  );
}
