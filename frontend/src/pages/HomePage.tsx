import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sparkles, ShieldCheck, Truck } from 'lucide-react';
import JanamLogo from '@/components/JanamLogo';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated Logo */}
            <div className="mb-8 flex justify-center">
              <JanamLogo size="xl" />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-saffron">
              Welcome to Janam
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Discover authentic rudraksha products designed to bring positive energy and spiritual balance into your life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gradient-gold text-background font-semibold hover:opacity-90 transition-opacity"
                onClick={() => navigate({ to: '/products' })}
              >
                View Products
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
                onClick={() => navigate({ to: '/about' })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gradient-saffron">
            Why Choose Janam
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-card border border-border/40 hover:border-primary/50 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authentic Products</h3>
              <p className="text-muted-foreground">
                Genuine rudraksha beads carefully sourced with guaranteed authenticity.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-card border border-border/40 hover:border-primary/50 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted Quality</h3>
              <p className="text-muted-foreground">
                Each product is crafted with precision and spiritual significance.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-card border border-border/40 hover:border-primary/50 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cash on Delivery</h3>
              <p className="text-muted-foreground">
                Pay when you receive your order. Safe and convenient payment option.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gradient-saffron">
            Featured Product
          </h2>
          <div className="max-w-4xl mx-auto bg-card border border-border/40 rounded-lg overflow-hidden hover:border-primary/50 transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-square bg-muted flex items-center justify-center p-8">
                <img
                  src="/assets/Screenshot_2025-12-29-20-25-22-20_2c94496c64eeaa7ef093c298145d7980.jpg"
                  alt="Premium Rudraksha Bracelet"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-4">Premium Rudraksha Bracelet</h3>
                <p className="text-muted-foreground mb-6">
                  Crafted with authentic rudraksha beads and golden framework, symbolizing positive energy and spiritual balance.
                </p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-primary">₹399</span>
                  <span className="text-sm text-muted-foreground">Cash on Delivery</span>
                </div>
                <Button
                  size="lg"
                  className="gradient-gold text-background font-semibold hover:opacity-90 transition-opacity"
                  onClick={() => navigate({ to: '/products/$productId', params: { productId: 'premium_rudraksha_bracelet' } })}
                >
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
