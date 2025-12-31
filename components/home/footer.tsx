import { FaFacebook, FaLinkedin, FaTwitter, FaTwitterSquare } from "react-icons/fa";

export default function Footer() {
    return (
      <div className="px-4 pt-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8">
        <div className="grid gap-10 row-gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-2">
          <div className="">
                <a
                data-aos="fade-up" data-aos-duration="700"
                href="/"
                aria-label="Go home"
                title="Company"
                className="inline-flex items-center"      
                >
                <img className="w-22 h-12 -ml-1" src="/assets/pflogo1.png" />
                </a>
                <div className="mt-2 lg:max-w-sm " data-aos="fade-up" data-aos-duration="700">
                    <div className="flex items-center mt-1 space-x-3">
                <a
                    href="https://twitter.com/Plugflare"
                    className="text-white transition-colors duration-300 hover:text-indigo-300"
                >
                  <img src="/assets/footer/twitter.png" className="w-10 h-10"/>
                  {/* 
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5">
                    <path d="M24,4.6c-0.9,0.4-1.8,0.7-2.8,0.8c1-0.6,1.8-1.6,2.2-2.7c-1,0.6-2,1-3.1,1.2c-0.9-1-2.2-1.6-3.6-1.6 c-2.7,0-4.9,2.2-4.9,4.9c0,0.4,0,0.8,0.1,1.1C7.7,8.1,4.1,6.1,1.7,3.1C1.2,3.9,1,4.7,1,5.6c0,1.7,0.9,3.2,2.2,4.1 C2.4,9.7,1.6,9.5,1,9.1c0,0,0,0,0,0.1c0,2.4,1.7,4.4,3.9,4.8c-0.4,0.1-0.8,0.2-1.3,0.2c-0.3,0-0.6,0-0.9-0.1c0.6,2,2.4,3.4,4.6,3.4 c-1.7,1.3-3.8,2.1-6.1,2.1c-0.4,0-0.8,0-1.2-0.1c2.2,1.4,4.8,2.2,7.5,2.2c9.1,0,14-7.5,14-14c0-0.2,0-0.4,0-0.6 C22.5,6.4,23.3,5.5,24,4.6z" />
                    </svg>
                    */}
                </a>
                <a
                    href="https://www.facebook.com/profile.php?id=61566558464107"
                    className="text-white transition-colors duration-300 hover:text-indigo-300"
                >
                   <FaFacebook size={25} />
                </a>
            
                    </div>
                </div>
          </div>
          {/*
          <div className="space-y-2 text-lg justify-end">
              <p className="flex md:justify-end justify-start text-white">
            
              </p> 
            <div data-aos="fade-up" data-aos-duration="700" className="flex md:justify-end justify-start">
           
              <a
                aria-label="Our phone"
                title="Our phone"
                className="transition-colors duration-300 text-deep-purple-accent-400 hover:text-deep-purple-800"
              >
                437-233-7777
              </a>
            </div>
            <div data-aos="fade-up" data-aos-duration="700" className="flex md:justify-end justify-start">
          
              <a
                href="mailto:info@lorem.mail"
                aria-label="Our email"
                title="Our email"
                className="transition-colors duration-300 text-deep-purple-accent-400 hover:text-deep-purple-800"
              >
                info@plugflare.com
              </a>
            </div>
            <div data-aos="fade-up" data-aos-duration="700" className="flex md:justify-end justify-start">
          
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Our address"
                title="Our address"
                className="transition-colors duration-300 text-deep-purple-accent-400 hover:text-deep-purple-800"
              >
                 7900 Hurontario Street,<br />Brampton, ON L6Y 0P6
              </a>
            </div>
          </div> */}
{/*
<div className="space-y-2 text-sm md:text-base justify-end text-white">
  <div data-aos="fade-up" data-aos-duration="700" className="flex md:justify-end justify-start">
    <p className="font-semibold mr-1">Phone:</p>
    <a
      aria-label="Our phone"
      title="Our phone"
      className="transition duration-300 hover:underline"
    >
      4325-2557-2567
    </a>
  </div>

  <div data-aos="fade-up" data-aos-duration="700" className="flex md:justify-end justify-start">
    <p className="font-semibold mr-1">Email:</p>
    <a
      href="mailto:info@plugflare.com"
      aria-label="Our email"
      title="Our email"
      className="transition duration-300 hover:underline"
    >
      info@plugflare.com
    </a>
  </div>

  <div data-aos="fade-up" data-aos-duration="700" className="flex md:justify-end justify-start">
    <p className="font-semibold mr-1">Address:</p>
    <a
      href="https://www.google.com/maps"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Our address"
      title="Our address"
      className="transition duration-300 hover:underline"
    >
      7900 Hurontario Street, Brampton, ON L6Y 0P6
    </a>
  </div>

</div>
*/}

<div className="grid md:grid-cols-2 grid-cols-1 gap-10 text-white text-sm md:text-base">

  {/* LEFT COLUMN — Phone + Email */}
  <div className="space-y-6">

    {/* Phone */}
    <div data-aos="fade-up" data-aos-duration="700">
      <h3 className="font-semibold text-lg">Phone</h3>
      <p className="text-gray-300 mt-1">
        4325-2557-2567
      </p>
    </div>

    {/* Email */}
    <div data-aos="fade-up" data-aos-duration="700">
      <h3 className="font-semibold text-lg">Email</h3>
      <a
        href="mailto:info@plugflare.com"
        className="text-gray-300 mt-1 inline-block hover:underline transition"
      >
        info@plugflare.com
      </a>
    </div>

  </div>

  {/* RIGHT COLUMN — Address */}
  <div className="space-y-4">
    <div data-aos="fade-up" data-aos-duration="700">
      <h3 className="font-semibold text-lg">Address</h3>
      <a
        href="https://www.google.com/maps"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-300 mt-1 inline-block hover:underline transition leading-relaxed"
      >
        7900 Hurontario Street<br />
        Brampton, ON<br />
        L6Y 0P6
      </a>
    </div>
  </div>

</div>

        </div>
           <div  className="flex flex-col-reverse justify-between pt-5 pb-10 border-t lg:flex-row">
          <p  className="text-lg text-gray-600">
            © Copyright 2025 Plugflare.com All rights reserved.
          </p>
          <ul  className="flex flex-col mb-3 space-y-2 lg:mb-0 sm:space-y-0 sm:space-x-5 sm:flex-row">
            <li>
              <a
                href="/"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Home
              </a>
            </li>
            {/*<li>
              <a
                href="/about"
                className="text-sm text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                About
              </a>
            </li>
            */}

             <li>
              <a
                href="/prodandserv"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Product and Services
              </a>
            </li>

            <li>
              <a
                href="/aboutus"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/pricing"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="/partners"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Partners
              </a>
            </li>
            <li>
              <a
                href="/blogs"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Blogs
              </a>
            </li>
           {/* <li>
              <a
                href="/solutions"
                className="text-sm text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Solutions
              </a>
            </li>
            */}
            <li>
              <a
                href="/privacy-policy"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/termsandconditions"
                className="text-md text-gray-600 transition-colors duration-300 hover:text-gray-200"
              >
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </div>
      </div>
    );
  };