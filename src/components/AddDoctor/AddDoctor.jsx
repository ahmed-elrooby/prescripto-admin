"use client";
import React, { useState } from "react";
import profile from "../../images/profile.png";
import Image from "next/image";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import Swal from 'sweetalert2';
import { useRouter } from "next/navigation";
const AddDoctor = () => {
  const [img, setImg] = useState(null);
const router = useRouter()
  const initialValues = {
    name: "",
    Speciality: "",
    email: "",
    degree: "", // بدل education
    password: "",
    address1: "",
    address2: "",
    experience: "",
    fees: "",
    about: "",
    image: null,
    date: "", // هيتم إضافته عند الإرسال
  };

  // validation schema
  const validationSchema = Yup.object({
    name: Yup.string().required("Doctor name is required"),
    Speciality: Yup.string().required("Speciality is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    degree: Yup.string().required("Degree is required"),
    password: Yup.string().required("Password is required"),
    address1: Yup.string().required("Address is required"),
    experience: Yup.string().required("Experience is required"),
    fees: Yup.number().typeError("Fees must be a number").required("Fees is required"),
    about: Yup.string().required("About is required"),
    image: Yup.mixed().required("Doctor image is required"),
  });

  const addDoctor = async (values) => {
    const formdata = new FormData();
    formdata.append("name", values.name);
    formdata.append("Speciality", values.Speciality);
    formdata.append("email", values.email);
    formdata.append("degree", values.degree);
    formdata.append("password", values.password);
    formdata.append("about", values.about);
    formdata.append("experience", values.experience);
    formdata.append("fees", values.fees);
    formdata.append("date", values.date);
    formdata.append("image", values.image);
    formdata.append(
      "address",
      JSON.stringify({
        address1: values.address1,
        address2: values.address2,
      })
    );

    const { data } = await axios.post(
      "http://localhost:4000/api/admin/add-doctor",
      formdata
    );
    console.log(data)
    return data;
  };

  const mute = useMutation({
    mutationFn: addDoctor,
    mutationKey: ["addDoctor"],
    onSuccess: () => {
Swal.fire({
        icon: "success",
        text: "doctor add successfully ",
      })   
    router.push("/AllDoctors")
    },
    onError: (err) => {
      console.error("Error adding doctor:", err);
    },
  });

  return (
    <section className="p-5 bg-bgprimary pl-[43px]">
      <h1 className="text-[22px] font-medium mb-6 text-[#323232]">Add Doctor</h1>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) =>
          mute.mutate({
            ...values,
            date: Date.now(),
          })
        }
      >
        {({ setFieldValue }) => (
          <Form className="border-[1px] py-9 px-8 max-w-3xl overflow-y-scroll bg-white max-h-[80vh] h-full w-full border-white rounded-[5px]">
            {/* Upload image */}
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-6">
                <label
                  htmlFor="image"
                  className="overflow-hidden flex justify-center items-center bg-[#F5F5F5] w-[100px] h-[100px] rounded-full cursor-pointer"
                >
                  <Image
                    alt="profile"
                    src={img ? URL.createObjectURL(img) : profile}
                    width={40}
                    height={37}
                    className={`object-cover ${img?"w-[80px] rounded-full h-[80px]":"w-14"}`}
                  />
                </label>
                <input
                  type="file"
                  id="image"
                  name="image"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setImg(file);
                    setFieldValue("image", file);
                  }}
                />
                <p className="font-medium text-[20px] text-secondary">
                  Upload doctor <br /> picture
                </p>
              </div>
              <ErrorMessage
                name="image"
                component="span"
                className="text-sm text-red-500"
              />
            </div>

            {/* Name & Speciality */}
            <div className="flex items-center mt-11 gap-9">
              <div className="flex flex-col w-full gap-1">
                <label className="text-[#5D607D] text-lg">Doctor name</label>
                <Field
                  name="name"
                  type="text"
                  className="border w-full border-[#C1C1C1] rounded-[5px] py-3 px-4"
                  placeholder="Name"
                />
                <ErrorMessage name="name" component="span" className="text-sm text-red-500" />
              </div>
              <div className="flex flex-col w-full gap-1">
                <label className="text-[#5D607D] text-lg">Speciality</label>
                <Field
                  as="select"
                  name="Speciality"
                  className="border w-full text-[#A2A2A2] border-[#C1C1C1] rounded-[5px] py-3 px-4"
                >
                  <option value="">Speciality</option>
                  <option value="General physician">General physician</option>
                  <option value="Gynecologist">Gynecologist</option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="Pediatricians">Pediatricians</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Gastroenterologist">Gastroenterologist</option>
                </Field>
                <ErrorMessage name="Speciality" component="span" className="text-sm text-red-500" />
              </div>
            </div>

            {/* Email & Degree */}
            <div className="flex items-center gap-9 mt-11">
              <div className="flex flex-col w-full gap-1">
                <label className="text-[#5D607D] text-lg">Email</label>
                <Field
                  type="email"
                  name="email"
                  className="border w-full text-[#A2A2A2] border-[#C1C1C1] rounded-[5px] py-3 px-4"
                />
                <ErrorMessage name="email" component="span" className="text-sm text-red-500" />
              </div>
              <div className="flex flex-col w-full gap-1">
                <label className="text-[#5D607D] text-lg">Education</label>
                <Field
                  name="degree"
                  type="text"
                  className="border w-full border-[#C1C1C1] rounded-[5px] py-3 px-4"
                  placeholder="Education"
                />
                <ErrorMessage name="degree" component="span" className="text-sm text-red-500" />
              </div>
            </div>

            {/* Password & Address */}
            <div className="flex items-start gap-9 mt-[21px]">
              <div className="flex flex-col w-full gap-3">
                <label className="text-[#5D607D] text-lg">Password</label>
                <Field
                  name="password"
                  type="password"
                  className="border w-full border-[#C1C1C1] rounded-[5px] py-3 px-4"
                  placeholder="Password"
                />
                <ErrorMessage name="password" component="div" className="text-sm text-red-500" />
              </div>
              <div className="flex flex-col w-full gap-5">
                <label className="text-[#5D607D] text-lg">Address</label>
                <Field
                  name="address1"
                  type="text"
                  className="border w-full border-[#C1C1C1] rounded-[5px] py-3 px-4"
                  placeholder="Address 1"
                />
                <ErrorMessage name="address1" component="div" className="text-sm text-red-500" />
                <Field
                  name="address2"
                  type="text"
                  className="border w-full border-[#C1C1C1] rounded-[5px] py-3 px-4"
                  placeholder="Address 2"
                />
              </div>
            </div>

            {/* Experience */}
            <div className="flex flex-col w-1/2 gap-3 mt-0">
              <label className="text-[#5D607D] text-lg">Experience</label>
              <Field
                as="select"
                name="experience"
                className="border w-full text-[#A2A2A2] border-[#C1C1C1] rounded-[5px] py-3 px-4"
              >
                <option value="">Experience</option>
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={`${i + 1} Year`}>
                    {i + 1} Year
                  </option>
                ))}
              </Field>
              <ErrorMessage name="experience" component="div" className="text-sm text-red-500" />
            </div>

            {/* Fees */}
            <div className="flex flex-col w-1/2 gap-3 mt-5">
              <label className="text-[#5D607D] text-lg">Fees</label>
              <Field
                name="fees"
                type="number"
                className="border w-full appearance-none border-[#C1C1C1] rounded-[5px] py-3 px-4"
                placeholder="Your fees"
              />
              <ErrorMessage name="fees" component="div" className="text-sm text-red-500" />
            </div>

            {/* About */}
            <div className="flex flex-col w-full gap-3 mt-5">
              <label className="text-[#5D607D] text-lg">About me</label>
              <Field
                as="textarea"
                name="about"
                className="border outline-none h-[165px] resize-none w-full border-[#C1C1C1] rounded-[5px] py-3 px-4"
              />
              <ErrorMessage name="about" component="div" className="text-sm text-red-500" />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="px-10 py-2 text-lg text-white border rounded-full mt-7 bg-primary border-primary hover:text-primary hover:bg-white"
            >
              {mute.isPending ? "Adding..." : "Add doctor"}
            </button>
          </Form>
        )}
      </Formik>
    </section>
  );
};

export default AddDoctor;
