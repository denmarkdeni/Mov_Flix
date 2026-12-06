import {useRef} from "react"

export default function Ref(){
    console.log("rendering");

    let inputRef = useRef(null);

    const doSomething = ()=>{
        console.log(inputRef);
        inputRef.current.value = "clicked";
    }

    return(
        <div>
            <h1>useRef</h1>
            <p>used to change a mutable object without re-rendering</p>
            <p>Dom manipulation , counter</p>

            <input type="text" ref={inputRef} />
            <button onClick={doSomething} >do</button>
        </div>
    )
}