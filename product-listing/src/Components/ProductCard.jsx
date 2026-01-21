export default function ProductCard({ product }) {
    return (
      <div className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden group">
        <div className="overflow-hidden">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-44 w-full object-cover group-hover:scale-105 transition"
          />
        </div>
  
        <div className="p-4">
          <h3 className="font-semibold text-lg line-clamp-1">
            {product.title}
          </h3>
  
          <p className="text-sm text-gray-500 line-clamp-2 mt-1">
            {product.description}
          </p>
  
          <div className="flex justify-between items-center mt-3">
            <span className="text-indigo-600 font-bold">
              ₹{product.price}
            </span>
  
            <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded">
              ⭐ {product.rating}
            </span>
          </div>
        </div>
      </div>
    );
  }
  