import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
  { id: 1, name: 'Rahul Sharma', location: 'Mumbai', text: 'The quality of MaxPro equipment is outstanding. My home gym is now complete with their treadmill and dumbbell set. The delivery was prompt and setup was easy.' },
  { id: 2, name: 'Priya Patel', location: 'Delhi', text: 'Excellent customer service and fast delivery. I had an issue with my order and their support team resolved it within hours. Highly recommended!' },
  { id: 3, name: 'Vikram Singh', location: 'Bangalore', text: 'Best prices for premium quality gym equipment in India. I compared many stores before purchasing and MaxPro offered the best value for money.' }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="testimonials" style={{ padding: '60px 20px', background: '#f9f9f9', textAlign: 'center' }}>
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonial-slider" style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          <div className="testimonial" style={{ background: '#fff', borderRadius: '12px', padding: '30px 20px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>{testimonials[current].text}</p>
            <div className="customer" style={{ marginTop: '15px' }}>
              <h4 style={{ fontSize: '1.2rem', color: '#222' }}>{testimonials[current].name}</h4>
              <span style={{ color: '#777', fontSize: '0.95rem' }}>{testimonials[current].location}</span>
            </div>
          </div>
          <div className="testimonial-nav" style={{ marginTop: '20px' }}>
            <button onClick={prev} style={{ background: '#007bff', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', margin: '0 10px', cursor: 'pointer', fontSize: '1rem' }}>
              <FaChevronLeft />
            </button>
            <button onClick={next} style={{ background: '#007bff', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', margin: '0 10px', cursor: 'pointer', fontSize: '1rem' }}>
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;