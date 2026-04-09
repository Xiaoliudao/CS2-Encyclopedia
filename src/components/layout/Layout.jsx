import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 lg:px-6 lg:py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
