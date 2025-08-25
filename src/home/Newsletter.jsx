import React from "react";
import newsletter_bg from "../assets/images/newsletter_bg.jpg"
import newslatter_1 from "../assets/images/newslatter_1.png"

const Newsletter = () => {
    return (
        <div
            className="w-full bg-cover bg-center py-16 px-4 md:px-16 flex flex-col md:flex-row items-center justify-between"
            style={{ backgroundImage: `url(${newsletter_bg})` }}
        >
            <div className="bg-[#00801c]  rounded-2xl text-white max-w-xl p-8 space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold">Subscribe Newsletter</h2>
                <p className="text-lg leading-relaxed">
                    Enjoy Early Access To Sales, New Product Launches, Expert Advice,
                    And Special Offers Delivered Straight To Your Inbox.
                </p>
                <form className="flex flex-col sm:flex-row items-center">
                    <input
                        type="email"
                        placeholder="Enter Your Email"
                        className="w-full sm:w-auto flex-1 px-4 py-3 rounded-full text-[white] focus:outline-none border-2 border-white mb-3 sm:mb-0 sm:mr-4"
                    />
                    <button
                        type="submit"
                        className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full transition duration-300"
                    >
                        Subscribe
                    </button>
                </form>
            </div>

            <div className="mt-8 md:mt-0 md:ml-12">
                <img
                    src={newslatter_1}
                    alt="Farmer"
                    className="h-[23rem] object-contain"
                />
            </div>
        </div>
    );
};

export default Newsletter;
