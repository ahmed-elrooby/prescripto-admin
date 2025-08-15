import Link from 'next/link'
import React from 'react'
import logo from "../../images/logo.svg"
import Image from 'next/image'
const Header = () => {
  return <>
  <nav className=' border-b-[1.9px] px-4  md:px-8 border-secondary  py-5'>
    <ul className='flex items-center justify-between gap-4 md:gap-0'>
        <li className='flex items-center gap-2'>
            <Link href="/">
            <Image src={logo} className="w-32 cursor-pointer md:w-44"
            width={46}
            height={46} alt='logo'/>
            </Link>

            <p className='px-1 py-1 m-0 text-sm border rounded-full md:px-2 text-secondary1 border-secondary1'>Admin </p>
        </li>
        <li>
            <Link href={"/Login"} className='px-4 py-1 text-sm text-white transition-all border rounded-full cursor-pointer md:text-lg md:py-2 hover:text-primary hover:bg-white border-primary md:px-9 bg-primary ' >Login</Link>
        </li>
    </ul>
  </nav>

</>

}

export default Header
