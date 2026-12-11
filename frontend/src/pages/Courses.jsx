import React, { useRef } from "react";
import ThreeSteps from "../components/courses/ThreeSteps";
import PopularLinks from "../components/courses/PopularLinks";
import HiringTraining from "../components/courses/HiringTraining";
import CoursesHero from "../components/courses/CoursesHero";
import CourseCatalog from "../components/courses/CourseCatalog";

const Courses = () => {
  const scrollRef = useRef(null);

  const handleSelectChange = () => {
    scrollRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      <CoursesHero handleSelectChange={handleSelectChange} />

      <div
        ref={scrollRef}
        className="scroll-mt-24 max-w-7xl mx-auto px-6 py-16"
      >
        <CourseCatalog showControls />
      </div>

      <ThreeSteps />
      <PopularLinks />
      <HiringTraining handleSelectChange={handleSelectChange} />
    </div>
  );
};

export default Courses;
