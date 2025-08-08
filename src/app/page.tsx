
"use client";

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
     {
      name: 'Emily K.',
      avatar: 'https://placehold.co/100x100.png',
      text: "Absolutely in love with my new armchair. It's the perfect blend of comfort and style. The entire process, from browsing to delivery, was a breeze.",
    },
    {
      name: 'David R.',
      avatar: 'https://placehold.co/100x100.png',
      text: "The customer support was incredibly helpful in picking out the right pieces for my apartment. The final result is stunning. I couldn't be happier!",
    },
  ];

  const features = [
    { icon: Award, title: "Unmatched Quality", description: "We use only the finest materials to craft furniture that lasts a lifetime." },
    { icon: Truck, title: "Fast & Free Shipping", description: "Enjoy complimentary shipping on all orders, delivered right to your door." },
    { icon: ShieldCheck, title: "Secure Checkout", description: "Your privacy and security are our top priority. Shop with confidence." }
  ];

  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      <section className="relative h-[70vh] md:h-[90vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-10 animate-in fade-in-0 duration-1000">
           <Image 
              src="/file_00000000031861f8a766e71ab147eb79.png" 
              alt="Elegant living room" 
              fill 
              className="object-cover transform scale-105"
              priority
            />
        </div>
        <div className="absolute inset-0 bg-black/60 z-20" />
        <div className="container px-4 z-30">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold !leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-12 duration-700">
            Crafting Spaces, Inspiring Life
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-neutral-200 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            Discover our curated collection of luxury furniture, designed to bring elegance and comfort to your home.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 transform hover:scale-105 transition-transform duration-300 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
            <Link href="/products">Shop The Collection</Link>
          </Button>
        </div>
      </section>

      <section id="features" className="py-20 md:py-28 bg-background">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {features.map((feature, index) => (
              <div key={feature.title} className="flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-10 duration-700" style={{ animationDelay: `${index * 200}ms`}}>
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <feature.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-headline">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-products" className="py-20 md:py-28 bg-secondary">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Featured Products
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">Handpicked for their exceptional design, quality, and character. Find the next centerpiece for your home.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="animate-in fade-in-0 slide-in-from-bottom-10 duration-700" style={{ animationDelay: `${index * 150}ms`}}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Button asChild variant="outline" size="lg" className="transform hover:scale-105 transition-transform duration-300">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 md:py-28 bg-background">
        <div className="container px-4">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                What Our Customers Say
              </h2>
               <p className="text-muted-foreground mt-2 max-w-xl mx-auto">We're proud to have delighted thousands of customers. Here's what some of them had to say.</p>
           </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.name} className="flex flex-col justify-between transform hover:scale-105 hover:shadow-2xl transition-all duration-300 animate-in fade-in-0 slide-in-from-bottom-10" style={{ animationDelay: `${index * 150}ms`}}>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
                <CardHeader className="flex-row items-center gap-4 pt-4">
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
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
