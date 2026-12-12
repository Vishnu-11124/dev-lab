import React from 'react'

const Greet = ({name}) => {
  return (
    <div>
      <h2 className='text-3xl'>Hai welcome, {name || "Alice"}</h2>
    </div>
  )
}

export default Greet
