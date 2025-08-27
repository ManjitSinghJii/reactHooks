import React from 'react'
import UseStateHook from './components/UseStateHook'
import UseEffectHooks from './components/UseEffectHooks'
import UseContextHook from './components/UseContextHook'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import UseReducerHook from './components/UseReducerHook'
import UseRefHooks from './components/UseRefHooks'
import UserLayoutEffectHook from './components/UserLayoutEffectHook'
import UseMemoHooks from './components/UseMemoHooks'

const App = () => {
  return (
    <div className='min-h-screen w-7/12 mx-auto p-12  '>
      {/* <UseStateHook /> */}
      {/* <UseEffectHooks /> */}

      {/* <UseContextHook />
      <div className='flex justify-center items-center gap-8'>
        <Login />
        <Signup />
      </div> */}

      {/* <UseReducerHook /> */}
      {/* <UseRefHooks /> */}
      {/* <UserLayoutEffectHook /> */}
      <UseMemoHooks />
    </div>
  )
}

export default App