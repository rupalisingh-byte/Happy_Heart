import React, { useState } from "react";

const Counts=()=>{
    const[count, setCount] = useState(0)

    return(
        <div>
        <button onClick={()=>setCount(count+1)}>Increament</button>
       <button onClick={()=>setCount(count-1)}>Decreament</button>
</div>
        
    )
};
    
export default Counts;