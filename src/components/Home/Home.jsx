import Image from 'next/image'
import React from 'react'
import doctors from "../../images/doctors.png"
import pathients from "../../images/pathients.png"
import appointements from "../../images/appointements.png"
const Home = () => {
  return<>
  <section className='h-full '>
    <div className='flex gap-[21px] md:flex-wrap items-center'>
      <div className='flex transition-all hover:-translate-y-2 py-6 pl-5 shadow-lg cursor-pointer w-[244px] bg-white rounded-[6px] max-w-full items-start gap-3'>
        <div className='w-[61px] h-[61px] bg-bgprimary rounded-md flex justify-center items-center'>
          <Image src={doctors} alt='doctors' className='w-[34px] h-[39px] max-h-full max-w-full' width={34} height={39} />
        </div>
        <div className='flex flex-col items-start gap-[1px]'>
          <h1 className="text-[24px] text-[#515151] font-medium">14</h1>
          <span className='text-[#8893B0]'>Doctors</span>
        </div>
      </div>
      <div className='flex transition-all hover:-translate-y-2 py-6 pl-5 shadow-lg cursor-pointer w-[244px] bg-white rounded-[6px] max-w-full items-start gap-3'>
        <div className='w-[61px] h-[61px] bg-bgprimary rounded-md flex justify-center items-center'>
          <Image src={appointements} alt='doctors' className='w-[34px] h-[39px] max-h-full max-w-full' width={34} height={39} />
        </div>
        <div className='flex flex-col items-start gap-[1px]'>
          <h1 className="text-[24px] text-[#515151] font-medium">14</h1>
          <span className='text-[#8893B0]'>Appointments</span>
        </div>
      </div>
      <div className='flex transition-all hover:-translate-y-2 py-6 pl-5 shadow-lg cursor-pointer w-[244px] bg-white rounded-[6px] max-w-full items-start gap-3'>
        <div className='w-[61px] h-[61px] bg-bgprimary rounded-md flex justify-center items-center'>
          <Image src={pathients} alt='doctors' className='w-[34px] h-[39px] max-h-full max-w-full' width={34} height={39} />
        </div>
        <div className='flex flex-col items-start gap-[1px]'>
          <h1 className="text-[24px] text-[#515151] font-medium">14</h1>
          <span className='text-[#8893B0]'>Patients</span>
        </div>
      </div>
    </div>
  </section>
  
  </>
}

export default Home
