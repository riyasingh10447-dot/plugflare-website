



export default function  ContentDesc() {
    return (
      <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
          <div>
            <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-300 uppercase rounded-full bg-teal-accent-400">
              Brand new
            </p>
          </div>
          <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-white sm:text-4xl md:mx-auto">
            <span className="relative inline-block">
            
             Get</span>{' '}
          
             in touch with our support team
          </h2>
          <p className="text-base text-gray-100 md:text-lg">
              We are here to support you along the way at each step. 
          </p>
        </div>
        <div className="grid gap-8 row-gap-5 mb-8 md:row-gap-8 lg:grid-cols-4 sm:grid-cols-2">
          <div className="duration-300 transform bg-white border-l-8 border-green-400 hover:-translate-y-2">
            <div className="h-full p-5 border border-l-0 rounded-r shadow-sm">
              <h6 className="mb-2 font-semibold leading-5 text-black">Email Support</h6>
              <p className="text-sm text-gray-900">
                 Send us an email for any queries , and we will get back to you as soon as possible.
              </p>
            </div>
          </div>
          <div className="duration-300 transform bg-white border-l-8 border-green-400 hover:-translate-y-2">
            <div className="h-full p-5 border border-l-0 rounded-r shadow-sm">
              <h6 className="mb-2 font-semibold leading-5 text-black">Assistance</h6>
              <p className="text-sm text-gray-900">
                 We're happy to answer questions and get you acquainted with Plugflare.
              </p>
            </div>
          </div>
          <div className="duration-300 transform bg-white border-l-8 border-green-400 hover:-translate-y-2">
            <div className="h-full p-5 border border-l-0 rounded-r shadow-sm">
              <h6 className="mb-2 font-semibold leading-5 text-black">
                 Solutions
              </h6>
              <p className="text-sm text-gray-900">
                 Sign up today for a personalized demo and find out how Plugflare can provide you  user behavioural data .
              </p>
            </div>
          </div>
          <div className="duration-300 transform bg-white border-l-8 border-green-400 hover:-translate-y-2">
            <div className="h-full p-5 border border-l-0 rounded-r shadow-sm">
              <h6 className="mb-2 font-semibold leading-5 text-black">Accelerate your coversion rate</h6>
              <p className="text-sm text-gray-900">
                Connect with us today to get a deeper dive into our tool and take your website's conversion rate to next level.
              </p>
            </div>
          </div>
        </div>

    
      </div>
    );
  };