import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import MenuSection from '@/components/MenuSection';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pb-20 md:pb-0">
      <Header />
      <main>
        <HeroSection />
        <MenuSection />
      </main>
      <Footer />
      
      {/* Floating Actions */}
      <MobileNav />
    </div>
  );
}

