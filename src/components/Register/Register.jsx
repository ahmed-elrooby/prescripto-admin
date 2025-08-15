"use client"
import React from 'react'
import { ErrorMessage, Field, Form, Formik } from 'formik';
import Link from 'next/link';
const Register = () => {
  return <>
   <section className='flex flex-col justify-center shadow-lg border rounded items-center min-h-[80vh] mx-auto w-96'>
    <h1 className='text-xl font-bold'><span className='text-primary'>Admin</span> Register</h1>
    <Formik>
      <Form className='w-full px-4 py-2'>
        <div className='flex flex-col items-start w-full gap-2 mt-4'>
  <label className='text-lg font-medium text-secondary1' htmlFor="">Name</label>
<Field className="w-full px-2 py-2 border rounded-lg outline-none border-primary " placeholder="your Name" type="name" id="name"/>
<ErrorMessage component="span" name='name' className='text-sm text-red-500'/>
</div>
<div className='flex flex-col items-start w-full gap-2 mt-4'>
  <label className='text-lg font-medium text-secondary1' htmlFor="">Email</label>
<Field placeholder="your Email" className="w-full px-2 py-2 border rounded-lg outline-none border-primary " type="email" id="email"/>
<ErrorMessage component="span" name='email' className='text-sm text-red-500'/>
</div>
<div className='flex flex-col items-start gap-2 mt-4'>
  <label className='text-lg font-medium text-secondary1' htmlFor="">Password</label>
<Field placeholder="your Password" className="w-full px-2 py-2 border rounded-lg outline-none border-primary " type="password" id="password"/>
<ErrorMessage component="span" name='password' className='text-sm text-red-500'/>

</div>
<button className='w-full py-2 mt-5 text-lg font-medium text-white transition-all border rounded-lg border-primary bg-primary hover:bg-white hover:text-primary'>Create</button>
<p className='mt-2'>already have an account ? <Link href={"/Login"} className='text-sm font-medium underline text-primary'>click her</Link></p>
      </Form>
    </Formik>
  </section>
  </>
}

export default Register
