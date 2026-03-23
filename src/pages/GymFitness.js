import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const categories = [
  { id: 1, name: 'Treadmills', image: 'https://www.maxprofitness.in/cdn/shop/products/MP9002_2048x2048.jpg?v=1680949424', link: '/gym-treadmills' },
  { id: 2, name: 'Ellipticals', image: 'https://welcarefitness.com/image/cache/catalog/WCE31%20elliptical%20trainer-1000x1000.jpg', link: '/gym-ellipticals' },
  { id: 3, name: 'Bikes', image: 'https://www.maxprofitness.in/cdn/shop/products/61VvpDyah_L._SL1500_2048x2048.jpg?v=1681792456', link: '/gym-exercise-bikes' },
  { id: 4, name: 'Rowers', image: 'https://welcarefitness.com/image/cache/catalog/FM6800-1000x1000.jpg', link: '/rowers' },
  { id: 5, name: 'Stair Climbers', image: 'https://www.maxprofitness.in/cdn/shop/products/LT02-1_2048x2048.jpg?v=1681370547', link: '/stair-climbers' },
  { id: 6, name: 'Benches and Rack', image: 'https://welcarefitness.com/image/cache/catalog/WR018%20STRETCH%20TRAINER-1000x1000.jpg', link: '/benches' }
];

const GymFitness = () => {
  return (
    <>
      <Helmet>
        <title>Gym Fitness Equipment - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Professional grade gym equipment for commercial and home use" />
      </Helmet>

      {/* Hero Section */}
      <section id="hero" style={{
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1075&auto=format&fit=crop) center/cover no-repeat',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container" style={{ width: '100%' }}>
          <div className="hero-content">
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Transform Your Fitness Journey</h1>
            <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>Premium gym equipment and accessories designed to help you achieve your fitness goals. Professional quality for home and commercial use.</p>
          </div>
        </div>
      </section>

      {/* Categories Slider */}
      <section className="featured-categories" style={{ padding: '60px 20px', background: '#f9f9f9', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Categories</h2>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            style={{ padding: '10px' }}
          >
            {categories.map((category) => (
              <SwiperSlide key={category.id}>
                <div className="category-card" style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 5px 15px rgba(0,0,0,0.08)', transition: 'transform 0.3s', padding: '1rem' }}>
                  <img src={category.image} alt={category.name} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div className="category-info" style={{ marginTop: '1rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{category.name}</h3>
                    <Link to={category.link} className="btn" style={{ display: 'inline-block', background: '#0943a1', color: '#fff', padding: '0.6rem 1.2rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 600 }}>View All</Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
};

export default GymFitness;