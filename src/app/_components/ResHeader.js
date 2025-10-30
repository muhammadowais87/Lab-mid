"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function ResHeader() {
    const [details, setDetails] = useState(null);
    const router = useRouter();
    const pathName = usePathname();

    useEffect(() => {
        const fetchUserData = () => {
            let data = localStorage.getItem("restaurantUser");

            if (data) {
                setDetails(JSON.parse(data));

                if (pathName === "/restaurant") {
                    router.replace("/restaurant/dashboard"); 
                }
            } else {
                if (pathName === "/restaurant/dashboard") {
                    router.replace("/restaurant");
                }
            }
        };

        fetchUserData();
    }, [pathName, router]);

    const logout = () => {
        localStorage.removeItem("restaurantUser");
        router.push("/restaurant");
    };

    return (
        <header className="bg-[#13131a] text-white p-4 shadow">
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="text-xl font-bold text-[#dfa674]">
                    RestoHub
                </Link>

                {/* Navigation Links */}
                <nav className="hidden md:flex space-x-4">
                    <Link href="/" className="hover:text-[#dfa674]">Home</Link>  

                    {details ? (
                        <div className="flex space-x-4">
                            <button onClick={logout} className="hover:text-[#dfa674]">Logout</button>
                            <Link href="/profile" className="hover:text-[#dfa674]">Profile</Link>
                        </div>
                    ) : (
                        <Link href="/restaurant/signup" className="hover:text-[#dfa674]">Sign Up</Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
