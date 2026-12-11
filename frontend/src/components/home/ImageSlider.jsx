import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const images = [
  "/assets/image1.png",
  "/assets/image2.png",
  "/assets/image3.png",
  "/assets/image4.png",
  "/assets/image5.png",
];

const ImageSlider = () => {
  const sliderRef = useRef(null);
  const autoScrollRef = useRef(null);

  const resetAutoScroll = () => {
    clearInterval(autoScrollRef.current);
    autoScrollRef.current = setInterval(scrollRight, 5000);
  };

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 500;
      resetAutoScroll();
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth, scrollWidth } = sliderRef.current;
      if (scrollLeft + clientWidth >= scrollWidth) {
        sliderRef.current.scrollLeft = 0;
      } else {
        sliderRef.current.scrollLeft += 500;
      }
      resetAutoScroll();
    }
  };

  useEffect(() => {
    autoScrollRef.current = setInterval(scrollRight, 5000);
    return () => clearInterval(autoScrollRef.current);
  }, []);

  return (
    <section className="w-full py-10 bg-gray-100 flex flex-col md:flex-row items-center justify-between px-6 md:px-28">
      <div className="w-full md:w-1/3 flex flex-col text-center md:text-start ">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 text-black leading-tight uppercase">
          <span className="text-green-500">Success</span> <br /> Story
        </h2>
        <p className="text-base md:text-lg text-black mb-4">
          Discover our milestones and success stories that shape our journey.
        </p>
        <div className="flex justify-center md:justify-start gap-4 mt-4">
          <button
            onClick={scrollLeft}
            className="bg-green-500 p-3 md:p-4 rounded-full shadow-lg hover:bg-green-600 transition-all flex items-center justify-center"
          >
            <ChevronLeft size={24} className="text-black" />
          </button>
          <button
            onClick={scrollRight}
            className="bg-white p-3 md:p-4 rounded-full shadow-lg hover:bg-green-600 transition-all flex items-center justify-center"
          >
            <ChevronRight size={24} className="text-black" />
          </button>
        </div>
      </div>

      <div className="w-full md:w-2/3 relative overflow-hidden mt-6 md:mt-0">
        <div
          ref={sliderRef}
          className="flex gap-4 md:gap-8 overflow-x-auto no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: "none" }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="min-w-[250px] sm:min-w-[300px] md:min-w-[400px] lg:min-w-[350px] bg-white shadow-xl rounded-xl overflow-hidden border border-gray-200"
            >
              <img
                src={image}
                className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover"
                alt={`Slide ${index + 1}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageSlider;
