import React from "react";

const CourseDetails = () => {
  return (
    <div className="w-full bg-gray-100">
      <div className="max-w-4xl w-full  mx-auto p-6">
        {/* Course Introduction */}
        <section className="bg-white   shadow-lg rounded-xl p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            What will I learn on the course?
          </h2>
          <p className="text-lg text-gray-600">
            This six-day course is divided into four units covering everything
            from legal aspects to the latest physical intervention techniques.
          </p>
        </section>

        {/* Course Units */}
        <section className="bg-white shadow-lg rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-green-600">
            Unit 1: Working in the Private Security Industry
          </h3>
          <ul className="list-disc list-inside text-gray-700 mt-2">
            <li>Private Security Industry: Legal Aspects</li>
            <li>Health and Safety for Security Operatives</li>
            <li>Fire Safety Awareness</li>
            <li>Emergency Procedures</li>
            <li>Communication Skills and Customer Care</li>
          </ul>
        </section>

        <section className="bg-white shadow-lg rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-green-600">
            Unit 2: Working as a Door Supervisor
          </h3>
          <ul className="list-disc list-inside text-gray-700 mt-2">
            <li>Behavioral Standards</li>
            <li>Civil and Criminal Law</li>
            <li>Searching & Arrest Procedures</li>
            <li>Drugs Awareness & Incident Reporting</li>
            <li>Emergency Procedures</li>
          </ul>
        </section>

        <section className="bg-white shadow-lg rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-green-600">
            Unit 3: Conflict Management within the Private Security Industry
          </h3>
          <ul className="list-disc list-inside text-gray-700 mt-2">
            <li>Understanding Conflict</li>
            <li>Effective Communication Techniques</li>
            <li>Defusing Conflict Situations</li>
            <li>Personal Safety Awareness</li>
            <li>Recording and Reporting Incidents</li>
          </ul>
        </section>

        <section className="bg-white shadow-lg rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-green-600">
            Unit 4: Physical Intervention Skills
          </h3>
          <ul className="list-disc list-inside text-gray-700 mt-2">
            <li>Legal and Professional Considerations</li>
            <li>Risks of Physical Intervention</li>
            <li>Non-aggressive Physical Skills</li>
            <li>Teamwork in Physical Intervention</li>
            <li>Post-Incident Procedures</li>
          </ul>
        </section>

        <section className="bg-white shadow-lg rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-green-600">
            Unit 5: CCTV Operations (Public Space Surveillance)
          </h3>
          <ul className="list-disc list-inside text-gray-700 mt-2">
            <li>Roles and Responsibilities of CCTV Operators</li>
            <li>Codes of Practice and Operational Procedures</li>
            <li>Privacy and Data Protection Issues</li>
            <li>Monitoring and Recording Systems</li>
            <li>Dealing with Incidents</li>
          </ul>
        </section>

        {/* Video Section */}
        <section className="bg-white shadow-lg rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            How to get your Door Supervisor Licence
          </h3>
          <p className="text-gray-600 text-lg">
            Follow these simple steps to get your licence:
          </p>
          <ol className="list-decimal list-inside text-gray-700 mt-2">
            <li>Pass the Door Supervisor Course</li>
            <li>Complete the application on the SIA's website</li>
            <li>Receive your 3-year licence</li>
          </ol>
          <div className="mt-4">
            <iframe
              className="w-full h-64 rounded-lg"
              src="https://www.youtube.com/embed/Zj-XFUN-lBE"
              title="Getting Your SIA Licence"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* Criminal Record Check */}
        {/* <section className="bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-xl font-semibold text-red-600 mb-2">
          Can I get an SIA Licence with a criminal record?
        </h3>
        <p className="text-gray-600">
          Use the tool below to check your eligibility.
        </p>
        <div className="mt-4">
          <iframe
            className="w-full h-80 rounded-lg"
            src="https://StudyNex/criminal-record-tool"
            title="Criminal Record Tool"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </section> */}
      </div>
    </div>
  );
};

export default CourseDetails;
