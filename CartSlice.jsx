import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({

    name: "cart",

    initialState: {
        items: []
    },

    reducers: {

        addToCart: (state, action) => {

            const product = state.items.find(
                item => item.id === action.payload.id
            );

            if (product) {
                product.quantity++;
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: 1
                });
            }
        },

        removeFromCart: (state, action) => {

            state.items = state.items.filter(
                item => item.id !== action.payload
            );

        },

        increaseQuantity: (state, action) => {

            const product = state.items.find(
                item => item.id === action.payload
            );

            if (product) product.quantity++;

        },

        decreaseQuantity: (state, action) => {

            const product = state.items.find(
                item => item.id === action.payload
            );

            if (product && product.quantity > 1) {
                product.quantity--;
            }

        }

    }

});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
} = CartSlice.actions;

export default CartSlice.reducer;