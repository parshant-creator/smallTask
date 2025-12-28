import React from 'react'

const TwoWayHandling = () => {
  const [tittle, setTittle] = React.useState("")
 function handleChange(event){
  event.preventDefault()
  console.log('form submitted', tittle);
  setTittle("")
 }
  return (
    <div>
    <form onSubmit={(event)=>handleChange(event)}>
      <input type="text" placeholder='name' value={tittle} onChange={(event) => setTittle(event.target.value)}/>
    <button>Submit</button>
    </form>
    </div>
  )
}

export default  TwoWayHandling

