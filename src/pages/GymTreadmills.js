import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const GymTreadmills = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('Treadmill_Gym');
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
        <title>Gym Treadmills - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Commercial-grade treadmills for professional gyms and fitness centers" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Gym Treadmills"
        subtitle="Commercial-grade running machines for professional fitness centers and home gyms"
      />
    </>
  );
};

export default GymTreadmills;