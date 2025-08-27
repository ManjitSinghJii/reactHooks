import React, { useReducer, useState } from 'react'

const UseReducerHook = () => {

    const initialState = {
        count: 0,
        toggle: true
    }

    const reducer = (state, action)=> {
        switch (action.type) {
            case "add":
                return {
                    ...state,
                    count: state.count + 1
                };

            case "substract":
                return {
                    ...state,
                    count: state.count - 1
                };

            case "reset":
                return {
                    ...state,
                    count: 0
                };

            case "show":
                return {
                    ...state,
                    toggle: !state.toggle
                };
        
            default:
                return
        }
    }

    const [state, dispatch] = useReducer(reducer, initialState)

    console.log(state);
    

  return (
    <div>
        
        <h1 className='text-3xl font-medium text-center '>Use Reducer Hook</h1>
        {
            state.toggle && <h1 className='text-2xl font-bold text-center text-pink-500'>Count {state.count} </h1>
        }
        <div className='flex justify-between items-center mt-4 gap-4'>
            <button onClick={()=> dispatch({type: "add"})} className='px-4 py-2 bg-amber-600 rounded text-white text-lg font-medium'>Increase Counter</button>
            <button onClick={()=> dispatch({type: "substract"})}  className='px-4 py-2 bg-amber-600 rounded text-white text-lg font-medium'>Decrease Counter</button>
            <button onClick={()=> dispatch({type: "reset"})}  className='px-4 py-2 bg-amber-600 rounded text-white text-lg font-medium'>Reset Counter</button>
            <button onClick={()=> dispatch({type: "show"})} className='px-4 py-2 bg-amber-600 rounded text-white text-lg font-medium'>{state.toggle ? "Hide Counter" : "Show Count"} </button>
        </div>
    </div>
  )
}

export default UseReducerHook