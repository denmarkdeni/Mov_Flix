import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";

export default function StoreProduct(){
    let [product , setProduct] = useState({});

    let {id} = useParams();

    const fetchProduct = async () => {
        // let response = await fetch(`https://fakestoreapi.com/products/${id}`);
        let response = await fetch(`http://127.0.0.1:8000/food/api/snacks/${id}/`);
        let data = await response.json();
        setProduct(data);
    };

    useEffect(()=>{fetchProduct()},[]);

    return(
        <div className="store-product">
            <h1>{product.name}</h1>
            <img src={`http://127.0.0.1:8000/${product.image}`} alt="" className="img" />
            <p className="price">{product.price}</p>
            <p className="desc">{product.available}</p>
            <a className="rating" href={`http://127.0.0.1:8000${product.iso}`}>{product.iso}</a>
        </div>
    )
}