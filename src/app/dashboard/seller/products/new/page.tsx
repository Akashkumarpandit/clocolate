import { ProductForm } from "@/components/product-form";

export default function NewProductPage() {
  return (
    <div className="container max-w-2xl py-12">
       <div className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold">Add a New Chocolate</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Fill in the details of your creation to list it on the marketplace.
        </p>
      </div>
      <ProductForm />
    </div>
  );
}
