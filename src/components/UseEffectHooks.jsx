import React, { useEffect, useState } from 'react'

const UseEffectHooks = () => {

    const [count, setCount] = useState(0)
    const [isText, setIsText]= useState(false)
    const [product, setProduct] = useState([])

    // useEffect(()=> {
    //     if(count === 5)
    //         setIsText(true)
    // }, [count])

    const fetchAllProduct = async ()=> {
        try{
            const response = await fetch('https://dummyjson.com/products')
            const result = await response.json()
            if(result && result.products)
                setProduct(result.products)
        }
        catch(err){
            alert("err in effect")
        }
    }
    useEffect(()=>{
        fetchAllProduct()
    },[])
    
    console.log(product);
    
  return (
    <div>
        <h1 className='font-medium text-2xl text-center'>UseState Hooks</h1>
        <div className='flex flex-col justify-center items-center gap-4 mt-8'>
            <p>Count {count} </p>
            {isText && <p>Hello MAnjit</p>}
            <button onClick={()=> setCount(count+1)} className='px-4 py-3 bg-green-600 rounded text-white'>Count +</button>
        </div>
        <div className='grid grid-cols-4 gap-6 mt-8 border p-2'>
            {
                product.map((item, index)=> (
                    <div key={index} className='bg-gray-300 p-2 text font-medium rounded-2xl'>
                        <h1>{item.title} </h1>
                        <p className='text-sm'>{item.description} </p>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default UseEffectHooks