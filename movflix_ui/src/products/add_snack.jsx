import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function SnackCreateForm(){
    let navigate = useNavigate();
    let [snack , setSnack] = useState({
        name : "",
        price : 0.0,
        available : false,
        kind : "",
        image : null,
        iso : null
    });

    const submitForm = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", snack.name);
        formData.append("price", snack.price);
        formData.append("available", snack.available);
        formData.append("kind", snack.kind);
        if (snack.image) {
            formData.append("image", snack.image);
        }
        if (snack.iso) {
            formData.append("iso", snack.iso);
        }

        let res = await fetch("http://127.0.0.1:8000/food/api/add-snack/",{
            method  : "POST",
            body : formData
        });
        let data = await res.json();
        console.log(data);
        console.log(res);
        if (res.status >= 200 && res.status <= 299){
            e.target.reset();
            navigate("/store/api/");
        }
    };
    return(
        <div className="home">
            <h1>Snack Create Form</h1>
            <form onSubmit={submitForm}>
                <label htmlFor="">Title : </label>
                <input type="text" onChange={(e)=>{setSnack({...snack,name:e.target.value})}} />
                <label htmlFor="">Price : </label>
                <input type="text" onChange={(e)=>{setSnack({...snack,price:e.target.value})}} />
                <label htmlFor="">Available : </label>
                <input type="checkbox" onChange={(e)=>{setSnack({...snack , available:e.target.checked})}} />
                <label htmlFor="">Kind : </label>
                <input type="radio" name="kind" value="veg" onChange={(e)=>{setSnack({...snack,kind:e.target.value})}}/>
                <label htmlFor="">Veg</label>
                <input type="radio" name="kind" value="non-veg" onChange={(e)=>{setSnack({...snack,kind:e.target.value})}}/>
                <label htmlFor="">Non-Veg</label>
                <label htmlFor="">Image : </label>
                <input type="file" onChange={(e)=>{setSnack({...snack, image : e.target.files[0]})}} />
                <label htmlFor="">Iso File : </label>
                <input type="file" onChange={(e)=>{setSnack({...snack , iso : e.target.files[0]})}} />
                <button>Add</button>
            </form>
        </div>
    )
}