import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Treadmills', image: 'https://welcarefitness.com/image/cache/catalog/WC2199-1000x1000.jpg', link: '/home-treadmills' },
  { id: 2, name: 'Ellipticals', image: 'https://5.imimg.com/data5/YM/UI/MY-17243374/selection_014-500x500.png', link: '/home-ellipticals' },
  { id: 3, name: 'Strength and Benches', image: 'https://welcarefitness.com/image/cache/catalog/WC4409%20%20%20HOME%20GYM-1000x1000.jpg', link: '/strength' },
  { id: 4, name: 'Bikes', image: 'https://welcarefitness.com/image/cache/catalog/SD01%20SMART%20AI%20BIKE-1000x1000.jpg', link: '/home-exercise-bikes' }
];

const CategoriesSlider = () => {
  return (
    <section className="featured-categories" style={{ padding: '80px 0', background: '#f8f9fa', textAlign: 'center' }}>
      <div className="container">
        <h2 className="section-title">Categories</h2>
        <div className="categories-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(250px, 1fr))', gap: '30px' }}>
          {categories.map((category) => (
            <div key={category.id} className="category-card" style={{ position: 'relative', height: '350px', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', transition: 'all 0.4s ease' }}>
              <img src={category.image} alt={category.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
              <div className="category-info" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '25px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', color: 'white', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>{category.name}</h3>
                <Link to={category.link} className="btn" style={{ background: 'transparent', border: '2px solid white', color: 'white', padding: '10px 25px', borderRadius: '30px', fontWeight: 600, textDecoration: 'none', display: 'inline-block', opacity: 0, transform: 'translateY(20px)', transition: 'all 0.4s ease' }}>View All</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .category-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }
        .category-card:hover img {
          transform: scale(1.1);
        }
        .category-card:hover .category-info .btn {
          opacity: 1;
          transform: translateY(0);
        }
        @media (max-width: 1199px) {
          .categories-grid {
            grid-template-columns: repeat(3, minmax(250px, 1fr));
          }
        }
        @media (max-width: 991px) {
          .categories-grid {
            grid-template-columns: repeat(2, minmax(250px, 1fr));
          }
        }
        @media (max-width: 576px) {
          .categories-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default CategoriesSlider;