import { useSelector } from "react-redux";

function Header({ search, setSearch, setShowCart }) {

    const cartItems = useSelector(
        state => state.cart.items
    );

    const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    return (

        <nav className="navbar navbar-dark bg-dark px-4">

            <h3 className="text-white">
                MyShop
            </h3>

            <input
                type="text"
                className="form-control w-25"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <button
                className="btn btn-warning"
                onClick={() => setShowCart(true)}
            >
                Cart ({totalItems})
            </button>

        </nav>

    );
}

export default Header;