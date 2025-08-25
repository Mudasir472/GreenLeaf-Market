import React from 'react';
import FeaturedProductCard from './FeaturedProductCard';

import img1 from "../assets/images/pro1.jpg"
import img2 from "../assets/images/pro2.jpg"
import img3 from "../assets/images/pro3.jpg"
import img4 from "../assets/images/pro4.jpg"

const featuredItems = [
    {
        discount: 40,
        image: img1,
        weight: '500 Gm',
        name: 'Local Organic Green Broccoli',
        price: 29.00,
        oldPrice: 26.00,
    },
    {
        discount: 40,
        image: img2,
        weight: '500 Gm',
        name: 'Local Organic Green Broccoli',
        price: 16.00,
        oldPrice: 26.00,
    },
    {
        discount: 40,
        image: img3,
        weight: '500 Gm',
        name: 'Local Organic Green Broccoli',
        price: 11.00,
        oldPrice: 16.00,
    },
    {
        discount: 40,
        image: img4,
        weight: '500 Gm',
        name: 'Fresh Packaged Red Tomato',
        price: 10.50,
        oldPrice: 12.00,
    },
    {
        discount: 40,
        image: img2,
        weight: '500 Gm',
        name: 'Local Organic Green Broccoli',
        price: 16.00,
        oldPrice: 26.00,
    },
    {
        discount: 40,
        image: img3,
        weight: '500 Gm',
        name: 'Local Organic Green Broccoli',
        price: 11.00,
        oldPrice: 16.00,
    },
    {
        discount: 40,
        image: img4,
        weight: '500 Gm',
        name: 'Fresh Packaged Red Tomato',
        price: 10.50,
        oldPrice: 12.00,
    },
];

const PopularProducts = () => {
    return (
        <section className="py-[1rem] my-[4rem] container mx-auto bg-gray-50">
            <h2 className="text-3xl my-[2rem] font-bold text-gray-900">
                Popular <span className="text-green-600">Products</span> <span>⭐</span>
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 justify-items-center">
                {featuredItems.map((item, index) => (
                    <FeaturedProductCard key={index} {...item} />
                ))}
            </div>
        </section>
    );
};

export default PopularProducts;
