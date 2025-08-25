
import bannerbg1 from "../assets/images/bannerbg1.jpg"
import bannerbg2 from "../assets/images/bannerbg2.jpg"
import bannerImg1 from "../assets/images/bannerImg1.png"
import bannerImg2 from "../assets/images/bannerImg2.png"

import leafBanner from "../assets/images/LeafBanner.png"

const promos = [
    {
        id: 1,
        badge: "New Arrival",
        heading: "Organic Raw Green Beans & Seed",
        sub: "Get 40% Discount For New Arrival",
        percentColor: "bg-[#FFF4B0]/80",
        gradientFrom: "#FFFEE6",
        gradientTo: "#F3FEE9",
        btnText: "Shop Now",
        bannerbg: bannerbg1,
        img: bannerImg1,
        deco: leafBanner,
    },
    {
        id: 2,
        badge: "Hot Deals",
        heading: "Organic Fruits And Vegetables",
        sub: "Get 30% Discount For New Arrival",
        percentColor: "bg-[#FFF4B0]/80",
        gradientFrom: "#EEF8FF",
        gradientTo: "#FFEFEF",
        btnText: "Shop Now",
        bannerbg: bannerbg2,
        img: bannerImg2,
        deco: null, 
    },
];

export default function Banner12() {
    return (
        <section className="mx-auto container  py-[4rem] grid gap-6 md:grid-cols-2">
            {promos.map(
                ({
                    id,
                    badge,
                    heading,
                    sub,
                    percentColor,
                    gradientFrom,
                    gradientTo,
                    btnText,
                    bannerbg,
                    img,
                    deco,
                }) => (
                    <article
                        key={id}
                        style={{
                            backgroundImage: `
                url(${bannerbg}),
                linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                            backgroundSize: "cover, cover",
                        }}
                        className="relative overflow-hidden rounded-0 p-8 md:p-12 flex flex-col md:flex-row items-center"
                    >
                        {deco && (
                            <img
                                src={deco}
                                alt=""
                                aria-hidden
                                className="absolute -right-8 -top-6 w-36 md:w-48 pointer-events-none select-none"
                            />
                        )}

                        <div className="max-w-md space-y-6">
                            <span
                                className={`inline-block px-4 py-1 text-sm font-semibold rounded ${percentColor}`}
                            >
                                ✯ {badge} ✯
                            </span>

                            <h2 className="text-2xl w-[65%] md:text-3xl font-bold leading-tight">
                                {heading}
                            </h2>

                            <p className="text-lg font-medium">{sub}</p>

                            <button className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 transition-colors text-black font-semibold px-8 py-3 rounded-full text-lg">
                                <i class="bi bi-basket2-fill text-xl"></i>
                                {btnText}
                            </button>
                        </div>

                        <img
                            src={img}
                            alt={heading}
                            className="w-64 md:w-80 lg:w-88 object-contain md:absolute md:bottom-4 md:right-10"
                        />
                    </article>
                )
            )}
        </section>
    );
}
