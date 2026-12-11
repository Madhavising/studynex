import React, { useRef } from "react";
import LicencesHero from "../components/licences/LicencesHero";
import LicenceSection from "../components/licences/LicenceSection";


const Licence = () => {
    const scrollRef = useRef(null);
  
    const handleSelectChange = (e) => {
      // When an option is selected, scroll the div into view
      if (scrollRef.current) {
        scrollRef.current.scrollIntoView({ behavior: "smooth" });
      }
    };
  return (
    <div>
      <div>
        <LicencesHero handleSelectChange={handleSelectChange}/>
      </div>
      <div>
        <LicenceSection scrollRef={scrollRef} />
      </div>
    </div>
  );
};

export default Licence;
