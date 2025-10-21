import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { products } from '@/lib/mock-data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { ProductCard } from '@/components/product-card';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }
  
  const image = getPlaceholderImage(product.imageId);
  const relatedProducts = products.filter(p => p.type === product.type && p.id !== product.id).slice(0, 4);

  return (
    <div className="container py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="aspect-w-1 aspect-h-1">
          <Image
            src={image.imageUrl}
            alt={product.name}
            width={800}
            height={800}
            className="object-cover rounded-lg shadow-lg"
            data-ai-hint={image.imageHint}
          />
        </div>
        
        <div className="flex flex-col justify-center">
          <Badge variant="outline" className="w-fit mb-2">{product.type}</Badge>
          <h1 className="text-4xl font-headline font-bold tracking-tight">{product.name}</h1>
          
          <div className="mt-3 flex items-center gap-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-accent fill-accent' : 'text-gray-300'}`} />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</p>
          </div>

          <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold">Description</h3>
            <p className="mt-2 text-muted-foreground">{product.description}</p>
          </div>
          
          <Separator className="my-6" />
          
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
              <Button variant="ghost" size="icon" className="h-10"><Minus className="w-4 h-4"/></Button>
              <span className="w-10 text-center font-bold">1</span>
              <Button variant="ghost" size="icon" className="h-10"><Plus className="w-4 h-4"/></Button>
            </div>
            <Button size="lg" className="flex-1">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
          
           <div className="mt-6 text-sm text-muted-foreground">
            {product.cocoaPercentage && <p><span className="font-semibold text-foreground">Cocoa:</span> {product.cocoaPercentage}%</p>}
            <p className="mt-2"><span className="font-semibold text-foreground">Ingredients:</span> {product.ingredients.join(', ')}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-24">
        <h2 className="text-3xl font-headline font-bold text-center mb-8">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p}/>
          ))}
        </div>
      </div>
    </div>
  );
}
