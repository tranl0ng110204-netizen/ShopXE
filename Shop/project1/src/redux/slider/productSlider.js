import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    search:"",
}

export const ProductSlider = createSlice({
    name:"product",
    initialState,
    reducers:{
        searchProduct:(state,action) =>{
           state.search = action.payload
        }
    }
})

export const {searchProduct} = ProductSlider.actions

export default ProductSlider.reducer