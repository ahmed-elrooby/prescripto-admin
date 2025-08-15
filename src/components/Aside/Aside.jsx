"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import home from "../../images/dashboard-icon.png";
import appointement from "../../images/appointment-icon.png";
import adddoctor from "../../images/add-doctor-icon.png";
import doctors from "../../images/doctor-icon.png";
import Patients from "../../images/Patients.png"
import { usePathname } from "next/navigation";

const Aside = () => {
  const path = usePathname();
  const afterBase =
    "after:transition-all after:content-[''] after:bg-primary bg-bgsecondary after:right-0 after:absolute after:top-0 after:w-[6px] after:h-full";

  const links = [
    { id: 0, icon: home, href: "/", content: "Dashboard" },
    {
      id: 1,
      icon: appointement,
      href: "/Appointment",
      content: "Appointments",
    },
    { id: 2, icon: adddoctor, href: "/AddDoctor", content: "Add Doctor" },
    { id: 3, icon: doctors, href: "/AllDoctors", content: "Doctors List" },
    { id: 4, icon: Patients, href: "/Doctors", content: "Patients" },
  ];
  return (
    <>
      <aside className="min-h-screen h-full border-r-[1.9px] w-full pt-7 bg-white border-r-secondary">
        <ul className="flex flex-col">
          {links.map((ele) => (
            <li key={ele.id} className="relative w-full ">
              <Link
                className={`text-lg after:transition-all  ${
                  path === ele.href ? afterBase : "bg-white"
                }  pl-10 flex items-center gap-2.5 hover:after:bg-primary  hover:bg-bgsecondary hover:after:right-0 hover:after:absolute  hover: after:top-0 hover:after:w-[6px] hover:after:h-full w-full py-3.5   `}
                href={ele.href}
              >
                <Image
                  src={ele.icon}
                  alt={ele.content}
                  width={21}
                  height={21}
                />
                <span className="text-[#515151]">{ele.content}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Aside;
