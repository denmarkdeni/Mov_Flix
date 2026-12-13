import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";

export default function StoreProduct(){
    let [product , setProduct] = useState({});

    let {id} = useParams();

    const fetchProduct = async () => {
        let response = await fetch(`https://fakestoreapi.com/products/${id}`);
        let data = await response.json();
        setProduct(data);
    };

    useEffect(()=>{fetchProduct()},[]);

    return(
        <div className="store-product">
            <h1>{product.title}</h1>
            <img src={product.image} alt="" className="img" />
            <p className="price">{product.price}</p>
            <p className="desc">{product.description}</p>
            <p className="rating">{product.rating?.rate}</p>
        </div>
    )
}