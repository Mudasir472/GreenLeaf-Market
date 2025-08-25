import Articles from "../home/Articles";
import Banner12 from "../home/Banner12";
import Carousel from "../home/Carousel";
import CategorySlider from "../home/CategorySlider";
import DiscountCards from "../home/DiscountCards";
import FeaturedProducts from "../home/FeaturedProducts";
import Newsletter from "../home/Newsletter";
import PopularProducts from "../home/PopularProducts";
import Shipping from "../home/Shipping";
import TestimonialCarousel from "../home/TestimonialCarousel";

function Home() {
    return (<>

        <Carousel />
        <Shipping />
        <CategorySlider />
        <FeaturedProducts />
        <Banner12 />
        <PopularProducts />
        <DiscountCards />
        <TestimonialCarousel />
        <Articles />
        <Newsletter />
    </>);
}
export default Home;