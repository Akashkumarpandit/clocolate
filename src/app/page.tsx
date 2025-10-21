import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/mock-data';
import { HeartHandshake, Leaf, Package } from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images';

const featuredProducts = products.slice(0, 4);
const heroImage = placeholderImages.find(p => p.id === 'hero');

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] min-h-[400px] w-full bg-primary/10">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
             />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="relative max-w-2xl px-4 text-primary-foreground">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-xl -z-10" />
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Choco বেঙ্গল
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-200">
              Discover the art of homemade chocolates. Crafted with love, delivered to you.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/products">Shop Now</Link>
              </Button>
              <Button asChild variant="link" size="lg" className="text-white">
                <Link href="/signup">Become a Seller &rarr;</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Why Choose Choco Bengal?</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We connect you with talented home-based chocolatiers, bringing unique and high-quality treats right to your doorstep.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
            <div className="grid gap-1 text-center">
              <HeartHandshake className="mx-auto h-10 w-10 text-accent" />
              <h3 className="text-lg font-bold font-headline">Handcrafted with Love</h3>
              <p className="text-sm text-muted-foreground">
                Every piece is made by passionate artisans, ensuring a personal touch and exceptional quality.
              </p>
            </div>
            <div className="grid gap-1 text-center">
              <Leaf className="mx-auto h-10 w-10 text-accent" />
              <h3 className="text-lg font-bold font-headline">Premium Ingredients</h3>
              <p className="text-sm text-muted-foreground">
                Our sellers use only the finest ingredients to create unforgettable chocolate experiences.
              </p>
            </div>
            <div className="grid gap-1 text-center">
              <Package className="mx-auto h-10 w-10 text-accent" />
              <h3 className="text-lg font-bold font-headline">Support Local Makers</h3>
              <p className="text-sm text-muted-foreground">
                Your purchase empowers local entrepreneurs and supports the home-baking community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight">
              Featured Chocolates
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A glimpse into the delightful creations from our talented home chocolatiers.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="flex justify-center pt-8">
            <Button asChild size="lg" variant="outline" className="bg-background">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
