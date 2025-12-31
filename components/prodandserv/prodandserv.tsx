import {useEffect} from 'react';
import Image from 'next/image';
import FeaturesSection from "../../components/solution/all-features-section"
import SolutionDescription from "../../components/solution/description"

import { FaEye, FaRegLightbulb } from "react-icons/fa";
import { TbArrowWaveRightDown } from 'react-icons/tb'
import { MdContactSupport } from 'react-icons/md';

import { GiArtificialIntelligence } from 'react-icons/gi';



import { SiConvertio } from "react-icons/si";
import { FaRegUser } from "react-icons/fa";
import { MdMonitorHeart } from "react-icons/md";
import { ImBullhorn } from "react-icons/im";
import { MdElectricCar } from "react-icons/md";

export default function ProdServ() {

  useEffect(() => {
    // Initialize animations or any other effect className="px-0 pb-24 bg-[#0a0a0a]  mx-auto 
  }, []);

  return (
    <div className="px-0 bg-[#0a0a0a]  mx-auto ">
      
     <div className="w-full pt-24 mb-0">
        <div className="pb-2 relative bg-cover bg-opacity-25 bg-no-repeat bg-bottom bg-[url('/assets/navbar/hero-background.png')] mb-2 mx-auto text-center md:mb-2">
          <div data-aos="fade-up">
            <h2 className="inline-block px-3 py-px mb-4 mt-12 sm:text-lg text-sm font-semibold text-zinc-300 rounded-full">
              Learn More About Us!
            </h2>
          </div>
          <h1 data-aos="fade-up" className="leading-[1.2] max-w-2xl mb-8 font-custombold text-6xl font-bold tracking-tight text-white sm:text-6xl mx-auto">
          Our Products and Services
          </h1>
        </div>
      </div>
        

        
      <div>

<div className="px-4 pt-32 pb-8 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-52">
    <div className="flex flex-col items-center justify-between lg:flex-row">
        <div className="mb-10 lg:max-w-lg lg:pr-5 lg:mb-0">
            <div className="max-w-xl mb-6">
                <div>
                    <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-900 uppercase rounded-full bg-teal-200">
                        solutions
                    </p>
                </div>
                <h1 className="max-w-lg mb-6 sm:leading-[1.2]  text-3xl font-custombold  text-gray-100 sm:text-5xl ">
                Our Solutions: EV Charging Products and Services
                </h1>
                <p className="text-base text-gray-200 md:text-lg">
                Our solutions offer smart charging stations and advanced software to optimize and manage your EV charging network. Reliable, efficient, and scalable for a sustainable future.
                </p>
            </div>
            <div className="flex flex-col items-center md:flex-row">
                <a href="/getstarted">
                    <button className="bg-green-400 p-3 px-5 text-black rounded-md text-lg font-customsemibold">
                        Get Early Access
                    </button>
                </a>

            </div>
        </div>
        <div className="relative lg:w-1/2">
            <img
                className="object-cover w-full h-56 rounded shadow-lg sm:h-96"
                //src="https://images.unsplash.com/photo-1620325867502-221cfb5faa5f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFya2V0aW5nJTIwc3RyYXRlZ3l8ZW58MHx8MHx8fDA%3D"
                src="/assets/prodandserv/oursolutions.png" 
                alt="product teams"
            />

        </div>
    </div>
</div>


<div className="bg-white">
    <div className="px-4 py-16  mx-auto sm:max-w-xl  md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-28">
        <div className="flex flex-col lg:flex-row">

            <div className="max-w-xl lg:pr-16 mx-auto mb-10">
                <h2 className="mb-6 text-4xl text-black font-extrabold ">
                Advanced Service Offerings for EV Charging Solutions 
                </h2>
                <p className="mb-8 font-light lg:text-lg text-gray-500">
                We deliver innovative EV charging solutions designed for reliability, efficiency, and future-focused technology.
                </p>
                <div className="flex items-center">
                    <img alt="ideas" className="w-1/2 h-1/3 mx-auto" src="/solution/marketing/electric-car.png" ></img>
                </div>
            </div>

            <div className="grid gap-5 row-gap-5 sm:grid-cols-2">
                <div className="max-w-md">
                    <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-green-200">
                     <SiConvertio  size="24" className=" text-green-600" /> 
                   
                   
                    </div>
                    <h6 className="mb-2 text-gray-900 font-semibold leading-5">
                       Whitelabelling
                    </h6>
                    <p className="text-md text-gray-600">
                    Easily brand Plugfare's EV charging software under your business name, providing a two-way charging solution to customers with minimal coding needed and full customization options for your business.
                    </p>
                </div>
                <div className="max-w-md">
                    <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-green-200">
                        <FaRegUser size="24" className=" text-green-600" />
                    </div>
                    <h6 className="mb-2 text-gray-900 font-semibold leading-5">API Integration with Solar and Grid</h6>
                    <p className="text-md text-gray-600">
                    Plugfare's EV charging software complements solar power for smart charging, integrates with power networks to improve efficiency, and helps manage power usage to reduce grid reliance.
                    </p>
                </div>
                <div className="max-w-md">
                    <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-green-200">
                        <MdMonitorHeart size="24" className=" text-green-600" /> 
                       
                    </div>
                    <h6 className="mb-2 text-gray-900 font-semibold leading-5">
                    Artificial Intelligence-based EV Charging Solution
                    </h6>
                    <p className="text-md text-gray-600">
                    Plugfare's software uses AI to select the best charging times, forecasts energy needs, and optimizes generation and distribution, reducing total charging costs through intelligent energy control.
                    </p>
                </div>

                <div className="max-w-md">
  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-green-200">
    <MdElectricCar size="24" className=" text-green-600" />
  </div>

  <h6 className="mb-2 text-gray-900 font-semibold leading-5">
    EV Charging Infrastructure Consultation & Installation
  </h6>

  <p className="text-md text-gray-600">
    Plugflare provides end-to-end EV charging infrastructure consultation, professional installation by certified experts, and full support for all leading EV charger brands across residential, commercial, and fleet projects.
  </p>
</div>

{/*}
                <div className="max-w-md">
                    <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-green-200">
                        <ImBullhorn size="24" className=" text-green-600" />
                    </div>
                    <h6 className="mb-2 text-gray-900 font-semibold leading-5">Custom Mobile Application for EV Drivers</h6>
                    <p className="text-md text-gray-600">
                    
Plugfare's software creates mobile apps for personalized EV charging, offers real-time geolocation to find nearby stations, and includes remote monitoring for payment and charging status.
                    </p>
                </div>
                */}

            </div>

        </div>
    </div>
</div>

<div className="px-6 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
                <div className="max-w-xl mb-10 sm:mx-auto">
                  <h2 className="leading-relaxed md:text-5xl text-3xl mb-20 font-customsemibold  tracking-tight text-white sm:text-4xl sm:text-center">
                    Core EV Charging Features
                  </h2>
                </div>
                <div className="grid gap-12 row-gap-8 sm:grid-cols-2 lg:grid-cols-3">

                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/Load Management.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Load management</h6>
                      <p className="text-sm text-zinc-300">
                      Effectively balances the energy distributed across chargers to reduce overloading and enhance the performance.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/use-control.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Use control</h6>
                      <p className="text-sm text-zinc-300">
                      Allows users to control and observe charging sessions through a convenient interface.
                      </p>
                    </div>
                  </div>

                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         {/*<img src="/solution/allfeaturesicons/sales-funnel.svg" />*/}
                         <img src="/assets/recf.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Remote EV charger functioning</h6>
                      <p className="text-sm text-zinc-300">
                      Supports remote EV monitoring and management. 
                      </p>
                    </div>
                  </div>

                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                             {/*<img src="/solution/allfeaturesicons/click.svg" /> */}
                            <img src="/assets/custom-pricing.png" />

                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Custom Pricing</h6>
                      <p className="text-sm text-zinc-300">
                      Supports options of dynamic pricing schemes that are based on time, usage frequency and geographical location.
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                        {/* <img src="/solution/allfeaturesicons/journey.svg" /> */}
                        <img src="/assets/custom-role.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Custom roles and access for admin and users of portal</h6>
                      <p className="text-sm text-zinc-300">
                      Grants permission for specific users based on roles for security enhanced arranged access.
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/billing-by-usage.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Billing by usage and time</h6>
                      <p className="text-sm text-zinc-300">
                      Clear billing structure based on  time charged and the amount  of energy used. 
                      </p>
                    </div>
                  </div>

                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/comprehensive-dashboard.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Comprehensive dashboard</h6>
                      <p className="text-sm text-zinc-300">
                         Get Daily Stats now quick and easy on your finger tips
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/Live location.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Live status of chargers and holistic view</h6>
                      <p className="text-sm text-zinc-300">
                      Charger availability check and monitoring of charger performance and health at real time.
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/ocpp.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">OCPP based portal and services</h6>
                      <p className="text-sm text-zinc-300">
                      Uses OCPP for adherence to standard protocols and compatibility of the network with other existing networks.
                      </p>
                    </div>
                  </div>

                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/hardware-agnostic-approach.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Hardware agnostic approach</h6>
                      <p className="text-sm text-zinc-300">
                      Integrated with a broad range of Ev charging hardware making it easy to integrate with the existing systems.
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/support.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">24/7 charger support and release updates </h6>
                      <p className="text-sm text-zinc-300">
                      Enables 24/7 technical support and timely software upgrades.
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/ccoes.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Complementary consutling on EV software and set up</h6>
                      <p className="text-sm text-zinc-300">
                      Offer consulting services for the installation and integration of efficient EV charging programs.
                      </p>
                    </div>
                  </div>

                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/cc.jpeg" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">RFID and other apple/google wallet based authentication</h6>
                      <p className="text-sm text-zinc-300">
                      Plugflare enables secure access via RFID and Apple/Google Wallet.
                      </p>
                    </div>
                  </div>


                  <div className="flex">
                    <div className="mr-6">
                      <div className="flex items-center justify-center w-8 h-8 mb-3 ">
                         <img src="/assets/cloud-based-solutions.png" />
                      </div>
                    </div>
                    <div>
                      <h6 className="mb-4 font-semibold ">Cloud based solutions</h6>
                      <p className="text-sm text-zinc-300">
                      Plugflare’s cloud platform allows remote management and real-time monitoring.
                      </p>
                    </div>
                  </div>

                </div>
              </div>


<div className="bg-white">
    <div className="px-4 py-5 mx-auto sm:max-w-xl  md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-10 ">
        <div className="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
            <div className="text-gray-500 sm:text-lg ">
                <h2 className="mb-4 text-4xl font-extrabold  text-gray-950 ">
                Innovative Product Solutions
                </h2>
                <p className="mb-8 font-light lg:text-xl">Our innovative product solutions are crafted to elevate efficiency and reliability in EV charging. We offer a range of advanced charging stations and intuitive software that seamlessly integrate into your infrastructure. Designed with scalability and sustainability in mind, our solutions are built to meet the growing demands of electric vehicles. With a focus on performance, ease of use, and future-readiness, we provide the tools to optimize and future-proof your EV charging network.</p>

                <p className="mb-8 font-light lg:text-xl">Begin your journey to EV charging success with us! </p>
            </div>
            <div className="text-center">
             <img className="hidden w-2/3 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
               src="/solution/marketing/business-idea.png" alt="dashboard feature image"></img>
             </div>
        </div>

    </div>
</div>
</div>

<div className="bg-green-200">
                <div data-aos="fade-up" data-aos-duration="700" className="px-4  py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-16">
    
                        <ul className="space-y-3 mx-auto flex flex-col items-center">
                            <li className="flex font-customsemibold text-3xl items-center  text-black">
                                <img className="mr-2 " src="/assets/features/tick.svg" />
                                Public Charging
                            </li> 
                        </ul>
                      {/*  <ul className="space-y-3 mx-auto">
                            <li className="flex font-customsemibold text-lg items-center text-black">
                                <img className="mr-2 " src="/assets/features/tick.svg" />
                                Fleet
                            </li> 
                        </ul>*/}
            
                   
                </div>
              </div>

       <div className="px-4 py-24  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-10 lg:px-8 lg:py-28 lg:pb-36 ">
                <div data-aos="fade-up" data-aos-duration="700" className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12 pb-8">
                   
               {/*     <h2 className="max-w-3xl mb-6  text-3xl font-customsemibold leading-none tracking-tight text-white sm:text-5xl md:mx-auto">
                    
                    Public Charging
                    </h2>          */}
                    {/*<p className="text-base font-custommedium text-gray-100 md:text-lg">
                    Unlock a world of supplementary features designed to supercharge your analytics experience.
                    </p>     className="grid gap-6 row-gap-5 sm:grid-cols-2 lg:grid-cols-2" */}
                    </div>

                <div data-aos="fade-up" data-aos-duration="700" className="grid gap-6 row-gap-18  sm:grid-cols-2 "  >
                    
                            <div className="text-center mb-16">
                                <img className="hidden w-full h-196 pt-16 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/prod1.png" alt="dashboard feature image"></img>
                             </div> 
                    
                    
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md ml-auto mb-16">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/list-search.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            1. Plugfare offers scalable solutions for the management of public EV charging stations.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare offers scalable and flexible solutions designed to efficiently manage public EV charging stations. Our platform enables seamless monitoring, real-time data tracking, and smooth operation of charging points across multiple locations. With advanced features for user management, energy optimization, and remote diagnostics, Plugflare ensures a reliable and cost-effective charging experience. 
                            </p>
                        </div>  
                    </div>


                          

                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md mr-auto mb-16 ">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black ">
                               <img className="w-9" src="/assets/features/userjourney/list.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            2. Capable of real-time management and remote monitoring for several charging stations.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Our platform is capable of real-time management and remote monitoring for multiple charging stations simultaneously. This allows operators to track performance, monitor energy consumption, and address any issues instantly, all from a centralized dashboard. With real-time updates and alerts, Plugflare ensures optimal station performance, reducing downtime and improving user experience.
                            </p>
                        </div>   
                              
                    </div>

                    <div className="text-center mb-16">
                                <img className="hidden w-[450px] h-[430px] pt-4 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex pl-12"
                                src="/solution/startups/pub2.png" alt="dashboard feature image"></img>
                    </div> 

                    <div className="text-center mb-16">
                                <img className="hidden w-full h-96 pt-20 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/prod3.png" alt="dashboard feature image"></img>
                    </div> 

                   <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md ml-auto mb-16">
                         <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/insight.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            3. Enables safe payment processings as well as usage tracking for the users.

                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare enables a secure payment processing system and seamless usage tracking for users. Our platform ensures that all transactions are protected with advanced encryption. In addition, it offers detailed usage tracking, allowing users to monitor their charging history and expenses. This streamlined payment and tracking system enhances the overall user experience, making EV charging simple, safe, and transparent.
                            </p>
                          </div>     
                            
                    </div>

                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md mr-auto">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/optimization.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            4. With location features, identifying available charging stations nearby became easier and hassle-free.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            With advanced location features, Plugflare makes it easier and hassle-free for users to identify available charging stations nearby. By leveraging real-time location data, our platform provides accurate and up-to-date information on the nearest stations, helping users find and access charging points quickly. 
                            </p>
                        </div>        
                    </div>
                      
                    <div className="text-center ">
                                <img className="hidden w-full h-196 pt-16 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex pl-12"
                                src="/solution/startups/prod4.png" alt="dashboard feature image"></img>
                    </div> 


                </div>
  </div>

  <div className="bg-green-200">
                <div data-aos="fade-up" data-aos-duration="700" className="px-4  py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-16">
    
                        <ul className="space-y-3 mx-auto flex flex-col items-center">
                            <li className="flex font-customsemibold text-3xl items-center  text-black">
                                <img className="mr-2 " src="/assets/features/tick.svg" />
                                Fleet
                            </li> 
                        </ul>
                      {/*  <ul className="space-y-3 mx-auto">
                            <li className="flex font-customsemibold text-lg items-center text-black">
                                <img className="mr-2 " src="/assets/features/tick.svg" />
                                Fleet
                            </li> 
                        </ul>*/}
            
                   
                </div>
              </div>

       <div className="px-4 py-24  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-10 lg:px-8 lg:py-28 lg:pb-36 ">
                <div data-aos="fade-up" data-aos-duration="700" className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12 pb-8">
                   
               {/*     <h2 className="max-w-3xl mb-6  text-3xl font-customsemibold leading-none tracking-tight text-white sm:text-5xl md:mx-auto">
                    
                    Public Charging
                    </h2>          */}
                    {/*<p className="text-base font-custommedium text-gray-100 md:text-lg">
                    Unlock a world of supplementary features designed to supercharge your analytics experience.
                    </p>     className="grid gap-6 row-gap-5 sm:grid-cols-2 lg:grid-cols-2" */}
                    </div>

                <div data-aos="fade-up" data-aos-duration="700" className="grid gap-6 row-gap-18  sm:grid-cols-2 "  >
                    
                            <div className="text-center mb-16">
                                <img className="hidden w-full h-200 pt-8 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/prod5.png" alt="dashboard feature image"></img>
                             </div> 
                    
                    
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md ml-auto mb-16">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/list-search.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            1. Centralized software management for organizations with EV fleet
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare offers centralized software management tailored for organizations with EV fleets. Our platform provides a unified interface to monitor, control, and optimize the charging process across all fleet vehicles. With real-time data, usage analytics, and remote management capabilities, fleet operators can efficiently manage their entire fleet, reduce downtime, and ensure that vehicles are always charged and ready.
                            </p>
                        </div>  
                    </div>


                          

                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md mr-auto mb-40 ">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black ">
                               <img className="w-9" src="/assets/features/userjourney/list.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            2. Keeps charging status in check to ensure zero downtime
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare keeps the charging status of every station in check, ensuring zero downtime and maximum efficiency. With real-time monitoring and alerts, our platform proactively identifies potential issues, allowing operators to address them before they cause disruptions. This ensures that your charging stations are always up and running, providing a reliable service for EV users and minimizing any potential revenue loss due to downtime.
                            </p>
                        </div>   
                              
                    </div>

                    <div className="text-center mb-16">
                                <img className="hidden w-full h-[420px] pb-12 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex pl-12"
                                src="/solution/startups/prod6.png" alt="dashboard feature image"></img>
                    </div> 

                    <div className="text-center mb-16">
                                <img className="hidden w-full h-[430px] pt-8 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex "
                                src="/solution/startups/fleet.png" alt="dashboard feature image"></img>
                    </div> 

                   <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md ml-auto mb-16">
                         <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/insight.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            3. Charging schedules created to fit  patterns to avoid peak charging times, thus cutting expenses
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare allows you to create optimized charging schedules that align with usage patterns, avoiding peak electricity demand periods. By scheduling charges during off-peak hours, organizations can significantly reduce energy costs and maximize efficiency. This intelligent scheduling feature helps businesses and fleet operators save on operational expenses while ensuring that vehicles are always ready for use.
                            </p>
                          </div>     
                            
                    </div>
 {/*
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md mr-auto">
                       <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/optimization.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            4. Plugfare is built to simplify charging software for the residential buildings and companies themselves; consolidated billing, usage, and access while simultaneously making infrastructure simpler for the users.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            We offer unparalleled around-the-clock technical, administrative, and customer service support – ensuring building operators, EV chargers, and drivers are always looked after.

Our PLUGFLARE Care™ service extends our industry leading support to provide comprehensive assurance with coverage for in-warranty and out-of-warranty parts and labor if the unforeseen happens.
                            </p>
                        </div>    
                           
                    </div>
                     
                    <div className="text-center ">
                                <img className="hidden w-2/3 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/truck.png" alt="dashboard feature image"></img>
                    </div> 
*/}

                </div>
  </div>

  <div className="bg-green-200">
                <div data-aos="fade-up" data-aos-duration="700" className="px-4  py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-16">
    
                        <ul className="space-y-3 mx-auto flex flex-col items-center">
                            <li className="flex font-customsemibold text-3xl items-center  text-black">
                                <img className="mr-2 " src="/assets/features/tick.svg" />
                                Residential
                            </li> 
                        </ul>
                      {/*  <ul className="space-y-3 mx-auto">
                            <li className="flex font-customsemibold text-lg items-center text-black">
                                <img className="mr-2 " src="/assets/features/tick.svg" />
                                Fleet
                            </li> 
                        </ul>*/}
            
                   
                </div>
              </div>

       <div className="px-4 py-24  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-10 lg:px-8 lg:py-28 lg:pb-36 ">
                <div data-aos="fade-up" data-aos-duration="700" className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12 pb-8">
                   
               {/*     <h2 className="max-w-3xl mb-6  text-3xl font-customsemibold leading-none tracking-tight text-white sm:text-5xl md:mx-auto">
                    
                    Public Charging
                    </h2>          */}
                    {/*<p className="text-base font-custommedium text-gray-100 md:text-lg">
                    Unlock a world of supplementary features designed to supercharge your analytics experience.
                    </p>     className="grid gap-6 row-gap-5 sm:grid-cols-2 lg:grid-cols-2" */}
                    </div>

                <div data-aos="fade-up" data-aos-duration="700" className="grid gap-6 row-gap-18  sm:grid-cols-2 "  >
                    
                            <div className="text-center mb-16">
                                <img className="hidden w-full h-auto pt-12 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex "
                                src="/solution/startups/prod8.png" alt="dashboard feature image"></img>
                             </div> 
                    
                    
                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md ml-auto mb-16">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                              <img className="w-9" src="/assets/features/userjourney/list-search.svg" /> 
                             
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            1. Convenient and affordable EV charging solutions tailored for residential market
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare offers convenient and cost-effective EV charging solutions designed specifically for residential needs. Our easy-to-install and user-friendly charging stations ensure homeowners can efficiently power their electric vehicles at home, saving time and money. With flexible charging options and smart scheduling features, residential users can enjoy a seamless and affordable charging experience without the hassle.
                            </p>
                        </div>  
                    </div>


                          

                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md mr-auto mb-16 ">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black ">
                               <img className="w-9" src="/assets/features/userjourney/list.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            2. Enables homeowners to control energy consumption optimally.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare empowers homeowners with smart tools to optimize their energy consumption. Through real-time monitoring and customizable charging schedules, users can reduce energy costs by charging during off-peak hours. The platform helps ensure that electricity usage is efficient, giving homeowners complete control over their energy consumption while supporting sustainable practices.
                            </p>
                        </div>   
                              
                    </div>

                    <div className="text-center mb-16">
                                <img className="hidden w-full h-auto pt-16 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/prod9.png" alt="dashboard feature image"></img>
                    </div> 

                    <div className="text-center mb-16">
                                <img className="hidden w-full h-auto pt-16 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/prod10.png" alt="dashboard feature image"></img>
                    </div> 

                   <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md ml-auto mb-16">
                         <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/insight.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            3. Highly compatible with existing home energy systems to allow for cheaper charging.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare seamlessly integrates with your home's existing energy systems, making it easier to set up an affordable and efficient EV charging solution. By leveraging your current energy infrastructure, homeowners can reduce installation costs and optimize their energy use. This compatibility ensures a cost-effective charging experience, allowing users to take advantage of their home's power supply for cheaper, sustainable EV charging.
                            </p>
                          </div>     
                            
                    </div>

                    <div className="flex flex-col justify-between text-center p-5 border-2 border-zinc-800 bg-[#141414] rounded-lg shadow-sm w-full max-w-md mr-auto">
                        <div>
                            <div className="flex mx-auto items-center justify-center  w-16 h-16 mb-4 rounded-full bg-green-500 text-black">
                               <img className="w-9" src="/assets/features/userjourney/optimization.svg" />
                            </div>
                            <h6 style={{lineHeight : '1.6'}}  className="mb-3 font-customsemibold text-xl leading-5">
                            4. Centralized authorized access and rostering for families owning multiple vehicles.
                            </h6>
                            <p style={{lineHeight : '1.6'}} className="mb-3 text-md font-custommedium text-gray-300">
                            Plugflare provides centralized control and authorized access for families with multiple EVs, making it easier to manage charging for all vehicles. With our rostering feature, family members can schedule and control charging times, ensuring that each vehicle is efficiently powered without conflicts. This system offers convenience, and flexibility, allowing multiple users to access and manage the charging process seamlessly.
                            </p>
                        </div>        
                    </div>
                      
                    <div className="text-center ">
                                <img className="hidden w-2/3 pt-12 mb-4 mx-auto rounded-lg lg:mb-0 lg:flex"
                                src="/solution/startups/prod11.png" alt="dashboard feature image"></img>
                    </div> 


                </div>
  </div>
    </div>
  );
}





 
