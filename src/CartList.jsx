import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  updateQuantity,
  removeFromCart,
  clearCart,
} from "./features/cart/cartSlice";

const CartList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    alert("🎉 Order placed successfully!");
    dispatch(clearCart());      // empty cart
    navigate("/product");       // redirect to product page
  };

  if (cartItems.length === 0) {
    return <h3 className="empty-cart">Your cart is empty</h3>;
  }

  return (
    <div className="cart-container">
      <h2 className="cart-title">Shopping Cart</h2>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div className="cart-row" key={item.id}>
            <img
              src={item.thumbnail}
              alt={item.title}
              className="cart-img"
            />

            <div className="cart-details">
              <h4>{item.title}</h4>
              <p>₹ {item.price.toFixed(2)}</p>
            </div>

            <input
              type="number"
              min="1"
              className="cart-qty-input"
              value={item.quantity}
              onChange={(e) =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: Number(e.target.value),
                  })
                )
              }
            />

            <div className="cart-subtotal">
              ₹ {(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              className="btn-remove"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* TOTAL BAR */}
      <div className="cart-total-bar">
        <div className="total-text">
          Total: ₹ {totalPrice.toFixed(2)}
        </div>

        <div className="total-actions">
          <button
            className="btn-clear"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>

          <button
            className="btn-place-order"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartList;
