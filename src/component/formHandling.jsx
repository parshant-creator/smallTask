import React from 'react'
const formhandling = () => {
    const formHandling = (e)=>{
       e.preventDefault();
         console.log("form submitted");
    }
  return (
    <div>
    <form onSubmit={(e)=>{formHandling(e)}}>
        <input type="text" placeholder='Enter your name' />
        <button type="submit">Submit</button>
    </form>
    </div>
  )
}

export default formhandling
