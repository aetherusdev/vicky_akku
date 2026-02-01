import React from "react";
import WorkshopCard from "./WorkshopCard";

export type Workshop = {
  id: string;
  thumbnail: string;
  title: string;
  place: string;
  description: string;
  date: string;
  price: number;
};

function Workshops({ data }: { data: Workshop[] }) {
  return (
    <div className="w-full h-full ">
      <div className="grid grid-cols-1 gap-6  md:grid-cols-3">
        {data.map((e,i) => (
          <WorkshopCard key={i} workshop={e} />
        ))}
      </div>
    </div>
  );
}

export default Workshops;
