
import React from 'react'
import { useDispatch } from 'react-redux'
import { addTocart,calculateTotalPrice,calculateTotalQuantity } from '../redux/reduce/cart'
import toast ,{ Toaster} from 'react-hot-toast'

function ProductList({ items }) {

    const dispatch = useDispatch()

    const handleAddToCart =()=>{
        dispatch(addTocart(items))
        dispatch(calculateTotalPrice())
        dispatch(calculateTotalQuantity())
        toast.success('item has succes',{
            position: 'bottom-right'
        })
    }


   return(
        <div className="bg-gray-50 px-2 py-4 rounded-2xl w-65">
            <img className="truncate w-40 rounded-2xl"  src={items.image} alt="" />
            <h1 className="text-lg font-semibold ">{items.title}</h1>
            <div className="flex justify-between items-center mt-1">
                <h1 className="text-xl font-bold">{items.price}</h1>
                <button onClick={handleAddToCart} className="bg-green-400 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2xl mx-4 ">shop now</button>
            </div>
            <Toaster/>
        </div>
        
    )




}

export default ProductList













    // return (
    //     <div className="border rounded-lg p-4 shadow-md">

    //         <img
    //             src={item.image}
    //             alt={item.title}
    //             className="w-full h-48 object-contain
    //             "
    //         />

    //         <h2 className="font-bold text-lg mt-3">
    //             {item.title}
    //         </h2>

    //         <p className="text-green-600 font-bold mt-2">
    //             ${item.price}
    //         </p>

    //         <p className="text-gray-500 mt-2">
    //             Rating: {item.rating.rate} ⭐
    //         </p>

    //         <button className="bg-blue-600 text-white px-4 py-2 rounded mt-3 w-full">
    //             Add To Cart
    //         </button>

    //     </div>
    // )


