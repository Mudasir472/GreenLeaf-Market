import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaQuoteRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

import reviewBg1 from "../assets/images/reviewBg1.png";
import reviewBg2 from "../assets/images/reviewBg2.png";
import testimonial_bg from "../assets/images/testimonial_bg.jpg";

const testimonials = [
    {
        name: "Thomas Alison",
        role: "CEO And Founder",
        review:
            "Oshun Grocery Shop is a fantastic local store! They have a great selection of fresh produce, quality meats, and a wide variety of pantry staples. The staff is friendly and helpful, and the prices are reasonable.",
        image: "/images/user1.jpg",
        stars: 5,
    },
    {
        name: "Sarah Clark",
        role: "Nutritionist",
        review:
            "This shop always surprises me with its freshness and service. Highly recommended for everyday groceries and organic products.",
        image: "/images/user2.jpg",
        stars: 5,
    },
    {
        name: "Mark Jensen",
        role: "Food Blogger",
        review:
            "Clean environment, wonderful variety, and the prices are fair. Love the new pet food section!",
        image: "/images/user3.jpg",
        stars: 4,
    },
];

const TestimonialCarousel = () => {
    const [index, setIndex] = useState(0);
    const { name, role, review, image, stars } = testimonials[index];

    const next = () => setIndex((index + 1) % testimonials.length);
    const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length);

    return (
        <section
            className="relative bg-cover bg-center bg-no-repeat py-16 px-4 md:px-20"
            style={{ backgroundImage: `url(${testimonial_bg})` }}
        >
            {/* Heading */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold">
                    <span className="text-black">Clients</span>
                    <span className="text-green-600">Testimonial</span>
                </h2>
                <p className="text-gray-600 mt-2">
                    Hear what our satisfied customers have to say about their experience. Real people, real results.
                </p>
            </div>

            {/* Testimonial card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={index} // triggers re-animation on index change
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -60 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-[23rem] bg-white rounded-3xl shadow-lg max-w-5xl mx-auto p-10 flex flex-col items-center justify-center text-center"
                >
                    {/* Stars */}
                    <div className="text-orange-500 text-xl mb-4">
                        {"★".repeat(stars)}
                    </div>

                    {/* Review text */}
                    <p className="text-gray-700 italic max-w-2xl mb-6">{review}</p>

                    {/* Reviewer */}
                    <div className="flex items-center gap-4">
                        <img src={image} alt={name} className="w-14 h-14 rounded-full border-2 border-green-500 object-cover" />
                        <div className="text-left">
                            <h4 className="text-lg font-semibold">{name}</h4>
                            <p className="text-sm text-gray-500">{role}</p>
                        </div>
                    </div>

                    <FaQuoteRight className="text-gray-300 text-5xl absolute bottom-6 right-6 pointer-events-none" />

                    <button
                        onClick={prev}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white border rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:bg-[#10A31F] hover:text-[white]  transition "
                    >
                        <FaArrowLeft />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white border rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:bg-[#10A31F] hover:text-[white]  transition"
                    >
                        <FaArrowRight />
                    </button>
                </motion.div>
            </AnimatePresence>

            <img
                src={reviewBg1}
                className="absolute bottom-0 left-0 w-[24rem] h-[24rem] opacity-80 pointer-events-none select-none"
                alt="fern left"
            />
            <img
                src={reviewBg2}
                className="absolute top-0 right-0 w-[24rem] h-[24rem] opacity-80 pointer-events-none select-none"
                alt="fern right"
            />
        </section>
    );
};

export default TestimonialCarousel;
