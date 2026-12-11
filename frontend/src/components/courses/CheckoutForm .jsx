// import React, { useState } from "react";
// import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

// const CheckoutForm = () => {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     address1: "",
//     address2: "",
//     city: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Form Submitted Successfully!");
//   };

//   return (
//     <div className="w-full bg-gray-200">
//     <div className="max-w-6xl mx-auto  p-8 text-black min-h-screen flex flex-col gap-6">
//       <div className="text-center mt-16">
//         <h2 className="text-3xl font-bold mb-2">Secure Checkout 🔒</h2>
//         <p className="text-gray-500">Your seat is reserved. Complete your booking in 14:54</p>
//       </div>

//       <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         <div className="md:col-span-2 bg-white text-black p-8 shadow-lg rounded-xl">
//           <h3 className="text-2xl font-semibold mb-6">Your Details</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
//               <FaUser className="text-gray-500 text-lg mr-3" />
//               <input type="text" name="firstName" placeholder="First name" className="w-full focus:outline-none" value={formData.firstName} onChange={handleChange} required />
//             </div>
//             <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
//               <FaUser className="text-gray-500 text-lg mr-3" />
//               <input type="text" name="lastName" placeholder="Last name" className="w-full focus:outline-none" value={formData.lastName} onChange={handleChange} required />
//             </div>
//           </div>
//           <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
//             <FaEnvelope className="text-gray-500 text-lg mr-3" />
//             <input type="email" name="email" placeholder="Email address" className="w-full focus:outline-none" value={formData.email} onChange={handleChange} required />
//           </div>
//           <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
//             <FaPhone className="text-gray-500 text-lg mr-3" />
//             <input type="tel" name="phone" placeholder="Mobile number" className="w-full focus:outline-none" value={formData.phone} onChange={handleChange} required />
//           </div>

//           <h3 className="text-2xl font-semibold mt-8">Billing Address</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
//             <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
//               <FaMapMarkerAlt className="text-gray-500 text-lg mr-3" />
//               <input type="text" name="postcode" placeholder="Postcode" className="w-full focus:outline-none" value={formData.postcode} onChange={handleChange} required />
//             </div>
//             <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
//               <input type="text" name="address1" placeholder="Address line 1" className="w-full focus:outline-none" value={formData.address1} onChange={handleChange} required />
//             </div>
//           </div>
//           <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
//             <input type="text" name="address2" placeholder="Address line 2" className="w-full focus:outline-none" value={formData.address2} onChange={handleChange} />
//           </div>
//           <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
//             <input type="text" name="city" placeholder="City / Town" className="w-full focus:outline-none" value={formData.city} onChange={handleChange} required />
//           </div>
//           <button type="submit" className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">Submit</button>
//         </div>

//         <div className="bg-white text-black p-8 shadow-lg rounded-xl">
//           <h3 className="text-2xl font-semibold mb-6">Order Summary</h3>
//           <div className="bg-yellow-100 h-64 p-6 rounded-lg">
//             <p className="font-medium text-lg">Door Supervisor Training</p>
//             <p className="text-gray-600 text-sm">Mon 24th Feb 2025 - Sat 1st Mar 2025</p>
//             <p className="font-bold mt-2 text-2xl">£229.99 <span className="line-through text-gray-500 text-lg">£260.99</span></p>
//             <p className="text-green-600 font-semibold text-sm">You're saving £31.00</p>
//           </div>
//           <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">Apply Promo or Referral Code</button>
//           <p className="font-semibold mt-4 text-lg">Order Total: £229.99</p>
//         </div>
//       </form>
//     </div>

//     </div>
//   );
// };

// export default CheckoutForm;

import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51RJDkEPn0h3MqGEaMo69dM9N0EplirGByiHmtuMenYkNfqsaBPwTM5mtlhk0nZy3c2no5lxVgAG3Fpp7DRvKJn8P00dQVTvxDQ');



const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    postcode: "",
    address1: "",
    address2: "",
    city: "",
  });

  const [selectedCourse, setSelectedCourse] = useState("doorSupervisor");

  const courseOptions = {
    doorSupervisor: {
      title: "Door Supervisor Training",
      date: "Mon 24th Feb 2025 - Sat 1st Mar 2025",
      price: 229.99,
      originalPrice: 260.99,
    },
    firstAid: {
      title: "First Aid at Work",
      date: "Mon 10th Mar 2025 - Wed 12th Mar 2025",
      price: 149.99,
      originalPrice: 180.99,
    },
    cctv: {
      title: "CCTV Operator Training",
      date: "Mon 17th Mar 2025 - Wed 19th Mar 2025",
      price: 199.99,
      originalPrice: 229.99,
    },
  };

  const course = courseOptions[selectedCourse];
  const savings = (course.originalPrice - course.price).toFixed(2);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
  };

  const handlePayment = async () => {
    for (let key in formData) {
      if (key !== "address2" && !formData[key]) {
        alert("Please fill all required fields.");
        return;
      }
    }

    try {
      const res = await fetch("http://localhost:4242/api/payments/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formData,
          course: {
            title: course.title,
            price: course.price,
          },
        }),
      });

      const data = await res.json();
      const stripe = await stripePromise;

      const result = await stripe.redirectToCheckout({
        sessionId: data.id,
      });

      if (result.error) {
        alert(result.error.message);
      }
    } catch (err) {
      alert("Payment error: " + err.message);
    }
  };

  return (
    <div className="w-full bg-gray-200">
      <div className="max-w-6xl mx-auto p-8 text-black min-h-screen flex flex-col gap-6">
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold mb-2">Secure Checkout 🔒</h2>
          <p className="text-gray-500">
            Your seat is reserved. Complete your booking in 14:54
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="md:col-span-2 bg-white text-black p-8 shadow-lg rounded-xl">
            {/* Course Selector */}
            <div className="mb-6">
              <label className="block font-semibold mb-2">Select Course</label>
              <select
                className="w-full border border-gray-300 p-3 rounded-lg"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >
                <option value="doorSupervisor">Door Supervisor Training</option>
                <option value="firstAid">First Aid at Work</option>
                <option value="cctv">CCTV Operator Training</option>
              </select>
            </div>

            <h3 className="text-2xl font-semibold mb-6">Your Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
                <FaUser className="text-gray-500 text-lg mr-3" />
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  className="w-full focus:outline-none"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
                <FaUser className="text-gray-500 text-lg mr-3" />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  className="w-full focus:outline-none"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
              <FaEnvelope className="text-gray-500 text-lg mr-3" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="w-full focus:outline-none"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
              <FaPhone className="text-gray-500 text-lg mr-3" />
              <input
                type="tel"
                name="phone"
                placeholder="Mobile number"
                className="w-full focus:outline-none"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <h3 className="text-2xl font-semibold mt-8">Billing Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
                <FaMapMarkerAlt className="text-gray-500 text-lg mr-3" />
                <input
                  type="text"
                  name="postcode"
                  placeholder="Postcode"
                  className="w-full focus:outline-none"
                  value={formData.postcode}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm">
                <input
                  type="text"
                  name="address1"
                  placeholder="Address line 1"
                  className="w-full focus:outline-none"
                  value={formData.address1}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
              <input
                type="text"
                name="address2"
                placeholder="Address line 2"
                className="w-full focus:outline-none"
                value={formData.address2}
                onChange={handleChange}
              />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg p-3 bg-white shadow-sm mt-4">
              <input
                type="text"
                name="city"
                placeholder="City / Town"
                className="w-full focus:outline-none"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
            >
              Submit
            </button>
          </div>

          {/* Dynamic Order Summary */}
          <div className="bg-white text-black p-8 shadow-lg rounded-xl">
            <h3 className="text-2xl font-semibold mb-6">Order Summary</h3>
            <div className="bg-yellow-100 h-64 p-6 rounded-lg">
              <p className="font-medium text-lg">{course.title}</p>
              <p className="text-gray-600 text-sm">{course.date}</p>
              <p className="font-bold mt-2 text-2xl">
                £{course.price.toFixed(2)}{" "}
                <span className="line-through text-gray-500 text-lg">
                  £{course.originalPrice.toFixed(2)}
                </span>
              </p>
              <p className="text-green-600 font-semibold text-sm">
                You're saving £{savings}
              </p>
            </div>
            <button
              type="button"
              onClick={handlePayment}
              className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Proceed to Payment
            </button>

            <p className="font-semibold mt-4 text-lg">
              Order Total: £{course.price.toFixed(2)}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutForm;
