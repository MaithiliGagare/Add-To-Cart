
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

function Product({ search }) {

    const dispatch = useDispatch();

    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 2000 },
        { id: 4, name: "Keyboard", price: 1500 },
        { id: 5, name: "Smart Watch", price: 3000 },
        { id: 6, name: "Mouse", price: 800 }
    ];

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Our Products
            </h2>

            <div className="row">

                {filteredProducts.map(product => (

                    <div className="col-md-4 mb-3" key={product.id}>

                        <div className="card p-3 text-center">

                            <h4>{product.name}</h4>

                            <h5>₹{product.price}</h5>

                            <button
                                className="btn btn-primary mt-2"
                                onClick={() =>
                                    dispatch(addToCart(product))
                                }
                            >
                                Add To Cart
                            </button>

                        </div>

                    </div>

                ))}

                {filteredProducts.length === 0 && (
                    <p className="text-center">
                        No products found!
                    </p>
                )}

            </div>

        </div>

    );
}

export default Product;
