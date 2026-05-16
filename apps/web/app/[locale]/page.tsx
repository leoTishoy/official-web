import React from "react";
import Navbar from "@/components/Navbar";
import Homepage from "@/components/Homepage";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Homepage />
      <ContactUs />
      <Footer />
    </>
  );
}
