import React, { useState, useEffect } from 'react';
import './App.css';

// Local images
import confusedImg from './assets/media_1787314474976.png';
import wastedImg from './assets/media_1787314474981.png';
import heroImg from './assets/hero-new.png';
import newLogoImg from './assets/glam-logo.png';
import darkSpotsImg from './assets/media_1787314474950.png';
import sensitivityImg from './assets/media_1787314474979.png';

// Modal Component for Tally
const WaitlistModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      const script = document.createElement('script');
      script.src = 'https://tally.so/widgets/embed.js';
      script.async = true;
      document.body.appendChild(script);
      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        {/* Added wrapper with scrolling enabled */}
        <div className="iframe-container">
          <iframe
            data-tally-src="https://tally.so/r/LZkKeG?hideTitle=1&transparentBackground=1"
            width="100%"
            height="100%"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            title="Waitlist Form"
          ></iframe>
        </div>
        {/* Hides 'Made with Tally' watermark */}
        <div className="modal-watermark-hider"></div>
      </div>
    </div>
  );
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="app">
      <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <nav className="container navbar">
        <div className="logo">
          <img src={newLogoImg} alt="Glam Logo" />
        </div>
        
        {/* Desktop Links */}
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#products">Shop</a>
          <a href="#how-it-works">About us</a>
        </div>
        <div className="nav-btn">
          <button onClick={openModal} className="btn btn-primary">
            Join Waitlist
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button className="menu-btn" onClick={toggleMobileMenu}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
             ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
             )}
          </svg>
        </button>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <a href="#" onClick={closeMobileMenu}>Home</a>
            <a href="#products" onClick={closeMobileMenu}>Shop</a>
            <a href="#how-it-works" onClick={closeMobileMenu}>About us</a>
            <button onClick={(e) => { closeMobileMenu(); openModal(e); }} className="btn btn-primary" style={{marginTop: '10px'}}>
              Join Waitlist
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="container hero">
        <div className="hero-text">
          <h1>Your Personal<br/>Skincare<br/>Companion</h1>
          <p>Glam Is your recommended personal skin care assistant trained and modeled to give you the glow and treatment your skin deserves. Easily track your routines and chat with our Chat bot.</p>
          <div className="hero-btns">
            <button onClick={openModal} className="btn btn-primary">
              Join Waitlist
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
            <a href="#how-it-works" className="btn btn-outline">See How It Works</a>
          </div>
        </div>
        
        <div className="hero-image-container">
          <img src={heroImg} alt="AI Skincare" className="hero-img" />
        </div>

        <div className="hero-features">
           <div className="hero-feature-item">
              <div className="hero-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg></div>
              Scan your Face
           </div>
           <div className="hero-feature-item">
              <div className="hero-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg></div>
              Chat
           </div>
           <div className="hero-feature-item">
              <div className="hero-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg></div>
              Routine
           </div>
           <div className="hero-feature-item">
              <div className="hero-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg></div>
              Shop
           </div>
        </div>
      </section>

      {/* Guessing Games Section */}
      <section className="guessing-games">
        <div className="container">
          <h2>Tired of skincare guessing games?</h2>
          <div className="cards-grid">
            <div className="card">
              <img src={confusedImg} alt="Confused" className="card-icon-img" />
              <h3>Confused?</h3>
              <p>You don't know your real skin type</p>
            </div>
            <div className="card">
              <img src={wastedImg} alt="Wasted Money" className="card-icon-img" />
              <h3>Wasted Money</h3>
              <p>Buying products that don't work</p>
            </div>
            <div className="card">
              {/* Added actual image for Mismatched as requested */}
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=100" alt="Mismatched" className="card-icon-img" style={{borderRadius: '16px', objectFit: 'cover'}} />
              <h3>Mismatched</h3>
              <p>Routine not built for YOUR skin</p>
            </div>
          </div>
          <div className="quote">
            <span>"</span> Your skin is unique. Your skincare should be too. <span>"</span>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="container how-it-works">
        <h2>How It Works</h2>
        <div className="steps-grid">
          <div className="steps-line"></div>
          <div className="step">
            <div className="step-circle step-1-circle">
               <div className="step-1-inner"><div /></div>
               <div style={{position: 'absolute', top: 10, right: -10, fontSize: 24}}>✨</div>
            </div>
            <h3>SCAN</h3>
            <p>Take a selfie or upload a photo</p>
          </div>
          <div className="step">
            <div className="step-circle step-2-circle">
               <div className="step-2-inner"></div>
               <div style={{position: 'absolute', top: 20, right: 20, width: 12, height: 12, background: '#f472b6', borderRadius: '50%', boxShadow: '0 0 10px #f472b6'}}></div>
            </div>
            <h3>ANALYZE</h3>
            <p>Our AI detects skin type, acne, dryness & more</p>
          </div>
          <div className="step">
            <div className="step-circle step-3-circle">
               <div className="step-3-sparkle">✨</div>
               <div style={{position: 'absolute', bottom: 24, right: 24, width: 20, height: 32, background: 'white', borderRadius: 4, transform: 'rotate(12deg)'}}></div>
            </div>
            <h3>SHOP</h3>
            <p>Get personalized routine & products instantly</p>
          </div>
        </div>
      </section>

      {/* Routines Section */}
      <section className="container routines">
        <h2>Routines Built Just For You</h2>
        <p>Based on your unique skin analysis.</p>
        <div className="routines-grid">
          <div className="routine-card routine-morning">
            <div className="routine-header">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              <h3>Morning Routine</h3>
            </div>
            <div className="routine-items">
              <div className="routine-item">
                <div className="routine-shape morning-shape" style={{height: 100, backgroundImage: 'url(https://images.unsplash.com/photo-1556228720-1c2f6bb54798?auto=format&fit=crop&w=200)'}}></div>
                <span className="morning-text">Cleanse</span>
              </div>
              <div className="routine-item">
                <div className="routine-shape morning-shape" style={{height: 140, backgroundImage: 'url(https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200)'}}></div>
                <span className="morning-text">Treat</span>
              </div>
              <div className="routine-item">
                <div className="routine-shape morning-shape" style={{height: 120, backgroundImage: 'url(https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?auto=format&fit=crop&w=200)'}}></div>
                <span className="morning-text">Hydrate</span>
              </div>
              <div className="routine-item">
                <div className="routine-shape morning-shape" style={{height: 160, backgroundImage: 'url(https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=200)'}}></div>
                <span className="morning-text">Protect</span>
              </div>
            </div>
          </div>
          <div className="routine-card routine-night">
            <div className="routine-header">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              <h3>Night Routine</h3>
            </div>
            <div className="routine-items">
              <div className="routine-item">
                <div className="routine-shape night-shape" style={{height: 140, backgroundImage: 'url(https://images.unsplash.com/photo-1556228720-1c2f6bb54798?auto=format&fit=crop&w=200)'}}></div>
                <span className="night-text">Cleanse</span>
              </div>
              <div className="routine-item">
                <div className="routine-shape night-shape" style={{height: 120, backgroundImage: 'url(https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200)'}}></div>
                <span className="night-text">Repair</span>
              </div>
              <div className="routine-item">
                <div className="routine-shape night-shape" style={{height: 160, backgroundImage: 'url(https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?auto=format&fit=crop&w=200)'}}></div>
                <span className="night-text">Moisturize</span>
              </div>
            </div>
          </div>
        </div>
        <div className="routine-results">
          <span style={{color: '#f472b6'}}>✨</span>
          No guessing. No trial & error. Just results.
          <span style={{color: '#f472b6'}}>✨</span>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <h2>Products Chosen For Your Skin</h2>
        <div className="products-checks">
          <div className="check-item">
            <div className="check-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            </div>
            AI matches ingredients
          </div>
          <div className="check-item">
            <div className="check-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            </div>
            Safe formulas
          </div>
        </div>
        <div className="products-grid">
          <div className="product-card">
            <div className="product-tag">For Oily Zones</div>
            <div className="product-img-container">
               <img src="https://images.unsplash.com/photo-1556228720-1c2f6bb54798?auto=format&fit=crop&w=300" alt="Balance Gel Cleanser" className="product-img" />
            </div>
            <div className="product-info">
              <h3>Balance Gel Cleanser</h3>
              <span>$24</span>
            </div>
            <button onClick={openModal} className="btn btn-dark" style={{width: '100%'}}>Add to Routine</button>
          </div>

          <div className="product-card" style={{paddingTop: '24px'}}>
            <div className="product-img-wrapper">
               <img src={darkSpotsImg} alt="Radiance Vitamin C" className="full-product-img" />
            </div>
            <div className="product-info">
              <h3>Radiance Vitamin C</h3>
              <span>$48</span>
            </div>
            <button onClick={openModal} className="btn btn-dark" style={{width: '100%'}}>Add to Routine</button>
          </div>

          <div className="product-card" style={{paddingTop: '24px'}}>
            <div className="product-img-wrapper">
               <img src={sensitivityImg} alt="Barrier Restore Cream" className="full-product-img" />
            </div>
            <div className="product-info">
              <h3>Barrier Restore Cream</h3>
              <span>$36</span>
            </div>
            <button onClick={openModal} className="btn btn-dark" style={{width: '100%'}}>Add to Routine</button>
          </div>
        </div>
      </section>

      {/* Data Protection */}
      <section className="container protection">
        <h2>Your Skin Data, Protected</h2>
        <div className="protection-grid">
          <div className="protection-item">
            <div className="prot-icon-1"><div></div></div>
            <h3>Private & Encrypted</h3>
            <p>Your photos are analyzed instantly and never shared.</p>
          </div>
          <div className="protection-item">
            <div className="prot-icon-2"><div></div><span>✨</span></div>
            <h3>Expert-Backed AI</h3>
            <p>Algorithms built with board certified dermatologists.</p>
          </div>
          <div className="protection-item">
            <div className="prot-icon-3">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3>Safety First</h3>
            <p>Includes patch test guidance and contraindication warnings.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Stop Guessing.<br/>Start Knowing Your Skin.</h2>
        <p className="sub">Join thousands who finally found their perfect routine.</p>
        <button onClick={openModal} className="btn btn-white cta-btn">Join The Waitlist</button>
        <p className="note">No credit card required for analysis • Results in 30 seconds</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-logo">
            <img src={newLogoImg} alt="Glam Logo" />
          </div>
          <div className="socials">
            <a href="https://www.tiktok.com/zs9kUjskojbec-yNtvM/" target="_blank" rel="noopener noreferrer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.28 6.28 0 005.4 15.63a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.44-.03z"/>
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Glam Skincare AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
