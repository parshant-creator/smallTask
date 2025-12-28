import './App.css'
import { useState } from 'react'
const App = () =>{
  const [tittle, setTittle] = useState(" ")
  const [details, setDetails] = useState(" ")
  const [notes, setNotes] = useState([]);

const handleSubmit =(e)=>{
  e.preventDefault();
  console.log(tittle,details);
  notes.push({tittle,details});
  setNotes(notes);
  setTittle(" ");
  setDetails(" ");
}
const deleteNote = (index)=>{
 notes.splice(index,1);
 setNotes([...notes]);
}

  return (
    <div className='h-screen lg:flex text-white bg-black  '>
     <form onSubmit={(e) => {handleSubmit(e); }} className='flex flex-col gap-4  p-10 lg:w-1/2'>
      <h1 className='font-bold text-3xl'>Add Notes</h1>
      <input value={tittle} onChange={(e)=>{setTittle(e.target.value)}} type="text" placeholder="Enter Notes Heading" className='px-5 py-2 rounded border w-full outline-none font-medium'/>
      <textarea value={details} onChange={(e)=>{setDetails(e.target.value)}} type="text" placeholder="Write Details" className='px-5 py-2 rounded border w-full h-32'/>
      <button className='w-full px-5 py-2 rounded bg-white text-black active:scale-95'>Add Notes</button>
     </form>
     <div className=' p-10 lg:w-1/2 lg:border-l-2'>
     <h1 className='font-bold text-3xl'>your Notes</h1>
     <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-90%'>
      {notes.map((note, index) => (
        <div key={index} className='flex flex-col justify-between w-48 p-4 h-52  rounded relative bg-cover bg-[url(https://th.bing.com/th/id/R.73ac0bb93cfc008215cd19de0ca87870?rik=NvUp8Mdg6QB9vQ&riu=http%3a%2f%2fwww.clipartbest.com%2fcliparts%2fnTB%2fR4A%2fnTBR4Ajzc.png&ehk=Cf49ve7Ptqf%2fOTo%2fzbM0MvkHCNHQJrNl53cc6H0sves%3d&risl=&pid=ImgRaw&r=0)] bg-no-repeat bg-center bg-blend-overlay bg-black/60 text-white'>
         <div> <h2 className='font-bold text-xl mb-2 uppercase'>{note.tittle}</h2>
          <p className='text-sm text-gray-200'>{note.details}</p></div>
          <button onClick={() => deleteNote(index)} className='w-full rounded cursor-pointer active:scale-95 text-xs font-bold bg-red-600 py-1'>Delete note</button>
        </div> 
      ))}
      </div>
     </div>
    </div>
  )
}

export default App
