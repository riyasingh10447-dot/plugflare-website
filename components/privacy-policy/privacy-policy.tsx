import {useEffect} from 'react';
//import Image from 'next/image';
// import topfeatureicon from "../../public/assets/home/topfeatures/top-feature-icon.png";

export default function Privacy() {

  useEffect(() => {
    // Initialize animations or any other effect  className="px-0 pb-24 bg-[#0a0a0a]  mx-auto"
  }, []);

  return (
      <div   className="px-0  bg-[#0a0a0a]  mx-auto">
      
     <div className="w-full pt-24 mb-0">
        <div className="pb-2 relative bg-cover bg-opacity-25 bg-no-repeat bg-bottom bg-[url('/assets/navbar/hero-background.png')] mb-2 mx-auto text-center md:mb-2">
          <div data-aos="fade-up">
            <h2 className="inline-block px-3 py-px mb-4 mt-12 sm:text-lg text-sm font-semibold text-zinc-300 rounded-full">
            Protecting Your Privacy with Our EV Charging Software Solutions
            </h2>
          </div>
          <h1 data-aos="fade-up" className="leading-[1.2] max-w-2xl mb-8 font-custombold text-6xl font-bold tracking-tight text-white sm:text-6xl mx-auto ">
          Privacy Policy
          </h1>
        </div>
      </div>

      <div className="px-4 py-16  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-screen-lg text-center sm:mx-auto">
         
          <h2 data-aos="fade-up" data-aos-duration="700" className=" mb-4  text-3xl  tracking-tight text-white sm:text-4xl sm:leading-none pb-6">
           Our  Privacy Policy
          </h2>
          <p data-aos="fade-up" data-aos-duration="700"  className="lh16 text-md text-[#838383] sm:text-xl sm:px-4">
            
          At PLUGFLARE, we prioritize your privacy and are committed to safeguarding
           your personal information while you use our EV charging software and services. We 
           collect data such as contact details, charging history, and usage patterns to enhance
            your experience and improve our offerings. This information is collected with transparency, 
            stored securely, and is never shared with third parties without your explicit consent, unless 
            required by law. Our goal is to provide you with a seamless and secure experience while respecting your privacy.
              
              <br></br>
              <br></br>
              We use advanced security measures to safeguard your data against unauthorized 
              access, alteration, or disclosure. Our team continuously monitors and updates our 
              systems to ensure compliance with the latest data protection regulations. By using our 
              website and services, you consent to our data collection practices as outlined here. If you 
              have any questions, need clarification, or wish to make a request regarding your data, 
              please contact us at info@plugflare.com. We are dedicated to addressing your concerns 
              and ensuring your trust in our platform.


          </p>
          <hr className="w-full my-8 border-gray-300" />
        </div>
      </div>
    </div>
  )
}
