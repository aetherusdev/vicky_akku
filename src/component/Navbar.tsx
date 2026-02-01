import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import React from "react";

function Navbar() {
  const items = [
    {
      label: "workshops",
      href: "",
    },
    {
      label: "Regular classes",
      href: "",
    },
    {
      label: "online tutorials",
      href: "",
    },
    {
      label: "About us",
      href: "",
    },
  ];
  return (
    <motion.div
      initial={{ y: "-200px" }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/60 py-2 rounded-[60px] mx-auto w-[90%] nav-bar  px-4 flex items-center  justify-between"
    >
      <div className="logo">
        <h3 className="text-primary italic font-open-sauce">Vicky Akku</h3>
      </div>
      <div className=" hidden md:flex items-center gap-24">
        {items.map((e, i) => (
          <div
            key={i}
            className="font-open-sauce capitalize text-[#656565] text-sm"
          >
            <Link href={e.href}>{e.label}</Link>
          </div>
        ))}
        <div>
          <Button className="rounded-full bg-primary transition-all duration-300 cursor-pointer">
            Log in
          </Button>
        </div>
      </div>
      <div className="block md:hidden">
        <Button className=" cursor-pointer rounded-full ">
          <Menu className="size-4 text-white " />
        </Button>
      </div>
    </motion.div>
  );
}

export default Navbar;
