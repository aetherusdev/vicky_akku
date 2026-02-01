"use client"
import React from "react";
import Hero from "../component/Hero";
import Navbar from "@/component/Navbar";
import UpcomingWorkshop from "../component/UpcomingWorkshop";
import Introduction from "../component/Introduction";
import ClassDetails from "../component/ClassDetails";
import LearnAnytime from "../component/LearnAnytime";
import ReviewSection from "../component/ReviewSection";

function HomeView() {
  return (
    <div className=" space-y-2s relative">
      <div className=" absolute  z-53 w-full top-5">
        <Navbar />
      </div>
      <Hero />
      <div className="-mt-32  md:-mt-72 z-60 relative bg-hero">
        <UpcomingWorkshop />
      </div>
      <Introduction />
      <ClassDetails/>
      <LearnAnytime />
      <ReviewSection/>
    </div>
  );
}

export default HomeView;
