
import React, { useState, useEffect } from "react";
import axios from "axios";
import { ClipLoader } from "react-spinners";
import ProductList from "./ProductList";
import SearchBar from "./searchBar";

function Product() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const getDataAll = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "https://fakestoreapi.com/products"
            );

            setData(response.data);
        } catch (error) {
            console.log("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getDataAll();
    }, []);



    return (
        <div className="mt-20">

            <SearchBar searchitems={setSearch} />

            <h1 className="text-2xl font-bold mb-4 text-center">
                Products
            </h1>

            {loading ? (
                <ClipLoader loading={loading} />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">

                    {data.filter((product) => {
                        return search.toLowerCase() === "" ? product :
                            product.title.toLowerCase().includes(search.toLocaleLowerCase())
                    

                    }).map((item) => (
                        <ProductList
                            key={item.id}
                            items={item}
                        />
                    ))}

                </div>
            )}

            {/* {!loading && filteredProducts.length === 0 && (
                <p className="text-center text-red-500">
                    Product not found!
                </p>
            )} */}

        </div>
    );
}

export default Product;


// import React, { useState } from 'react'
// import { useEffect } from 'react'
// import axios from 'axios'
// import ProductListt  from './ProductList'

// function Product ()  {

//     const [data,setData]=useState([])

//     const gettDataAlll = async () => {
//         try {
//             const response = await axios.get('https://fakestoreapi.com/products')

//             setData(response.data)

//         } catch (error) {
//             console.log('Error fetch product data', error);

//         }
//     }

//     useEffect(()=>{
//         gettDataAlll()
//     },[])

//   return (
//     <div>
//         <p>sadam</p>
//        { data.map( (item) => {
//            return (<ProductListt  key={item.id} item={item}/>)

//         })}
//     </div>
//   )
// }


    // const filteredProducts = data.filter((product) => {
    //     return product.title
    //         .toLowerCase()
    //         .includes(search.toLowerCase());
    // });

// export default Product
