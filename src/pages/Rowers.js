import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const Rowers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('Rower');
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
        <title>Rowing Machines - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Premium rowing machines for full-body workouts" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Premium Rowing Machines"
        subtitle="Experience full-body workouts with our high-quality rowing machines"
      />
    </>
  );
};

export default Rowers;