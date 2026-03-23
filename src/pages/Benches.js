import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const Benches = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('BenchAndRack');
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
        <title>Benches and Racks - VEDANT FITNESSl Fitness</title>
        <meta name="description" content="Premium benches and racks for your strength training needs" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Benches and Rack"
        subtitle="Build your strength with our premium benches and racks"
      />
    </>
  );
};

export default Benches;