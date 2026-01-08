import { useState, useEffect } from "react";

const ProductList = ({ cart, setCart, setMessage }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:5000/products")
            .then(res => res.json())
            .then(setProducts)
            .catch(err => setMessage("Failed to load products"));
    }, []);

    const addToCart = (product) => {
        const exists = cart.find(p => p.id === product.id);
        if (exists) {
            setMessage("Already added");
            setTimeout(() => setMessage(""), 1500);
            return;
        }

        setCart([...cart, { ...product, qty: 1 }]);
        setMessage("Added to cart ✓");
        setTimeout(() => setMessage(""), 1500);
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {products.map(p => (
                    <div key={p.id} className="border rounded overflow-hidden">
                        <img
                            src={p.image}
                            alt={p.name}
                            className="h-40 w-full object-cover"
                        />

                        <div className="p-3">
                            <h3 className="font-semibold">{p.name}</h3>
                            <p className="text-gray-600">₹{p.price}</p>

                            <button
                                onClick={() => addToCart(p)}
                                className="mt-2 bg-blue-500 text-white w-full py-1 rounded"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
