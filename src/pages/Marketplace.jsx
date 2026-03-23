import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Heart, Star, CreditCard, ArrowLeft, Package, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { logActivity } from '../utils/activityLogger';

// Product Catalog
const products = [
  { id: 1, name: 'Modern Gown', category: 'dress', price: 185.00, rating: 4.9, img: '/images/products/future_dress_shotted_1773997182950.png', desc: 'High-quality adaptive dress with a stylish finish.' },
  { id: 2, name: 'Tactical Flex Shirt', category: 'shirt', price: 75.00, rating: 4.7, img: '/images/products/future_shirt_shotted_1773997201503.png', desc: 'Sleek techwear shirt with carbon-reinforced stitching.' },
  { id: 3, name: 'Cyber-Cargo Pants', category: 'pant', price: 120.00, rating: 4.8, img: '/images/products/future_pants_shotted_1773997298539_png_1773997299726.png', desc: 'Durable multi-pocket cargo pants for urban reconnaissance.' },
  { id: 4, name: 'Aegis Slim Jeans', category: 'jeans', price: 95.00, rating: 4.5, img: '/images/products/future_pants_shotted_1773997298539_png_1773997299726.png', desc: 'Distressed jeans with protective neural-mesh lining.' },
  { id: 5, name: 'Linear Tech Trousers', category: 'trouser', price: 110.00, rating: 4.6, img: '/images/products/future_pants_shotted_1773997298539_png_1773997299726.png', desc: 'Formal-cut trousers with temperature-regulating tech.' },
  { id: 6, name: 'Accessory Set', category: 'accessories', price: 45.00, rating: 4.4, img: '/images/products/future_accessories_shotted_1773997316744_png_1773997317106.png', desc: 'Complete your look with our modern accessory collection.' },
  { id: 7, name: 'Crystal Necklace', category: 'jwellery', price: 350.00, rating: 5.0, img: '/images/products/future_jewellery_shotted_1773997241334.png', desc: 'Beautiful jewellery pieces with a glowing crystal heart.' },
  { id: 8, name: 'Smart Watch', category: 'watch', price: 299.00, rating: 5.0, img: '/images/products/future_watch_shotted_1773997218400.png', desc: 'Modern smart watch with health tracking features.' },
  { id: 9, name: 'Vortex Carrier Bag', category: 'bag', price: 150.00, rating: 4.8, img: '/images/products/future_bag_shotted_1773997258008.png', desc: 'Carbon fiber backpack with expansion capability.' },
  { id: 10, name: 'Elixir Cosmetic Kit', category: 'cosmetic', price: 85.00, rating: 4.9, img: '/images/products/future_cosmetic_shotted_1773997275979.png', desc: 'Bio-active cosmetics for high-definition facial manifesting.' },
  { id: 11, name: 'Phantom Stealth Hoodie', category: 'shirt', price: 89.00, rating: 4.7, img: '/images/products/future_shirt_shotted_1773997201503.png', desc: 'Noise-cancelling fabric with infrared-masking technology.' },
  { id: 12, name: 'Neon-Mesh Leggings', category: 'pant', price: 65.00, rating: 4.4, img: '/images/products/future_pants_shotted_1773997298539_png_1773997299726.png', desc: 'Glow-integrated leggings for high-visibility cyber athletics.' },
  { id: 13, name: 'Prism Glass Cuff', category: 'jwellery', price: 125.00, rating: 4.8, img: '/images/products/future_jewellery_shotted_1773997241334.png', desc: 'Smart jewelry that changes color based on biometric mood.' },
  { id: 14, name: 'Zero-G Running Shoes', category: 'shoes', price: 195.00, rating: 5.0, img: '/images/products/future_watch_shotted_1773997218400.png', desc: 'Pressure-sensing soles that simulate zero-gravity traversal.' },
  { id: 15, name: 'Quantum Pouch Belt', category: 'accessories', price: 45.00, rating: 4.2, img: '/images/products/future_bag_shotted_1773997258008.png', desc: 'Pocket-sized belt with spatial compression capabilities.' },
  { id: 16, name: 'Aura Halo Ring', category: 'jwellery', price: 210.00, rating: 4.9, img: '/images/products/future_jewellery_shotted_1773997241334.png', desc: 'Circular resonance band that interacts with neural interfaces.' },
  { id: 17, name: 'Flux Core T-Shirt', category: 'shirt', price: 55.00, rating: 4.5, img: '/images/products/future_shirt_shotted_1773997201503.png', desc: 'Glow-stripped casual wear with integrated cooling vents.' },
  { id: 18, name: 'Solstice Winter Parka', category: 'trouser', price: 240.00, rating: 4.9, img: '/images/products/future_pants_shotted_1773997298539_png_1773997299726.png', desc: 'Extreme insulation with self-heating internal thermal mesh.' },
  { id: 19, name: 'Onyx Utility Shorts', category: 'pant', price: 80.00, rating: 4.6, img: '/images/products/future_pants_shotted_1773997298539_png_1773997299726.png', desc: 'Breathable composite shorts for quick-deployment tasks.' },
  { id: 20, name: 'Titan Grip Gloves', category: 'accessories', price: 40.00, rating: 4.8, img: '/images/products/future_bag_shotted_1773997258008.png', desc: 'Tactile-enhanced gloves for precision mechanical operation.' },
  { id: 21, name: 'Nova Light Boots', category: 'shoes', price: 175.00, rating: 4.7, img: '/images/products/future_watch_shotted_1773997218400.png', desc: 'Illuminated footwear for night-ops and urban nightlife.' },
  { id: 22, name: 'Zenith Smart Hat', category: 'accessories', price: 50.00, rating: 4.3, img: '/images/products/future_accessories_shotted_1773997316744_png_1773997317106.png', desc: 'Solar-charging headwear with integrated HUD connectivity.' },
  { id: 23, name: 'Echo Ear-Cuffs', category: 'jwellery', price: 35.00, rating: 4.1, img: '/images/products/future_jewellery_shotted_1773997241334.png', desc: 'Audio-responsive ear jewelry that amplifies subtle sounds.' },
  { id: 24, name: 'Carbon Fiber Wallet', category: 'bag', price: 60.00, rating: 4.9, img: '/images/products/future_bag_shotted_1773997258008.png', desc: 'RFID-shielded ultra-slim profile for minimal weight.' },
  { id: 25, name: 'Pulse Energy Socks', category: 'accessories', price: 25.00, rating: 4.4, img: '/images/products/future_accessories_shotted_1773997316744_png_1773997317106.png', desc: 'Compression socks with micro-pulsing fatigue reduction.' }
];

const AdCarousel = ({ onExploit }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const ads = [
    { 
      img: '/images/ads/dress_ad.png', 
      title: 'Modern Clothing Collection', 
      subtitle: 'High-quality fabrics for your daily style.',
      tag: 'NEW ARRIVAL',
      category: 'dress'
    },
    { 
      img: '/images/ads/jewellery_ad.png', 
      title: 'New Jewellery', 
      subtitle: 'Elegant pieces with modern design and glow.',
      tag: 'LUXURY',
      category: 'jwellery'
    },
    { 
      img: '/images/ads/watch_ad.png', 
      title: 'Smart Watch Series', 
      subtitle: 'The best wearable tech with a modern interface.',
      tag: 'TECH',
      category: 'watch'
    },
    { 
      img: '/images/ads/accessories_ad.png', 
      title: 'Daily Accessories', 
      subtitle: 'Bags, belts, and gadgets for your everyday needs.',
      tag: 'EQUIPMENT',
      category: 'accessories'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % ads.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [ads.length]);

  return (
    <div className="ad-carousel glass-panel" style={{
      width: '100%',
      height: '400px',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '24px',
      border: '1px solid var(--primary-red-dim)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
    }}>
      {ads.map((ad, index) => (
        <div 
          key={index}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: currentSlide === index ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            display: 'flex',
            alignItems: 'center',
            background: `linear-gradient(90deg, #000 0%, rgba(0,0,0,0.4) 50%, transparent 100%)`,
            zIndex: currentSlide === index ? 1 : 0
          }}
        >
          <img 
            src={ad.img} 
            alt={ad.title} 
            style={{ 
              position: 'absolute', 
              top: 0, 
              right: 0, 
              width: '70%', 
              height: '100%', 
              objectFit: 'cover', 
              zIndex: -1,
              maskImage: 'linear-gradient(to right, transparent, black 40%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)'
            }} 
          />
          <div style={{ padding: '0 60px', maxWidth: '600px', zIndex: 2 }}>
            <span style={{ 
              background: 'var(--primary-red)', 
              color: '#fff', 
              padding: '4px 12px', 
              borderRadius: '4px', 
              fontSize: '0.7rem', 
              fontWeight: 900, 
              letterSpacing: '1px',
              boxShadow: 'var(--primary-red-glow)'
            }}>
              {ad.tag}
            </span>
            <h2 style={{ fontSize: '3rem', color: '#fff', margin: '16px 0', textShadow: '2px 2px 10px rgba(0,0,0,1)' }}>
              {ad.title}
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.6', marginBottom: '24px' }}>
              {ad.subtitle}
            </p>
            <button 
              className="btn-primary" 
              style={{ padding: '12px 32px' }}
              onClick={() => onExploit && onExploit(ad.category)}
            >
              SEE COLLECTION
            </button>
          </div>
        </div>
      ))}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '60px',
        display: 'flex',
        gap: '8px',
        zIndex: 5
      }}>
        {ads.map((_, i) => (
          <div 
            key={i}
            onClick={() => setCurrentSlide(i)}
            style={{
              width: currentSlide === i ? '32px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: currentSlide === i ? 'var(--primary-red)' : 'rgba(255,255,255,0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: currentSlide === i ? 'var(--primary-red-glow)' : 'none'
            }}
          />
        ))}
      </div>

      {/* Manual Navigation Arrows */}
      <button 
        onClick={() => setCurrentSlide(prev => (prev - 1 + ads.length) % ads.length)}
        style={{
          position: 'absolute', top: '50%', left: '20px', transform: 'translateY(-50%)',
          background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)',
          color: '#fff', borderRadius: '50%', width: '44px', height: '44px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10, transition: 'all 0.3s', backdropFilter: 'blur(4px)'
        }}
        onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red)'}
        onMouseOut={e => e.currentTarget.style.background = 'rgba(0,0,0,0.3)'}
      >
        <ChevronLeft size={24} />
      </button>

      <button 
        onClick={() => setCurrentSlide(prev => (prev + 1) % ads.length)}
        style={{
          position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)',
          background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)',
          color: '#fff', borderRadius: '50%', width: '44px', height: '44px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10, transition: 'all 0.3s', backdropFilter: 'blur(4px)'
        }}
        onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red)'}
        onMouseOut={e => e.currentTarget.style.background = 'rgba(0,0,0,0.3)'}
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState('browse'); // browse, detail, cart, checkout, success
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Cart & Wishlist State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('ulata_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('ulata_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('ulata_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ulata_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Filter & Pagination Logic
  const allFiltered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalPages = Math.ceil(allFiltered.length / itemsPerPage);
  const filteredProducts = allFiltered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    setCurrentPage(1); // Reset to page 1 when filters change
  }, [searchTerm, selectedCategory]);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const addToCart = (product) => {
    logActivity('Marketplace', `Added to cart: ${product.name}`);
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(wId => wId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  // --- Views ---

  if (activeTab === 'success') {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '24px' }}>
        <CheckCircle size={80} color="#4caf50" style={{ textShadow: '0 0 20px #4caf50' }} />
        <h1 style={{ color: 'var(--text-main)' }}>Payment Successful!</h1>
        <p style={{ color: 'var(--text-muted)' }}>Your futuristic gear is being prepared for dispatch.</p>
        <button className="btn-primary" onClick={() => setActiveTab('browse')}>Continue Shopping</button>
      </div>
    );
  }

  if (activeTab === 'checkout') {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ flex: 2, padding: '32px' }}>
          <button className="btn-secondary" onClick={() => setActiveTab('cart')} style={{ marginBottom: '24px', padding: '6px 12px' }}>
            <ArrowLeft size={16} /> Back to Cart
          </button>
          <h2 style={{ color: 'var(--text-main)', marginBottom: '24px' }}>Checkout Simulation</h2>
          
          <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} onSubmit={e => { e.preventDefault(); logActivity('Marketplace', `Transaction Completed: $${cartTotal.toFixed(2)}`); setCart([]); setActiveTab('success'); }}>
            <div style={{ gridColumn: '1 / -1' }}><h3 style={{ color: 'var(--primary-red)' }}>Shipping Summary</h3></div>
            <input type="text" placeholder="Full Name" className="input-field" required />
            <input type="email" placeholder="Email Address" className="input-field" required />
            <input type="text" placeholder="Quantum Address Line 1" className="input-field" required style={{ gridColumn: '1 / -1' }} />
            
            <div style={{ gridColumn: '1 / -1', marginTop: '16px' }}><h3 style={{ color: 'var(--primary-red)' }}>Payment Method</h3></div>
            <div className="input-field" style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CreditCard size={20} color="var(--text-muted)" />
              <input type="text" placeholder="Card Number (Mock)" style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-main)', flex: 1 }} required />
            </div>
            <input type="text" placeholder="MM/YY" className="input-field" required />
            <input type="text" placeholder="CVC" className="input-field" required />

            <button type="submit" className="btn-primary" style={{ gridColumn: '1 / -1', marginTop: '24px', padding: '16px', fontSize: '1.2rem' }}>
              Pay ${cartTotal.toFixed(2)}
            </button>
          </form>
        </div>

        <div className="glass-panel" style={{ flex: 1, padding: '32px', height: 'fit-content' }}>
          <h3 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
            <span>Total</span>
            <span style={{ color: 'var(--primary-red)' }}>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'cart') {
    return (
      <div className="animate-fade-in glass-panel" style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
        <button className="btn-secondary" onClick={() => setActiveTab('browse')} style={{ marginBottom: '24px', padding: '6px 12px' }}>
          <ArrowLeft size={16} /> Continue Shopping
        </button>
        <h2 style={{ color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}><ShoppingCart /> Shopping Cart</h2>
        
        {cart.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px' }}>Your cart is empty.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '20px', alignItems: 'center', padding: '16px', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-sm)' }}>
                <img src={item.img} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: 'var(--text-main)' }}>{item.name}</h4>
                  <p style={{ color: 'var(--text-muted)' }}>${item.price.toFixed(2)}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button onClick={() => setCart(cart.map(p => p.id === item.id ? { ...p, quantity: Math.max(1, p.quantity - 1) } : p))} className="input-field" style={{ width: '30px', padding: '4px' }}>-</button>
                  <span style={{ color: 'var(--text-main)' }}>{item.quantity}</span>
                  <button onClick={() => setCart(cart.map(p => p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p))} className="input-field" style={{ width: '30px', padding: '4px' }}>+</button>
                </div>
                <button onClick={() => setCart(cart.filter(p => p.id !== item.id))} style={{ color: 'var(--primary-red)', cursor: 'pointer', padding: '8px' }}>Remove</button>
              </div>
            ))}
            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>Total: <span style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>${cartTotal.toFixed(2)}</span></span>
              <button className="btn-primary" onClick={() => setActiveTab('checkout')} style={{ padding: '12px 32px', fontSize: '1.2rem' }}>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'detail' && selectedProduct) {
    return (
      <div className="animate-fade-in glass-panel" style={{ padding: '32px', display: 'flex', gap: '40px' }}>
        <div style={{ flex: 1 }}>
          <img src={selectedProduct.img} alt={selectedProduct.name} style={{ width: '100%', borderRadius: 'var(--border-radius-md)', boxShadow: 'var(--card-shadow)' }} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <button className="btn-secondary" onClick={() => setActiveTab('browse')} style={{ alignSelf: 'flex-start', padding: '6px 12px' }}>
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <span style={{ color: 'var(--primary-red)', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>{selectedProduct.category}</span>
            <h1 style={{ color: 'var(--text-main)', fontSize: '2.5rem', marginTop: '8px', textShadow: 'var(--primary-red-glow)' }}>{selectedProduct.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffb300', marginTop: '8px' }}>
              <Star size={18} fill="#ffb300" /> {selectedProduct.rating} / 5.0
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6' }}>{selectedProduct.desc}</p>
          <div style={{ fontSize: '2rem', color: 'var(--text-main)', fontWeight: 'bold' }}>
            ${selectedProduct.price.toFixed(2)}
          </div>
          
          <div style={{ display: 'flex', gap: '16px', marginTop: 'auto' }}>
            <button className="btn-primary" style={{ flex: 1, padding: '16px', fontSize: '1.1rem' }} onClick={() => { addToCart(selectedProduct); setActiveTab('cart'); }}>
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="btn-secondary" onClick={() => toggleWishlist(selectedProduct.id)} style={{ padding: '16px', color: wishlist.includes(selectedProduct.id) ? 'var(--primary-red)' : '' }}>
              <Heart size={20} fill={wishlist.includes(selectedProduct.id) ? 'var(--primary-red)' : 'transparent'} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Browse View
  return (
    <div className="marketplace-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Header */}
      <div className="glass-panel" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-darker)' }}>
        <div>
        <h1 style={{ color: 'var(--text-main)', textShadow: 'var(--primary-red-glow)' }}>Ulata Store</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Modern clothing and accessories for everyone.</p>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button className="btn-secondary" onClick={() => setActiveTab('cart')} style={{ position: 'relative' }}>
            <ShoppingCart size={20} /> Cart 
            {cart.length > 0 && (
              <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--primary-red)', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: 'var(--text-main)', fontWeight: 'bold' }}>
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </span>
            )}
          </button>
          <button className="btn-secondary">
            <Package size={20} /> Orders
          </button>
        </div>
      </div>

      <AdCarousel onExploit={(cat) => {
        setSelectedCategory(cat);
        setTimeout(() => {
          document.getElementById('catalog-filters')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }} />

      {/* Filters & Search */}
      <div id="catalog-filters" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '48px' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['all', 'dress', 'shirt', 'pant', 'jeans', 'trouser', 'accessories', 'jwellery', 'watch', 'bag', 'cosmetic'].map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}
              style={{ textTransform: 'capitalize', fontSize: '0.8rem', padding: '8px 16px' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {filteredProducts.map(product => (
          <div key={product.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s' }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'var(--primary-red)'; e.currentTarget.style.boxShadow = 'var(--primary-red-glow)'; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ position: 'relative' }}>
              <img src={product.img} alt={product.name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} onClick={() => { setSelectedProduct(product); setActiveTab('detail'); }} />
              <button 
                onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.5)', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Heart size={18} fill={wishlist.includes(product.id) ? 'var(--primary-red)' : 'transparent'} color={wishlist.includes(product.id) ? 'var(--primary-red)' : '#fff'} />
              </button>
            </div>
            
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <span style={{ color: 'var(--primary-red)', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 'bold' }}>{product.category}</span>
              <h3 style={{ color: 'var(--text-main)', fontSize: '1.2rem' }} onClick={() => { setSelectedProduct(product); setActiveTab('detail'); }}>{product.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#ffb300', fontSize: '0.9rem' }}>
                <Star size={14} fill="#ffb300" /> {product.rating}
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--text-main)' }}>${product.price.toFixed(2)}</span>
                <button 
                  className="btn-secondary" 
                  style={{ padding: '8px' }}
                  onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                >
                  <ShoppingCart size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls - Tactical Navigation */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '40px', paddingBottom: '20px' }}>
          <button 
            className="btn-secondary" 
            disabled={currentPage === 1}
            onClick={() => { setCurrentPage(prev => prev - 1); window.scrollTo(0, 0); }}
            style={{ opacity: currentPage === 1 ? 0.4 : 1, padding: '8px 16px' }}
          >
            Previous
          </button>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button 
                key={page}
                onClick={() => { setCurrentPage(page); window.scrollTo(0, 0); }}
                className={currentPage === page ? 'btn-primary' : 'btn-secondary'}
                style={{ width: '40px', height: '40px', padding: 0, borderRadius: '10px' }}
              >
                {page}
              </button>
            ))}
          </div>
          <button 
            className="btn-secondary" 
            disabled={currentPage === totalPages}
            onClick={() => { setCurrentPage(prev => prev + 1); window.scrollTo(0, 0); }}
            style={{ opacity: currentPage === totalPages ? 0.4 : 1, padding: '16px 16px' }}
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
};

export default Marketplace;
