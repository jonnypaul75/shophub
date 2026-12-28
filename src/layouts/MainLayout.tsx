import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";

const scrollPositions = new Map<string, number>();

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
  return (
    <>
      <Header />
      <RouteScrollRestoration />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}