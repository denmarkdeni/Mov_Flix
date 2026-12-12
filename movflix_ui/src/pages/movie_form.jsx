import { useState } from "react"

export default function MovieForm(){
    let [movie , setMovie] = useState({
        title : "",
        duration : 0.0,
        director : "",
        available : false,
        released : "",
        certificate : ""
    });
    console.log(movie);
    const submitForm = (e) => {
        e.preventDefault();
        let nameRegex = /^[a-zA-Z\s]+$/;
        if(movie.title == ""){
            console.log("Name should not be empty");
            return;
        }else if(!nameRegex.test(movie.title)){
            console.log("Name should contains only alphabets");
            return;
        }
        console.log("form submited successfully");
    };
    return(
        <div className="home">
            <h1>Movie Form</h1>
            <form onSubmit={submitForm}>
                <label htmlFor="">Title : </label>
                <input type="text" onChange={(e)=>{setMovie({...movie,title:e.target.value})}} />
                <label htmlFor="">Duration : </label>
                <input type="number" onChange={(e)=>{setMovie({...movie,duration:e.target.value})}} />
                <label htmlFor="">Director : </label>
                <input type="text" onChange={(e)=>{setMovie({...movie,director:e.target.value})}} />
                <label htmlFor="">Available : </label>
                <input type="checkbox" onChange={(e)=>{setMovie({...movie , available:e.target.checked})}} />
                <label htmlFor="">Released Date : </label>
                <input type="date" onChange={(e)=>{setMovie({...movie , released:e.target.value})}} />
                <label htmlFor="">Certificate : </label>
                <input type="radio" name="certificate" value="u" onChange={(e)=>{setMovie({...movie,certificate:e.target.value})}}/>
                <label htmlFor="">U</label>
                <input type="radio" name="certificate" value="ua" onChange={(e)=>{setMovie({...movie,certificate:e.target.value})}}/>
                <label htmlFor="">UA</label>
                <input type="radio" name="certificate" value="a" onChange={(e)=>{setMovie({...movie,certificate:e.target.value})}}/>
                <label htmlFor="">A</label>
                <input type="radio" name="certificate" value="s" onChange={(e)=>{setMovie({...movie,certificate:e.target.value})}}/>
                <label htmlFor="">S</label>
                <button>Update</button>
            </form>
        </div>
    )
}