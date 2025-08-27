import React, { useContext } from 'react'
import { GlobalContext } from '../contex'

const UseContextHook = () => {

    const { setThem, them} = useContext(GlobalContext)
    console.log(them);
    
  return (
    <div className=' flex flex-col gap-4 justify-center items-center'>
        <h1 className='text-2xl font-bold text-center'>UseContext Hook</h1>
        <button onClick={()=> setThem(them === "light" ? "dark" : "light")} className='px-4 py-2 bg-green-600 font-bold text-white rounded'>Change Thim</button>
    </div>
  )
}

export default UseContextHook