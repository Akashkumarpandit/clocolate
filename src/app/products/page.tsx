import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/mock-data';

export default function ProductsPage() {
  return (
    <div className="container py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold">Our Chocolate Collection</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our exquisite selection of homemade chocolates.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
