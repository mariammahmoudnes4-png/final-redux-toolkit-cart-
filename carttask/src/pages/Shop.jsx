import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import { decreaseStock } from '../../../redux/slices/productsSlice'
import { addToCart } from "../../../redux/slices/cartSlice";

const Shop = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items); 

  return (
    <div className="container mx-auto mt-12 px-4">
      <Typography
        variant="h3"
        className="mb-10 text-center font-extrabold text-gray-900 tracking-wide"
      >
        🛍️ Our Premium Collection
      </Typography>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className="w-full shadow-lg hover:shadow-2xl transition duration-300 rounded-2xl overflow-hidden bg-white"
          >
            <CardHeader floated={false} className="relative h-48">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </CardHeader>

            <CardBody className="text-center p-4">
              <Typography variant="h6" className="mb-2 font-semibold text-gray-900">
                {product.name}
              </Typography>
              <Typography className="mb-2 text-gray-600 text-xs">
                {product.description}
              </Typography>
              <Typography className="text-lg font-bold text-blue-600 mb-2">
                ${product.price}
              </Typography>
              <Typography
                className={`font-medium text-sm ${
                  product.count > 0 ? "text-green-600" : "text-red-500"
                }`}
              >
                {product.count > 0 ? `✅ In Stock (${product.count})` : "❌ Out of Stock"}
              </Typography>
            </CardBody>

            <CardFooter className="pt-0 px-4 pb-4">
              <Button
                color="blue"
                fullWidth
                size="sm"
                disabled={product.count === 0}
                onClick={() => {dispatch(decreaseStock(product.id)); dispatch(addToCart(product))}}
                className="rounded-lg text-sm font-semibold shadow-md hover:shadow-lg"
              >
                Add to Cart 🛒
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Shop;
