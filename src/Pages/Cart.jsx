

import { FaPlusCircle } from "react-icons/fa";
import { CiCircleMinus } from "react-icons/ci";
import { useSelector } from "react-redux";
import Header from "../components/Header";
import {
  removerItemFromCart,
  increment,
  decrement,
  calculateTotalPrice,
  calculateTotalQuantity,
} from "../redux/reduce/cart";
import { useDispatch } from "react-redux";
import toast, { Toaster } from "react-hot-toast";
import PriceCart from "./PriceCart";

function Cart() {
  const allItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleDeleteItem = (item) => {
    dispatch(removerItemFromCart(item));
    dispatch(calculateTotalPrice());
    dispatch(calculateTotalQuantity());

    toast.success("item deleted succes", {
      position: "bottom-right",
    });
  };

  const handleIncrement = (data) => {
    dispatch(increment(data.id));
    dispatch(calculateTotalPrice());
    dispatch(calculateTotalQuantity());
  };

  const handleDecrement = (data) => {
    dispatch(decrement(data.id));
    dispatch(calculateTotalPrice());
    dispatch(calculateTotalQuantity());
  };

  return (
    <div className="">
      <Header />

      {allItems.length > 0 ? (
        <div>
          {allItems.map((item) => {
            return (
              <div
                key={item.id}
                className="px-40 border-2 border-gray-200 flex justify-around items-center"
              >
                <img className="w-20" src={item.image} alt={item.title} />

                <p className="font-bold text-xl">${item.price}</p>

                <div className="flex gap-4 items-center">
                  <span onClick={() => handleIncrement(item)} className="text-2xl">
                    <FaPlusCircle />
                  </span>

                  <p className="text-2xl">{item.quantity}</p>

                  <span onClick={() => handleDecrement(item)} className="text-2xl">
                    <CiCircleMinus />
                  </span>
                </div>

                <p
                  onClick={() => handleDeleteItem(item)}
                  className="text-white py-1 px-2 bg-red-500 rounded-2xl "
                >
                  Delete
                </p>
              </div>
            );
          })}

          <Toaster />
          <PriceCart />
          <Toaster />
        </div>
      ) : (
        <p className="text-center text-red-500  text-2xl font-bold  pt-60">
          Waxba kuma jiraan 
        </p>
      )}

    </div>
  );
}

export default Cart;
