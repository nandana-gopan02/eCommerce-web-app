import React, { useEffect, useState } from "react";
import './Product.css'
import AdminNavbar from "../component/AdminNavbar";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category,setCategory] = useState("");
  const [offer, setOffer] = useState("");
  const [image, setImage] = useState("");

  // Fetch products
  useEffect(() => {
    fetch("http://localhost:5000/product")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Add product
  const handleAdd = (e) => {
    e.preventDefault();
    const newProduct = { name, price,category, offer, image };

    fetch("http://localhost:5000/product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => setProducts([...products, data]));

    setName("");
    setPrice("");
    setCategory("");
    setOffer("");
    setImage("");
  };

  // Delete product
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/product/${id}`, {
      method: "DELETE",
    }).then(() => setProducts(products.filter((p) => p.id !== id)));
  };

   const gridStyle={
    display:"grid",
    gridTemplateColumns:'repeat(5,1fr)',
    gap:"50px",
    padding:"20px"  
}

const cardStyle={
    border:"2px solid #a09d9dff",
    borderRadius:"10px",
    padding:"3px 1px",
    textAlign:"center",
}

const imgStyle={
    width:"180px",
    height:"250px",
    objectFit:"cover",
    marginBottom:"10px"
}

  return (
    <div>
        <AdminNavbar/>
      <h2>Manage Products</h2>
    <div className="form-manage">
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="text-inside"
        /> <br /> <br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          className="text-inside"
        /> <br /> <br />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="text-inside"
        /> <br /> <br />
    
        <input
          type="text"
          placeholder="Offer"
          value={offer}
          onChange={(e) => setOffer(e.target.value)}
          className="text-inside"
        />
        <br /> <br />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="text-inside"
          required
        />
        <br /><br />
        <button type="submit">Add Product</button>
      </form>
    </div>

      <ul>
        <div style={gridStyle}>
        {products.map((item) => (
            <div key={item.id} style={cardStyle}>
                <img src={item.image} width="180" height="250" style={imgStyle}/>
                <h4 style={{fontSize:"19px"}}>{item.name}</h4>
                <p>Price:{item.price} || {item.Offer}</p>
                <button onClick={() => handleDelete(item.id)}>Delete</button>

            </div>
        ))}
        </div>
      </ul>
      
    </div>
  );
};

export default Product;
