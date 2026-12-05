import React from "react";

function ApplyDisc({func}){
    console.log("discounting");
    return (
            <button onClick={()=>{func()}}>
                apply discount
            </button>
    )
}
export default React.memo(ApplyDisc);