import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, Fragment } from "react";
import { CartProvider } from "./state/cart.jsx";
import HeaderGG from "./components/HeaderGG.jsx";
import FooterGG from "./components/FooterGG.jsx";
import Home from "./pages/Home.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import CartPage from "./pages/CartPage.jsx";
import Checkout from "./pages/Checkout.jsx";
import NewArrivals from "./pages/NewArrivals.jsx";
import Collections from "./pages/Collections.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Profile from "./pages/Profile.jsx";
import DrawersGG, { openWishlist, openCart } from "./components/DrawersGG.jsx";
import Auth from "./pages/Auth.jsx";
import ShopHub from "./pages/ShopHub.jsx";



export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  return (
    <Fragment>
      <ScrollToTop />
      <HeaderGG />
      <main className="flex-1 min-h-[60vh] bg-neutral-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/new" element={<NewArrivals />} />
          <Route path="/collections" element={<Collections />} />
           <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
<Route path="/account" element={<Profile />} />
/ routes:
<Route path="/auth" element={<Auth />} />
// optional shortcuts:
<Route path="/login" element={<Auth />} />
<Route path="/signup" element={<Auth />} />
<Route path="/shop" element={<ShopHub />} />



        </Routes>
      </main>
      <DrawersGG />
      <FooterGG />
    </Fragment>
  );
}
