
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import { CartItem, Product } from './types';

// Centralized Product Database for Demo
export const ALL_PRODUCTS: Product[] = [
  {
    id: 'mac-air-m2',
    name: 'MacBook Air M2',
    category: 'Laptops',
    brand: 'Apple',
    price: 849,
    oldPrice: 999,
    rating: 4.8,
    reviews: 1200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdQkir1BTiioCNNaAnBqx6gbWKtVXqviOneSdQTcbg9mJtY65JLFEqh8GwffniLBj5wwC54rwzjLS-YNxyczNyVzY1NJdLGnBKs88NpNV0K5-sSqDGgpHznBlgn98Of6yyCkC63ww4S5s5RRhgrV45wwxp3ageUTikcD73tQHdFPC7R3O4wh47dG1x-OqJUJwF45daVcCdttEfuFsVmxoeA32fWtZpYAbIYXqvWRDV5arA0f-XbWm2RzweFYKY-kVHvgLDSJMpf_M',
    description: 'Sleek silver laptop open on a neutral background',
    specs: { 'Processor': 'Apple M2 Chip', 'Memory': '8GB Unified', 'Storage': '256GB SSD', 'Display': '13.6" Liquid Retina' }
  },
  {
    id: 'rtx-4080',
    name: 'RTX 4080 Founders',
    category: 'Components',
    brand: 'NVIDIA',
    price: 1079,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 432,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARC2x15JQzvRqLXwnejqy3r177FL5Z4nUT6U7WcApiLfxoM7m6ZTjHkgYyVWdOiRV9KRyCTDrlZZXxkmpSpRYdXpEw4n_X8e_MYgIUKECdvGgiWs1iTU8vrZPWqlMo9jwXUWvfoOBKNt_6B16y4PS-725GT-PGiB94hfn9Um97dZBo-tYknHMD_Hdsj9BsBbl1_whsbXGTwIBS1YkYKmrTB1uVSoSSvXybQEbySeDGnGvD0_ezE_F5s5fS2vLacXTRw0aOAbGhn5g',
    description: 'Modern high-end graphics card',
    specs: { 'CUDA Cores': '9728', 'Memory': '16GB GDDR6X', 'TGP': '320W' }
  },
  {
    id: 'g-pro-wireless',
    name: 'G Pro Wireless',
    category: 'Peripherals',
    brand: 'Logitech',
    price: 89,
    oldPrice: 129,
    rating: 4.7,
    reviews: 2500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-ULPrSIrWPIIInk_Nbs10K1C2AU-0X7Kez-LMcqmRnWcjYQP2rzUSem1Ph4oh82lLgnLISSSPcBpOHuCpuQNGx3AwSkPND8EOe1lBCEtgcU2tHU2JhdS9nJFa2lMAT6peoyzMm0EFHxdQtcj9soGR8Oiisq6r-t3s2N8VuN06gZUSiY1QqlQvmrDjyFpIeIykclCOTehW3UJwvhO7n1lrFsaQsvJZOLjEYQrEIKTU2GTl5TkZfTs3KXktNCZGY1K8kUIP4fc-Mxs',
    description: 'White minimalist wireless gaming mouse',
    specs: { 'Sensor': 'HERO 25K', 'Resolution': '100-25600 DPI', 'Weight': '80g' }
  },
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphones',
    brand: 'Apple',
    price: 1199,
    rating: 4.9,
    reviews: 500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPpWDWOqBTGCk_7igdiIK_M4Fq0kx9v6xApP2GCppKuHrzaKmvRSODJncEHclGgQuQctzxWczXSiwLC6zmOw6ull1ynCJAozf1GcZOTFonnk19hFMyPcmsYBt0TB-LPMaohym7Tx-uifIqyFa_KLRv9N5QFXBflcBceV7vpKv0bocpUqQ-zkvX0wYNOUr8X-1heoKSOOO7RineJjUcY8JrRRvAZcjEpp65hx6klTrjv1cpbxhptH85kZ2973rnDSz9a004kFADNcs',
    description: 'Titanium, A17 Pro Chip',
    specs: { 'Display': '6.7" OLED', 'Chip': 'A17 Pro', 'Camera': '48MP Main' }
  }
];

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  return (
    <HashRouter>
      <Layout cartCount={cartCount}>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/category" element={<Category addToCart={addToCart} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
          <Route 
            path="/cart" 
            element={<Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} 
          />
          <Route path="/checkout" element={<Checkout cart={cart} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
