import React ,{ useState } from "react"


export default function Counter () {

    const [valueOfCount, setValueOfCount] = useState(0);

    const handleIncrement = () => {
        setValueOfCount(valueOfCount + 1)
    };

    const handleDecrement = () => {
        setValueOfCount(valueOfCount - 1)
    }

    return (
        <div style={{marginLeft: "20px"}}>
            <h1>Counter App</h1>
            <div>
                <h4>Count: {valueOfCount}</h4>
                <button onClick={handleIncrement}>Increment</button>
                <button onClick={handleDecrement}>Decrement</button>
            </div>
        </div>
    )
}
