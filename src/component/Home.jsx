import React, { useEffect, useState } from 'react'


const Home = () => {
 const [products,setProducts]=useState([]);

 useEffect(()=>{
    fetch("http://localhost:5000/product")
    .then(res=>res.json())
    .then(data =>setProducts(data))
 },[]);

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
      <h2>Products</h2>
      <div style={gridStyle}>
        {products.map(item=>(
            // <li key={p.id}>{p.name} - ${p.price}</li>
            <div key={item.id} style={cardStyle}>
                <img src={item.image} width="180" height="250" style={imgStyle}/>
                <h4 style={{fontSize:"19px"}}>{item.name}</h4>
                <p>Price: {item.price} || Offer: {item.Offer}</p>
                <p>Category:{item.category}</p>

            </div>
       
        ))}
     </div>
    
    </div>
  )


}

export default Home
