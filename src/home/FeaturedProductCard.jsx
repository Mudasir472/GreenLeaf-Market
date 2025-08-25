import React from 'react';

const FeaturedProductCard = ({ discount, image, weight, name, price, oldPrice }) => {
    return (
        <div
            style={{
                backgroundImage: 'linear-gradient(180deg, #fff 0%, #f9fff6 100%)',
            }}
            className="group border border-transparent hover:border-green-600 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 relative w-full max-w-xs"
        >
            <div className="absolute top-4 left-4 bg-orange-500 text-white text-sm font-bold px-2 py-1 rounded z-10 " >
                {discount}% OFF
            </div>
            <img src={image} alt={name} className="h-32 mx-auto object-contain transform transition-transform duration-300 group-hover:scale-110 will-change-transform relative z-0" />
            <p className="text-gray-500 text-sm text-center mt-4">{weight}</p>

            <h2 className="text-center font-semibold text-lg text-black group-hover:text-green-600 rounded-md px-2 inline-block transition-all duration-300">
                {name}
            </h2>

            <div className="flex justify-center mt-2 text-orange-500">
                {Array(5)
                    .fill(0)
                    .map((_, idx) => (
                        <span key={idx}>★</span>
                    ))}
            </div>
            <div className="text-center mt-2">
                <span className="text-xl font-bold text-black">${price}</span>
                <span className="text-gray-400 line-through ml-2">${oldPrice}</span>
            </div>
            <button className="bg-green-500 text-white rounded-full px-6 py-2 mt-4 w-full hover:bg-green-600 transition-all">
                Add To Cart
            </button>
        </div>
      

    );
};

export default FeaturedProductCard;
