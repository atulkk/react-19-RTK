"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
} from "../features/cart/cartSlice";
import { fetchProducts } from "../features/cart/productSlice";
import "../App.css";

const Product = () => {
  const dispatch = useDispatch();

  const { list, loading } = useSelector((state) => state.products);
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="product-grid">
      {list.map((item) => {
        
        const isInCart = cartItems.find(
          (cartItem) => cartItem.id === item.id
        );

        return (
          <div className="product-card" key={item.id}>
            <img
              src={item.thumbnail}
              alt={item.title}
              className="product-img"
            />

            <h3 className="product-title">{item.title}</h3>
            <p className="product-price">₹ {item.price}</p>

          
            {isInCart ? (
              <button
                className="btn-remove"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove from Cart
              </button>
            ) : (
              <button
                className="btn-add"
                onClick={() => dispatch(addToCart(item))}
              >
                Add to Cart
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Product;
