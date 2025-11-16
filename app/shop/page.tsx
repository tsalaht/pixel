"use client";

import { useState } from "react";
import Image from "next/image";

const CATEGORIES = [
  {
    id: "posters",
    name: "Posters",
    slug: "posters",
    description: "POS TERS",
    subtext: "",
    background: "linear-gradient(135deg, #F18A27 0%, #E8591B 100%)",
    textColor: "white",
    available: true,
  },
  {
    id: "games",
    name: "Games",
    slug: "games",
    description: "GAMES",
    subtext: "GAME ON",
    background: "linear-gradient(135deg, #1a5f3f 0%, #0d3d26 100%)",
    textColor: "white",
    available: true,
  },
  {
    id: "neon",
    name: "COMING SOON",
    slug: "neon",
    description: "NEON",
    subtext: "BRIGHTEN YOUR WORLD",
    background: "linear-gradient(135deg, #6B46C1 0%, #4C1D95 50%, #1E40AF 100%)",
    textColor: "white",
    available: false,
  },
];

const POSTER_PRODUCTS = [
  {
    id: 1,
    name: "One Piece Wanted",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Pop Star Playing Card",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Collector",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Music Nostalgia",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "They Say...",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "The Secret Life of Heroes",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  },
  {
    id: 7,
    name: "Quran",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
  },
  {
    id: 8,
    name: "Movies / TV Shows",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  },
  {
    id: 9,
    name: "Gaming",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
  },
  {
    id: 10,
    name: "Art Exhibition",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  },
  {
    id: 11,
    name: "Animes",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
  },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategoryClick = (slug: string, available: boolean) => {
    if (available) {
      setSelectedCategory(slug);
    }
  };

  if (selectedCategory === "posters") {
    return (
      <div className="shop-page">
        <div className="shop-header">
          <button
            className="shop-back-button"
            onClick={() => setSelectedCategory(null)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="shop-title-section">
            <h1 className="shop-title">Posters</h1>
            <p className="shop-count">{POSTER_PRODUCTS.length} Product(s) found</p>
          </div>
        </div>

        <div className="shop-products-grid">
          {POSTER_PRODUCTS.map((product) => (
            <div key={product.id} className="shop-product-card">
              <div className="shop-product-logo">
                <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
                  <path
                    d="M50 10L85 30V70L50 90L15 70V30L50 10Z"
                    fill="#F18A27"
                    stroke="#F18A27"
                    strokeWidth="2"
                  />
                  <path
                    d="M50 30L70 40V60L50 70L30 60V40L50 30Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div className="shop-product-image">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="product-image"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
              </div>
              <h3 className="shop-product-title">{product.name}</h3>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">Categories</h1>
        <p className="shop-count">{CATEGORIES.length} Category(s) found</p>
      </div>

      <div className="shop-categories-grid">
        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            className={`shop-category-card ${!category.available ? "coming-soon" : ""}`}
            onClick={() => handleCategoryClick(category.slug, category.available)}
          >
            <div
              className="shop-category-content"
              style={{
                background: category.background,
                color: category.textColor,
              }}
            >
              <h2 className="shop-category-title">{category.description}</h2>
              {category.subtext && (
                <p className="shop-category-subtext">{category.subtext}</p>
              )}
              {category.id === "games" && (
                <div className="shop-category-dice">
                  <div className="dice">⚀</div>
                  <div className="dice">⚁</div>
                </div>
              )}
              {category.id === "posters" && (
                <div className="shop-category-torn-edge"></div>
              )}
            </div>
            <p className="shop-category-label">{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

