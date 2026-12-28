
import { useMemo, useState } from "react";
import {
  Search,
  Store,
  ArrowRight,
} from "lucide-react";

import { shops } from "../data/sampleData";
import ShopCard from "../components/ShopCard";

const categories = [
  "All Shops",
  "Fashion",
  "Electronics",
  "Home & Living",
  "Beauty",
  "Lifestyle",
];

export default function Shops() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Shops");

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

        .shops-page .shops-search {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          max-width: 540px;
          margin-bottom: 20px;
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

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 600px) {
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

      `}</style>

      <section className="shops-page">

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

      </section>
    </>
  );
}
