import React, { useState } from 'react'

const UseStateHook = () => {

  const payload = {
    fullname: "",
    address: ""
  }
  const [toggle, setToggle] = useState(true)
  const [formdata, setFormData] = useState(payload)

  const handleInput = (e)=> {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }
console.log(formdata);


  return (
    <div className=''>
        <h1 className='text-2xl font-bold'>UseState Hook</h1>
        <div className='text-center space-y-6'>
          {
            toggle && <h1 className='font-medium text-xl '>Hello MAnjit</h1>
          }
          <button onClick={()=> setToggle(!toggle)} className='bg-amber-500 px-4 py-2 rounded text-white font-bold '>Toggle Text</button>
        </div>

        <div className=' m-4 flex justify-between p-2'>
          <input onChange={handleInput} name='fullname' className='border p-2 rounded w-[50%] ' type="text"  placeholder='enter'/>
          <select onChange={handleInput} name="address" id="" className='w-[40%] '>
            <option>Select</option>
            <option>City</option>
            <option>KOlkata</option>
          </select>
        </div>
        <div>
          <h1>NAMe is {formdata.fullname}</h1>
          <h1>NAMe is {formdata.select}</h1>
          
        </div>
    </div>
  )
}

export default UseStateHook