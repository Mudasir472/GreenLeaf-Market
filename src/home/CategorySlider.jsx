import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import cat1 from "../assets/images/cat1.jpg"
import cat2 from "../assets/images/cat1.jpg"
import cat3 from "../assets/images/cat1.jpg"
import cat4 from "../assets/images/cat1.jpg"
import cat5 from "../assets/images/cat1.jpg"
import cat6 from "../assets/images/cat1.jpg"
import cat7 from "../assets/images/cat1.jpg"
import cat8 from "../assets/images/cat1.jpg"

const categories = [
    { name: "Cooking Oils", count: 39, icon: cat1 },
    { name: "Dry Grains", count: 30, icon: cat2 },
    { name: "Dairy Products", count: 33, icon: cat3 },
    { name: "Frozen Foods", count: 55, icon: cat4 },
    { name: "Soft Drinks", count: 65, icon: cat5 },
    { name: "Fresh Fruits", count: 16, icon: cat6 },
    { name: "Fresh Fruits", count: 16, icon: cat6 },
    { name: "Fresh Fruits", count: 16, icon: cat6 },
    { name: "Fresh Fruits", count: 16, icon: cat6 },
];

const CategorySlider = () => {
    const scrollRef = useRef(null);

    const scroll = (dir) => {
        scrollRef.current.scrollBy({
            left: dir === "left" ? -300 : 300,
            behavior: "smooth",
        });
    };

    return (
        <div className="px-6 py-[2.5rem] bg-white container mx-auto">
            {/* Heading and Arrows */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900">
                    Shop By <span className="text-green-600">Categories</span> <span>⭐</span>
                </h2>
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll("left")}
                        className="w-10 h-10 rounded-full border text-gray-700 hover:bg-gray-100 flex items-center justify-center"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="w-10 h-10 rounded-full border text-gray-700 hover:bg-gray-100 flex items-center justify-center"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            {/* Cards */}
            <div
                ref={scrollRef}
                className="flex p-[20px] gap-6 overflow-x-auto scroll-smooth"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                <style jsx>{`
    div::-webkit-scrollbar {
      display: none;
    }
  `}</style>
                {categories.map((cat, i) => (
                    <div
                        key={i}
                        className="min-w-[180px] bg-[#f9f9f9] rounded-2xl p-6 flex flex-col items-center text-center shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-shadow duration-300"
                    >
                        <div className="w-20 h-20 mb-4 rounded-full bg-gradient-to-t from-green-100 to-white flex items-center justify-center shadow-inner">
                            <img src={cat.icon} alt={cat.name} className="w-12 h-12 object-contain" />
                        </div>
                        <h3 className="font-semibold text-md text-gray-900">{cat.name}</h3>
                        <p className="text-sm text-gray-500">{cat.count} ITEMS</p>
                    </div>
                  
                ))}

            </div>
        </div>
    );
};

export default CategorySlider;
