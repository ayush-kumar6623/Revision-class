import React from 'react'

const MyButton = ({text,handleClick,color}) => {
  return (
    <>
    <button style={{color:color}} onClick={handleClick} >{text}</button>
    </>
  )
}

export default MyButton