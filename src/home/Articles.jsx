import React from "react";
import { FaRegCalendarAlt, FaUserAlt, FaRegCommentDots } from "react-icons/fa";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

import blog1 from "../assets/images/blog1.jpg"
import blog2 from "../assets/images/blog2.jpg"
import blog3 from "../assets/images/blog3.jpg"
import blog4 from "../assets/images/blog4.jpg"
const articlesData = [
    {
        img: blog1,
        date: "24 Mar 2025",
        author: "Mitchel",
        comments: 24,
        title: "How To Find Best Quality Fresh Meat & Seafood",
    },
    {
        img: blog2,
        date: "24 Mar 2025",
        author: "Mitchel",
        comments: 24,
        title: "How To Find Best Quality Fresh Meat & Seafood",
    },
    {
        img: blog3,
        date: "24 Mar 2025",
        author: "Mitchel",
        comments: 24,
        title: "Fuel Your Life Healthy Eating Starts Here",
    },
    {
        img: blog4,
        date: "24 Mar 2025",
        author: "Mitchel",
        comments: 24,
        title: "Elevate Your Everyday With Our Grocery Selection",
    },
];

const Articles = () => {
    return (
        <div className="py-12 px-6 md:px-12 lg:px-20">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold">
                    Read Our <span className="text-green-600">Articles</span>{" "}
                    <span className="inline-block text-yellow-400">★</span>
                </h2>
                <p className="mt-3 text-gray-600 text-lg">
                    Dive Into A World Of Knowledge And Inspiration With Our Informative
                    Articles.
                </p>
            </div>

            <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {articlesData.map((article, index) => (
                    <div
                        key={index}
                        className="rounded-lg group overflow-hidden shadow  transition-shadow duration-300"
                    >
                        <div className="relative">
                            <img
                                src={article.img}
                                alt="article"
                                className="w-full h-52 object-cover"
                            />
                            <div className="absolute bottom-2 left-2 bg-yellow-400 text-black px-3 py-1 rounded-full flex items-center gap-2 text-sm font-semibold">
                                <FaRegCalendarAlt /> {article.date}
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex items-center text-sm text-gray-600 gap-3 mb-2">
                                <span className="flex items-center gap-1">
                                    <FaUserAlt /> By {article.author}
                                </span>
                                <span className="text-yellow-400">★</span>
                                <span className="flex items-center gap-1">
                                    <FaRegCommentDots /> {article.comments} Comments
                                </span>
                            </div>
                            <h3 className=" group-hover:text-green-600 font-semibold text-lg leading-snug text-black">
                                {article.title}
                            </h3>
                            <button className="mt-4 flex items-center gap-1 text-black font-medium ">
                                Read More <HiOutlineArrowUpRight />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Articles;
