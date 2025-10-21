import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = getPlaceholderImage(product.imageId);
  
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <div className="aspect-w-4 aspect-h-3 relative">
            <Image
              src={image.imageUrl}
              alt={product.name}
              width={600}
              height={400}
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <div className='flex justify-between items-start gap-2'>
            <Badge variant="secondary" className="mb-2">{product.type}</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span>{product.rating}</span>
              <span className="text-xs">({product.reviewCount})</span>
            </div>
        </div>
        <CardTitle className="font-headline text-lg leading-tight">
          <Link href={`/products/${product.id}`} className="hover:text-primary/80 transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <p className="mt-2 text-2xl font-bold text-primary">{formatPrice(product.price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
