
import { useMemo, useState } from "react";
import {
  Search,
  Store,
  Sparkles,
  ArrowRight,
  Instagram,
  Play,
} from "lucide-react";

import { shops } from "../data/sampleData";
import ShopCard from "../components/ShopCard";
import ReelPopup from "../components/ReelPopup";

const categories = [
  "All Shops",
  "Fashion",
  "Electronics",
  "Home & Living",
  "Beauty",
  "Lifestyle",
];

const reels = [
  {
    id: 1,
    title: "Latest Collection",
    shopName: "Fashion Store",
    url: "https://www.instagram.com/reel/DbYMt8NBVkX/",
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    id: 2,
    title: "New Arrivals",
    shopName: "Style Boutique",
    url: "https://www.instagram.com/reel/DbalWzUvF-J/",
    thumbnail: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
  },
  {
    id: 3,
    title: "Trending Products",
    shopName: "Lifestyle Store",
    url: "https://www.instagram.com/reel/DbYMt8NBVkX/",
    thumbnail: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
  },
  {
    id: 4,
    title: "Shop Highlights",
    shopName: "Premium Collection",
    url: "https://www.instagram.com/reel/DbalWzUvF-J/",
    thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
  },
];

interface SelectedReel {
  url: string;
  title: string;
}

export default function Shops() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Shops");
  const [selectedReel, setSelectedReel] =
    useState<SelectedReel | null>(null);

  const filteredShops = useMemo(() => {
    return shops.filter((shop) => {
      const matchesSearch = shop.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All Shops" ||
        (shop as any).category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <>
      <style>{`

        /* =====================================
           SHOPHUB PAGE
        ===================================== */

        .shops-page {
          width: 100%;
          max-width: 100%;
          min-height: 100vh;
          background: #fff;
          overflow-x: clip;
          color: var(--text);
        }

        .shops-page * {
          box-sizing: border-box;
        }

        .shops-page .shops-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* =====================================
           HERO SECTION
        ===================================== */

        .shops-page .shops-hero {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 65px 24px 75px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 55px;
        }

        .shops-page .shops-hero-content {
          max-width: 650px;
          min-width: 0;
        }

        .shops-page .shops-hero h1 {
          font-family: "Manrope", sans-serif;
          font-size: clamp(42px, 5vw, 65px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -2.5px;
          color: var(--text);
          margin: 22px 0;
        }

        .shops-page .shops-hero h1 span {
          color: var(--primary);
        }

        .shops-page .shops-hero-content > p {
          max-width: 540px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.8;
          margin: 0 0 28px;
        }

        /* SEARCH */

        .shops-page .shops-search {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          max-width: 540px;
          padding: 7px 8px 7px 18px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: white;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.05);
        }

        .shops-page .shops-search > svg {
          flex-shrink: 0;
          color: var(--muted);
        }

        .shops-page .shops-search input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
          color: var(--text);
          box-shadow: none;
        }

        .shops-page .shops-search input:focus {
          outline: none;
          box-shadow: none;
        }

        .shops-page .shops-search button {
          flex-shrink: 0;
          border: none;
          border-radius: 8px;
          padding: 12px 20px;
          background: var(--primary);
          color: white;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .shops-page .shops-search button:hover {
          background: var(--primary-dark);
        }

        /* HERO STATISTICS */

        .shops-page .shops-hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 35px;
          margin-top: 35px;
        }

        .shops-page .shops-hero-stats > div {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .shops-page .shops-hero-stats strong {
          color: var(--text);
          font-size: 19px;
          font-weight: 800;
        }

        .shops-page .shops-hero-stats span {
          color: var(--muted);
          font-size: 12px;
        }

        /* HERO VISUAL */

        .shops-page .shops-hero-visual {
          position: relative;
          min-width: 0;
          min-height: 430px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .shops-page .shops-visual-main {
          position: relative;
          width: 100%;
          max-width: 440px;
          height: 390px;
          border-radius: 30px;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #e6f2ec, #f8f1df);
        }

        .shops-page .visual-circle {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(23, 107, 82, 0.15);
        }

        .shops-page .visual-circle-one {
          width: 330px;
          height: 330px;
        }

        .shops-page .visual-circle-two {
          width: 250px;
          height: 250px;
        }

        .shops-page .visual-bag {
          position: relative;
          z-index: 2;
          width: 155px;
          height: 175px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 35px;
          background: var(--primary);
          color: white;
          font-size: 27px;
          font-weight: 800;
          letter-spacing: 2px;
          border-radius: 12px 12px 25px 25px;
          box-shadow: 0 20px 35px rgba(159, 31, 46, 0.25);
        }

        .shops-page .visual-bag::before {
          content: "";
          position: absolute;
          width: 65px;
          height: 48px;
          top: -35px;
          border: 7px solid var(--primary);
          border-bottom: none;
          border-radius: 40px 40px 0 0;
        }

        .shops-page .visual-caption {
          position: absolute;
          bottom: 25px;
          left: 28px;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .shops-page .visual-caption span {
          color: var(--primary);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .shops-page .visual-caption strong {
          color: var(--text);
          font-family: "Manrope", sans-serif;
          font-size: 21px;
          line-height: 1.3;
        }

        .shops-page .floating-label {
          position: absolute;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 13px 17px;
          border-radius: 12px;
          background: white;
          color: var(--primary);
          font-size: 13px;
          font-weight: 700;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .shops-page .floating-top {
          top: 45px;
          right: 0;
        }

        .shops-page .floating-bottom {
          bottom: 55px;
          left: 0;
        }

        /* =====================================
           REELS SECTION
        ===================================== */

        .shops-page .shops-reels-section {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto 64px;
          padding: 0 24px;
          min-width: 0;
        }

        .shops-page .shops-reels-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 24px;
        }

        .shops-page .shops-reels-heading h2 {
          color: var(--text);
          font-family: "Manrope", sans-serif;
          font-size: clamp(25px, 3vw, 32px);
          font-weight: 800;
          margin: 10px 0 6px;
          letter-spacing: -1px;
        }

        .shops-page .shops-reels-heading p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
        }

        .shops-page .reels-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--primary);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          border: 1px solid rgba(197, 45, 58, 0.12);
          border-radius: 999px;
          padding: 9px 13px;
          background: linear-gradient(135deg, #fff7f8, #fffaf2);
          white-space: nowrap;
        }

        .shops-page .reels-live-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(232, 168, 62, 0.15);
        }

        .shops-page .reels-swipe-hint {
          display: none;
        }

        /* REEL GRID */

        .shops-page .shops-reels-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(14px, 2vw, 22px);
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          min-width: 0;
        }

        /* REEL CARD */

        .shops-page .shop-reel-card {
          position: relative;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          aspect-ratio: auto;
          padding: 0;
          border: 1px solid rgba(32, 36, 45, 0.07);
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          background: #fff;
          box-shadow: 0 8px 24px rgba(41, 28, 31, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          text-align: left;
        }

        .shops-page .shop-reel-card:hover {
          transform: translateY(-6px);
          border-color: rgba(197, 45, 58, 0.2);
          box-shadow: 0 18px 38px rgba(159, 31, 46, 0.16);
        }

        .shops-page .shop-reel-card:focus-visible {
          outline: 3px solid var(--primary);
          outline-offset: 3px;
        }

        /* REEL VIDEO */

        .shops-page .shop-reel-video {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 16;
          overflow: hidden;
          flex: 0 0 auto;
          background: #f8e7e9;
          isolation: isolate;
        }

        .shops-page .shop-reel-video::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(20, 18, 20, 0.2), transparent 28%, transparent 62%, rgba(20, 18, 20, 0.34));
          pointer-events: none;
        }

        .shops-page .shop-reel-cover {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(.2,.65,.3,1);
        }

        .shops-page .shop-reel-card:hover .shop-reel-cover {
          transform: scale(1.05);
        }

        .shops-page .shop-reel-platform {
          position: absolute;
          z-index: 1;
          top: 13px;
          left: 13px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border: 1px solid rgba(255,255,255,.42);
          border-radius: 999px;
          background: rgba(24, 22, 24, .36);
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .4px;
          backdrop-filter: blur(8px);
        }

        .shops-page .shop-reel-play {
          position: absolute;
          z-index: 1;
          top: 50%;
          left: 50%;
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          padding-left: 3px;
          border: 1px solid rgba(255,255,255,.68);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          background: rgba(255,255,255,.88);
          color: var(--primary);
          box-shadow: 0 8px 24px rgba(0,0,0,.18);
          transition: transform .25s ease, background .25s ease, color .25s ease;
          backdrop-filter: blur(8px);
        }

        .shops-page .shop-reel-card:hover .shop-reel-play {
          transform: translate(-50%, -50%) scale(1.08);
          background: var(--primary);
          color: #fff;
        }

        /* REEL INFORMATION */

        .shops-page .shop-reel-info {
          min-height: 72px;
          padding: 12px 14px 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          background: #fff;
        }

        .shops-page .shop-reel-info > div {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .shops-page .shop-reel-info strong {
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 14px;
          font-weight: 700;
          color: var(--text);
        }

        .shops-page .shop-reel-info span {
          font-size: 12px;
          color: var(--muted);
        }

        .shops-page .shop-reel-open {
          width: 34px;
          height: 34px;
          flex: 0 0 auto;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #fff1f2;
          color: var(--primary);
          transition: transform .25s ease, background .25s ease, color .25s ease;
        }

        .shops-page .shop-reel-card:hover .shop-reel-open {
          transform: translateX(2px);
          background: var(--primary);
          color: #fff;
        }

        /* =====================================
           SHOP DISCOVERY
        ===================================== */

        .shops-page .shops-discovery {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px 65px;
          min-width: 0;
        }

        .shops-page .shops-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 25px;
        }

        .shops-page .shops-section-heading h2 {
          font-family: "Manrope", sans-serif;
          color: var(--text);
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 10px 0 7px;
        }

        .shops-page .shops-section-heading p {
          color: var(--muted);
          font-size: 14px;
          margin: 0;
        }

        .shops-page .shops-result-count {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }

        /* CATEGORY FILTERS */

        .shops-page .shops-filter-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 28px;
        }

        .shops-page .shops-categories {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .shops-page .shops-categories button {
          border: 1px solid var(--border);
          border-radius: 30px;
          padding: 10px 18px;
          background: white;
          color: var(--text);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .shops-page .shops-categories button:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .shops-page .shops-categories button.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .shops-page .shops-filter-button {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 30px;
          padding: 10px 18px;
          background: #fff;
          color: var(--muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .shops-page .shops-filter-button:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        /* EMPTY STATE */

        .shops-page .shops-empty {
          padding: 60px 20px;
          text-align: center;
          border: 1px dashed var(--border);
          border-radius: 16px;
          background: var(--surface);
        }

        .shops-page .shops-empty > svg {
          color: var(--primary);
        }

        .shops-page .shops-empty h3 {
          margin: 15px 0 8px;
          font-size: 20px;
          color: var(--text);
        }

        .shops-page .shops-empty p {
          color: var(--muted);
          font-size: 14px;
        }

        .shops-page .shops-empty button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          background: var(--primary);
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        /* =====================================
           TABLET RESPONSIVE
        ===================================== */

        @media (max-width: 900px) {
          .shops-page .shops-hero {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .shops-page .shops-hero-visual {
            min-height: 380px;
          }

          .shops-page .shops-visual-main {
            max-width: 500px;
          }

          .shops-page .shops-reels-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }
        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 600px) {
          .shops-page .shops-hero {
            padding: 40px 18px 45px;
            gap: 25px;
          }

          .shops-page .shops-hero h1 {
            font-size: 39px;
            letter-spacing: -1.5px;
          }

          .shops-page .shops-hero-content > p {
            font-size: 14px;
          }

          .shops-page .shops-search {
            padding-left: 12px;
          }

          .shops-page .shops-search button {
            padding: 11px 13px;
          }

          .shops-page .shops-hero-stats {
            gap: 20px;
          }

          .shops-page .shops-hero-stats strong {
            font-size: 16px;
          }

          .shops-page .shops-hero-visual {
            min-height: 330px;
          }

          .shops-page .shops-visual-main {
            height: 310px;
          }

          .shops-page .floating-top {
            right: 0;
            top: 15px;
          }

          .shops-page .floating-bottom {
            left: 0;
            bottom: 25px;
          }

          /* REELS MOBILE CAROUSEL */

          .shops-page .shops-reels-section {
            padding: 0 18px;
            margin-bottom: 45px;
          }

          .shops-page .shops-reels-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 18px;
          }

          .shops-page .shops-reels-heading h2 {
            font-size: 24px;
            letter-spacing: -0.6px;
          }

          .shops-page .shops-reels-grid {
            display: flex;
            flex-wrap: nowrap;
            overflow-x: auto;
            overflow-y: hidden;
            gap: 12px;
            padding: 4px 4px 16px;
            scroll-snap-type: x mandatory;
            scroll-padding-inline: 16px;
            overscroll-behavior-x: contain;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }

          .shops-page .shops-reels-grid::-webkit-scrollbar {
            display: none;
            width: 0;
            height: 0;
          }

          .shops-page .shop-reel-card {
            flex: 0 0 clamp(170px, 50vw, 210px);
            width: clamp(170px, 50vw, 210px);
            scroll-snap-align: start;
            scroll-snap-stop: always;
            transform: none;
          }

          .shops-page .shop-reel-card:hover {
            transform: none;
          }

          .shops-page .shop-reel-card:active {
            transform: scale(.985);
          }

          .shops-page .reels-label {
            padding: 8px 11px;
            font-size: 10px;
          }

          .shops-page .reels-swipe-hint {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            margin-top: -5px;
            color: var(--muted);
            font-size: 11px;
            font-weight: 600;
          }

          /* SHOP DISCOVERY */

          .shops-page .shops-discovery {
            padding: 0 18px 45px;
          }

          .shops-page .shops-section-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
          }

          .shops-page .shops-section-heading h2 {
            font-size: 25px;
          }

          .shops-page .shops-filter-row {
            align-items: flex-start;
            flex-direction: column;
          }

          .shops-page .shops-categories {
            flex-wrap: nowrap;
            width: 100%;
            overflow-x: auto;
            padding-bottom: 8px;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }

          .shops-page .shops-categories::-webkit-scrollbar {
            display: none;
            width: 0;
            height: 0;
          }

          .shops-page .shops-categories button {
            flex-shrink: 0;
          }

          .shops-page .shops-filter-button {
            align-self: flex-end;
          }

          .shops-page .shop-grid {
            grid-template-columns: repeat(1, minmax(0, 1fr));
          }
        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {
          .shops-page .shops-hero h1 {
            font-size: 34px;
          }

          .shops-page .shop-reel-card {
            flex-basis: 165px;
            width: 165px;
          }

          .shops-page .shops-hero-stats {
            gap: 14px;
          }
        }

      `}</style>

      <section className="shops-page">

        {/* HERO SECTION */}

        <div className="shops-hero">
          <div className="shops-hero-content">

            <span className="shops-eyebrow">
              <Sparkles size={15} />
              THE SHOPHUB COLLECTION
            </span>

            <h1>
              Discover shops.
              <br />
              <span>Find your favourites.</span>
            </h1>

            <p>
              Explore carefully selected independent businesses,
              discover quality products and shop directly from
              the brands you love.
            </p>

            <div className="shops-search">
              <Search size={21} />

              <input
                type="text"
                placeholder="Search shops, brands and stores..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setSearch(search.trim())}
              >
                Search
              </button>
            </div>

            <div className="shops-hero-stats">
              <div>
                <strong>{shops.length}+</strong>
                <span>Curated shops</span>
              </div>

              <div>
                <strong>Quality</strong>
                <span>Selected products</span>
              </div>

              <div>
                <strong>Direct</strong>
                <span>Shop-to-customer</span>
              </div>
            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="shops-hero-visual">
            <div className="shops-visual-main">

              <div className="visual-circle visual-circle-one" />
              <div className="visual-circle visual-circle-two" />

              <div className="visual-bag">
                SHOP
              </div>

              <div className="visual-caption">
                <span>GOOD FINDS</span>
                <strong>
                  Great brands.
                  <br />
                  One destination.
                </strong>
              </div>

            </div>

            <div className="floating-label floating-top">
              <Sparkles size={16} />
              Curated for you
            </div>

            <div className="floating-label floating-bottom">
              <Store size={16} />
              Independent stores
            </div>
          </div>
        </div>

        {/* TRENDING REELS */}

        <div className="shops-reels-section">

          <div className="shops-reels-heading">
            <div>
              <span className="shops-eyebrow">
                <Sparkles size={15} />
                SHOP THE LATEST
              </span>

              <h2>Trending Reels</h2>

              <p>
                Watch what's new from your favourite shops.
              </p>
            </div>

            <span className="reels-label">
              <span className="reels-live-dot" />
              Instagram Reels
            </span>
            <span className="reels-swipe-hint">
              Swipe to explore <ArrowRight size={14} />
            </span>
          </div>

          <div className="shops-reels-grid">
            {reels.map((reel) => (
              <button
                type="button"
                className="shop-reel-card"
                key={reel.id}
                onClick={() =>
                  setSelectedReel({
                    url: reel.url,
                    title: reel.title,
                  })
                }
                aria-label={`Watch ${reel.title} from ${reel.shopName}`}
              >
                <div className="shop-reel-video">
                  <img
                    className="shop-reel-cover"
                    src={reel.thumbnail}
                    alt=""
                    loading="lazy"
                  />
                  <span className="shop-reel-platform"><Instagram size={13} /> Reel</span>
                  <span className="shop-reel-play" aria-hidden="true">
                    <Play size={20} fill="currentColor" />
                  </span>
                </div>

                <div className="shop-reel-info">
                  <div>
                    <strong>{reel.title}</strong>
                    <span>{reel.shopName}</span>
                  </div>
                  <span className="shop-reel-open" aria-hidden="true"><ArrowRight size={16} /></span>
                </div>
              </button>
            ))}
          </div>

        </div>

        {/* SHOP DISCOVERY */}

        <div className="shops-discovery">

          <div className="shops-section-heading">
            <div>
              <span className="shops-eyebrow">
                EXPLORE THE MARKETPLACE
              </span>

              <h2>Find your kind of shop</h2>

              <p>
                Discover something special from our selected stores.
              </p>
            </div>

            <div className="shops-result-count">
              <Store size={17} />
              {filteredShops.length} shops
            </div>
          </div>

          {/* CATEGORY FILTERS */}

          <div className="shops-filter-row">
            <div className="shops-categories">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={
                    activeCategory === category ? "active" : ""
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="shops-filter-button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Shops");
              }}
            >
              Reset
            </button>
          </div>

          {/* SHOP CARDS */}

          {filteredShops.length > 0 ? (
            <div className="shop-grid">
              {filteredShops.map((shop) => (
                <ShopCard
                  key={shop.id}
                  shop={shop}
                />
              ))}
            </div>
          ) : (
            <div className="shops-empty">
              <Store size={35} />

              <h3>No shops found</h3>

              <p>
                Try another search or explore all our shops.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Shops");
                }}
              >
                Explore all shops
                <ArrowRight size={16} />
              </button>
            </div>
          )}

        </div>

        {/* REEL POPUP */}

        {selectedReel && (
          <ReelPopup
            url={selectedReel.url}
            title={selectedReel.title}
            onClose={() => setSelectedReel(null)}
          />
        )}

      </section>
    </>
  );
}
