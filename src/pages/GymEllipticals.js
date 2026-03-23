import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';
import '../styles/GymEllipticals.css';



const GymEllipticals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('Elleptical_Gym');
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '100px' }}>Loading...</div>;
  }

  return (
    <>
      <Helmet>
        <title>Gym Ellipticals - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Commercial-grade elliptical trainers for professional fitness centers" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Premium Gym Ellipticals"
        subtitle="Commercial-grade elliptical trainers for professional fitness centers and home gyms"
      />
    </>
  );
};

export default GymEllipticals;