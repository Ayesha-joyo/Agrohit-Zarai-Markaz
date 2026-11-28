import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Contact from "@/app/components/Contact";
import About from "@/app/components/About";
import Categories from "@/app/components/Categories";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Categories />
      <Contact/>

      
           

      {/* ================= FOOTER ================= */}
      <footer className="bg-green-950 px-4 pb-8 text-center text-green-200 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl border-t border-green-800 pt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">
            AGROHIT ZARAI MARKAZ
          </h3>

          <p className="mt-2 text-sm">
            Quality Agricultural Products
          </p>

          <p className="mt-6 text-xs text-green-300">
            © 2026 Agrohit Zarai Markaz. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}