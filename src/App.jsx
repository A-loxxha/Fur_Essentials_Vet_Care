import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";

import NavBar from "./components/NavBar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import ProductDetails from "./pages/ProductDetails";
import Store from "./pages/Store";
import Services from "./pages/Services";
import Checkout from "./pages/Checkout";
import ServiceDetails from "./pages/ServiceDetails";
import About from "./pages/About";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App(){
  return(
    <>
      <ScrollToTop/>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/store" element={<Store/>}/>
        <Route path="/serve" element={<ServiceDetails/>}/>
        <Route path="/store/:_id" element={<ProductDetails/>} />
        <Route path="/checkout" element={<Checkout/>}/>
      </Routes>
      <Footer/>
    </>
  )
}