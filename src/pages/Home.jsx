import { Helmet } from "react-helmet-async"; // npm i react-helmet-async
import OfferStrip from "../components/OfferStrip";
import HeroGG from "../components/HeroGG";
import CategoryChips from "../components/CategoryChips";
import CategoryCards from "../components/CategoryCards";
import NewArrivals from "../components/NewArrivals";
import PromoBanner from "../components/PromoBanner";
import BestSellers from "../components/BestSellers";
import Testimonials from "../components/Testimonials";
import USPStrip from "../components/USPStrip";

export default function Home() {
  const onAdd = (p) => console.log("Add to cart:", p.name);

  return (
    <main id="main">
      {/* SEO */}
      <Helmet>
        <title>Laddu Gopal Dresses, Jewelry & Festival Sets | Gopal Glow</title>
        <meta
          name="description"
          content="Premium Laddu Gopal dresses, mukuts, bansuris & festival sets. Hand-finished, fast shipping pan-India. Shop premium Indian devotional designs."
        />
        <link rel="canonical" href="https://www.gopalglow.in/" />
        <meta property="og:title" content="Gopal Glow — Divine Looks for Laddu Gopal" />
        <meta property="og:description" content="Designer dresses & jewelry • Premium quality • Fast shipping • UPI/COD" />
      </Helmet>

      <OfferStrip />
      <HeroGG />
      <CategoryChips />
      <CategoryCards />
      <NewArrivals onAdd={onAdd} />
      <PromoBanner />
      <BestSellers onAdd={onAdd} />
      <Testimonials />
      <USPStrip />
      <div className="h-10" />
    </main>
  );
}
