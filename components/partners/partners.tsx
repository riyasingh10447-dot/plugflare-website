{/*import {useEffect} from 'react';
import Tilt from 'react-parallax-tilt';
import Image from 'next/image';
import FeaturesSection from "../../components/solution/all-features-section"
import SolutionDescription from "../../components/solution/description"

import { FaEye, FaRegLightbulb } from "react-icons/fa";
import { TbArrowWaveRightDown } from 'react-icons/tb'
import { MdContactSupport } from 'react-icons/md';


import { SiConvertio } from "react-icons/si";
import { FaRegUser } from "react-icons/fa";
import { MdMonitorHeart } from "react-icons/md";
import { ImBullhorn } from "react-icons/im";
export default function Partners() {

  useEffect(() => {
    // Initialize animations or any other effect className="px-0 pb-24 bg-[#0a0a0a]  mx-auto 
  }, []);

  return (
      <><div className="mx-auto bg-[url('/assets/navbar/hero-background.png')] bg-cover bg-[50%] bg-no-repeat px-4 sm:px-6 lg:px-2 md:pt-44 py-20 pt-28">
          <div className="max-w-7xl mx-auto grid grid-cols-1 text-center lg:grid-cols-2 lg:text-left gap-4 p-5 px-4">
              <div>
                  <h1 data-tilt className="leading-[120%] text-white font-customsemibold lg:text-[78px] md:text-6xl text-3xl pb-6">
                      Partnerships that Power Success.
                  </h1>
                  <p className="text-md text-zinc-300 md:text-lg pb-8">
                      Our partnerships are built on trust, mutual respect, and a commitment to delivering exceptional results together.
                  </p>
              </div>
              <div className="flex justify-end items-center">
                  <div className="image-wrapper">
                      <div className="home-v2-banner-center-wrap">
                          <div className="banner-image-wrapper">
                              <Tilt scale={1.1} transitionSpeed={2500}>
                                  <div className="banner-card-flex-wrap m-auto lg:mt-0 mt-20 w-[330px] md:w-[550px] md:h-[600px] flex justify-center items-center pb-28">
                                      <Tilt>
                                          <img
                                              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                              loading="lazy"
                                              alt=""
                                              className="rounded-lg w-[330px] md:w-[550px] md:h-[480px] h-32" />
                                      </Tilt>
                                  </div>
                              </Tilt>
                              <div className="banner-blur-shape-1 md:w-56 w-8"></div>
                              <div className="banner-blur-shape-2 md:w-56 w-8"></div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div><div className="bg-white">
              <div className="mx-auto bg-white max-w-7xl  px-4 sm:px-6 lg:px-4 md:py-24 py-14">
                  <p data-aos="fade-up" data-aos-duration="600" className="font-custombold text-center text-sky-700 pb-4">TRUSTED COLLABORATIONS 🔥 </p>
                  <h2 data-aos="fade-up" data-aos-duration="600"
                      className=" text-black font-customsemibold md:text-5xl text-2xl text-center pb-14 leading-[120%]"> Our Valued Partners <br></br>  </h2>
                  <div data-aos="fade-up" data-aos-duration="700" className="grid md:grid-cols-2 lg:grid-cols-3  grid-cols-1 gap-10">

                      <div className="tex†-center md:text-left">
                          <div className="bg-pink-100  rounded-lg p-6">
                              <img src="/assets/home/topfeatures/top-feature-icon.png" />
                          </div>
                          <div className="bg-pink-100 mx-auto  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                              ▶️  {' '} <span className="pl-2 text-lg font-custommedium">Innovation</span>
                          </div>
                          <p className="text-zinc-600 md:text-lg text-md">
                              See recording of visitors interactions within your website to get more insights on visitor's journey
                          </p>
                      </div>

                      <div className="tex†-center md:text-left">
                          <div className="bg-orange-100  rounded-lg p-6">
                              <img src="/assets/home/topfeatures/top-feature-icon.png" />
                          </div>
                          <div className="bg-orange-100 inline-block md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                              🔥  {' '} <span className="pl-2 text-lg font-custommedium">Sustainability</span>
                          </div>
                          <p className="text-zinc-600  md:text-lg text-md">
                              See recording of visitors interactions within your website to get more insights on visitor's journey
                          </p>
                      </div>

                      <div className="tex†-center md:text-left">
                          <div className="bg-green-100  rounded-lg p-6">
                              <img src="/assets/home/topfeatures/top-feature-icon.png" />
                          </div>
                          <div className="bg-green-100  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                              📶 {' '} <span className="pl-2 text-lg font-custommedium">Customer Focus</span>
                          </div>
                          <p className="text-zinc-600  md:text-lg text-md">
                              See recording of visitors interactions within your website to get more insights on visitor's journey
                          </p>
                      </div>

                  </div>
              </div>
          </div>
         
          

        
                                    
          </>
  )
}
*/}

import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import Image from 'next/image';
import FeaturesSection from "../../components/solution/all-features-section";
import SolutionDescription from "../../components/solution/description";
import { FaEye, FaRegLightbulb } from "react-icons/fa";
import { TbArrowWaveRightDown } from 'react-icons/tb';
import { MdContactSupport } from 'react-icons/md';
import { SiConvertio } from "react-icons/si";
import { FaRegUser } from "react-icons/fa";
import { MdMonitorHeart } from "react-icons/md";
import { ImBullhorn } from "react-icons/im";

export default function Partners() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        if (activeIndex === index) {
            setActiveIndex(null);
        } else {
            setActiveIndex(index);
        }
    };

    useEffect(() => {
        // Initialize animations or any other effects
    }, []);

    return (
        <>
            <div className="mx-auto bg-[url('/assets/navbar/hero-background.png')] bg-cover bg-[50%] bg-no-repeat px-4 sm:px-6 lg:px-2 md:pt-44 py-20 pt-28">
                <div className="max-w-7xl mx-auto grid grid-cols-1 text-center lg:grid-cols-2 lg:text-left gap-4 p-5 px-4">
                    <div>
                        <h1 data-tilt className="leading-[120%] text-white font-customsemibold lg:text-[78px] md:text-6xl text-3xl pb-6">
                            Partnerships that Power Success.
                        </h1>
                        <p className="text-md text-zinc-300 md:text-lg pb-8">
                            Our partnerships are built on trust, mutual respect, and a commitment to delivering exceptional results together.
                        </p>
                        <a href="/getstarted">
                        <button className="bg-green-400 p-3 px-5 text-black rounded-md text-xl font-customsemibold">
                           Join as a Partner
                        </button>
                     </a>
                    </div>
                    <div className="flex justify-end items-center">
  <div className="image-wrapper">
    <div className="home-v2-banner-center-wrap">
      <div className="banner-image-wrapper">

        <Tilt scale={1.1} transitionSpeed={2500}>
          <div
            className="
              banner-card-flex-wrap m-auto lg:mt-0 mt-20
              w-[330px] sm:w-[400px] md:w-[550px]
              h-[380px] sm:h-[450px] md:h-[600px]
              flex justify-center items-center pb-44
            "
          >
            <Tilt>
              <img
                src="/assets/partners/partner.png"
                loading="lazy"
                alt=""
                className="
                  rounded-lg
                  w-[330px] sm:w-[400px] md:w-[550px]
                  h-[300px] sm:h-[360px] md:h-[480px]
                "
              />
            </Tilt>
          </div>
        </Tilt>

        {/* blur shapes remain unchanged */}
        <div className="banner-blur-shape-1 md:w-56 w-8"></div>
        <div className="banner-blur-shape-2 md:w-56 w-8"></div>
      </div>
    </div>
  </div>
</div>


                </div>
            </div>
            
           {/* <div className="bg-white">
              <div className="mx-auto bg-white max-w-7xl  px-4 sm:px-6 lg:px-4 md:py-24 py-14">
                  <p data-aos="fade-up" data-aos-duration="600" className="font-custombold text-center text-sky-700 pb-4">TRUSTED COLLABORATIONS 🔥 </p>
                  <h2 data-aos="fade-up" data-aos-duration="600"
                      className=" text-black font-customsemibold md:text-5xl text-2xl text-center pb-14 leading-[120%]"> Our Valued Partners <br></br>  </h2>
                  <div data-aos="fade-up" data-aos-duration="700" className="grid md:grid-cols-2 lg:grid-cols-3  grid-cols-1 gap-10">

                      <div className="tex†-center md:text-left">
                          <div className="bg-pink-100  rounded-lg p-6">
                              <img src="/assets/home/topfeatures/top-feature-icon.png" />
                          </div>
                          <div className="bg-pink-100 mx-auto  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                              ▶️  {' '} <span className="pl-2 text-lg font-custommedium">Innovation</span>
                          </div>
                          <p className="text-zinc-600 md:text-lg text-md">
                              See recording of visitors interactions within your website to get more insights on visitor's journey
                          </p>
                      </div>

                      <div className="tex†-center md:text-left">
                          <div className="bg-orange-100  rounded-lg p-6">
                              <img src="/assets/home/topfeatures/top-feature-icon.png" />
                          </div>
                          <div className="bg-orange-100 inline-block md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                              🔥  {' '} <span className="pl-2 text-lg font-custommedium">Sustainability</span>
                          </div>
                          <p className="text-zinc-600  md:text-lg text-md">
                              See recording of visitors interactions within your website to get more insights on visitor's journey
                          </p>
                      </div>

                      <div className="tex†-center md:text-left">
                          <div className="bg-green-100  rounded-lg p-6">
                              <img src="/assets/home/topfeatures/top-feature-icon.png" />
                          </div>
                          <div className="bg-green-100  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                              📶 {' '} <span className="pl-2 text-lg font-custommedium">Customer Focus</span>
                          </div>
                          <p className="text-zinc-600  md:text-lg text-md">
                              See recording of visitors interactions within your website to get more insights on visitor's journey
                          </p>
                      </div>
                      </div>
                      </div>
                      </div>
             */}

           {/* <div className="bg-black"> 

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-14">
                    <h2 className="text-2xl font-bold text-center mb-8">WE PARTNER WITH</h2>
                    <div className="space-y-4">
                        {[
                            { title: 'Residential', content: 'You have strong client relationships and are experienced in installing EV charging equipment, or you are interested in expanding into EV charging to better serve your clients. At PLUGFARE, we can help you build new revenue streams by extending your existing service offering. Our partners choose PLUGFARE because they know they will be well-supported through the full process with a positive experience for their clients, which means they can focus on generating new business.' },
                            { title: 'Fleet companies', content: 'Content for Energy Consultants.' },
                            { title: 'Public chargers : Private, Plaza ', content: 'Content for Fleet Operators.' },
                            { title: 'Electrical contractors', content: 'Content for Equipment Resellers.' },
                            { title: 'Property Managers', content: 'Content for Property Managers.' },
                            { title: 'Private parking spaces', content: 'Content for Utility Companies.' },
                            { title: 'Builders', content: 'Content for Municipalities.' },
                            { title: 'Commercial warehouses', content: 'Content for Non-profits.' },
                            { title: 'Clean technology innovators', content: 'Content for Municipalities.' },
                            { title: 'Solar and Energy storage companies', content: 'Content for Non-profits.' },
                        ].map((item, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-center border p-4 bg-gray-100 cursor-pointer" onClick={() => toggleAccordion(index)}>
                                    <span className="text-lg font-medium text-black">{item.title}</span>
                                    <span className="text-2xl">{activeIndex === index ? '✖️' : '➕'}</span>
                                </div>
                                {activeIndex === index && (
                                    <div className="border-t p-4 bg-gray-50">
                                        <p className="text-black">{item.content}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
*/}

<div className="px-4 py-24  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-28 lg:pb-36 ">
                <div data-aos="fade-up" data-aos-duration="700" className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
                    <div>
                    <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-200 uppercase rounded-full bg-teal-accent-400">
                    TRUSTED COLLABORATIONS
                    </p>
                    </div>
                    <h2 className="max-w-3xl mb-6  text-3xl font-customsemibold leading-none tracking-tight text-white sm:text-5xl md:mx-auto">
                    
                    Our Valued Partners
                    </h2>
                    <p className="text-base font-custommedium text-gray-100 md:text-lg">
                    Working together with industry leaders to drive innovation and excellence in EV charging solutions.
                    </p>
                </div>
                <div data-aos="fade-up" data-aos-duration="700" className="grid gap-6 row-gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <img
                              src="/assets/partners/ev-manu.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                          {/*  <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            */}
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">EV Charger Manufacturers</h6>
                            <p className="mb-3 text-sm text-white">
                            Providing cutting-edge, reliable charging hardware for residential, commercial, and public EV charging needs.
                            </p>
                        </div>     
                    </div>
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <img
                              src="/assets/partners/ev-setup.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">EV Charger Setup Providers</h6>
                            <p className="mb-3 text-sm text-white">
                            Experts in installation and maintenance, ensuring charging stations are set up and running smoothly in any environment.
                            </p>
                        </div>     
                    </div>
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <img
                              src="/assets/partners/ev-roam2.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                           {/*  <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            */}
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">EV Roaming Software Companies</h6>
                            <p className="mb-3 text-sm text-white">
                            Enabling effortless cross-network charging with software solutions that enhance user convenience and system efficiency.
                            </p>
                        </div>     
                    </div>
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            {/* <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            */}
                            <img
                              src="/assets/partners/prop-dev2.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">Property Developers</h6>
                            <p className="mb-3 text-sm text-white">
                            Partnering to incorporate modern EV charging facilities into residential, commercial, and industrial developments.
                            </p>
                        </div>     
                    </div>
                </div>



                <div data-aos="fade-up" data-aos-duration="700" className="grid gap-6 row-gap-5 sm:grid-cols-2 lg:grid-cols-4 pt-8">
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <img
                              src="/assets/partners/ev-fleet.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                         {/*   <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            */}
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">Fleet Operators </h6>
                            <p className="mb-3 text-sm text-white">
                            Streamlining EV charging infrastructure to support the growing needs of commercial fleets and public transport systems.
                            </p>
                        </div>     
                    </div>
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">Solar Energy Providers </h6>
                            <p className="mb-3 text-sm text-white">
                            Collaborating to integrate solar power with EV charging solutions for sustainable and cost-effective energy.
                            </p>
                        </div>     
                    </div>
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <img
                              src="/assets/partners/ev-ren.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                          {/*  <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            */} 
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">Renewable Energy Consultants</h6>
                            <p className="mb-3 text-sm text-white">
                            Collaborating to design and implement efficient, sustainable, and solar-powered EV charging networks.
                            </p>
                        </div>     
                    </div>
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                            <img
                              src="/assets/partners/ev-tech.png"
                              alt="Description"
                              className="w-8 h-8 "
                           />
                           {/* 
                            <svg
                                className="w-12 h-12 text-deep-purple-accent-400"
                                stroke="currentColor"
                                viewBox="0 0 52 52"
                            >
                                <polygon
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                                points="29 13 14 29 25 29 23 39 38 23 27 23"
                                />
                            </svg>
                            */}
                            </div>
                            <h6 className="mb-2 font-semibold leading-5">Technology Integrators</h6>
                            <p className="mb-3 text-sm text-white">
                            Delivering cutting-edge IoT and AI-powered solutions for smarter, more efficient EV charging experiences.
                            </p>
                        </div>     
                    </div>
                </div>
                 

            </div>
 
        </>
    );
}
