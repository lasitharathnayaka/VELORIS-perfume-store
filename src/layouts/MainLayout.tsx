import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import AmbientAuraBackground from '@/components/common/AmbientAuraBackground';
import LiveChatWidget from '@/components/common/LiveChatWidget';

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex flex-col bg-[#08080A] text-[#FAF7F2]">
      <AmbientAuraBackground />
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex-1"
      >
        <Outlet />
      </motion.main>
      <div className="relative z-10">
        <Footer />
      </div>
      <CartDrawer />
      <LiveChatWidget />
    </div>
  );
}
