const CartItem = ({ item, cart, setCart }) => {
  const updateQty = (type) => {
    setCart(cart.map(p =>
      p.id === item.id
        ? { ...p, qty: type === "+" ? p.qty + 1 : Math.max(1, p.qty - 1) }
        : p
    ));
  };

  return (
    <div className="flex justify-between items-center mb-2">
      <span>{item.name}</span>
      <div>
        <button onClick={() => updateQty("-")}>−</button>
        <span className="mx-2">{item.qty}</span>
        <button onClick={() => updateQty("+")}>+</button>
      </div>
    </div>
  );
};

export default CartItem;
