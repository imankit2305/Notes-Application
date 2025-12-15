import { useState } from "react";

const App = () => {
  const [heading, setheading] = useState("");
  const [details, setDetails] = useState('')
  const [task, settask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task]
    copyTask.push({heading,details})
    settask(copyTask)
    setheading('')
    setDetails('')
  };

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    settask(copyTask)
  }
  return (
    <div className="h-screen bg-black text-white lg:flex">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col items-start p-10 lg:w-1/2 gap-4"
      >
        <h1 className="text-3xl font-bold">ADD NOTES</h1>
        <input
          onChange={(e) => {
            setheading(e.target.value)
          }}
          value={heading}
          type="text"
          placeholder="write your heading.."
          className="font-medium px-5 py-2 w-full border-2 outline-none rounded"
        />
        <textarea
          className="font-medium w-full rounded px-5 py-2 h-32 flex flex-row items-start outline-none border-2"
          placeholder="write about "
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        ></textarea>
        <button className="bg-white font-medium text-black rounded px-5 py-2 w-full border-2 outline-none">
          Add
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10 ">
        <h1 className="text-3xl font-bold">Current Notes</h1>
        <div className="flex flex-wrap h-[90%] mt-5 gap-5 overflow-auto">
          {task.map(function(elem,idx){

            return <div key={idx} className="bg-white flex flex-col justify-between items-start pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] bg-cover relative rounded-xl text-black h-52 w-40">
              <div>
                <h3 className="font-bold text-xl leading-tight">{elem.heading}</h3>
                <p className="leading-tight mt-4 font-medium text-gray-500">{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className="bg-red-400 text-white py-1 rounded-xl w-1/2 text-xs  font-bold cursor-pointer active:scale-95 ">Delete</button>
            </div>
            
          })}
          
        </div>
      </div>
    </div>
  );
};

export default App;
