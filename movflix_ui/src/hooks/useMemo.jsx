import { useCallback, useMemo, useState } from "react"
import ApplyDisc from "./callback";

export default function Memo(){
    let [student , setStudent] = useState({
        name:"vasu",
        year:2000,
        course:"python"
    });
    let [discount , setDiscount] = useState(10);
    let [amount , setamount] = useState(100);
    let applyDiscount = useCallback(()=>{
        console.log(amount * (100 - discount) / 100);
        setamount(amount * (100 - discount) / 100);
    } , [discount])
    console.log(student);
    let age = useMemo(()=>{
        return 2026 - student.year;
    } , [student])
    return(
        <>
        <div className="home">
            <h1>useMemo</h1>
            <p>caching the value without rerendering</p>
            <p>Student Info : </p>
            <p>{student.name} : {age} : {student.course}</p>
            <input type="number" onChange={(e)=>{setStudent({...student , year: e.target.value})}} />
            <input type="number" onChange={(e)=>{setDiscount(e.target.value)}} />
        </div>
        <div className="home">
            <h1>useCallback</h1>
            <ApplyDisc func={applyDiscount} />
            <p>{amount}</p>
        </div>
        </>
    )
}