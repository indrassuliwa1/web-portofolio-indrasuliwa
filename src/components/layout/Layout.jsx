import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children, activePage, setActivePage }) {
  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col justify-between">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="relative z-10 flex-1 pt-24 sm:pt-28">
        {children}
      </main>

      <Footer />
    </div>
  );
}
