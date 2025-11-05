"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ShoppingBag, ChevronRight, ArrowRight } from "lucide-react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight text-foreground">VOGUE</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-foreground/80">
            <Link href="#collections" className="hover:text-accent transition-colors">
              Collections
            </Link>
            <Link href="#about" className="hover:text-accent transition-colors">
              About
            </Link>
            <Link href="#shop" className="hover:text-accent transition-colors">
              Shop
            </Link>
            <Link href="#contact" className="hover:text-accent transition-colors">
              Contact
            </Link>
          </div>

          {/* Cart & Menu Toggle */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:text-accent transition-colors">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
            </button>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-6 py-4 flex flex-col gap-4 text-sm font-medium">
              <Link href="#collections" className="text-foreground/80 hover:text-accent transition-colors">
                Collections
              </Link>
              <Link href="#about" className="text-foreground/80 hover:text-accent transition-colors">
                About
              </Link>
              <Link href="#shop" className="text-foreground/80 hover:text-accent transition-colors">
                Shop
              </Link>
              <Link href="#contact" className="text-foreground/80 hover:text-accent transition-colors">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-tight text-balance">
            Curated Style
            <br />
            <span className="text-accent">Redefined</span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Discover our exclusive collection of contemporary fashion, where elegance meets innovation. Each piece is
            carefully selected to bring timeless sophistication to your wardrobe.
          </p>
          <div className="flex gap-4 justify-center pt-4 flex-wrap">
            <button className="px-8 py-3 bg-foreground text-background font-medium rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
              Explore Collection
              <ArrowRight size={18} />
            </button>
            <button className="px-8 py-3 border border-foreground/30 text-foreground font-medium rounded-lg hover:border-accent hover:text-accent transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-muted rounded-lg overflow-hidden aspect-video">
            <Image
              src="/luxury-fashion-collection-runway.jpg"
              alt="Fashion Collection"
              width={1200}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="px-6 py-20 bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-foreground text-balance">Featured Collections</h2>
          <p className="text-foreground/60 mb-12 max-w-2xl">
            Explore our seasonal collections, each meticulously crafted to capture the essence of modern luxury and
            contemporary design.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Summer Elegance",
                description: "Light, breathable fabrics perfect for warm seasons",
                image: "summer fashion collection light colors",
              },
              {
                title: "Urban Collection",
                description: "Modern pieces designed for the contemporary lifestyle",
                image: "urban fashion modern streetwear",
              },
              {
                title: "Classic Heritage",
                description: "Timeless designs that never go out of style",
                image: "classic fashion heritage collection",
              },
            ].map((collection, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="mb-6 bg-muted rounded-lg overflow-hidden aspect-square">
                  <Image
                    src={`/.jpg?height=400&width=400&query=${collection.image}`}
                    alt={collection.title}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-medium text-foreground mb-2">{collection.title}</h3>
                <p className="text-foreground/60 text-sm mb-4">{collection.description}</p>
                <div className="flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                  View Collection
                  <ChevronRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-muted rounded-lg overflow-hidden aspect-square">
              <Image
                src="/fashion-designer-team-studio.jpg"
                alt="About Us"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-light text-foreground text-balance">Our Story</h2>
              <p className="text-foreground/70 leading-relaxed">
                Founded in 2015, VOGUE has been at the forefront of contemporary fashion, blending tradition with
                innovation. Our commitment to quality and design excellence has made us a trusted name in luxury fashion
                worldwide.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                Every piece in our collection is thoughtfully designed and crafted with precision, ensuring that our
                customers receive nothing but the finest fashion pieces that stand the test of time.
              </p>
              <button className="mt-6 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:opacity-90 transition-opacity">
                Discover Our Journey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10K+", label: "Happy Customers" },
              { number: "50+", label: "Designers" },
              { number: "100+", label: "Collections" },
              { number: "8+", label: "Years of Excellence" },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl md:text-4xl font-light">{stat.number}</div>
                <div className="text-sm opacity-80 text-balance">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-light text-foreground text-balance">Stay Updated</h2>
            <p className="text-foreground/60">
              Subscribe to our newsletter for the latest collections, exclusive offers, and style inspiration.
            </p>
          </div>
          <div className="flex gap-2 flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="px-6 py-3 bg-foreground text-background font-medium rounded-lg hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Shop</h3>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Sales
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">About</h3>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="/press" className="hover:text-accent transition-colors">
                    Press
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Support</h3>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Shipping Info
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Returns
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Connect</h3>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition-colors">
                    Pinterest
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/50">
            <p>&copy; 2025 VOGUE Fashion. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
