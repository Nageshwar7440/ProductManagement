import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductForm = ({ products, setProducts, editingProduct, setEditingProduct }) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title);
      setPrice(editingProduct.price);
      setCategory(editingProduct.category);
    } else {
      setTitle("");
      setPrice("");
      setCategory("");
    }
  }, [editingProduct]);

// add
  const addProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://fakestoreapi.com/products", {
        title,
        price,
        category,
      });
      setProducts([...products, res.data]);
      setTitle("");
      setPrice("");
      setCategory("");
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  // Updatess
  const updateProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`https://fakestoreapi.com/products/${editingProduct.id}`, {
        title,
        price,
        category,
      });
      setProducts(products.map((p) => (p.id === editingProduct.id ? res.data : p)));
      setEditingProduct(null);
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  return (
    <div className="productForm">
      <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>
      <form className="productFormData" onSubmit={editingProduct ? updateProduct : addProduct}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <button  className= "productFormBtn"type="submit">{editingProduct ? "Update" : "Add"}</button>
        {editingProduct && (
          <button type="button" onClick={() => setEditingProduct(null)} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default ProductForm;

