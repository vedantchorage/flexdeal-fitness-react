import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const Wellness = () => {
  const [bcaProducts, setBcaProducts] = useState([]);
  const [rehabProducts, setRehabProducts] = useState([]);
  const [pilatesProducts, setPilatesProducts] = useState([]);
  const [aquaProducts, setAquaProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const bca = await getProductsByCategory('BCA');
      const rehab = await getProductsByCategory('REHAB');
      const pilates = await getProductsByCategory('PILATES');
      const aqua = await getProductsByCategory('Aqua');
      setBcaProducts(bca);
      setRehabProducts(rehab);
      setPilatesProducts(pilates);
      setAquaProducts(aqua);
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
        <title>Wellness - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Wellness and rehabilitation equipment for holistic fitness" />
      </Helmet>

      <ProductGrid products={bcaProducts} title="BCA Analysis" />
      <ProductGrid products={rehabProducts} title="Rehabilitation Equipment" />
      <ProductGrid products={pilatesProducts} title="Pilates Equipment" />
      <ProductGrid products={aquaProducts} title="Aqua Fitness" />
    </>
  );
};

export default Wellness;