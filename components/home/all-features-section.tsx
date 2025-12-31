import {useEffect , useState} from 'react'
import Tilt from 'react-parallax-tilt';


export default function AllFeaturesSection(){


    type featureType = 'ChargingStation' | 'EVInstallation'| 'MobileApp' | 'FleetManagement' | 'GreenEnergyIntegration' | 'SmartScheduling' | 'OCPP' ;

    // const key : featureType ;

    const [feature , setFeature] = useState<featureType>('ChargingStation')
    /// gpt created this array itself - wow 
    const features : any = [
        {
            name : 'Journey Map',
            img : '/assets/home/allfeatures/journey.svg',
            desc : 'Visualize your customer journey and identify the most important touchpoints in your funnel.'
        },
        {
            name : 'Custom Events',
            img : '/assets/home/allfeatures/feature-2.jpg',
            desc : 'Create custom events to track any action on your website or app.'
        },
        {
            name : 'Mobile App',
            img : '/assets/home/allfeatures/feature-3.png',
            desc : 'Track your mobile app and get insights on your users’ behavior.'
        },
        {
            name : 'Traffic Source',
            img : '/assets/home/allfeatures/feature-4.png',
            desc : 'Understand where your traffic is coming from and how your marketing campaigns are performing.'
        },
        {
            name : 'Green Energy Integration',
            img : '/assets/home/allfeatures/feature-5.png',
            desc : 'Get real-time stats on your website or app to make informed decisions.'
        },
        {
            name : 'Flexible Filters',
            img : '/assets/home/allfeatures/feature-6.png',
            desc : 'Filter your data by any parameter to get the most relevant insights.'
        },
        {
            name : 'Report',
            img : '/assets/home/allfeatures/feature-7.png',
            desc : 'Create custom reports and share them with your team.'
        },
        
    ]
      
    const sizeMapping = {
        ChargingStation: 'w-[500px]',
        EVInstallation: 'w-[450px] h-[310px]',
        MobileApp: 'w-[300px] h-[500px]',
        FleetManagement: 'w-[500px] h-[290px]',
        GreenEnergyIntegration: 'w-[500px] h-[300px]',
        SmartScheduling: 'w-[450px] h-[290px]',
        OCPP: 'w-[500px] h-[300px]' // Example size for OCPP
      };

    const featureDictionary = {
        'ChargingStation' : {
            name : 'ChargingStation',
            title : 'Charging Station Management',
            desc : 'Ensures optimal performance through regular monitoring and efficiency checks of charging stations.',
            more1 : 'Dashboard for activation /deactivation of sessions and firming up of configurations.',
            more2 : 'Tags the energy load and distribution, across a number of stations.',
            more3 : 'Delivers little or no downtimes due to fast identification of problems and their subsequent handling.',
            img : 'feature-2.png',
        },
        'EVInstallation': {
  name: 'EVInstallation',
  title: 'EV Installation & Consultation',
  desc: 'End-to-end EV charging infrastructure consultation and professional installation for residential, commercial, and fleet projects.',
  more1: 'Certified and highly skilled EV charger installers.',
  more2: 'Support for all leading EV charger brands.',
  more3: 'Site survey, load planning, commissioning, and safety compliance.',
  img: 'ic.png',  // keep existing image to avoid 404
},

       // 'CustomAlerts' : {
        //    name : 'CustomEvents',
         //   title : 'Custom Alerts & Notifications',
         //   desc : 'Monitor processes in real-time, triggering instant alerts for quick resolutions to unexpected issues and ensuring seamless workflows.',
          //  more1 : 'Offers notification on battery state, charging completion and possible problems with batteries.',
         //   more2 : 'Offers specific alerts for individual customers or for fleet management.',
         //   more3 : ' Can be used to avoid operational disruption through alerts on maintenance tasks.',
         //   img : 'feature-3.png',
       // },
        'MobileApp' : {
            name : 'MobileApp',
            title : 'Mobile Application and Web Based Interface',
            desc : 'Easier navigation mobile apps for drivers and operators.',
            more1 : "Easier navigation mobile apps for drivers and operators.",
            more2 : 'Web portal to facilitate station owners one-click station access, track their performance, and generate reports among others.',
            more3 : 'Receive instant updates on station status and driver activities to ensure prompt responses and efficient management.',
            img : 'mobilea.png',
        },
        'FleetManagement' : {
            name : 'CustomEvents',
            title : 'EV Fleet Management',
            desc : "Efficient and scalable solutions for comprehensive EV fleet management.",
            more1 : 'Special interfaces dedicated to the management of electric vehicles fleets.',
            more2 : 'Keeps track of energy spent on multiple vehicles, multiple drivers, and the entire fleet.',
            more3 : 'Automatically schedule and track maintenance tasks to ensure fleet reliability and minimize downtime.',
            img : 'fm.png',
        },
        'GreenEnergyIntegration' : {
            name : 'CustomEvents',
            title : 'Green Energy Integration',
            desc : 'Seamlessly integrate with renewable energy sources to enhance green energy utilization.',
            more1 : 'Integration with renewable energy systems such as solar and wind energy.',
            more2 : 'Records energy portfolio (e.g., for renewable and non-renewable sources of energy.',
            more3 : 'Accounts for use in identifying energy consumption toward specific sustainability objectives.',
            img : 'graphics.png',
        },
        'SmartScheduling' : {
            name : 'CustomEvents',
            title : 'Smart Scheduling',
            desc : 'Aligns charging with time-of-use rates to minimize expenses and make the most of off-peak pricing.',
            more1 : 'Charge EVs in a smart way to reduce costs and leverage cheaper night tariffs.',
            more2 : 'Confirms that cars are charged for the daily activities of the fleet or for inter-city travel.',
            more3 : 'Helps in the management of power demand during peak hours by sharing the load between different entities.',
            img : 'feature-6.png',
        },
        'OCPP' : {
            name : 'CustomEvents',
            title : 'Interoperability & Open Protocols',
            desc : 'Seamless integration with diverse charging networks through open protocols and standards.',
            more1 : 'Interoperability to eliminate the reliance on a single charger brand,  utilization of open standards such as OCPP (Open Charge Point Protocol).',
            more2 : 'Connect to multiple charging networks',
            more3 : 'Enable compatibility across diverse charging ecosystems for broader connectivity.',
            img : 'feature-7.png',
        },


    }


    

    return(
        <div className="bg-black">
            <div className="mx-auto bg-black max-w-[90rem]    px-2 sm:px-6 lg:px-4 md:py-24 py-14">
              
                <h2 data-aos="fade-up" data-aos-duration="600" className=" text-white mx-auto sm:max-w-2xl  font-customsemibold md:text-5xl text-2xl text-center pb-8"> 
                     Explore Our Specialized Features and Tools
                </h2>
                <p data-aos="fade-up" data-aos-duration="600"  className="text-gray-300 lg:text-lg text-md text-center">
                Unlock a suite of specialized tools and solutions crafted to elevate your EV charging capabilities.

                </p>

                <div data-aos="fade-up" data-aos-duration="600"  className="my-12   ">
                      <div className=" max-w-7xl lg:mx-auto grid grid-cols-1  mx-6 gap-5  lg:mb-10 sm:grid-cols-4 lg:grid-cols-7">
                     {/* <div className="text-center"> */}
                    


                        <div  onClick={()=>setFeature('ChargingStation')} 
                             
                              className={feature === 'ChargingStation' ?  
                                    `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-green-500  text-center pt-6 pb-4`  
                                :
                                     `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-zinc-700  text-center pt-6 pb-4`  
                                    }
                                >
                                <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40}
                                 tiltMaxAngleY={40}>
                                   <img className="h-16 pb-4 text-center inline-block" src='/assets/home/allfeatures/Charging_Station.png' />
                                </Tilt>
                                <p className="text-lg">ChargingStation</p>
                         </div>

                       <div onClick={()=>setFeature('EVInstallation')}
  className={feature === 'EVInstallation'
    ? `bg-[#1c1c1c] b2 cursor-pointer rounded-lg border-green-500 text-center pt-6 pb-4`
    : `bg-[#1c1c1c] b2 cursor-pointer rounded-lg border-zinc-700 text-center pt-6 pb-4`
  }
>
  <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40} tiltMaxAngleY={40}>
    <img
      className="h-16 pb-4 text-center inline-block"
      src="/assets/home/allfeatures/EV_Inst.png"
      alt="EV Installation"
    />
  </Tilt>
  <p className="text-lg">EV Installation</p>
</div>


                         <div  onClick={()=>setFeature('MobileApp')} 
                            
                              className={feature === 'MobileApp' ?  
                              `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-green-500  text-center pt-6 pb-4`  
                              :
                               `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-zinc-700  text-center pt-6 pb-4`  
                              }
                              >
                                <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40}
                                 tiltMaxAngleY={40}>
                                   <img className="h-16 pb-4 text-center inline-block" src='/assets/home/allfeatures/Mobile_App.png' />
                                </Tilt>
                                <p className="text-lg">MobileApp</p>
                         </div>


                         <div  onClick={()=>setFeature('FleetManagement')} 
                           
                              className={feature === 'FleetManagement' ?  
                                    `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-green-500  text-center pt-6 pb-4`  
                                :
                                     `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-zinc-700  text-center pt-6 pb-4`  
                                    }
                             >
                                <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40}
                                 tiltMaxAngleY={40}>
                                   <img className="h-16 pb-4 text-center inline-block" src='/assets/home/allfeatures/Fleet_MAnagement.png' />
                                </Tilt>
                                <p className="text-lg">FleetManagement</p>
                         </div>


                         <div  onClick={()=>setFeature('GreenEnergyIntegration')} 
                     
                              className={feature === 'GreenEnergyIntegration' ?  
                                    `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-green-500  text-center pt-6 pb-4`  
                                :
                                     `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-zinc-700  text-center pt-6 pb-4`  
                                    }
                              >
                                <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40}
                                 tiltMaxAngleY={40}>
                                   <img className="h-16 pb-4 text-center inline-block" src='/assets/home/allfeatures/Green_Energy.png' />
                                </Tilt>
                                <p className="text-lg">GreenEnergy</p>
                         </div>


                         <div  onClick={()=>setFeature('SmartScheduling')} 
                          
                              className={feature === 'SmartScheduling' ?  
                              `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-green-500  text-center pt-6 pb-4`  
                               :
                               `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-zinc-700  text-center pt-6 pb-4`  
                              }
                              >
                                <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40}
                                 tiltMaxAngleY={40}>
                                   <img className="h-16 pb-4 text-center inline-block" src='/assets/home/allfeatures/Smart_Scheduling.png' />
                                </Tilt>
                                <p className="text-lg">SmartScheduling</p>
                         </div>


                         <div  onClick={()=>setFeature('OCPP')} 
                        
                              className={feature === 'OCPP' ?  
                              `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-green-500  text-center pt-6 pb-4`  
                                 :
                               `bg-[#1c1c1c] b2 cursor-pointer  rounded-lg  border-zinc-700  text-center pt-6 pb-4`  
                              }
                             >
                                <Tilt scale={1.2} transitionSpeed={2500} tiltMaxAngleX={40}
                                 tiltMaxAngleY={40}>
                                   <img className="h-16 pb-4 text-center inline-block" src='/assets/home/allfeatures/OCPP.png' />
                                </Tilt>
                                <p className="text-lg">OCPP</p>
                         </div>

                      </div>
                    {/* </div> */}
                    <div className="bg-[#141414] grid grid-cols-1 sm:grid-cols-2 mx-2 p-16 px-4 sm:px-8 pt-28 -mt-20 rounded-xl">
                         <div>
                            <h3 className="text-3xl font-customsemibold text-white" > {featureDictionary[feature].title} </h3>
                            <p className="text-zinc-400 mt-2 text-lg" > 
                               {featureDictionary[feature].desc}
                            </p>
                            <ul className="mt-8 text-zinc-400 ">
                                <li className="flex flex-row items-start mb-3"> 
                                    <img src="/assets/home/list-check-icon.svg" />
                                    <p className="ml-2">{featureDictionary[feature].more1}</p>
                                </li>
                                <li className="flex flex-row items-start mb-3"> 
                                    <img src="/assets/home/list-check-icon.svg" />
                                    <p className="ml-2">{featureDictionary[feature].more2}</p>
                                </li>
                                <li className="flex flex-row items-start"> 
                                    <img src="/assets/home/list-check-icon.svg" />
                                    <p className="ml-2">{featureDictionary[feature].more3}</p>
                                </li>
                            </ul>
                         </div>
                         <div data-aos="fade-up" data-aos-duration="600"  className="mt-4 mx-6 flex">
                               {/* <img className="rounded-xl w-20" src="/assets/home/allfeatures/feature-2.png" ></img> 
                               <img className="rounded-xl " src="/assets/home/allfeatures/feature-1.png" ></img> */}
                               <img className= {`rounded-xl border-[8px] border-black ${sizeMapping[feature]}` }
                               src={`/assets/home/allfeatures/${featureDictionary[feature].img}`} ></img>
                         </div>
                    </div>
                </div>          

            </div> 


            {/* <div className="grid grid-cols-2 py-16 ">
                <div className="h-96 overflow-scroll">
                    <div className="py-24 ">
                        <h2 className="text-6xl">test</h2>
                        <p>rets</p>
                    </div>
                    <div className="py-24 ">
                        <h2 className="text-6xl">test</h2>
                        <p>rets</p>
                    </div>
                    <div className="py-24 ">
                        <h2 className="text-6xl">test</h2>
                        <p>rets</p>
                    </div>
                </div>
                <div className="">
                    <img src="/assets/home/dashboard.png" />
                </div>
            </div> */}


            <div className="text-center mx-auto py-12 pb-24 px-2">
                 <h2 data-aos="fade-up" data-aos-duration="600"  className="text-white font-customsemibold md:text-5xl text-3xl pb-12">Integrated with best apps</h2>

                 <div data-aos="fade-up" data-aos-duration="600"  className="grid max-w-[300px] items-center  mx-6 sm:mx-auto  grid-cols-2 gap-2 row-gap-2 mb-6 sm:grid-cols-2 lg:grid-cols-2">
                 
                      {/* <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-zinc-900 sm:w-24 sm:h-24">
                        <img className="w-8 lg:w-16" src="/assets/home/integration/slack-icon.svg" />
                      </div> */}
                      <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-zinc-900 sm:w-24 lg:w-32 lg:h-32">
                        <img className="w-8 lg:w-16 p-0" src="/assets/home/integration/plugshare.png" />
                      </div>
                      {/* <div className="flex items-center justify-center w-12 h-12  sm: mx-auto mb-4 rounded-full bg-zinc-900 sm:w-24 sm:h-24 lg:w-32 lg:h-32">
                        <img className=" w-8 lg:w-16" src="/assets/home/integration/slack-icon.svg" />
                      </div> */}
                      <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4  rounded-full bg-zinc-900 sm:w-24 lg:w-32 lg:h-32">
                        <img className="w-8 lg:w-16 p-0" src="/assets/home/integration/solarpower.png" />
                      </div>
                      {/* <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-zinc-900 sm:w-24 sm:h-24">
                        <img className="w-8 lg:w-16" src="/assets/home/integration/slack-icon.svg" />
                      </div> */}

                </div>


                 <p data-aos="fade-up" data-aos-duration="600"  className="text-lg mx-6 sm:mx-auto  text-zinc-300">
                    Streamline communication within your team by getting daily reports and notifications after implementing these integrations.
                 </p>
            </div>
        </div>
    )
}