import {useEffect} from 'react';
//import Image from 'next/image';
// import topfeatureicon from "../../public/assets/home/topfeatures/top-feature-icon.png";

export default function TermsCond() {

  useEffect(() => {
    // Initialize animations or any other effect  className="px-0 pb-24 bg-[#0a0a0a]  mx-auto"
  }, []);

  return (
      <div   className="px-0  bg-[#0a0a0a]  mx-auto">
      
     <div className="w-full pt-24 mb-0">
        <div className="pb-2 relative bg-cover bg-opacity-25 bg-no-repeat bg-bottom bg-[url('/assets/navbar/hero-background.png')] mb-2 mx-auto text-center md:mb-2">
          <div data-aos="fade-up">
            <h2 className="inline-block px-3 py-px mb-4 mt-12 sm:text-lg text-sm font-semibold text-zinc-300 rounded-full">
            Empowering Your EV Journey with Transparent and Fair Terms.
            </h2>
          </div>
          <h1 data-aos="fade-up" className="leading-[1.2] max-w-2xl mb-8 font-custombold text-6xl font-bold tracking-tight text-white sm:text-6xl mx-auto">
          Terms and Conditions
          </h1>
        </div>
      </div>

      <div className="px-4 py-16  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-screen-lg text-center sm:mx-auto">
         
          <h2 data-aos="fade-up" data-aos-duration="700" className=" mb-4  text-3xl tracking-tight text-white sm:text-4xl sm:leading-none pb-6">
          Our Terms and Conditions
          </h2>
          <p data-aos="fade-up" data-aos-duration="700"  className="lh16 text-md text-[#838383] sm:text-xl sm:px-4">
            
          By accessing and using PLUGFLARE's EV charging software and services, 
          you agree to comply with these terms and conditions. Our platform is designed to 
          provide accurate and efficient solutions for EV charging management. However, 
          the use of our services is subject to your acceptance of all applicable policies, 
          guidelines, and regulations. You are responsible for ensuring the information you 
          provide is accurate and that you use the platform in accordance with the law. Unauthorized or 
          fraudulent use of our services is strictly prohibited.
              
              <br></br>
              <br></br>
              We reserve the right to modify or discontinue our services, terms, or policies 
              at any time without prior notice. It is your responsibility to review these terms 
              periodically to stay informed of any changes. Continued use of our platform after
               updates indicates your acceptance of the revised terms. Our goal is to ensure a
                seamless and transparent experience for all users. If you encounter any issues
                 or have questions about these terms, please reach out to us at info@plugflare.com 
                 We value your feedback and are committed to addressing your concerns to improve your
                  experience with our services.

          </p>
          <hr className="w-full my-8 border-gray-300" />
        </div>
      </div>
    </div>
  )
}
