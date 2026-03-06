import { useState } from "react";

function Product(){
    const [product ,setproduct] =useState([]);

    useEffect(
        async ()=> {
            const result = await fetch("https://dummyjson.com/products/1");
            const data = await result.json();
            setproduct(data)
            console.log(product);
        },[]
    )
    return(
        <>
        <h1>this is product</h1>
         {product.map(product => (
        <p key={product.id}>{product.name}</p>
      ))}
      
        </>
    )
}
export default Product;
