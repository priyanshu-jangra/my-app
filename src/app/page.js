
import Footer from "@/coman/Footer";
import Header from "@/coman/Header";
import Arrvals from "@/components/home/Arrvals";
import Collection from "@/components/home/Collection";
import Hero from "@/components/home/Hero";
import Ready from "@/components/home/Ready";
import Seller from "@/components/home/Seller";
import Shop from "@/components/home/Shop";

import Image from "next/image";

export default function Home() {
  return (
    <>
    <Header/>
    <Hero/>
    <Arrvals/>
    <Ready/>
    <Collection/>
    <Shop/>
    <Seller/>
    <Footer/>
   
    </>
  );
}
