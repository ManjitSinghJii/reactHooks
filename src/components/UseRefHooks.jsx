import React, { useEffect, useRef, useState } from 'react'

const UseRefHooks = () => {
    const countValue = useRef(0)
    const divRef = useRef(null)
    const inputRef = useRef(null)

    const [count, setCount] = useState(0)
    
    const handleClick = ()=> {
        countValue.current++
        console.log(countValue.current)
        setCount(countValue.current )
    }

    useEffect(()=>{
        inputRef.current.focus()
    }, [])

     useEffect(()=>{
        const getDivRef = divRef.current
        console.log((getDivRef));
    }, [])

  return (
    <div>
        <h1 className='text-center text-2xl font-bold text-pink-500'>Use Ref Hooks</h1>
        <div>
            <h1> Count{count} </h1>
            <button onClick={handleClick} className='bg-amber-600 px-4 py-2 rounded text-white font-bold'>Click me</button>
            <div ref={divRef} className='hello'>Hello MAnjit Singh</div>
            <input ref={inputRef} type="text" placeholder='useref' />
        </div>
    </div>
  )
}

export default UseRefHooks