import { useEffect, useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import {Link} from "react-router-dom"
import { TiShoppingCart } from "react-icons/ti";
import { useSelector } from "react-redux";





function Header() {
   const numberOfItems=useSelector((state)=> state.cart.items)
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`fixed flex flex-col lg:flex-row left-1/2 -translate-x-1/2 z-50  mb-10  lg:ml-0 ${
        isScrolled
          ? "w-[85%] bg-green-800 text-white shadow-xl"
          : "w-[85%] bg-gray-400 text-black"
      } rounded-2xl flex justify-around py-2 items-center border-b-2 transition-all duration-500`}
    >
      <Link to='/'>
      <h1>E-suuq</h1>
      </Link>

      <ul style={{display: isOpen == true ? 'block' : ''}} className=" lg:flex gap-10  hidden">
        <Link to='/'>
        <li>Home</li>
        </Link>
        <Link to='/aboutus'>
        <li>about us</li>
        </Link>
        <Link to='/contectus'>
        <li>contect us</li>
        </Link>
      </ul>

      <div className="hidden lg:block" style={{display:isOpen == true ? "block" : ''}}>
        <button className="bg-green-400 px-8 py-1 mx-2 rounded-sm">
          sing in
        </button>

        <button className="bg-green-400 px-8 py-1 mx-2 rounded-sm">
          sing up
        </button>
      </div>

         <div className="lg:hidden  absolute right-3 top-4">
            <CiMenuBurger style={{display: isOpen === true ? "none" : "block"}} onClick={handleOpen} className=" text-b  text-black-700" />
            <MdOutlineRestaurantMenu style={{display: isOpen === true ? "block" : "none"}} onClick={handleClose} className="text-3xl  text-red-700"  />

        </div>

      <Link to='/cart'>
        <div className="flex justify-center items-center">
          <span className="bg-black te  text-white rounded-full px-1 ">{numberOfItems.length}</span>
          <p className=" top-10"><TiShoppingCart /></p>
        </div>
        </Link>
    </div>
  );
}

export default Header;

// import { useEffect, useState } from "react"

// function Header() {
//      const [isScrolled, setIsScrolled] = useState(false)
//     const [isOpen, setIsOpen] = useState(false)

//     const handleOpen = () => {
//         setIsOpen(true)
//     }

//     const handleClose = () => {
//         setIsOpen(false)
//     }

//     useEffect(() => {

//         const handleScroll = () => {
//             if (window.scrollY > 50) {
//                 setIsScrolled(true);
//             } else {
//                 setIsScrolled(false);
//             }
//         }
//         window.addEventListener('scroll', handleScroll)
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, [])

//     return (
//         <div className={` fixed w-full {isScrolled ? 'bg-green-800 text-white' : 'bg-transparent'   } mx-100  mx-auto bg-gray-400   rounded-2xl flex   justify-around py-2 mt-4 items-center border-b-2  `}>
//             <h1>E-suuq</h1>
//             <ul className="flex gap-10">
//                 <li>Home</li>
//                 <li>about us</li>
//                 <li>contect us</li>
//             </ul>
//             <div>
//                 <button className="bg-green-400 px-8 py-1 mx-2 rounded-sm ">sing in</button>
//                 <button className="bg-green-400 px-8 py-1 mx-2 rounded-sm ">sing up</button>
//             </div>
//         </div>
//     )

// }

// export default Header
