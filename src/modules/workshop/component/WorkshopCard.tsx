import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

interface workshopType {
  id: string;
  thumbnail: string;
  price: number;
  title: string;
  place: string;
  description: string;
  date: string;
}
function WorkshopCard({ workshop }: { workshop: workshopType }) {
  return (
    <div className="w-full">
      <div className="card flex flex-col gap-4">
        <div className=" relative rounded-3xl  overflow-hidden">
          <Image
            className=" object-cover max-h-56 md:max-h-64 w-full h-full object-[40%_35%]"
            src={workshop.thumbnail}
            alt={workshop.title}
            quality={100}
            sizes="100vw"
            height={100}
            width={100}
          />
        </div>
        <div className="card flex flex-col items-center md:items-start gap-3">
          <div className="title-place">
            <h3 className="text-4xl font-passion-one uppercase  text-[#4B4740]">
              {workshop.title}
            </h3>
            <p className="text-4xl font-passion-one  uppercase text-[#827B70]">
              {workshop.place}
            </p>
          </div>
          <div className="max-w-84">
            <p className="text-regular text-sm">{workshop.description}</p>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="text-[#827B70] text-center text-lg font-semibold">
                {workshop.price}/-
              </h4>
            </div>
            <div>
              <Button className=" rounded-full bg-transparent border-[1px] border-[#656565] duration-500 text-regular transition-colors cursor-pointer hover:text-white">
                Book
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkshopCard;
