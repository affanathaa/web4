import { ShoppingCart } from "lucide-react";

interface ProductProps {
  name: string;
  price: string;
  category: string;
  image: string;
}

export const ProductCard = ({ name, price, category, image }: ProductProps) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
    <div className="relative h-48 bg-gray-200">
      {/* Placeholder Image */}
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
      />
      <span className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-semibold text-blue-600">
        {category}
      </span>
    </div>
    <div className="p-4">
      <h3 className="font-bold text-gray-800 truncate">{name}</h3>
      <div className="flex justify-between items-center mt-3">
        <span className="text-blue-600 font-bold">{price}</span>
        <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  </div>
);