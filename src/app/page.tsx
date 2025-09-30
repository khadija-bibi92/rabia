"use client";
import Image from "next/image";
import Link from "next/link";

export default function GreenCart() {
  return (
    <main className="bg-green-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-extrabold text-green-700 italic">🌱 GreenCart</h1>
          <ul className="flex gap-6 text-lg italic">
            <li><Link href="#home" className="hover:text-green-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-green-600">About</Link></li>
            <li><Link href="#products" className="hover:text-green-600">Products</Link></li>
            <li><Link href="#contact" className="hover:text-green-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <Image src="/gc.jpg" alt="Eco Banner" layout="fill" objectFit="cover" className="z-[-1]" />
        <div className="bg-black/50 p-8 rounded-xl">
          <h2 className="text-5xl font-extrabold italic mb-4">Live Green, Shop Green</h2>
          <p className="text-lg italic mb-6 max-w-xl mx-auto">
            Eco-friendly products for a sustainable lifestyle 🌎
          </p>
          <a href="#products" className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            Explore Products
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-green-700 mb-6">About Us</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Image src="/gc.jpg" alt="About GreenCart" width={500} height={300} className="rounded-xl shadow-lg" />
          <p className="text-lg italic text-gray-700 text-left">
            At GreenCart, we believe in sustainability. Our mission is to provide eco-friendly, organic and reusable products 
            that reduce waste and protect our environment for future generations.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-green-700 mb-12">Our Products</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { src: "/b.jpg", title: "Eco Bags", desc: "Reusable bags to reduce plastic waste." },
            { src: "/c.jpg", title: "Steel Bottles", desc: "Stay hydrated with sustainable bottles." },
            { src: "/d.jpg", title: "Eco Kits", desc: "All-in-one kits for green living." },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
              <Image src={item.src} alt={item.title} width={300} height={200} className="rounded-md mx-auto" />
              <h3 className="text-xl font-semibold italic text-green-700 mt-4">{item.title}</h3>
              <p className="text-gray-600 italic mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-green-700 mb-6">Contact Us</h2>
        <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-2 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-2 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-2 rounded-md"></textarea>
          <button className="bg-green-700 text-white px-6 py-2 rounded-full hover:bg-green-800 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 py-6 text-center text-white">
        <p className="italic">© 2025 GreenCart. Building a Sustainable Future 🌍</p>
      </footer>
    </main>
  );
}
