import React, { useState } from "react";
import ProductList from "./Components/productList";
import ProductForm from "./Components/productForm";
import SearchFilter from "./Components/searchBar";
import "./App.css"

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  return (
    <div className="product-head">
      <h1 className="product-head-title">Product Management Dashboard</h1>

      <SearchFilter searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

 
      <ProductForm
        products={products}
        setProducts={setProducts}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
      />


      <ProductList
        products={products}
        setProducts={setProducts}
        searchQuery={searchQuery}
        setEditingProduct={setEditingProduct}
      />
    </div>
  );
}

export default App;
