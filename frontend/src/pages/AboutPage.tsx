import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Heart, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-saffron">
          About Us
        </h1>
        <p className="text-lg text-muted-foreground">
          At Janam, we are dedicated to bringing spiritual wellness and positive energy through authentic rudraksha products.
        </p>
      </div>

      {/* Mission Section */}
      <div className="max-w-4xl mx-auto mb-16">
        <Card className="border-border/40">
          <CardContent className="p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground">
                  Our mission is to provide the highest quality authentic rudraksha products that promote spiritual growth, inner peace, and positive energy. We believe that every individual deserves to experience spiritual balance and wellness.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Values Grid */}
      <div className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gradient-saffron">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-border/40 hover:border-primary/50 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authenticity</h3>
              <p className="text-muted-foreground">
                We use only genuine, authentic rudraksha beads that are carefully sourced.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/40 hover:border-primary/50 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality</h3>
              <p className="text-muted-foreground">
                Each product is crafted to the highest standards and inspected for quality.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/40 hover:border-primary/50 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trust</h3>
              <p className="text-muted-foreground">
                We build relationships with our customers based on trust and transparency.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-4xl mx-auto">
        <Card className="border-border/40">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              Janam was founded with a deep passion for spiritual wellness and authentic rudraksha products. We saw that the market had many counterfeit and low-quality products, and we decided to create a brand that people could trust.
            </p>
            <p className="text-muted-foreground">
              Today, we are proud to say that we are helping thousands of customers on their spiritual journey. Each product is crafted with love, care, and spiritual intention.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
