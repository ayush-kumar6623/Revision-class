import React, { useMemo, useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  const [number, setNumber] = useState(5)

  const cal = useMemo(() => {
    console.log("I m Running");
    return number * 2

  }, [number])
  const res = cal
  return (
    <>

      <h1>Counter:-{count}</h1>
      <h1>Number:-{number}</h1>
      <h1>result:-{res}</h1>

      <button onClick={() => setCount(count + 1)}>+</button> <br /><br />
      <button onClick={() => setNumber(number + 1)}>Number +</button> <br /><br />

    </>
  )
}

export default App
