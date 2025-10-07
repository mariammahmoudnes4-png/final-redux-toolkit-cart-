import React from "react";
import {
  Typography,
  Button,
  Card,
  CardBody,
  CardFooter,
  Input,
  Textarea,
  IconButton,
} from "@material-tailwind/react";
import { FaShippingFast, FaLock, FaStar, FaHeadset, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
 
const Home = () => {
  const navigate = useNavigate();
    const goShop = () => { 
        navigate("/Shop")
    };
  return (
    <div className="flex flex-col min-h-screen">

      
      <section className="relative h-[80vh] flex items-center justify-center bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1523275335684-37898b6baf30')]">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <Typography variant="h1" className="mb-4 font-bold text-4xl md:text-6xl">
            Welcome to StyleSpace
          </Typography>
          <Typography variant="lead" className="mb-6 text-lg md:text-xl">
            Your destination for timeless fashion and modern essentials.
          </Typography>
          <div className="flex justify-center gap-4">
            <Button onClick={goShop} color="white" className="text-gray-900">
              Shop Now
            </Button>
            <Button variant="outlined" color="white">
              Learn More
            </Button>
          </div>
        </div>
      </section>

     
      <section className="py-20 px-6 md:px-16 bg-white grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
          alt="About Us"
          className="rounded-2xl shadow-lg"
        />
        <div>
          <Typography variant="h2" className="mb-4 font-semibold">
            About Us
          </Typography>
          <Typography className="text-gray-700 mb-6 leading-relaxed">
            At <span className="font-semibold">StyleSpace</span>, we believe in blending design,
            comfort, and quality to bring you pieces that fit every lifestyle. Our
            mission is to make shopping effortless and stylish for everyone.
          </Typography>
          <Button color="indigo">Explore Our Story</Button>
        </div>
      </section>

      
      <section className="py-20 px-6 md:px-16 bg-gray-50 text-center">
        <Typography variant="h2" className="mb-10 font-semibold">
          Why Shop With Us
        </Typography>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="p-6 shadow-lg hover:shadow-xl transition">
            <FaShippingFast className="text-4xl text-indigo-500 mx-auto mb-4" />
            <Typography variant="h5" className="mb-2 font-semibold">
              Fast Delivery
            </Typography>
            <Typography color="gray">
              Get your orders delivered swiftly and securely.
            </Typography>
          </Card>

          <Card className="p-6 shadow-lg hover:shadow-xl transition">
            <FaLock className="text-4xl text-indigo-500 mx-auto mb-4" />
            <Typography variant="h5" className="mb-2 font-semibold">
              Secure Payments
            </Typography>
            <Typography color="gray">
              Your payment data is protected with top-grade security.
            </Typography>
          </Card>

          <Card className="p-6 shadow-lg hover:shadow-xl transition">
            <FaStar className="text-4xl text-indigo-500 mx-auto mb-4" />
            <Typography variant="h5" className="mb-2 font-semibold">
              Premium Quality
            </Typography>
            <Typography color="gray">
              We offer only the finest materials and craftsmanship.
            </Typography>
          </Card>

          <Card className="p-6 shadow-lg hover:shadow-xl transition">
            <FaHeadset className="text-4xl text-indigo-500 mx-auto mb-4" />
            <Typography variant="h5" className="mb-2 font-semibold">
              24/7 Support
            </Typography>
            <Typography color="gray">
              Our friendly team is always here to help you out.
            </Typography>
          </Card>
        </div>
      </section>
      
      <footer className="bg-gray-900 text-white py-10 px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <Typography variant="h5" className="mb-3 font-semibold">
              StyleSpace
            </Typography>
            <Typography color="gray">
              Discover your perfect look with us — where style meets simplicity.
            </Typography>
          </div>

          <div>
            <Typography variant="h6" className="mb-3 font-semibold">
              Quick Links
            </Typography>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Shop</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <Typography variant="h6" className="mb-3 font-semibold">
              Follow Us
            </Typography>
            <div className="flex gap-4">
              <IconButton color="white">
                <FaFacebook />
              </IconButton>
              <IconButton color="white">
                <FaInstagram />
              </IconButton>
              <IconButton color="white">
                <FaTwitter />
              </IconButton>
            </div>
          </div>
        </div>

        <Typography color="gray" className="text-center mt-6">
          © 2025 StyleSpace. All rights reserved.
        </Typography>
      </footer>
    </div>
  );
};

export default Home;
