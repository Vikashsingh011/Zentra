import React from 'react';
import ReactDOM from 'react-dom/client';
import{ BrowserRouter, Routes, Route } from 'react-router-dom'; 
import './index.css';

import Navbar from './landig_page/Navbar';
import Homepage from './landig_page/home/HomePage';
import Signup from './landig_page/signup/Signup';
import AboutPage from './landig_page/about/AboutPage';
import ProductPage from './landig_page/products/ProductPage';
import PricePage from './landig_page/pricing/PricePage';
import SupportPage from './landig_page/support/SupportPage';
import Footer from './landig_page/Footer';
import NotFound from './landig_page/NotFound';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar />
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/pricing" element={<PricePage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
);
 
