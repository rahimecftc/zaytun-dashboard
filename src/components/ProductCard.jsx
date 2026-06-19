import { LOW_STOCK_THRESHOLD } from "../interfaces/product";

const CATEGORY_COLORS = {
  Oil: "bg-amber-50 text-amber-700",
  Care: "bg-pink-50 text-pink-700",
  Aroma: "bg-purple-50 text-purple-700",
  Tea: "bg-green-50 text-green-700",
  Fragrance: "bg-blue-50 text-blue-700",
  Body: "bg-orange-50 text-orange-700",
  Hair: "bg-cyan-50 text-cyan-700",
  Lip: "bg-rose-50 text-rose-700",
};

function ProductCard({ product, onEdit, onDelete }) {
  const isLowStock = product.stock < LOW_STOCK_THRESHOLD;
  const categoryColor =
    CATEGORY_COLORS[product.category] || "bg-gray-100 text-gray-600";

  return (
    <div className="card flex flex-col gap-3 hover:shadow-md transition-shadow duration-200">
      {/* Üst satır: kategori badge + low stock uyarısı */}
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColor}`}
        >
          {product.category}
        </span>
        {isLowStock && (
          <span className="text-xs font-semibold text-terracotta bg-terracotta/10 px-2.5 py-1 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
            Low Stock
          </span>
        )}
      </div>

      {/* Ürün adı */}
      <h3 className="font-semibold text-gray-800 text-base leading-snug">
        {product.name}
      </h3>

      {/* Açıklama */}
      {product.description && (
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
          {product.description}
        </p>
      )}

      {/* Fiyat ve Stok */}
      <div className="flex items-center gap-4 pt-1 border-t border-gray-50">
        <div>
          <p className="text-xs text-gray-400 mb-0.5">Price</p>
          <p className="font-semibold text-olive text-sm">
            ₺{product.price.toLocaleString("tr-TR")}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-0.5">Stock</p>
          <p
            className={`font-semibold text-sm ${
              isLowStock ? "text-terracotta" : "text-gray-700"
            }`}
          >
            {product.stock} units
          </p>
        </div>
      </div>

      {/* Edit / Delete butonları */}
      <div className="flex items-center gap-2 pt-1">
        <button onClick={onEdit} className="btn-secondary flex-1 text-sm">
          Edit
        </button>
        <button onClick={onDelete} className="btn-danger flex-1 text-sm">
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
