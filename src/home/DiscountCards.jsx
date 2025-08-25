import React from 'react';

import discountBg1 from "../assets/images/discountBg1.png"
import discountBg2 from "../assets/images/discountBg2.png"
import discountBg3 from "../assets/images/discountBg3.png"

const discountData = [
    {
        discount: '20% Off',
        title: 'Daily Breakfast Items & Beverages',
        bgImage: discountBg1
    },
    {
        discount: '40% Off',
        title: 'Healthy Organic Dry Gains Foods',
        bgImage: discountBg2
    },
    {
        discount: '30% Off',
        title: 'New Pet Arrivals Food & Accessories',
        bgImage: discountBg3
    },
];

const DiscountCards = () => {
    return (
        <div className="grid my-[3rem] container mx-auto grid-cols-1 md:grid-cols-3 gap-6  py-10">
            {discountData.map((item, idx) => (
                <div
                    key={idx}
                    className="rounded-2xl shadow-lg p-6 bg-white flex flex-col justify-between h-[521px] bg-no-repeat bg-bottom bg-contain"
                    style={{ backgroundImage: `url(${item.bgImage})` }}
                >
                    <div>
                        <h2 className="text-yellow-500 text-2xl font-bold">{item.discount}</h2>
                        <h3 className="text-gray-900 text-xl font-bold mt-2">{item.title}</h3>
                    </div>
                    <p className="text-gray-500 mt-4 flex items-center gap-1 font-medium cursor-pointer">
                        Buy Now <span className="text-xs">➤</span>
                    </p>
                </div>
            ))}
        </div>
    );
};

export default DiscountCards;
