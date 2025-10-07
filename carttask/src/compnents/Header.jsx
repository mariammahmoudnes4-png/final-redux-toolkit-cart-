import React, { useState, useEffect } from 'react';
import {
  Navbar,
  Collapse,
  Typography,
  IconButton,
  Badge
} from "@material-tailwind/react";
import { Link } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";

const NavList = () => { 
  const ProductCount = useSelector((state) => state.cart.items.length);
  return (
    <ul className="my-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
      <Typography
        as={Link}
        to="/"
        color="blue-gray"
        className="p-1 font-medium hover:text-blue-500 transition-colors"
      >
        Home
      </Typography>
      <Typography
        as={Link}
        to="/Shop"
        color="blue-gray"
        className="p-1 font-medium hover:text-blue-500 transition-colors"
      >
        Shop
      </Typography>


      <Typography
        as={Link}
        to="/cart"
        color="blue-gray"
        className="p-1 font-medium hover:text-blue-500 transition-colors relative"
      >

        <Badge
          content= {ProductCount > 0 ? ProductCount : null}
          placement="top-end"
        >
          <FaCartShopping className="text-xl" />

        </Badge>
      </Typography>
    </ul>
  );
};

const Header = ({ cartItemCount }) => {
  const [openNav, setOpenNav] = useState(false);

  const handleWindowResize = () =>
    window.innerWidth >= 960 && setOpenNav(false);

  useEffect(() => {
    window.addEventListener("resize", handleWindowResize);
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  return (
    <Navbar className="mx-auto max-w-screen-xl px-6 py-3 sticky top-0 z-50">
      <div className="flex items-center justify-between text-blue-gray-900">
        <Typography
          as={Link}
          to="/"
          variant="h6"
          className="mr-4 cursor-pointer py-1.5 font-bold"
        >
          MyShop
        </Typography>
        <div className="hidden lg:block">
          <NavList cartItemCount={cartItemCount} />
        </div>
        <IconButton
          variant="text"
          className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
          ripple={false}
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <IoClose className="h-6 w-6" />
          ) : (
            <GiHamburgerMenu className="h-6 w-6" />
          )}
        </IconButton>
      </div>
      <Collapse open={openNav}>
        <NavList cartItemCount={cartItemCount} />
      </Collapse>
    </Navbar>
  );
};

export default Header