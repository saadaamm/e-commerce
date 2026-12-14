
import { CiSearch } from "react-icons/ci";

function SearchBar({ searchitems }) {
    return (
        <div className="lg:ml-60 max-w-[900px] w-full h-12 rounded-2xl border-2 border-gray-300 px-4 flex items-center gap-3">

            <input
                onChange={(e) => searchitems(e.target.value)}
                type="text"
                placeholder="Enter product name"
                className="w-full outline-none text-gray-800"
            />

            <CiSearch className="text-2xl text-gray-500" />

        </div>
    );
}

export default SearchBar;




// import React from 'react'


// function searchBar() {
//   return (
//     <div>
//         <input type="text"  placeholder='enter product name'/>
//         <CiSearch/>
//     </div>
//   )
// }

// export default searchBar