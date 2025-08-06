import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/mock-data';
import { Star, Truck, Award, ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  const testimonials = [
    {
      name: 'Sarah L.',
      avatar: 'https://placehold.co/100x100.png',
      text: "The quality and design of the furniture from Apartmento Deluxe transformed my living room. The delivery was seamless, and the customer service was exceptional!",
    },
    {
      name: 'Michael B.',
      avatar: 'https://placehold.co/100x100.png',
      text: "I was looking for a statement piece for my dining room, and I found the perfect table here. It's not just furniture; it's a work of art. Highly recommended.",
    },
  ];

  const features = [
    { icon: Award, title: "Unmatched Quality", description: "We use only the finest materials to craft furniture that lasts a lifetime." },
    { icon: Truck, title: "Fast & Free Shipping", description: "Enjoy complimentary shipping on all orders, delivered right to your door." },
    { icon: ShieldCheck, title: "Secure Checkout", description: "Your privacy and security are our top priority. Shop with confidence." }
  ];

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        <Image src="https://placehold.co/1920x1080.png" alt="Elegant living room" data-ai-hint="elegant living room" fill className="object-cover -z-10" />
        <div className="absolute inset-0 bg-black/50 -z-10" />
        <div className="container px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold !leading-tight tracking-tight">
            Crafting Spaces, Inspiring Life
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-neutral-200">
            Discover our curated collection of luxury furniture, designed to bring elegance and comfort to your home.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">Shop The Collection</Link>
          </Button>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24 bg-background">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center">
                <feature.icon className="w-12 h-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold font-headline">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-products" className="py-16 md:py-24 bg-secondary">
        <div className="container px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24 bg-background">
        <div className="container px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <CardHeader className="flex-row items-center gap-4">
                   <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <div className="flex text-accent">
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
