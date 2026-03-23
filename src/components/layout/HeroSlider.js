import React, { useState, useEffect } from 'react';
import Button from '../common/Button';

const slides = [
  {
    id: 1,
    type: 'video',
    src: 'https://static.vecteezy.com/system/resources/previews/007/432/609/mp4/athletic-sports-man-and-woman-wearing-running-on-a-treadmill-energetic-female-athlete-training-in-the-gym-free-video.mp4',
    title: 'Home Fitness',
    description: 'Limited time offer on premium treadmills & gym equipment. Don\'t miss this opportunity!',
    buttonText: 'Shop Now',
    buttonLink: '/home-treadmills'
  },
  {
    id: 2,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    title: 'Premium Gym Equipment',
    description: 'Upgrade your fitness journey with our high-quality equipment designed for professional results',
    buttonText: 'Shop Now',
    buttonLink: '/gym-fitness'
  },
  {
    id: 3,
    type: 'image',
    src: 'https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg',
    title: 'New Arrivals',
    description: 'Check out our latest collection of cutting-edge fitness equipment',
    buttonText: 'Explore',
    buttonLink: '/accessories'
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="hero-slider" style={{ position: 'relative', width: '100%', height: 'calc(100vh - 80px)', overflow: 'hidden' }}>
      <div className="slider-container" style={{ position: 'relative', width: '100%', height: '100%' }}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 1s ease-in-out'
            }}
          >
            <div className="slide-bg" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
              {slide.type === 'video' ? (
                <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
                  <source src={slide.src} type="video/mp4" />
                </video>
              ) : (
                <img src={slide.src} alt={slide.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              )}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.4))' }}></div>
            </div>
            <div className="slide-content" style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', width: '90%', padding: '2rem', color: 'white', textAlign: 'center', top: '50%', transform: 'translateY(-50%)', margin: '0 auto' }}>
              <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, marginBottom: '1.5rem', textShadow: '2px 2px 8px rgba(0,0,0,0.5)' }}>{slide.title}</h2>
              <p style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', marginBottom: '2.5rem', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>{slide.description}</p>
              <Button variant="accent">{slide.buttonText}</Button>
            </div>
          </div>
        ))}
        <div className="slider-controls" style={{ position: 'absolute', top: '50%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'space-between', padding: '0 2rem', zIndex: 10 }}>
          <button onClick={prevSlide} style={{ background: 'rgba(255,255,255,0.3)', border: 'none', width: '60px', height: '60px', borderRadius: '50%', cursor: 'pointer', color: 'white' }}>‹</button>
          <button onClick={nextSlide} style={{ background: 'rgba(255,255,255,0.3)', border: 'none', width: '60px', height: '60px', borderRadius: '50%', cursor: 'pointer', color: 'white' }}>›</button>
        </div>
        <div className="slider-dots" style={{ position: 'absolute', bottom: '3rem', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '12px', zIndex: 10 }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: index === currentSlide ? 'white' : 'rgba(255,255,255,0.5)',
                border: 'none',
                cursor: 'pointer',
                transform: index === currentSlide ? 'scale(1.3)' : 'scale(1)',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;