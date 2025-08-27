import React, { useLayoutEffect, useRef } from 'react'

const UserLayoutEffectHook = () => {
    const hRef = useRef()

    useLayoutEffect(()=>{
        const getHRef = hRef.current;
        console.log(getHRef);

        getHRef.style.opacity = 0;

        setTimeout(()=>{
            getHRef.style.opacity = 1;
            getHRef.style.color = "red";
        },1000)
        
    },[])
  return (
    <div>
        <h1 className='text-2xl font-medium text-center'>User Layout Effect Hook</h1>
        <div>
            <h1 ref={hRef}>Hello Manjit</h1>
        </div>
    </div>
  )
}

export default UserLayoutEffectHook