import { useState } from "react";

function Counter(){
    const[count,setCount]=useState(0);

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>setCount(count-1)} disabled={count === 0}>Decrease</button>
            <button onClick={()=>setCount(0)}>Reset</button>
            <button onClick={()=>setCount(count+1)}>Increase</button>
        </div>
    );
}

export default Counter;