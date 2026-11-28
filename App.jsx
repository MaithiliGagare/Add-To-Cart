import { useState } from "react";

import Header from "./Header";
import Product from "./Product";
import Cart from "./Cart";

function App() {

    const [search, setSearch] = useState("");
    const [showCart, setShowCart] = useState(false);

    return (

        <>

            <Header
                search={search}
                setSearch={setSearch}
                setShowCart={setShowCart}
            />

            {showCart ? (

                <Cart setShowCart={setShowCart} />

            ) : (

                <Product search={search} />

            )}

        </>

    );

}

export default App;