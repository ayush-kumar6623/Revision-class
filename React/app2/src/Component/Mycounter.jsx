import React, {useState} from 'react'

const Mycounter = () => {
    const [count, setCount] = useState(0);
    function increase() {
        setCount(count + 1);
    }
    function Decrease() {
        setCount(count - 1);
    }
    return (
        <>





            <div>
                <h1>{count}</h1>

                <button onClick={increase}>
                    Increase
                </button>
                <br /> <br />
                <button onClick={Decrease}>
                    Decrease
                </button>
            </div>


        </>
    )
}

export default Mycounter
