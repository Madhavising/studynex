import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe('pk_test_51RJDkEPn0h3MqGEaMo69dM9N0EplirGByiHmtuMenYkNfqsaBPwTM5mtlhk0nZy3c2no5lxVgAG3Fpp7DRvKJn8P00dQVTvxDQ'); // Replace with your Stripe publishable key

const CheckoutForm = () => {
  const navigate = useNavigate();

  const handleCheckout = async () => {
    const res = await fetch('http://localhost:4242/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 50 }) // $50
    });

    const data = await res.json();
    const stripe = await stripePromise;

    const result = await stripe.redirectToCheckout({
      sessionId: data.id,
    });

    if (result.error) {
      alert(result.error.message);
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Buy Premium</h2>
      <p>Price: $50</p>
      <button onClick={handleCheckout}>Pay Now</button>
    </div>
  );
};

export default function StripeCheckout() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
