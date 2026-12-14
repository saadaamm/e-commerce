import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home'
import AboutUs from './components/AboutUs'
import { Provider } from 'react-redux';
import store from './redux/reduce/store/store.js'
import Cart from './Pages/Cart.jsx';
import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "./redux/reduce/store/store";


const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/AboutUs',
          element: <AboutUs />
        },
        {
          path: '/cart',
          element: <Cart />
        }
      ]
    }
  ],
  {
    basename: '/e-commerce'
  }
)

// const persist = persistor(store)  

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  </StrictMode>,
)




// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { createBroserRouter , RouterProvider } from "react-router-dom";
// import Home from './pages/Home'

// const router = createBroserRouter ({
//   {
//     path: '/' element: <App/>,
//     children:[
//       {
//         path: '/' element: <Home/>
//       }
//     ]
//   }
// })

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//    <RouterProvider router={router} />
//   </StrictMode>,
// )
