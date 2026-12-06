import {Link} from "react-router-dom"

export default function ProductCard(pro){
    return(
        <div className="card">
            <img src={pro.img_url} alt="" />
            <p>{pro.title}</p>
            <p>{pro.desc}</p>
            <Link to={pro.link}>Buy</Link>
        </div>
    )
}

// [
// {title : , desc : link : img_url: },
// {title : , desc : link : img_url: },
// {title : , desc : link : img_url: },
// {title : , desc : link : img_url: }
// ]