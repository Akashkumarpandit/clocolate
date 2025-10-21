import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";

export default function OrdersPage() {
  const hasOrders = false; // This would be dynamic state

  return (
    <div className="container py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold">My Orders</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Track the status of your past and present orders.
        </p>
      </div>

      {hasOrders ? (
        <div>
            {/* Order list would be here */}
        </div>
      ) : (
        <div className="text-center bg-card border rounded-lg p-12">
            <Package className="mx-auto h-16 w-16 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">No orders yet</h2>
            <p className="mt-2 text-muted-foreground">When you place an order, it will appear here.</p>
            <Button asChild className="mt-6">
                <Link href="/products">Browse Chocolates</Link>
            </Button>
        </div>
      )}
    </div>
  );
}
