import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";

const scrollPositions = new Map<string, number>();

function getPageTheme(pathname: string) {
  const route = pathname.split("/").filter(Boolean)[0];
  if (!route) return "home";
  if (route === "shop") return "shop-detail";
  if (route === "product") return "product-detail";
  if (route === "orders") return "orders";
  return route;
}

function RouteScrollRestoration() {
  const { pathname, search, hash } = useLocation();
  const locationKey = `${pathname}${search}${hash}`;

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, scrollPositions.get(locationKey) ?? 0);

    const saveScrollPosition = () => {
      scrollPositions.set(locationKey, window.scrollY);
    };

    window.addEventListener("scroll", saveScrollPosition, { passive: true });
    return () => {
      saveScrollPosition();
      window.removeEventListener("scroll", saveScrollPosition);
    };
  }, [locationKey]);

  return null;
}

export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <div className="site-shell" data-page-theme={getPageTheme(pathname)}>
      <div className="site-ambient" aria-hidden="true">
        <span className="site-ambient-orb site-ambient-orb-one" />
        <span className="site-ambient-orb site-ambient-orb-two" />
        <span className="site-ambient-orb site-ambient-orb-three" />
        <span className="site-ambient-ring" />
      </div>
      <div className="site-content">
        <Header />
        <RouteScrollRestoration />
        <main className="main-content">
          <Outlet />
        </main>
        <Footer />
        <BottomNav />
      </div>
    </div>
  );
}