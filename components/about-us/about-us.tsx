import {useEffect} from 'react';
//import Image from 'next/image';
// import topfeatureicon from "../../public/assets/home/topfeatures/top-feature-icon.png";

export default function AboutUs() {

  useEffect(() => {
    // Initialize animations or any other effect  className="px-0 pb-24 bg-[#0a0a0a]  mx-auto"
  }, []);

  return (
      <div   className="px-0  bg-[#0a0a0a]  mx-auto">
      
     <div className="w-full pt-24 mb-0">
        <div className="pb-2 relative bg-cover bg-opacity-25 bg-no-repeat bg-bottom bg-[url('/assets/navbar/hero-background.png')] mb-2 mx-auto text-center md:mb-2">
          <div data-aos="fade-up">
            <h2 className="inline-block px-3 py-px mb-4 mt-12 sm:text-lg text-sm font-semibold text-zinc-300 rounded-full">
              Learn More About Us!
            </h2>
          </div>
          <h1 data-aos="fade-up" className="leading-[1.2] max-w-2xl mb-8 font-custombold text-6xl font-bold tracking-tight text-white sm:text-6xl mx-auto">
             Driving the Future of EV Charging Solutions
          </h1>
        </div>
      </div>

      <div className="px-4 bg-white py-16 mx-auto  lg:py-20">
                <div className="grid max-w-5xl gap-0  mx-auto lg:grid-cols-2">

                   <div>

                          <div className="lg:max-w-md p-0 mb-12  rounded-lg">
                               
                               <h6 className="mb-3 md:text-5xl text-2xl font-custombold leading-5 text-black">Our Vision: Sustainable Tomorrow</h6>
                               <p className="mb-6 text-md text-zinc-600">
                               Shaping the Future of EV Charging with Innovation and Sustainability
                                  
                               </p>
                           
                           </div>
                           

                           <div className=" bg-green-100 p-8 mb-6 md:mb-12 md:mr-12  rounded-xl">
                                <div className="flex items-center justify-center w-14 h-14 mb-6 rounded-md ">
                                   <img src="/solution/electric-vehicle-charger.png" className="p-0" />
                                </div>
                                <h6 className="mb-5 text-2xl font-custommedium leading-[1.2] text-black">Innovating Sustainable Charging Solutions</h6>
                                <p className="mb-6 text-md text-zinc-600 leading-relaxed">
                                At Plugfare, we are committed to transforming electric vehicle management through creating smart, intelligent, and scalable software.

                                    <br></br>
                                    We believe in the development of a sustainable and environmentally friendly society and expect our platform to help usher in that change.

                                </p>
                                <img className="mb-4" src="/solution/feature-image-1.png" />
                                <img src="/solution/join.png" />
                            
                            </div>
                    </div>  


                    <div>
                            
                            <div className=" bg-pink-100 p-8 mb-6 md:mb-12 rounded-xl">
                                <div className="flex items-center justify-center w-14 h-14 mb-6 rounded-md ">
                                   <img src="/solution/flash.png" className="p-0" />
                                </div>
                                <h6 className="mb-5 text-2xl font-custommedium leading-5 text-black">Smart Charging</h6>
                                <p className="mb-6 text-md text-zinc-600 leading-relaxed">
                                Deploy smart charging systems to minimize energy consumption and expenses. 
                                We design and support green charging technologies in compliance with the environmental 
                                conservation standards.
                                </p>
                            
                            </div>

                            <div className=" bg-blue-100 p-8 mb-6 md:mb-12  rounded-xl">
                                <div className="flex items-center justify-center w-14 h-14 mb-6 rounded-md ">
                                   <img src="/solution/electric-car_3.png" className="p-0" />
                                </div>
                                <h6 className="mb-5 text-2xl font-custommedium leading-5 text-black">Electric Future</h6>
                                <p className="mb-6 text-md text-zinc-600 leading-relaxed">
                                Our vision is to generate a future where EV charging is as easy as fueling is today      

                                     <strong className="font-custombold"> with flexible, efficient, and easily manageable systems </strong> 
                                     for both users and suppliers.
                                </p>
                            
                            </div>
                    </div>  

                </div>
              </div>
         
              

  {/* Mission */}
  <div className="px-4 py-16  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-screen-lg text-center sm:mx-auto">
         
          <h2 data-aos="fade-up" data-aos-duration="700" className=" mb-4  text-3xl font-customsemibold tracking-tight text-white sm:text-4xl sm:leading-none">
            Our Mission
          </h2>
          <p data-aos="fade-up" data-aos-duration="700"  className="lh16 text-md text-[#838383] sm:text-xl sm:px-4">
            
          The surge in electric vehicles exposed a critical issue: legacy management tools could not evolve with fleet diversification and siloed charging solutions. This marked the onset of our digital journey.


              
              <br></br>
              <br></br>
              Here at Plugfare we are committed to using modern technology in EV Managements systems to address such issues. We optimize and consolidate fleet management, EV charging networks, and information systems for performance analytics. Through optimization and improvement of our platform, we can overcome existing bottlenecks and make the experience of using electric vehicles better and more efficient. 
  
              <br></br>
              <br></br>
              Be our partner in changing EV management and making a shift towards a sustainable future.


          </p>
          <hr className="w-full my-8 border-gray-300" />
        </div>
      </div>
     
{/* EV Installation & Consultation */}
<div className="w-full bg-white py-20">
  <div className="px-4 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8">
    
    <div className="grid max-w-6xl gap-10 mx-auto lg:grid-cols-2 items-center">

      {/* Left Content */}
      <div>
        <h2 className="mb-4 text-3xl font-custombold tracking-tight text-black sm:text-4xl">
          EV Charging Infrastructure Consultation & Installation
        </h2>

        <p className="mb-5 text-md text-zinc-600 leading-relaxed">
          Plugflare provides complete end-to-end EV charging infrastructure consultation and professional installation services for residential, commercial, and fleet projects.
        </p>

        <p className="mb-8 text-md text-zinc-600 leading-relaxed">
          From site survey and electrical load planning to charger installation, commissioning, safety checks, and long-term support — we handle everything under one roof.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

  <div className="bg-green-100 p-4 rounded-lg font-semibold text-green-900 flex items-center gap-2 shadow-sm">
    ✅ <span>Site Survey & Feasibility</span>
  </div>

  <div className="bg-blue-100 p-4 rounded-lg font-semibold text-blue-900 flex items-center gap-2 shadow-sm">
    ✅ <span>Electrical Load Planning</span>
  </div>

  <div className="bg-pink-100 p-4 rounded-lg font-semibold text-pink-900 flex items-center gap-2 shadow-sm">
    ✅ <span>Professional Installation</span>
  </div>

  <div className="bg-orange-100 p-4 rounded-lg font-semibold text-orange-900 flex items-center gap-2 shadow-sm">
    ✅ <span>Safety Testing & Compliance</span>
  </div>

</div>

      </div>

      {/* Right Cards */}
      <div className="space-y-6">

        <div className="bg-green-100 p-8 rounded-xl">
          <h3 className="mb-3 text-xl font-custommedium text-black">
            Certified & Skilled Installers
          </h3>
          <p className="text-md text-zinc-700 leading-relaxed">
            Our trained EV professionals follow strict electrical and safety standards to ensure reliable and long-term operations.
          </p>
        </div>

        <div className="bg-blue-100 p-8 rounded-xl">
          <h3 className="mb-3 text-xl font-custommedium text-black">
            Support for All Leading EV Charger Brands
          </h3>
          <p className="text-md text-zinc-700 leading-relaxed">
            We support all major AC & DC fast charger brands, giving customers full flexibility and vendor independence.
          </p>
        </div>

        <div className="bg-pink-100 p-8 rounded-xl">
          <h3 className="mb-3 text-xl font-custommedium text-black">
            Complete Project Execution
          </h3>
          <p className="text-md text-zinc-700 leading-relaxed">
            From consultation to commissioning and post-installation support, Plugflare manages the complete lifecycle.
          </p>
        </div>

      </div>

    </div>
  </div>
</div>

  {/* Black Transition Section */}
<div className="bg-[#0a0a0a] py-24">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

    {/* Left Content */}
    <div>
      <p className="text-green-400 font-custombold mb-3">
        WHY PLUGFLARE
      </p>

      <h2 className="text-white text-4xl md:text-5xl font-custombold leading-tight mb-6">
        Powering the <br /> Intelligent EV Ecosystem
      </h2>

      <p className="text-gray-400 text-lg mb-8 leading-relaxed">
        Plugflare connects hardware, software, and energy intelligence into a 
        single unified EV charging ecosystem. From real-time monitoring to 
        automated operations, we simplify every layer of EV infrastructure.
      </p>

      <div className="flex flex-wrap gap-4">
        <div className="bg-[#161616] text-white px-6 py-3 rounded-lg">
          ⚡ Smart Monitoring
        </div>
        <div className="bg-[#161616] text-white px-6 py-3 rounded-lg">
          🔐 Secure Operations
        </div>
        <div className="bg-[#161616] text-white px-6 py-3 rounded-lg">
          📊 Live Analytics
        </div>
        <div className="bg-[#161616] text-white px-6 py-3 rounded-lg">
          🌍 Scalable Network
        </div>
      </div>
    </div>

    {/* Right Visual Card */}
    <div className="bg-gradient-to-br from-[#101010] to-[#1a1a1a] rounded-2xl p-10 shadow-xl">
      <h3 className="text-white text-2xl font-custombold mb-4">
        Trusted by EV Infrastructure Leaders
      </h3>

      <p className="text-gray-400 mb-6">
        Our platform supports charging operators, fleet owners, 
        real-estate developers, and public charging networks with 
        enterprise-grade reliability.
      </p>

      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-[#0f0f0f] p-6 rounded-xl">
          <p className="text-green-400 text-3xl font-custombold">99.9%</p>
          <p className="text-gray-400 text-sm">System Uptime</p>
        </div>

        <div className="bg-[#0f0f0f] p-6 rounded-xl">
          <p className="text-green-400 text-3xl font-custombold">24/7</p>
          <p className="text-gray-400 text-sm">Monitoring</p>
        </div>

        <div className="bg-[#0f0f0f] p-6 rounded-xl">
          <p className="text-green-400 text-3xl font-custombold">10+</p>
          <p className="text-gray-400 text-sm">Enterprise Clients</p>
        </div>

        <div className="bg-[#0f0f0f] p-6 rounded-xl">
          <p className="text-green-400 text-3xl font-custombold">10K+</p>
          <p className="text-gray-400 text-sm">Charging Sessions</p>
        </div>
      </div>

    </div>

  </div>
</div>
    
      {/* Values */}
    
   <div className="bg-white">
            <div className="mx-auto bg-white max-w-7xl  px-4 sm:px-6 lg:px-4 md:py-24 py-14">
                <p data-aos="fade-up" data-aos-duration="600" className="font-custombold text-center text-sky-700 pb-4">KEY HIGHLIGHTS 🔥 </p>
                <h2 data-aos="fade-up" data-aos-duration="600" 
                  className=" text-black font-customsemibold md:text-5xl text-2xl text-center pb-14 leading-[120%]"> Our Principles <br></br>  </h2>
                <div data-aos="fade-up" data-aos-duration="700" className="grid md:grid-cols-2 lg:grid-cols-3  grid-cols-1 gap-10">
                
                    <div className="tex†-center md:text-center">
                        <div className="bg-pink-100  rounded-lg p-6">
                            <img src="/assets/home/topfeatures/innovation.png"  className= "h-[260px] w-[340px] rounded-lg "/> 
                        </div>
                        <div className="bg-pink-100 mx-auto  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl ">
                            ▶️  {' '} <span className="pl-2 text-lg font-custommedium">Innovation</span>
                        </div>
                        <p className="text-zinc-600 md:text-lg text-md">
                        Transform your EV charging experience with innovative, optimized software.
                        </p>
                    </div>    

                    <div className="tex†-center md:text-center">
                        <div className="bg-orange-100  rounded-lg p-6">
                            <img src="/assets/home/topfeatures/sustain.png" className= "h-[260px] w-[340px] rounded-lg" />
                        </div>
                        <div className="bg-orange-100 inline-block md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                            🔥  {' '} <span className="pl-2 text-lg font-custommedium">Sustainability</span>
                        </div>
                        <p className="text-zinc-600  md:text-lg text-md">
                        Power sustainability with EV charging software designed for a greener future.
                        </p>
                    </div>   

                    <div className="tex†-center md:text-center">
                        <div className="bg-green-100  rounded-lg p-6">
                            <img src="/assets/home/topfeatures/customer.png" className= "h-[260px] w-[340px] rounded-lg" />
                        </div>
                        <div className="bg-green-100  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                            📶 {' '} <span className="pl-2 text-lg font-custommedium">Customer Focus</span>
                        </div>
                        <p className="text-zinc-600  md:text-lg text-md">
                        Empowering customers with intuitive EV charging software for a seamless experience.
                        </p>
                    </div>     
                        
                </div> 
            </div>
        </div>
     
        

  {/*Technolgy */}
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
                                      Explore Our Cutting-Edge Technological Solutions
                                </h1>
                                <p className="text-base text-gray-200 md:text-lg">
                                    Discover the magic of Plugflare.com, where we turn data into your product's best friend. Ready to revolutionize how your product team works? Let's dive in!
                                </p>
                            </div>
                            <div className="flex flex-col items-center md:flex-row">
                                {/*<a href="/getstarted">*/}
                                <a href="/prodandserv">
                                    <button className="bg-green-400 p-3 px-5 text-black rounded-md text-lg font-customsemibold">
                                        Explore Our Solutions
                                    </button>
                                </a>

                            </div>
                        </div>
                        <div className="relative lg:w-1/2">
                            <img
                                className="object-cover w-full h-56 rounded shadow-lg sm:h-96"
                                //src="https://images.unsplash.com/photo-1569098644584-210bcd375b59?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                 src="/assets/aboutus/product.jpeg" 
                                alt="product teams"
                            />

                        </div>
                    </div>
                </div>


    </div>
  )
}
