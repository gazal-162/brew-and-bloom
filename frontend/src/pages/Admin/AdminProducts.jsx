import "./AdminProducts.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// IMPORTANT:
// Change this path if your AdminProducts.jsx is in a different folder.
import existingProducts from "../../data/products";

function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    imageName: "",
  });

  // =====================================================
  // FIND EXISTING IMAGE
  // =====================================================

  const getProductImage = (product) => {
    // First try to find the product in your existing products.js
    const existingProduct = existingProducts.find(
      (item) =>
        item.name.trim().toLowerCase() ===
        product.name?.trim().toLowerCase(),
    );

    if (existingProduct?.image) {
      return existingProduct.image;
    }

    // If backend already has a valid image URL, use it
    if (product.image) {
      return product.image;
    }

    return null;
  };

  // =====================================================
  // FETCH PRODUCTS
  // =====================================================

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/admin/products",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      console.log("Admin products:", data);

      if (!response.ok || !data.success) {
        setError(data.message || "Unable to fetch products");
        return;
      }

      setProducts(data.products || []);
    } catch (error) {
      console.error("Fetch admin products error:", error);

      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================================
  // OPEN ADD FORM
  // =====================================================

  const openAddForm = () => {
    setEditingProduct(null);

    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      imageName: "",
    });

    setShowForm(true);
  };

  // =====================================================
  // OPEN EDIT FORM
  // =====================================================

  const openEditForm = (product) => {
    setEditingProduct(product);

    const matchedProduct = existingProducts.find(
      (item) =>
        item.name.trim().toLowerCase() ===
        product.name?.trim().toLowerCase(),
    );

    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      category: product.category || "",
      imageName: matchedProduct?.name || "",
    });

    setShowForm(true);
  };

  // =====================================================
  // SUBMIT PRODUCT
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const selectedProduct = existingProducts.find(
        (item) => item.name === formData.imageName,
      );

      const imageToSave = selectedProduct?.image || "";

      const url = editingProduct
        ? `http://localhost:5000/api/admin/products/${editingProduct._id}`
        : "http://localhost:5000/api/admin/products";

      const method = editingProduct ? "PUT" : "POST";

      const response = await fetch(url, {
        method,

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: Number(formData.price),
          category: formData.category,
          image: imageToSave,
        }),
      });

      const data = await response.json();

      console.log("Save product response:", data);

      if (!response.ok || !data.success) {
        alert(data.message || "Unable to save product");
        return;
      }

      alert(
        editingProduct
          ? "Product updated successfully"
          : "Product added successfully",
      );

      setShowForm(false);
      setEditingProduct(null);

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        imageName: "",
      });

      fetchProducts();
    } catch (error) {
      console.error("Save product error:", error);

      alert("Unable to connect to server.");
    }
  };

  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/products/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Unable to delete product");
        return;
      }

      alert("Product deleted successfully");

      fetchProducts();
    } catch (error) {
      console.error("Delete product error:", error);

      alert("Unable to connect to server.");
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-products-loading">
        <div className="admin-spinner"></div>

        <p>Loading products...</p>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="admin-products-error">
        <h2>Unable to Load Products</h2>

        <p>{error}</p>

        <button onClick={fetchProducts}>Try Again</button>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="admin-products-page">
      {/* HEADER */}

      <div className="admin-products-header">
        <div>
          <p className="admin-label">BREW & BLOOM</p>

          <h1>Manage Products</h1>

          <p>Add, edit and manage your coffee menu.</p>
        </div>

        <div className="admin-products-header-buttons">
          <button
            className="back-admin-btn"
            onClick={() => navigate("/admin")}
          >
            ← Dashboard
          </button>

          <button className="add-product-btn" onClick={openAddForm}>
            + Add Product
          </button>
        </div>
      </div>

      {/* FORM */}

      {showForm && (
        <div className="product-form-card">
          <div className="product-form-header">
            <h2>
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>

            <button onClick={() => setShowForm(false)}>×</button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* PRODUCT NAME */}

              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              {/* PRICE */}

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                required
              />

              {/* CATEGORY */}

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                required
              />

              {/* IMAGE SELECT */}

              <select
                name="imageName"
                value={formData.imageName}
                onChange={handleChange}
                required
              >
                <option value="">Select Product Image</option>

                {existingProducts.map((product) => (
                  <option
                    key={product.id}
                    value={product.name}
                  >
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            {/* IMAGE PREVIEW */}

            {formData.imageName && (
              <div className="selected-product-image">
                {(() => {
                  const selectedProduct = existingProducts.find(
                    (item) => item.name === formData.imageName,
                  );

                  return selectedProduct ? (
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                    />
                  ) : null;
                })()}
              </div>
            )}

            {/* DESCRIPTION */}

            <textarea
              name="description"
              placeholder="Product Description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />

            {/* FORM ACTIONS */}

            <div className="product-form-actions">
              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit">
                {editingProduct ? "Update Product" : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PRODUCTS */}

      <div className="admin-products-section">
        <div className="products-section-heading">
          <div>
            <h2>All Products</h2>

            <p>{products.length} products</p>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="no-products">
            <div>☕</div>

            <h3>No products found</h3>

            <p>Add your first coffee product.</p>

            <button onClick={openAddForm}>
              + Add Product
            </button>
          </div>
        ) : (
          <div className="admin-products-grid">
            {products.map((product) => {
              const productImage = getProductImage(product);

              return (
                <div
                  className="admin-product-card"
                  key={product._id}
                >
                  {/* IMAGE */}

                  <div className="admin-product-image">
                    {productImage ? (
                      <img
                        src={productImage}
                        alt={product.name}
                      />
                    ) : (
                      <span>☕</span>
                    )}
                  </div>

                  {/* INFORMATION */}

                  <div className="admin-product-info">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p>
                      {product.description ||
                        "No description available."}
                    </p>

                    <strong>
                      ₹
                      {Number(product.price).toLocaleString(
                        "en-IN",
                      )}
                    </strong>
                  </div>

                  {/* ACTIONS */}

                  <div className="admin-product-actions">
                    <button
                      onClick={() => openEditForm(product)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(product._id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminProducts;