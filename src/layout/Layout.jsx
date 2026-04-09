import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <Header />
      <Nav />

      <main className="flex-grow p-6 flex justify-center items-start">
        <div className="bg-white text-black rounded-xl shadow-xl p-6 w-full max-w-2xl">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}