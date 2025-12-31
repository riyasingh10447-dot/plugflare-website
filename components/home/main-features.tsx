


export default function TopFeaturesSection(){
    return (
         <div>
            
                <div  className="  text-white mb-12  sm:m-6 m-4 lg:mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl  lg:py-20">
                 
                    <div className="  shadow-xl sm:p-2 lg:mb-12 sm:mb-6 mb-4">
                        <div className="flex  flex-col lg:flex-row">
                            <div className="   bg-[#1c1c1c] rounded-lg  p-4 sm:p-6 mb-6 lg:mb-0 lg:w-1/2 lg:p-12">
                              {/* <img src="/assets/home/dashboard.png" /> */}
                              <img src="/assets/home/cwll.png"  className="rounded-l-[22px] rounded-r-[22px] border-16 border-black h-96 " style={{ width: '534px' }} />

                            </div>

                            <div className=" bg-[#161616] rounded-lg p-4 sm:p-6  lg:p-12 px-6  lg:w-1/2">
                                <h2 className="font-customsemibold md:text-3xl text-2xl  mb-4 leading-0">
                                Customizable Whitelabeling
                                </h2>
                                <p className="mb-4 text-base text-white">
                                Customizable white-label solutions designed to meet the unique, end-to-end needs of EV fleets.
                                </p>

                                <ul className="mt-8 text-zinc-400 ">
                                    <li className="flex flex-row items-start mb-3"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2"> Based on the brand like your own model with flexible funnel and features.
                                        </p>
                                    </li>
                                    <li className="flex flex-row items-start mb-3"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        A client-specific interface with relevant services and features to meet business needs.
                                        </p>
                                    </li>
                                    <li className="flex flex-row items-start"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Multilingual assistance for its worldwide outreach and accessibility outside Canada.

                                        </p>
                                    </li>
                               </ul>

                               
                            </div>
                        </div> 
                    </div>

                    <div className=" rounded shadow-xl sm:p-2 lg:mb-12 sm:mb-6 mb-4">
                        <div className="flex flex-col-reverse lg:flex-row">
                           <div className=" bg-[#161616] rounded-lg p-4 sm:p-6  lg:p-12 px-6  lg:w-1/2">
                                <h2 className="font-customsemibold md:text-3xl text-2xl  mb-4 leading-0">
                                API Integrations
                                </h2>
                                <p className="mb-4 text-base text-white">
                                   
Custom API integrations designed to seamlessly complement existing fleet management and charging infrastructure.
                                </p>

                                <ul className="mt-8 text-zinc-400 ">
                                    <li className="flex flex-row items-start mb-3"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Endless integration possibilities with other products and services to extend its utility.
                                        </p>
                                    </li>
                                    <li className="flex flex-row items-start mb-3"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Easily Integrates with other business applications to facilitate data exchange.
                                        </p>
                                    </li>
                                    <li className="flex flex-row items-start"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Create API and Open API for third-party applications and future extension.
                                        </p>
                                    </li>
                               </ul>

                               
                            </div>

                            <div className="   bg-[#1c1c1c] rounded-lg  p-4 sm:p-6 mb-6 lg:mb-0 lg:w-1/2 lg:p-12">
                                <img src="/assets/home/apii.png" className=" h-96 rounded-l-[22px] rounded-r-[22px] border-16 border-black " style={{ width: '534px' }} />
                            </div>
                            
                        </div> 
                    </div>


                    <div className="  shadow-xl sm:p-2 lg:mb-12 sm:mb-6 mb-4">
                        <div className="flex  flex-col lg:flex-row">
                            <div className="   bg-[#1c1c1c] rounded-lg  p-4 sm:p-6 mb-6 lg:mb-0 lg:w-1/2 lg:p-12">
                                <img src="/assets/home/res.png" className=" h-96 rounded-l-[15px] rounded-r-[15px] border-16 border-black" style={{ width: '534px' }} />

                            </div>
                            <div className=" bg-[#161616] rounded-lg p-4 sm:p-6  lg:p-12 px-6  lg:w-1/2">
                                <h2 className="font-customsemibold md:text-3xl text-2xl  mb-4 leading-0">
                                Residential EV Charging Integration
                                </h2>
                                <p className="mb-4 text-base text-white">
                                Effortless integration for residential EV charging stations, offering one-click control for streamlined and convenient management.
                                </p>

                                <ul className="mt-8 text-zinc-400 ">
                                    <li className="flex flex-row items-start mb-3"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Error-free energy consumption tracking for charging fleet and owner EVs.

                                        </p>
                                    </li>
                                    <li className="flex flex-row items-start mb-3"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Schedules charging for off-peak hours to minimize the overall energy consumption.
                                        </p>
                                    </li>
                                    <li className="flex flex-row items-start"> 
                                        <img src="/assets/home/list-check-icon.svg" />
                                        <p className="ml-2">
                                        Highly compatible with smart home systems and the IoT technologies.
                                        </p>
                                    </li>
                               </ul>

                               
                            </div>
                        </div> 
                    </div>

                </div>
 
         </div>
    )
}