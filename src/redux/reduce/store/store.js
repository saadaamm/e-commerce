import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/es/storage";

import cartSlice from '../cart'

const configPersidt = {
    'key': 'root',
    storage
}

const reducers = combineReducers({
    cart: cartSlice
})

const persistReducers = persistReducer(configPersidt, reducers)

const store = configureStore({
    reducer: persistReducers,
   
})

export const persistor = persistStore(store)

export default store








//   middleware: (getDefaultMiddleware) =>
//         getDefaultMiddleware({
//             serializableCheck: {
//                 ignoredActions: [
//                     'persist/PERSIST',
//                     'persist/REHYDRATE',
//                     'persist/PAUSE',
//                     'persist/PURGE',
//                     'persist/REGISTER',
//                     'persist/FLUSH',
//                     'persist/RESUME'
//                 ],
//             },
        // })