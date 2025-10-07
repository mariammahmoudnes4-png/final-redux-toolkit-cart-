import React from "react";
import { Card, Typography, Button } from "@material-tailwind/react";
import { FaTrash } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, removeFromCart } from "../../../redux/slices/cartSlice";
import { increaseStock } from "../../../redux/slices/productsSlice";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
      const goShop = () => { 
          navigate("/Shop")
      };
  const dispatch = useDispatch();
  

  
  const { items, subtotal, tax, total } = useSelector((state) => state.cart);

  return (
    <div className="container mx-auto py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      
      <Card className="md:col-span-2 shadow-lg rounded-2xl p-6">
        <Typography variant="h4" className="mb-6 font-bold text-gray-900">
          Shopping Cart
        </Typography>

        {items.length === 0 ? (
          <Typography color="gray" className="text-center py-8 text-lg">
            Your cart is empty 🛒
          </Typography>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b py-4"
            >
              
              <div>
                <Typography variant="h6" className="font-semibold text-gray-800">
                  {item.name}
                </Typography>
                <Typography color="gray">${item.price.toFixed(2)}</Typography>
              </div>

              
              <div className="flex items-center gap-3">
                <Button
                  variant="outlined"
                  size="sm"
                  onClick={() => {dispatch(decrement(item.id));dispatch(increaseStock(item.id)) }}
                  className="border-gray-400 text-gray-700"
                >
                  -
                </Button>

                <Typography className="w-6 text-center">{item.quantity}</Typography>

                <Button
                  variant="outlined"
                  size="sm"
                  onClick={() => dispatch(increment(item.id))}
                  className="border-gray-400 text-gray-700"
                >
                  +
                </Button>

                <Button
                  color="red"
                  variant="text"
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="ml-2"
                >
                  <FaTrash size={16} />
                </Button>
              </div>
            </div>
          ))
        )}
      </Card>

      
      <Card className="shadow-lg rounded-2xl p-6 h-fit">
        <Typography variant="h4" className="mb-6 font-bold text-gray-900">
          Order Summary
        </Typography>

        <div className="flex justify-between mb-2">
          <Typography color="gray">Subtotal</Typography>
          <Typography>${subtotal.toFixed(2)}</Typography>
        </div>

        <div className="flex justify-between mb-2">
          <Typography color="gray">Tax</Typography>
          <Typography>${tax.toFixed(2)}</Typography>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between mb-6">
          <Typography variant="h6">Total</Typography>
          <Typography variant="h6">${total.toFixed(2)}</Typography>
        </div>

        
        <div className="flex flex-col gap-3">
          <Button
            variant="outlined"
            color="gray"
            fullWidth
            className="font-semibold"
            onClick={goShop}
          >
            Continue Shopping
          </Button>

          <Button color="green" fullWidth className="font-semibold">
            Proceed to Checkout
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Cart
