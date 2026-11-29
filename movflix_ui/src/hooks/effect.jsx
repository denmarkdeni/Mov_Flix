import { useEffect, useState } from "react"

export default function Effect(){
    let [name ,setName ] = useState("");
    let [age , setAge] = useState(0);
    console.log(name , age);
    useEffect(()=>{
        console.log("check");
        return ()=>{console.log("last")}
    },[name])
    return(
        <div className="home">
            <h1>useEffect</h1>
            <label htmlFor="">Name : </label>
            <input type="text" onChange={(e)=>{setName(e.target.value)}}/>
            <label htmlFor="">Age : </label>
            <input type="text" onChange={(e)=>{setAge(e.target.value)}}/>
        </div>
    )
}