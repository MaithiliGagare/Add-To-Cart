import { useSelector, useDispatch } from "react-redux";

import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
} from "./CartSlice";

function Cart({ setShowCart }) {

    const dispatch = useDispatch();

    const cartItems = useSelector(
        state => state.cart.items
    );

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between">

                <h2>Shopping Cart</h2>

                <button
                    className="btn btn-secondary"
                    onClick={() => setShowCart(false)}
                >
                    Continue Shopping
                </button>

            </div>

            {cartItems.length === 0 ? (

                <h4 className="text-center mt-5">
                    Your Cart is Empty!
                </h4>

            ) : (

                cartItems.map(item => (

                    <div className="card p-3 mt-3" key={item.id}>

                        <div className="d-flex justify-content-between align-items-center">

                            <div>
                                <h5>{item.name}</h5>
                                <p>Price: ₹{item.price}</p>
                            </div>

                            <div>

                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() =>
                                        dispatch(decreaseQuantity(item.id))
                                    }
                                >
                                    -
                                </button>

                                <span className="mx-3">
                                    {item.quantity}
                                </span>

                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() =>
                                        dispatch(increaseQuantity(item.id))
                                    }
                                >
                                    +
                                </button>

                            </div>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                    dispatch(removeFromCart(item.id))
                                }
                            >
                                Remove
                            </button>

                        </div>

                        <p className="mb-0">
                            Subtotal: ₹{item.price * item.quantity}
                        </p>

                    </div>

                ))

            )}

            <h3 className="text-end mt-4">
                Total: ₹{total}
            </h3>

        </div>

    );

}

export default Cart;