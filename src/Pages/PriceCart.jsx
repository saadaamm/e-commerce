import React from "react";
import { useSelector } from "react-redux";

function PriceCart() {
  const qty = useSelector((state) => state.cart.totalQuantity);
  const price = useSelector((state) => state.cart.totalPrice);


  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full  max-w-sm">
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>

      <div className="flex justify-between mb-3 border-b-2 border-gray-400">
        <span>Total Items:</span>
        <span>{qty}</span>
      </div>

      <div className="flex justify-between mb-3 border-b-2 border-gray-400">
        <span>Total Price:</span>
        <span>${price.toFixed(2)}</span>
      </div>

      {/* <hr className="my-4" /> */}


      <button className="bg-black text-white w-full py-3 rounded-lg mt-5 hover:bg-gray-800">
        buy now
      </button>
    </div>
  );
}

export default PriceCart;
