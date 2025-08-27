import React, { useEffect, useState } from 'react'

const UseMemoHooks = () => {

    const [data, setData] = useState([])

    const fetchAllProduct = async ()=> {
            try{
                const response = await fetch('https://dummyjson.com/products')
                const result = await response.json()
                if(result && result.products)
                    setData(result.products)                
            }
            catch(err){
                alert("err in effect")
            }
        }
        useEffect(()=>{
            fetchAllProduct()
        },[])

        console.log(data);
  return (
    <div>
        <h1 className='text-2xl'>Use Memo Hooks</h1>
        <div>

        </div>
    </div>
  )
}

export default UseMemoHooks