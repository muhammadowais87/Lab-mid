"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function CustomerHeader(props) {
  const [cartNumber, setCartNumber] = useState(0);
  const [cartItem, setCartItem] = useState([]);
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || null;
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    setUser(storedUser);
    setCartItem(storedCart);
    setCartNumber(storedCart.length);

    if (!storedUser && pathName === "/") {
      router.replace("/user-auth");
    }
  }, [pathName, router]);

  useEffect(() => {
    if (props.cartdata) {
      if (cartNumber) {
        if (cartItem[0]?.resto_id !== props.cartdata.resto_id) {
          localStorage.removeItem("cart");
          setCartNumber(1);
          setCartItem([props.cartdata]);
          localStorage.setItem("cart", JSON.stringify([props.cartdata]));
        } else {
          let localCartItem = [...cartItem, props.cartdata];
          setCartItem(localCartItem);
          setCartNumber(cartNumber + 1);
          localStorage.setItem("cart", JSON.stringify(localCartItem));
        }
      } else {
        setCartNumber(1);
        setCartItem([props.cartdata]);
        localStorage.setItem("cart", JSON.stringify([props.cartdata]));
      }
    }
  }, [props.cartdata]);

  useEffect(() => {
    if (props.removeCart) {
      let localCartItem = cartItem.filter((item) => item._id !== props.removeCart);
      setCartItem(localCartItem);
      setCartNumber(localCartItem.length);
      localStorage.setItem("cart", JSON.stringify(localCartItem));
      if (localCartItem.length === 0) {
        localStorage.removeItem("cart");
      }
    }
  }, [props.removeCart]);

  const Logout = () => {
    localStorage.removeItem("user");
    router.push("/user-auth");
  };

  return (
    <header className="w-full h-[80px] bg-rose-600 text-white flex items-center justify-between px-10 shadow-lg">
      <Link href="/home" className="text-xl font-bold hover:text-gray-200">FoodZone</Link>
      <nav className="flex gap-6 items-center">
        <Link href="/home" className="hover:text-gray-200">Home</Link>
        {user ? (
          <>
            <span className="font-semibold">{user?.login}</span>
            <button onClick={Logout} className="hover:text-gray-200">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:text-gray-200">Login</Link>
            <Link href="/signup" className="hover:text-gray-200">Signup</Link>
          </>
        )}
        <Link href={cartNumber ? "/cart" : "#"} className="relative hover:text-gray-200">
          Cart ({cartNumber || 0})
          {cartNumber > 0 && (
            <span className="absolute -top-2 -right-4 bg-white text-rose-600 text-xs font-bold px-2 py-1 rounded-full">
              {cartNumber}
            </span>
          )}
        </Link>
        <Link href="/add-restaurant" className="hover:text-gray-200">Add Restaurant</Link>
      </nav>
    </header>
  );
}