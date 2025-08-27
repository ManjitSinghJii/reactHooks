import React, { useContext } from 'react'
import { GlobalContext } from '../../contex'

const Login = () => {

    const { them } = useContext(GlobalContext)
    
  return (
    <button style={them === "light" ? {background: "gray", color: 'white'} : {background: "indigo", color: 'white'}} className='bg-indigo-500 px-4 py-2 rounded text-xl font-medium text-white mt-4'>
        Login
    </button>
  )
}

export default Login