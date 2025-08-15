"use client";
import Image from "next/image";
import React from "react";
import doc2 from "../../images/doc2.png";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const AllDocotrs = () => {
  const getAllDoctors = async () => {
    const { data } = await axios.get(
      "http://localhost:4000/api/admin/all-doctors"
    );
    console.log(data);
    return data
  };

  const { data, isLoading } = useQuery({
    queryFn: getAllDoctors,
    queryKey: ["getdocotors"],
  });

 if (isLoading) {
  return <p>Loading...</p>;
}

  return (
    <>
      <section className="bg-white w-full mx-auto px-4  md:px-8 pl-[35px] ">
        <h1 className="text-[22px] mb-7 font-medium">All Doctors</h1>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {/* card */}
        
         {
          data?.doctors
?.map((ele)=>(  <div key={ele.id} className="border pb-4 border-[#C9D8FF] rounded-xl">
            <div className="flex items-center justify-center rounded-t-2xl bg-bgprimary">
              <Image
                src={ele.image}
                alt={ele.name}
                width={160}
                className="object-cover max-w-[160px] h-[216px]"
                height={216}
              />
            </div>{" "}
            <div className="flex  items-start pl-3.5 flex-col gap-1.5">
              <h1 className="text-lg font-medium">{ele.name}</h1>
              <span className="text-sm">{ele.Speciality} </span>
            </div>
          </div>))
         }
        </div>
      </section>
    </>
  );
};

export default AllDocotrs;
