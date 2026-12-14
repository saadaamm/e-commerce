import React, { useEffect, useState } from "react";
import { assets } from "../assets/asset";

function Hero() {
  const images =[
    assets.images2,
    assets.images1,
    assets.images3,
  ]
  const [index,setIndex]=useState(0)

  useEffect (()=>{

    const timeout = setInterval(()=>{

      setIndex((p)=> p === images.length -1 ? 0 :p +1)

    },2000)

    return ()=> clearInterval( timeout) 

  },[images.length])



  return (
<div
  className="bg-cover bg-center h-90 w-full max-w-[1000px] my-6 rounded-2xl m-auto relative top-16 sm:h-90 h-72"
  style={{ backgroundImage: `url(${images[index]})` }}
>
  <div className="p-5 sm:p-10 w-full">
    <h1 className="text-xl sm:text-2xl font-extrabold text-blue-700">
      shop your favorites <br /> delivered to your door
    </h1>

    <p className="font-bold py-5 sm:py-8 text-sm sm:text-base">
      Lorem, ipsum dolor sit amet consectetur <br /> adipisicing elit.
      Quidem, quis.
    </p>

    <button className="bg-green-400 hover:bg-blue-700 text-white font-bold py-2 px-8 sm:px-15 rounded-2xl mx-2 sm:mx-4">
      sadaam
    </button>
  </div>
</div> 
  )
}

export default Hero;
