import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import Banner from "~/components/Banner";
import Feature from "~/components/Feature";
import Footer from "~/components/Footer";
import Pricing from "~/components/Pricing";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ATS Resume Analyzer" },
    { name: "description", content: "ATS Resume Analyzer" },
  ];
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <Feature />
      <Pricing/>
      <Footer/>
    </>
  );
}
