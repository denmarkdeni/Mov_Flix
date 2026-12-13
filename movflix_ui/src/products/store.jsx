import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function StoreApi(){
    let [products , setProducts] = useState([]);

    const bringProducts = async () => {
        let response = await fetch("https://fakestoreapi.com/products");
        let data = await response.json();
        console.log(data);
        setProducts(data);
    };
    
    useEffect(()=>{
        bringProducts();
    },[]);

    return(
        <div className="api_store">
            <h1>fake store check</h1>
            <div className="store">
                {products.map((cur, idx)=>{
                    return (
                        <Link className="box" key={idx} to={`/store/api/${cur.id}`}>
                            <img src={cur.image} alt="" />
                            <h3>{cur.title}</h3>
                            <p>{cur.price}</p>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}