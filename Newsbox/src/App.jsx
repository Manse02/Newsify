import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React, { useState } from "react";
import { ChevronDown, ChevronRight, Home, Bookmark, Star, Settings } from "lucide-react";

const categoriesData = [
  {
    title: "HEALTH",
    expanded: true,
    articles: [
      { headline: "Headline", text: "Surfing is a surface water sport in which the wave rider, referred to as..." },
      { headline: "Headline", text: "Surfing is a surface water sport in which the wave rider, referred to as..." },
    ],
  },
  {
    title: "SPORT",
    expanded: false,
    articles: [],
  },
  {
    title: "TRAVEL",
    expanded: true,
    articles: [
      { headline: "Headline", text: "Surfing is a surface water sport in which the wave rider, referred to as..." },
      { headline: "Headline", text: "Surfing is a surface water sport in which the wave rider, referred to as..." },
      { headline: "Headline", text: "Surfing is a surface water sport in which the wave rider, referred to as..." },
    ],
  },
];

export default function Newsify() {
  const [categories, setCategories] = useState(categoriesData);

  const toggleCategory = (index) => {
    const newCategories = [...categories];
    newCategories[index].expanded = !newCategories[index].expanded;
    setCategories(newCategories);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="text-center py-4 border-b">
        <h1 className="text-2xl font-bold text-gray-800"> Newsify</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-16">
        {categories.map((cat, i) => (
          <div key={i} className="border-b">
            <div
              className="flex justify-between items-center px-4 py-3 bg-gray-50 cursor-pointer"
              onClick={() => toggleCategory(i)}
            >
              <div className="flex items-center space-x-2">
                <span className="text-green-600 font-bold text-lg">N</span>
                <span className="text-xs font-semibold text-gray-600">{cat.title}</span>
              </div>
              {cat.expanded ? (
                <ChevronDown className="text-gray-500" size={18} />
              ) : (
                <ChevronRight className="text-gray-500" size={18} />
              )}
            </div>

            {cat.expanded && (
              <div className="px-4 pb-4 space-y-3">
                {cat.articles.map((art, j) => (
                  <div
                    key={j}
                    className="flex items-start space-x-3 bg-white rounded-xl shadow-sm border p-3"
                  >
                    <div className="w-14 h-14 bg-gray-200 rounded-md"></div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{art.headline}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{art.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}  
          </div>
        ))}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-sm flex justify-around py-2">
        <button className="flex flex-col items-center text-gray-500">
          <Home size={20} />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <Bookmark size={20} />
          <span className="text-xs">Archive</span>
        </button>
        <button className="flex flex-col items-center text-green-600">
          <Star size={20} />
          <span className="text-xs">Popular</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <Settings size={20} />
          <span className="text-xs">Settings</span>
        </button>
      </nav>
    </div>
  );
}
