import React from "react";
import ContactDetails from "../components/contact/ContactDetails";
// import ContactForm from "../components/contact/ContactForm"
import ContactUsForm from "../components/contact/ContactUsForm";

const Contact = () => {
  return (
    <div>
      <div className="mx-auto mt-10 flex w-11/12  flex-col justify-between gap-10 text-white lg:flex-row">
        {/* Contact Details */}
        <div className="lg:w-[40%]">
          <ContactDetails />
        </div>

        {/* Contact Form */}
        <div className="lg:w-[60%]">
          <ContactUsForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;
