import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export default function CartPage() {
  const isEmpty = true; // This would be dynamic state

  return (
    <div className="container py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold">Your Shopping Cart</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Review your items and proceed to checkout.
        </p>
      </div>

      {isEmpty ? (
        <div className="text-center bg-card border rounded-lg p-12">
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-muted-foreground">Looks like you haven&apos;t added any chocolates yet.</p>
            <Button asChild className="mt-6">
                <Link href="/products">Start Shopping</Link>
            </Button>
        </div>
      ) : (
        <div>
            {/* Cart items would be listed here */}
        </div>
      )}
    </div>
  );
}
