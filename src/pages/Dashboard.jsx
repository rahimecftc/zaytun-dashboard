import { useState, useEffect } from "react";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import {
  createProduct,
  DEFAULT_PRODUCTS,
  STORAGE_KEY,
} from "../interfaces/product";

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // parse hatası
  }
  return null;
};

const saveToStorage = (products) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

function Dashboard() {
  const [products, setProducts] = useState(() => {
    const stored = loadFromStorage();
    return stored ?? DEFAULT_PRODUCTS;
  });

  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    saveToStorage(products);
  }, [products]);

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock < 15).length;

  const handleSubmit = (formData) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formData.name,
                category: formData.category,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock, 10) || 0,
                description: formData.description,
              }
            : p
        )
      );
      setEditingProduct(null);
    } else {
      const newProduct = createProduct(
        formData.name,
        formData.category,
        formData.price,
        formData.stock || 0,
        formData.description
      );
      setProducts((prev) => [newProduct, ...prev]);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingProduct?.id === id) setEditingProduct(null);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Products" value={totalProducts} icon="📦" accent={false} />
        <StatCard label="Total Stock" value={`${totalStock} units`} icon="🫙" accent={false} />
        <StatCard label="Low Stock Alerts" value={lowStockCount} icon="⚠️" accent={lowStockCount > 0} />
      </section>

      <section className="mb-8">
        <ProductForm
          onSubmit={handleSubmit}
          editingProduct={editingProduct}
          onCancelEdit={handleCancelEdit}
        />
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-olive">
            Products
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({totalProducts})
            </span>
          </h2>
        </div>
        <ProductList
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

function StatCard({ label, value, icon, accent }) {
  return (
    <div
      className={`card flex items-center gap-4 ${
        accent ? "border-terracotta/30 bg-terracotta/5" : ""
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 font-medium">{label}</p>
        <p
          className={`text-xl font-bold mt-0.5 ${
            accent ? "text-terracotta" : "text-olive"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
