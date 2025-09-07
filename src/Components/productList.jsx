import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdEdit,MdDelete } from "react-icons/md";



const ProductList = ({ products, setProducts, searchQuery, setEditingProduct }) => {
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [setProducts]);


  const deleteProduct = async (id) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Product List</h2>
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price ($)</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p.id}>
              <td data-label="ID">{p.id}</td>
              <td data-label="Title">{p.title}</td>
              <td data-label="Price">{p.price}</td>
              <td data-label="Category">{p.category}</td>
              <td data-label="Actions">
                <button className="editBtn" onClick={() => setEditingProduct(p)}><MdEdit/> Edit</button>
                <button className="deleteBtn" onClick={() => deleteProduct(p.id)} style={{ marginLeft: "10px" }}><MdDelete/> Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
