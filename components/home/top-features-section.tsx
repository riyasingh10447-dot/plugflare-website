
import topfeatureicon from "../../public/assets/home/topfeatures/top-feature-icon.png"
// public/assets/home/topfeatures/top-feature-icon.png

export default function TopFeaturesSection(){
    return (
        <div className="bg-white">
            <div className="mx-auto bg-white max-w-7xl  px-4 sm:px-6 lg:px-4 md:py-24 py-14">
                <p data-aos="fade-up" data-aos-duration="600" className="font-custombold text-center text-sky-700 pb-4">TOP FEATURES 🔥 </p>
                <h2 data-aos="fade-up" data-aos-duration="600" 
                  className=" text-black font-customsemibold md:text-5xl text-2xl text-center pb-14 leading-[120%]"> Our Clean Technology EV <br></br> Charging Solutions </h2>
                <div data-aos="fade-up" data-aos-duration="700" className="grid md:grid-cols-2 lg:grid-cols-3  grid-cols-1 gap-10">
                
                    <div className="tex†-center md:text-left">
                        <div className="bg-pink-100  rounded-lg p-6 flex justify-center items-center">
                            <img src="/assets/home/topfeatures/ufi.png" className="h-[240] w-[310px]"/>
                        </div>
                        <div className="bg-pink-100 mx-auto  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                            ▶️  {' '} <span className="pl-2 text-lg font-custommedium">User-Friendly Interface</span>
                        </div>
                        <p className="text-zinc-600 md:text-lg text-md">

Our dashboard is intuitive, easy-to-navigate, and customizable for different user preferences.
                        </p>
                    </div>    

                    <div className="tex†-center md:text-left">
                        <div className="bg-orange-100  rounded-lg p-6">
                            <img src="/assets/home/topfeatures/rtd.png"  />
                        </div>
                        <div className="bg-orange-100 inline-block md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                            🔥  {' '} <span className="pl-2 text-lg font-custommedium">Real-Time Data and Analytics</span>
                        </div>
                        <p className="text-zinc-600  md:text-lg text-md">
                        Our solution provides live tracking of charging status, availability, usage and map of locations.
                        </p>
                    </div>   

                    <div className="tex†-center md:text-left">
                        <div className="bg-green-100  rounded-lg p-6">
                            <img src="/assets/home/topfeatures/sp.png" />
                        </div>
                        <div className="bg-green-100  inline-block  md:my-8 my-5 text-black p-2 px-8 rounded-3xl">
                            📶 {' '} <span className="pl-2 text-lg font-custommedium">Seamless Payment Integration</span>
                        </div>
                        <p className="text-zinc-600  md:text-lg text-md">
                        Our system supports multiple payment options, including RFIDs and digital wallets.
                        </p>
                    </div>     
                        
                </div> 
            </div>
        </div>
    )
}