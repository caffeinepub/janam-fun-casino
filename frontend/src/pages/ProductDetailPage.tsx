import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetProduct } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/products/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProduct(productId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-destructive mb-4">Product Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The requested product is not available.
          </p>
          <Button onClick={() => navigate({ to: '/products' })}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <Button
        variant="ghost"
        className="mb-8"
        onClick={() => navigate({ to: '/products' })}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Products
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="aspect-square bg-muted rounded-lg flex items-center justify-center p-8">
          <img
            src={product.image.getDirectURL()}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold text-primary">₹{Number(product.price)}</span>
            <span className="text-sm text-muted-foreground px-3 py-1 bg-primary/10 rounded-full">
              Cash on Delivery
            </span>
          </div>

          <p className="text-lg text-muted-foreground mb-8">
            {product.description}
          </p>

          {/* Features */}
          <div className="space-y-4 mb-8">
            <Card className="border-border/40">
              <CardContent className="flex items-start gap-4 p-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Authentic Quality</h3>
                  <p className="text-sm text-muted-foreground">
                    100% genuine rudraksha beads
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/40">
              <CardContent className="flex items-start gap-4 p-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Cash on Delivery</h3>
                  <p className="text-sm text-muted-foreground">
                    Pay on delivery
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <Button
            size="lg"
            className="gradient-gold text-background font-semibold hover:opacity-90 transition-opacity w-full"
            onClick={() => navigate({ to: '/contact' })}
          >
            Contact to Order
          </Button>
        </div>
      </div>
    </div>
  );
}
