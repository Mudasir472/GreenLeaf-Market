import { useEffect, useState } from "react";
import bgimage from "../assets/images/carosal_bg.jpg"
import caro_1 from "../assets/images/caro_1.png"
import caro_2 from "../assets/images/caro_2.png"
const slides = [
    { image: caro_1 },
    { image: caro_2 },
];

const Carousel = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div
            className="w-full h-[29rem] bg-cover bg-center flex items-center justify-center relative text-white"
            style={{ backgroundImage: `url(${bgimage})` }}
        >
            <div className="container text-black flex items-center justify-between  mx-auto relative z-10 duration-700">
                <div className="left w-[39%]">
                    <h2 className="text-5xl font-bold"> Try Best <span className="text-[#10A31F]">Organic</span> Products</h2>
                    <p className="mt-4">{"Visit our discount shop will get 30% off every organic products, fruits and vagetables"}</p>
                    <button className="cursor-pointer mt-5 border rounded-3xl px-[12px] py-[8px] w-[122px] bg-[#FDD057] font-medium ">Shop Now</button>
                </div>
                {/* <div className="right">
                    <img className="h-[262px]" src={caro_1} alt="" />
                </div> */}
                <div className="right">
                    <img className="h-[262px] transition duration-500" src={slides[index]?.image} alt={`Slide ${index + 1}`} />
                </div>
            </div>

            {/* Optional Dots */}
            <div className="absolute bottom-5 flex justify-center gap-2 z-10">
                {slides.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full cursor-pointer ${index === i ? "bg-white" : "bg-gray-400"
                            }`}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default Carousel;
