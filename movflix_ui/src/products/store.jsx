import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function StoreApi(){
    let [products , setProducts] = useState([]);

    const bringProducts = async () => {
        // let response = await fetch("https://fakestoreapi.com/products");
        let response = await fetch("http://127.0.0.1:8000/food/api/snacks/");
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
            <Link to="/store/api/add/">Add Product</Link>
            <div className="store">
                {products.map((cur, idx)=>{
                    return (
                        <Link className="box" key={idx} to={`/store/api/${cur.id}`}>
                            <img src={`http://127.0.0.1:8000/${cur.image}`} alt="" />
                            <h3>{cur.name}</h3>
                            <p>{cur.price}</p>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}