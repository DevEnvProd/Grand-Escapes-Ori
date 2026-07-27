/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import { Home, Destinations, DestinationDetail, Dining, TravelTips } from './components/Pages';
import { Hotels, HotelDetail, About } from './components/HotelPages';
import { News, NewsArticleDetail } from './components/NewsPages';
import { useEffect } from 'react';

// Scroll to top and set document title on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Grand Escapes | Luxury and Adventure";
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/genting" element={<DestinationDetail slug="genting" />} />
            <Route path="/destinations/macau" element={<DestinationDetail slug="macau" />} />
            <Route path="/destinations/singapore" element={<DestinationDetail slug="singapore" />} />
            <Route path="/destinations/las-vegas" element={<DestinationDetail slug="las-vegas" />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotels/:slug" element={<HotelDetail />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsArticleDetail />} />
            <Route path="/travel-tips" element={<TravelTips />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
