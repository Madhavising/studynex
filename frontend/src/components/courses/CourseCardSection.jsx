import React from "react";
import CourseCard from "./CourseCard";

const CourseCardSection = () => {
  return (
    <div className="absolute bottom-[-100px] md:right-[-40px] md:w-[480px] w-full flex flex-col gap-4 md:justify-end">
      <CourseCard
        title="Door Supervisor Training"
        duration="6 days"
        price="£229.99"
        earningPotential="Up to £23 per hour"
        requirement="SIA Door Supervisor Licence"
        age="18+ years"
        link="/courses/checkout"
      />
      <CourseCard
        title="Security Guard Training"
        duration="4 days"
        price="£199.99"
        earningPotential="Up to £18 per hour"
        requirement="SIA Security Guard Licence"
        age="18+ years"
        link="/courses/checkout"
      />
      <CourseCard
        title="First Aid at Work"
        duration="3 days"
        price="£149.99"
        earningPotential="Boosts employability"
        requirement="Workplace First Aid Compliance"
        age="16+ years"
        link="/courses/checkout"
      />
    </div>
  );
};

export default CourseCardSection;
