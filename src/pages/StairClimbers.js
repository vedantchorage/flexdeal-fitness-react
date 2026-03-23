import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const StairClimbers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('StairClimber');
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
        <title>Stair Climbers - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Premium stair climbers for intense cardio workouts" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Stair Climber"
        subtitle="Take your cardio to the next level with our premium stair climbers"
      />
    </>
  );
};

export default StairClimbers;