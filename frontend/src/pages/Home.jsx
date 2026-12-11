import React, { useRef } from "react";

import HeroSection from "../components/home/HeroSection";
import ImageSlider from "../components/home/ImageSlider";
import Testimonial from "../components/home/Testimonial";
import Features from "../components/home/Features";
import CourseCatalog from "../components/courses/CourseCatalog";
import HowToGetCertified from "../components/home/HowToGetLice";

const Home = () => {
  const scrollRef = useRef(null);

  const handleSelectChange = () => {
    scrollRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen w-full overflow-hidden  text-white ">
      {/* HERO */}
      <HeroSection handleSelectChange={handleSelectChange} />

      {/* COURSES */}
      <section
        ref={scrollRef}
        className="scroll-mt-20 w-full py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <CourseCatalog />
        </div>
      </section>

      {/* FEATURES */}
      <section className="w-full">
        <Features />
      </section>

      {/* how to get certified */}
      <section>
        <HowToGetCertified />
      </section>

      {/* IMAGE SLIDER */}
      <section className="w-full ">
        <ImageSlider />
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full ">
        <Testimonial />
      </section>
    </main>
  );
};

export default Home;
