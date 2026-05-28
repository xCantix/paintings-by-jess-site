import React, { useMemo, useState } from "react";
import { Menu, X, ShoppingBag, Mail, Palette, Heart, ArrowLeft } from "lucide-react";

const nav = [
  { label: "Home", page: "home" },
  { label: "Shop", page: "shop" },
  { label: "Custom Requests", page: "custom" },
  { label: "Past Pet Portraits", page: "portraits" },
  { label: "Originals", page: "originals" },
  { label: "Legal", page: "legal" },
];

const heroImages = [
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1624644988353-MGC7DDN1RWQLML9AMHVI/pic5.jpg",
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/bd981502-b503-4897-bc6f-5134627c13d2/198717335_1223715928067358_6678703559580021147_n.jpg",
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/6a76a262-4aa5-430a-b40d-c30a0ff8734e/188439962_4088495487873112_4737551459746200568_n.jpg",
];

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div className="min-h-screen bg-[#fff9f3] text-stone-900">
      <header className="sticky top-0 z-50 bg-[#fff9f3]/90 backdrop-blur border-b border-rose-100 px-5 md:px-12 py-4 flex items-center justify-between">
        <button onClick={() => setCurrentPage("home")} className="text-left font-serif leading-none text-3xl md:text-4xl font-bold tracking-tight">
          <span className="block">Painting&apos;s</span>
          <span className="block text-rose-500 text-2xl md:text-3xl">by Jess</span>
        </button>

        <nav className="hidden lg:flex items-center gap-5 text-sm text-stone-700">
          {nav.map((item) => (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`transition ${currentPage === item.page ? "text-rose-500 font-bold" : "hover:text-rose-500"}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="px-5 md:px-12 py-14">
        {currentPage === "home" && (
          <section className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-rose-500 font-bold">Acrylic artwork • Las Vegas, NV</p>
              <h1 className="mt-4 text-5xl md:text-7xl font-serif leading-[0.92]">
                Pet portraits that capture the joy your companions bring every day.
              </h1>
              <p className="mt-7 text-lg leading-8 text-stone-600">
                Jess is an artist working out of her home in Las Vegas, Nevada.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img src={heroImages[0]} className="row-span-2 h-[34rem] w-full object-cover rounded-[1.8rem]" />
              <img src={heroImages[1]} className="h-72 w-full object-cover rounded-[1.8rem]" />
              <img src={heroImages[2]} className="h-72 w-full object-cover rounded-[1.8rem]" />
            </div>
          </section>
        )}

        {currentPage !== "home" && (
          <section className="min-h-[60vh]">
            <button onClick={() => setCurrentPage("home")} className="inline-flex items-center gap-2 rounded-full bg-white border border-rose-100 px-4 py-2 text-sm mb-8">
              <ArrowLeft size={16} /> Back home
            </button>

            <h1 className="text-5xl font-serif mb-6">
              {nav.find((n) => n.page === currentPage)?.label}
            </h1>

            <div className="rounded-[1.6rem] bg-white border border-rose-100 p-8">
              <p className="text-stone-600 leading-7">
                This page is ready to be expanded with live content, galleries, ecommerce links, and custom integrations.
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
