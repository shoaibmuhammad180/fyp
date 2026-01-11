import Header from "../Components/Header/Header";
import Hero from "../Components/LandingPage/Hero";
import BrowseByCategories from "../Components/LandingPage/BrowseByCategories";
import NewArrivals from "../Components/LandingPage/NewArrivals";
import TopSelling from "../Components/LandingPage/TopSelling";
import Reviews from "../Components/Reviews";
import Footer from "../Components/Footer";

const reviews = [
  {
    name: "Anwar Khan",
    review: "Loved the quality and comfort of the hoodie!",
    rating: "5",
  },
  {
    name: "Qalandar",
    review: "Great fitting and fabric, totally worth the price!",
    rating: "5",
  },
  {
    name: "Sadiq rehman",
    review: "Soft material and trendy design. Will buy again!",
    rating: "5",
  },
  {
    name: "Tariq Khan",
    review: "Color is exactly like the picture. Very happy!",
    rating: "5",
  },
];

const LandingPage = () => {
  return (
    <>
      <Header />
      <Hero />
      <NewArrivals />
      <TopSelling />
      <BrowseByCategories />
      <Reviews heading={"OUR HAPPY CUSTOMERS"} reviews={reviews} />
      <Footer />
    </>
  );
};

export default LandingPage;
