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

const shopItems = [
  { title: "Untitled", price: "$50.00", original: "$75.00", tag: "Sale", image: heroImages[2] },
  { title: "Laughing or Crying", price: "$200.00", image: heroImages[2] },
  { title: "Untitled", price: "$300.00", image: "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1625764646064-YO5YM7JNLBITMN1K3JPT/Pariot.jpg" },
  { title: "Stairway to Heaven", price: "$150.00", image: "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1625764686403-7ZI98LBRMBZGM8D5QJXB/Whale.png" },
  { title: "Parrot", price: "$350.00", image: "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1625764646064-YO5YM7JNLBITMN1K3JPT/Pariot.jpg" },
  { title: "Whale Breaching", price: "$250.00", original: "$300.00", tag: "Sale", image: "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1625764686403-7ZI98LBRMBZGM8D5QJXB/Whale.png" },
];

const originals = [
  heroImages[2],
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1625764646064-YO5YM7JNLBITMN1K3JPT/Pariot.jpg",
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/1625764686403-7ZI98LBRMBZGM8D5QJXB/Whale.png",
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/bd981502-b503-4897-bc6f-5134627c13d2/198717335_1223715928067358_6678703559580021147_n.jpg",
  "https://images.squarespace-cdn.com/content/v1/60bbad6143584f2dd2831806/6a76a262-4aa5-430a-b40d-c30a0ff8734e/188439962_4088495487873112_4737551459746200568_n.jpg",
  heroImages[0],
];

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="max-w-3xl mb-8">
      <p className="text-xs uppercase tracking-[0.22em] text-rose-500 font-bold">{eyebrow}</p>
      <h1 className="mt-2 text-4xl md:text-6xl font-serif tracking-tight text-stone-900">{title}</h1>
      {children && <div className="mt-4 text-stone-600 leading-7">{children}</div>}
    </div>
  );
}

function Header({ currentPage, setPage }) {
  const [open, setOpen] = useState(false);

  function goTo(page) {
    setPage(page);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-50 bg-[#fff9f3]/90 backdrop-blur border-b border-rose-100 px-5 md:px-12 py-4 flex items-center justify-between gap-6">
      <button onClick={() => goTo("home")} className="text-left font-serif leading-none text-3xl md:text-4xl font-bold tracking-tight">
        <span className="block">Painting&apos;s</span>
        <span className="block text-rose-500 text-2xl md:text-3xl">by Jess</span>
      </button>

      <nav className="hidden lg:flex items-center gap-5 text-sm text-stone-700">
        {nav.map((item) => (
          <button
            key={item.page}
            onClick={() => goTo(item.page)}
            className={`transition ${currentPage === item.page ? "text-rose-500 font-bold" : "hover:text-rose-500"}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="hidden md:flex gap-2 text-sm">
        <a className="grid place-items-center w-10 h-10 rounded-full border border-rose-100 hover:bg-white" href="https://www.instagram.com/">IG</a>
        <a className="grid place-items-center w-10 h-10 rounded-full border border-rose-100 hover:bg-white" href="https://www.facebook.com/">FB</a>
      </div>

      <button className="lg:hidden rounded-full border border-rose-100 p-2 bg-white" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <div className="absolute left-4 right-4 top-[76px] rounded-3xl bg-white shadow-2xl border border-rose-100 p-5 grid gap-4 lg:hidden">
          {nav.map((item) => (
            <button
              key={item.page}
              onClick={() => goTo(item.page)}
              className={`text-left ${currentPage === item.page ? "text-rose-500 font-bold" : "text-stone-700 hover:text-rose-500"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function ProductCard({ item, setPage }) {
  return (
    <article className="overflow-hidden rounded-[1.6rem] bg-white border border-rose-100 shadow-sm">
      <img src={item.image} alt={item.title} className="h-72 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-2xl font-serif text-stone-900">{item.title}</h3>
        <p className="mt-2 text-stone-700">
          {item.original && <span className="line-through text-stone-400 mr-2">{item.original}</span>}
          <strong>{item.price}</strong>
        </p>
        {item.tag && <span className="inline-block mt-3 rounded-full bg-rose-100 px-3 py-1 text-sm text-rose-700">{item.tag}</span>}
        <button onClick={() => setPage("custom")} className="block mt-4 font-bold text-[#633a42] hover:text-rose-500">
          Ask about this piece
        </button>
      </div>
    </article>
  );
}

function Gallery({ images }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {images.map((src, i) => (
        <a key={src + i} href={src} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-[1.4rem] bg-white shadow-sm border border-rose-100">
          <img src={src} alt={`Artwork ${i + 1}`} className="h-80 w-full object-cover transition duration-300 group-hover:scale-105" />
          <span className="absolute left-4 bottom-4 rounded-full bg-white/90 px-3 py-2 text-xs opacity-0 group-hover:opacity-100 transition">View fullsize</span>
        </a>
      ))}
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <>
      <section className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center px-5 md:px-12 py-14 md:py-24 min-h-[calc(100vh-80px)]">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.22em] text-rose-500 font-bold">Acrylic artwork • Las Vegas, NV</p>
          <h1 className="mt-4 text-5xl md:text-7xl lg:text-8xl leading-[0.92] font-serif tracking-tight">
            Pet portraits that capture the joy your companions bring every day.
          </h1>
          <p className="mt-7 text-lg md:text-xl leading-8 text-stone-600">
            Jess is an artist working out of her home in Las Vegas, Nevada. Her acrylic works range from animals and nature scenes to abstract paintings and custom portraits.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setPage("custom")} className="rounded-full bg-[#633a42] text-white px-6 py-3 font-bold shadow-sm hover:opacity-90">
              Request your custom portrait
            </button>
            <button onClick={() => setPage("shop")} className="rounded-full bg-white border border-[#633a42] text-[#633a42] px-6 py-3 font-bold hover:bg-rose-50">
              Shop originals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 items-end">
          <img src={heroImages[0]} alt="Featured artwork" className="row-span-2 h-[34rem] w-full object-cover rounded-[1.8rem] shadow-2xl shadow-rose-900/10" />
          <img src={heroImages[1]} alt="Featured pet portrait" className="h-72 w-full object-cover rounded-[1.8rem] shadow-xl shadow-rose-900/10 translate-y-8" />
          <img src={heroImages[2]} alt="Featured original painting" className="h-72 w-full object-cover rounded-[1.8rem] shadow-xl shadow-rose-900/10" />
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-5 px-5 md:px-12 pb-14">
        {[
          [Heart, "Custom pet portraits", "Personalized acrylic portraits made from your favorite reference photos."],
          [Palette, "Original paintings", "One-of-a-kind artwork featuring animals, nature scenes, portraits, and expressive abstracts."],
          [ShoppingBag, "Simple shopping", "Connect checkout buttons to Shopify, Etsy, or another payment link when the shop is ready."],
        ].map(([Icon, title, text]) => (
          <article key={title} className="rounded-[1.6rem] bg-white border border-rose-100 p-6 shadow-sm">
            <Icon className="text-rose-500" />
            <h3 className="mt-4 text-2xl font-serif">{title}</h3>
            <p className="mt-2 text-stone-600 leading-7">{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}

function ShopPage({ setPage }) {
  const [filter, setFilter] = useState("All");
  const visibleShop = useMemo(() => (filter === "All" ? shopItems : shopItems.filter((item) => item.tag === filter || filter === "Originals")), [filter]);

  return (
    <section className="px-5 md:px-12 py-14 md:py-20 min-h-[calc(100vh-80px)]">
      <SectionTitle eyebrow="Available work" title="Shop">
        <p>Filter current pieces and swap these links to live checkout pages when ready.</p>
      </SectionTitle>
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", "Originals", "Sale"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 border ${filter === f ? "bg-[#633a42] text-white border-[#633a42]" : "bg-white border-rose-100 text-stone-700"}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibleShop.map((item) => <ProductCard key={item.title + item.price} item={item} setPage={setPage} />)}
      </div>
    </section>
  );
}

function CustomRequestsPage() {
  return (
    <section className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 px-5 md:px-12 py-14 md:py-20 min-h-[calc(100vh-80px)] bg-gradient-to-br from-[#fff9f3] to-[#f7e5df]">
      <SectionTitle eyebrow="Commission request" title="Custom Portrait Request Form">
        <p>For the deployed site, connect this form to Formspree, Netlify Forms, Shopify contact forms, or a Vercel serverless function.</p>
      </SectionTitle>
      <form className="grid gap-4 rounded-[1.6rem] bg-white border border-rose-100 p-6 shadow-sm self-start" onSubmit={(e) => e.preventDefault()}>
        <input className="rounded-2xl border border-rose-100 bg-[#fffaf7] px-4 py-3" placeholder="Your name" />
        <input className="rounded-2xl border border-rose-100 bg-[#fffaf7] px-4 py-3" placeholder="Email" type="email" />
        <input className="rounded-2xl border border-rose-100 bg-[#fffaf7] px-4 py-3" placeholder="Pet name / subject" />
        <select className="rounded-2xl border border-rose-100 bg-[#fffaf7] px-4 py-3">
          <option>Preferred size</option>
          <option>8 x 10</option>
          <option>11 x 14</option>
          <option>16 x 20</option>
          <option>Other / not sure</option>
        </select>
        <textarea className="min-h-36 rounded-2xl border border-rose-100 bg-[#fffaf7] px-4 py-3" placeholder="Tell Jess about the portrait, colors, deadline, and reference photos." />
        <button className="inline-flex justify-center items-center gap-2 rounded-full bg-[#633a42] text-white px-6 py-3 font-bold hover:opacity-90">
          <Mail size={18} /> Send request
        </button>
      </form>
    </section>
  );
}

function PortraitsPage() {
  return (
    <section className="px-5 md:px-12 py-14 md:py-20 min-h-[calc(100vh-80px)]">
      <SectionTitle eyebrow="Sold portraits" title="Past Pet Portraits">
        <p>A dedicated gallery page for completed portrait commissions.</p>
      </SectionTitle>
      <Gallery images={[heroImages[1], heroImages[0], originals[3], originals[4], originals[5], heroImages[2]]} />
    </section>
  );
}

function OriginalsPage() {
  return (
    <section className="px-5 md:px-12 py-14 md:py-20 min-h-[calc(100vh-80px)]">
      <SectionTitle eyebrow="Gallery" title="Originals">
        <p>A standalone page for one-of-a-kind original paintings.</p>
      </SectionTitle>
      <Gallery images={originals} />
    </section>
  );
}

function LegalPage() {
  return (
    <section className="px-5 md:px-12 py-14 md:py-20 min-h-[calc(100vh-80px)]">
      <div className="max-w-4xl rounded-[1.6rem] bg-white border border-rose-100 p-7 shadow-sm">
        <SectionTitle eyebrow="Policies" title="Legal" />
        <h2 className="text-2xl font-serif">Custom Requests Terms</h2>
        <p className="mt-3 text-stone-600 leading-7">
          Artwork is guaranteed by the artist to meet the client’s requests. Changes can be made if the client is dissatisfied with the work. Two alterations are included. If the client does not wish to purchase the artwork, the deposit will be kept by the artist.
        </p>
        <h2 className="mt-8 text-2xl font-serif">Shipping & Returns</h2>
        <p className="mt-3 text-stone-600 leading-7">Add shipping, return, and refund details here before launch.</p>
      </div>
    </section>
  );
}

function PageShell({ currentPage, setPage }) {
  switch (currentPage) {
    case "shop":
      return <ShopPage setPage={setPage} />;
    case "custom":
      return <CustomRequestsPage />;
    case "portraits":
      return <PortraitsPage />;
    case "originals":
      return <OriginalsPage />;
    case "legal":
      return <LegalPage />;
    default:
      return <HomePage setPage={setPage} />;
  }
}

export default function PaintingsByJessPreview() {
  const [currentPage, setCurrentPage] = useState("home");

  function setPage(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#fff9f3] text-stone-900 font-serif">
      <Header currentPage={currentPage} setPage={setPage} />

      {currentPage !== "home" && (
        <div className="px-5 md:px-12 pt-6">
          <button onClick={() => setPage("home")} className="inline-flex items-center gap-2 rounded-full bg-white border border-rose-100 px-4 py-2 text-sm text-stone-700 hover:text-rose-500 shadow-sm">
            <ArrowLeft size={16} /> Back home
          </button>
        </div>
      )}

      <main>
        <PageShell currentPage={currentPage} setPage={setPage} />
      </main>

      <footer className="flex flex-wrap justify-center gap-5 px-5 py-8 border-t border-rose-100 text-stone-500 text-sm">
        {nav.map((item) => (
          <button key={item.page} onClick={() => setPage(item.page)} className={currentPage === item.page ? "text-rose-500 font-bold" : "hover:text-rose-500"}>
            {item.label}
          </button>
        ))}
      </footer>
    </div>
  );
}
