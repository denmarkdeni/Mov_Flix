import { useContext } from "react"
import { mv_context } from "./parent";

export default function GrandChild({place}){
    let movies = useContext(mv_context);
    // console.log(movies);
    return(
        <div>
            <h1>grand child</h1>
            <p>{place}</p>
            <p>{movies.map((cur , idx)=>{
                return <li key={idx}>{cur}</li>
            })}</p>
        </div>
    )
}