import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const categories = [
  { id: 1, name: 'Treadmills', image: 'https://welcarefitness.com/image/cache/catalog/WC2199-1000x1000.jpg', link: '/home-treadmills' },
  { id: 2, name: 'Ellipticals', image: 'https://5.imimg.com/data5/YM/UI/MY-17243374/selection_014-500x500.png', link: '/home-ellipticals' },
  { id: 3, name: 'Strength and Benches', image: 'https://welcarefitness.com/image/cache/catalog/WC4409%20%20%20HOME%20GYM-1000x1000.jpg', link: '/strength' },
  { id: 4, name: 'Bikes', image: 'https://welcarefitness.com/image/cache/catalog/SD01%20SMART%20AI%20BIKE-1000x1000.jpg', link: '/home-exercise-bikes' }
];

const HomeFitness = () => {
  return (
    <>
      <Helmet>
        <title>Home Fitness Equipment - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Premium home fitness equipment for your home gym setup" />
      </Helmet>

      {/* Hero Section */}
      <section className="hero" style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        background: 'linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,0,0,0.5))',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        marginTop: '-70px',
        paddingTop: '70px',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80) no-repeat center center/cover',
          zIndex: -1
        }}></div>
        <div className="hero-content" style={{ maxWidth: '1200px', padding: '0 20px', position: 'relative', zIndex: 2 }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '20px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Home Fitness Equipment</h1>
          <p style={{ fontSize: '1.5rem', marginBottom: '30px' }}>Transform your home into a premium fitness center</p>
          <Link to="/home-treadmills" className="btn btn-primary">Shop Now</Link>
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
              1024: { slidesPerView: 4 }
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

export default HomeFitness;