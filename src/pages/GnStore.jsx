import React from 'react';
import Header from '../components/Header';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import CartView from '../components/CartView';

const GnStore = () => {
  return (
    <div>
      <Header />
      <Categories />
      <ProductGrid />
      <CartView />
    </div>
  );
};
export default GnStore;
