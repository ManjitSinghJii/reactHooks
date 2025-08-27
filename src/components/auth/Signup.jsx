import React, { useContext } from 'react'
import { GlobalContext } from '../../contex'

const Signup = () => {

    const {them} = useContext(GlobalContext)
  return (
    <div style={them === "light" ? {background: "#ccc", color: "black"} : {background: "#4aaeae", color: "black"}} className='bg-red-500 px-4 py-2 rounded text-xl font-medium text-white mt-4'>
        Signup
    </div>
  )
}

export default Signup