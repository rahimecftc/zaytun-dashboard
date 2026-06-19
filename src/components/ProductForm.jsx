import { useState, useEffect } from "react";
import { CATEGORIES } from "../interfaces/product";

const EMPTY_FORM = {
  name: "",
  category: CATEGORIES[0],
  price: "",
  stock: "",
  description: "",
};

function ProductForm({ onSubmit, editingProduct, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name,
        category: editingProduct.category,
        price: editingProduct.price.toString(),
        stock: editingProduct.stock.toString(),
        description: editingProduct.description,
      });
      setErrors({});
    } else {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Product name is required.";
    if (!form.category) newErrors.category = "Category is required.";
    if (!form.price || isNaN(form.price) || parseFloat(form.price) <= 0)
      newErrors.price = "Please enter a valid price.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const isEditing = Boolean(editingProduct);

  return (
    <div className="card">
      {/* Form başlığı */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-olive">
          {isEditing ? "Edit Product" : "Add New Product"}
        </h2>
        {isEditing && (
          <span className="text-xs bg-terracotta/10 text-terracotta font-medium px-2.5 py-1 rounded-full">
            Editing Mode
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Product Name */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Product Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Extra Virgin Olive Oil"
              className={`form-input ${errors.name ? "border-red-400 focus:ring-red-300" : ""}`}
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Category <span className="text-red-400">*</span>
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={`form-input ${errors.category ? "border-red-400 focus:ring-red-300" : ""}`}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-red-500 mt-1">{errors.category}</p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Price (₺) <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={`form-input ${errors.price ? "border-red-400 focus:ring-red-300" : ""}`}
            />
            {errors.price && (
              <p className="text-xs text-red-500 mt-1">{errors.price}</p>
            )}
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className="form-input"
            />
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Short product description..."
              rows={3}
              className="form-input resize-none"
            />
          </div>
        </div>

        {/* Butonlar */}
        <div className="flex items-center gap-3 mt-5">
          <button type="submit" className="btn-primary">
            {isEditing ? "Update Product" : "Add Product"}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
