import GrandChild from "./grand_child";

export default function Child({name,location}){
    // console.log(info);
    return(
        <div>
            <h1>child</h1>
            {/* <p>{info.name}</p> */}
            <p>{name}</p>
            <GrandChild place={location}/>
        </div>
    )
}