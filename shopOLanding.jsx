import React from "react";
import { motion } from "framer-motion";
// shadcn/ui components (assumes you have @/components/* set up in your project)
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Star, Mail } from "lucide-react";

// Single-file landing component for Shop0
// - TailwindCSS required
// - framer-motion required
// - shadcn/ui and lucide-react optional but recommended for polished UI
// - Replace placeholder images/links with your real assets

export default function Shop0Landing() {
  const products = [
    {
      id: 1,
      title: "Everyday Wireless Earbuds",
      desc: "Top-rated Amazon find — \$29.99",
      img: "/images/product-earbuds.jpg",
    },
    {
      id: 2,
      title: "Minimalist Desk Lamp",
      desc: "Aesthetic lighting — \$39.99",
      img: "/images/product-lamp.jpg",
    },
    {
      id: 3,
      title: "Eco Carry Tote",
      desc: "Durable + stylish — \$19.99",
      img: "/images/product-tote.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-900">
      {/* NAV */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-white text-lg font-bold">
            0
          </div>
          <div className="font-semibold tracking-tight text-lg">Shop0</div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <a className="hover:underline" href="#products">Products</a>
          <a className="hover:underline" href="#howitworks">How it works</a>
          <a className="hover:underline" href="#contact">Contact</a>
          <Button className="ml-2">Shop</Button>
        </nav>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Curated finds. Honest prices.
          </h1>
          <p className="text-gray-600 max-w-xl">
            Shop0 brings you the best Amazon finds, handpicked and curated for
            style and value. Discover trending products across tech, home, and
            lifestyle — updated weekly.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="flex items-center gap-2" aria-label="shop-now">
              <ShoppingCart size={16} /> Shop Deals
            </Button>

            <Button variant="ghost" className="flex items-center gap-2">
              <Star size={16} /> Top Picks
            </Button>
          </div>

          <Card className="mt-6 max-w-md">
            <CardContent className="flex items-center gap-3">
              <Mail size={20} />
              <div>
                <div className="text-sm font-medium">Join 10k+ insiders</div>
                <div className="text-xs text-gray-500">Weekly picks & deals</div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-full grid grid-cols-2 gap-4">
            {/* placeholder tiles for aesthetic hero */}
            <div className="rounded-xl bg-gray-200 h-44 flex items-center justify-center">Image</div>
            <div className="rounded-xl bg-gray-200 h-44 flex items-center justify-center">Image</div>
            <div className="rounded-xl bg-gray-200 h-44 flex items-center justify-center">Image</div>
            <div className="rounded-xl bg-gray-200 h-44 flex items-center justify-center">Image</div>
          </div>

          <div className="text-xs text-gray-500">Curated · Verified · Aesthetic</div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <Feature
            title="No fluff — just picks"
            desc="Each product is vetted for quality and value."
          />
          <Feature
            title="Weekly drops"
            desc="New recommendations every Monday so your feed stays fresh."
          />
          <Feature
            title="Easy returns guidance"
            desc="We include return policies & tips so shopping is stress-free."
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold">Trending On Shop0</h2>
          <a className="text-sm text-gray-600 hover:underline" href="#">See all</a>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <Card key={p.id} className="overflow-hidden">
              <div className="h-44 bg-gray-100 flex items-center justify-center">{p.img ? <img src={p.img} alt={p.title} className="h-full w-full object-cover" /> : 'Image'}</div>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{p.title}</h3>
                    <p className="text-sm text-gray-500">{p.desc}</p>
                  </div>
                  <div className="text-sm font-semibold">{p.desc.split('—')[1] || '$'}</div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Button className="flex-1">View on Amazon</Button>
                  <Button variant="outline">Save</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="howitworks" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-semibold">How Shop0 works</h3>
            <ol className="mt-4 space-y-3 text-gray-600 list-decimal list-inside">
              <li>We scout high-quality, on-trend products from Amazon.</li>
              <li>We verify specs, reviews, and return policies.</li>
              <li>We present the top picks with honest notes so you can buy confidently.</li>
            </ol>

            <div className="mt-6 flex gap-3">
              <Input placeholder="Enter your email" />
              <Button>Join</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl p-6 bg-gray-50 shadow-sm">
              <div className="text-sm font-medium">Verified</div>
              <div className="text-xs text-gray-500">We check reviews & build quality</div>
            </div>
            <div className="rounded-xl p-6 bg-gray-50 shadow-sm">
              <div className="text-sm font-medium">Curated</div>
              <div className="text-xs text-gray-500">Only things we'd actually use</div>
            </div>
            <div className="rounded-xl p-6 bg-gray-50 shadow-sm">
              <div className="text-sm font-medium">Aesthetic</div>
              <div className="text-xs text-gray-500">Designed for Pinterest vibes</div>
            </div>
            <div className="rounded-xl p-6 bg-gray-50 shadow-sm">
              <div className="text-sm font-medium">Fast Links</div>
              <div className="text-xs text-gray-500">Direct links to every product</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="rounded-2xl bg-white shadow-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-semibold">Ready to discover your next favorite thing?</h4>
            <p className="text-gray-600">Sign up for weekly handpicked picks & member-only deals.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Input placeholder="you@domain.com" />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="max-w-6xl mx-auto px-6 py-10 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gray-900 text-white flex items-center justify-center">0</div>
            <div>
              <div className="font-medium">Shop0</div>
              <div className="text-xs">Curated Amazon finds</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a className="hover:underline">Privacy</a>
            <a className="hover:underline">Terms</a>
            <a className="hover:underline">Contact</a>
          </div>
        </div>

        <div className="mt-6 text-xs text-gray-400">© {new Date().getFullYear()} Shop0 — All rights reserved.</div>
      </footer>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-xl p-6 bg-white shadow-sm"
    >
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-2 text-sm text-gray-600">{desc}</div>
    </motion.div>
  );
}
