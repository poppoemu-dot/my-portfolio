/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Features from './components/Features';
import Services from './components/Services';
import CallToAction from './components/CallToAction';
import Journal from './components/Journal';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import JournalDetail from './components/JournalDetail';
import { Product, JournalArticle, ViewState } from './types';
import { BRAND_NAME } from './constants';

function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [loading, setLoading] = useState(true);

  // Initial Load Effect
  useEffect(() => {
    // Reduced time slightly to ensure it feels responsive
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Scroll reveal effect
  useEffect(() => {
    if (loading) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, { threshold: 0.1 });

    // Slightly delay attaching observer to ensure DOM is ready after loading
    setTimeout(() => {
        const hiddenElements = document.querySelectorAll('.opacity-0');
        hiddenElements.forEach((el) => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [view, loading]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (view.type !== 'home') {
      setView({ type: 'home' });
      setTimeout(() => scrollToSection(targetId), 100);
    } else {
      scrollToSection(targetId);
    }
  };

  const scrollToSection = (targetId: string) => {
    if (!targetId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore
      }
    }
  };

  return (
    <>
      {/* Film Grain Overlay - "100 Point" Detail */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.07] mix-blend-overlay overflow-hidden">
        <div className="absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-grain animate-grain"></div>
      </div>

      {/* Loading Screen */}
      <div className={`fixed inset-0 z-[200] bg-[#2C2A26] flex items-center justify-center transition-transform duration-1000 ease-in-out ${loading ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className={`text-white text-3xl md:text-5xl font-serif tracking-widest transition-opacity duration-500 ${loading ? 'opacity-100' : 'opacity-0'}`}>
           {BRAND_NAME}
        </div>
      </div>

      <div className="min-h-screen bg-[#F5F2EB] font-sans text-[#2C2A26] selection:bg-[#2C2A26] selection:text-[#F5F2EB]">
        <Navbar onNavClick={handleNavClick} />
        
        <main>
          {view.type === 'home' && (
            <>
              <Hero />
              <div className="space-y-0">
                  <About />
                  <Services />
                  <Features />
                  <ProductGrid onProductClick={(p) => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setView({ type: 'product', product: p });
                  }} />
                  <Journal onArticleClick={(a) => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setView({ type: 'journal', article: a });
                  }} />
                  <CallToAction />
              </div>
            </>
          )}

          {view.type === 'product' && (
            <ProductDetail 
              product={view.product} 
              onBack={() => {
                setView({ type: 'home' });
                setTimeout(() => scrollToSection('products'), 50);
              }}
            />
          )}

          {view.type === 'journal' && (
            <JournalDetail 
              article={view.article} 
              onBack={() => setView({ type: 'home' })}
            />
          )}
        </main>

        <Footer onLinkClick={handleNavClick} />
      </div>
    </>
  );
}

export default App;