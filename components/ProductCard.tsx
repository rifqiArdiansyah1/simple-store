import Image from "next/image";
import { Button } from "@/components/ui/button";

interface Product {
  imageUrl: string;
  name: string;
  price: number;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-xl p-4 shadow-sm flex flex-col items-center">
      <Image src={product.imageUrl} alt={product.name} width={200} height={200} />
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600">${product.price.toFixed(2)}</p>
      <Button className="mt-3 w-full">Add to Cart</Button>
    </div>
  );
}
