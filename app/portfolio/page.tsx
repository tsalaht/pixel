"use client";

import { useState } from "react";
import Image from "next/image";

const PORTFOLIO_CATEGORIES = [
  {
    name: "Design",
    expanded: true,
    subcategories: [
      { name: "Logo", active: true },
      { name: "Visit Cards" },
      { name: "Flyers / dépliant" },
      { name: "Stickers" },
      { name: "Social Media Posts" },
    ],
  },
  { name: "Menu" },
  { name: "Video" },
  { name: "Photo" },
  { name: "Printing" },
  { name: "Websites" },
  { name: "Wedding" },
];

const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "74 SEVEN FOUR SWEET&DESSERT",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 2,
    title: "ARTICOR",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 3,
    title: "C&G PERFUMES",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 4,
    title: "DAR YASMINE",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 5,
    title: "LA DOLCE VITA RESTAURANT & CAFE",
    category: "Menu",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 6,
    title: "SISTERS",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 7,
    title: "DZ NEON NEON CUSTOM SIGNS",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 8,
    title: "Mr. Icee",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 9,
    title: "My Juice",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 10,
    title: "SECURITY EYE",
    category: "Design",
    subcategory: "Logo",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 11,
    title: "Wedding Photography Collection",
    category: "Wedding",
    images: [
      "/Our Services Images/wedding-BEA04BVJ.jpg",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 12,
    title: "Professional Photography",
    category: "Photo",
    images: [
      "/Our Services Images/photo-ISMwwD4-.png",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 13,
    title: "Graphic Design Projects",
    category: "Design",
    subcategory: "Social Media Posts",
    images: [
      "/Our Services Images/infographie-BGKkHqy0.png",
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 14,
    title: "Web Development Showcase",
    category: "Websites",
    images: [
      "/Our Services Images/dev-DnTSd4uP.png",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 15,
    title: "Audio Production",
    category: "Video",
    images: [
      "/Our Services Images/audio-CsyRu-Gp.png",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop",
    ],
  },
  {
    id: 16,
    title: "Advertising Campaign",
    category: "Design",
    subcategory: "Flyers / dépliant",
    images: [
      "/Our Services Images/publicité-D5uR-PQk.png",
      "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=300&fit=crop",
    ],
  },
];

export default function PortfolioPage() {
  const [categories, setCategories] = useState(PORTFOLIO_CATEGORIES);
  const [activeFilter, setActiveFilter] = useState<string | null>("Logo");

  const toggleCategory = (index: number) => {
    const newCategories = [...categories];
    newCategories[index].expanded = !newCategories[index].expanded;
    setCategories(newCategories);
  };

  const handleFilterClick = (categoryName: string, subcategoryName?: string) => {
    if (subcategoryName) {
      setActiveFilter(subcategoryName);
    } else {
      setActiveFilter(categoryName);
    }
  };

  const filteredItems = activeFilter
    ? PORTFOLIO_ITEMS.filter(
        (item) =>
          item.category === activeFilter ||
          item.subcategory === activeFilter
      )
    : PORTFOLIO_ITEMS;

  return (
    <div className="portfolio-page">
      {/* Header Section */}
      <section className="portfolio-header">
        <h1 className="portfolio-title">Portfolio</h1>
        <p className="portfolio-subtitle">[ OUR WORK IN ACTION ]</p>
      </section>

      {/* Main Content */}
      <div className="portfolio-content">
        {/* Sidebar */}
        <aside className="portfolio-sidebar">
          {categories.map((category, index) => (
            <div key={category.name} className="portfolio-category">
              {category.subcategories ? (
                <>
                  <button
                    className="portfolio-category-header"
                    onClick={() => toggleCategory(index)}
                  >
                    <span>{category.name}</span>
                    <svg
                      className={`portfolio-arrow ${category.expanded ? "expanded" : ""}`}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M6 9L12 15L18 9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {category.expanded && (
                    <div className="portfolio-subcategories">
                      {category.subcategories.map((sub) => (
                        <button
                          key={sub.name}
                          className={`portfolio-subcategory ${
                            activeFilter === sub.name ? "active" : ""
                          }`}
                          onClick={() => handleFilterClick(category.name, sub.name)}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  className={`portfolio-category-item ${
                    activeFilter === category.name ? "active" : ""
                  }`}
                  onClick={() => handleFilterClick(category.name)}
                >
                  <span>{category.name}</span>
                  <svg
                    className="portfolio-arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </aside>

        {/* Portfolio Grid */}
        <div className="portfolio-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="portfolio-card">
              <div className="portfolio-card-images">
                {item.images.slice(0, 3).map((img, idx) => (
                  <div key={idx} className="portfolio-card-image">
                    <Image
                      src={img}
                      alt={`${item.title} - Image ${idx + 1}`}
                      fill
                      className="portfolio-image"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ))}
              </div>
              <div className="portfolio-card-overlay">
                <h3 className="portfolio-card-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

