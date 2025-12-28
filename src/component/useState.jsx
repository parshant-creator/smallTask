import React from 'react'

const useState = () => {
  const [num, setNum] = React.useState(0);
  return (
    <div>
      <h1 className='bg-amber-200 p-4 text-4xl w-fit rounded-4xl m-4 text-white'>count of num is {num}</h1>
   <button className=' p-4 text-2xl w-fit rounded-2xl bg-red-800 m-4 text-white' onClick={()=>setNum(num+1)}>Increment</button>
   <button className=' p-4 text-2xl w-fit rounded-2xl bg-green-800 m-4 text-white' onClick={()=>setNum(num-1)}>Decrement</button>
    </div>
  )
}

export default useState
