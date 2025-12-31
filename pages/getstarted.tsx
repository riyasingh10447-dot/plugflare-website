import { useState,useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import FormComponent from '../components/formcomponents'


export default function GetStarted() {
    const router = useRouter();
//    const [previousStep, setPreviousStep] = useState<number>(0);
  //  const button = document.querySelector('button.next-btn');
  

    const initialStep = typeof window !== 'undefined' ? parseInt(new URLSearchParams(window.location.search).get('step') || '1', 10) : 1;
    const [step, setStep] = useState(initialStep);
    const [formData, setFormData] = useState({
        business: '',
        business_email: '',
        name: '',
        position: '',
        opportunities: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [emailError, setEmailError] = useState('');
   
    const [buttonClass, setButtonClass] = useState('');
;

    useEffect(() => {
        const queryParams = new URLSearchParams(window.location.search);
        const currentStep = parseInt(queryParams.get('step') || '1', 10);
        if (!isNaN(currentStep)) {
            setStep(currentStep); // Line 20
        }
    }, []);  

    

    const handleChange = (e: { target: { name: any; value: any; }; }) => {
        
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (name === 'business_email') {
            setEmailError(''); // Clear any previous email error when user starts typing
        }
    };


    

 {/*   const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
      
       {/* if (step === 2 && !validateEmail(formData.business_email)) {
            setEmailError('Please enter a valid email address');
            return;
        }
        
        if (step === 2 && !validateEmail(formData.business_email)) {
            setEmailError('Please enter a valid email address');
            return;
        } else {
            setEmailError('');
        }

        if (step < 5) {
            setStep(step + 1);
            router.push(`/getstarted?step=${step + 1}`);
        } else {
            setSubmitted(true);
            console.log(formData);
        }
    };  */}

   {/* const handleSubmit = async (e: {
        target: any; preventDefault: () => void; 
}) => {
        console.log("Form submitted!");
        e.preventDefault();
        
      //  const button = e.target.querySelector('button');
        //button.classList.add('clicked');
        setButtonClass('clicked');
      //  setTimeout(() => setButtonClass(''), 300);
        
        if (step === 2 && !validateEmail(formData.business_email)) {
          setEmailError('Please enter a valid email address');
          return;
        } else {
          setEmailError('');
        }
        if (step < 5) {
          setStep(step + 1);
          router.push(`/getstarted?step=${step + 1}`);
        } else {
          try {
            const response = await fetch('https://www.plugflare.com/cpm/formapi.php', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(formData),
              mode : 'no-cors'
              
            });
           if (!response.ok) {
              throw new Error('Network response was not ok.');
            } 
            
            const result = await response.json();
            console.log('Success:', result);

           setSubmitted(true); 
           setStep(6); 
           renderStepContent(6);
           setButtonClass(''); 
        router.push(`/getstarted?step=6`);
       //router.push('/getstarted?step=6', undefined, { shallow: true }); 
         
          } catch (error) {
            console.error('Error:', error);
            setButtonClass(''); 
          }
        }
       
      }; */}

      const handleSubmit = async (e: { preventDefault: () => void; }) => {
        console.log("Form submitted!");
        e.preventDefault();
        if (step === 2 && !validateEmail(formData.business_email)) {
          setEmailError('Please enter a valid email address');
          return;
        } else {
          setEmailError('');
        }
        if (step < 5) {
          setStep(step + 1);
          router.push('/getstarted?step=${step + 1}');
        } else {
         try {
            const response = await fetch('https://www.plugflare.com/cpm/formapi.php', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(formData),
             // mode : 'no-cors'
              
            });
           if (!response.ok) {
              throw new Error('Network response was not ok.');
            } 
            
            const result = await response.json();
            console.log('Success:', result);

           
       
       //router.push('/getstarted?step=6', undefined, { shallow: true }); 
         
          } catch (error) {
            console.error('Error:', error);
          }
          setSubmitted(true); 
          setStep(6); 
         renderStepContent(6);
        
          router.push('/getstarted?step=6');
        }
      };

   {/* const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{0,}$/;
        return emailRegex.test(email);
    };   */}
    const validateEmail = (email: string) => {
        const emailRegex = /^([^\s@]+)@(.+)$/;
        return emailRegex.test(email);
      };
  
   {/* const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.(?:com|co\.in)$/i;
        return emailRegex.test(email);
    }; */}
    
    
    
  {/*  const handlePrevious = () => {
        
        if (step > 1) {
            setStep(step - 1);
            router.push(`/getstarted?step=${step - 1}`);
        }
    }; */}

   const handlePrevious = () => {
        if (step > 1) {
          const formDataCopy = { ...formData };
          Object.keys(formDataCopy).forEach((key) => {
            const keyAsFormDataKey = key as keyof typeof formData;
            handleChange({
              target: {
                name: keyAsFormDataKey,
                value: formDataCopy[keyAsFormDataKey],
              },
            } as React.ChangeEvent<HTMLInputElement>);
          });
          setStep(step - 1);
         
          router.push(`/getstarted?step=${step - 1}`);
        }
      }; 

      

    const renderStepContent = (step: number) => {
        
        switch (step) {
            case 1:
                return (
                    <>
                         <h2 className="md:max-w-lg lg:mb-5 mb-3 text-2xl font-customsemibold tracking-tight text-black sm:text-3xl lg:text-5xl sm:leading-none pt-2">
                                    Become a Plugflare Partner
                                </h2>
                                <p className="text-xs text-gray-500 md:text-md font-custommedium">
                                    Join Plugflare to revolutionize EV charging with cutting-edge software solutions for sustainable transportation
                                </p>
                                <div className="flex justify mb-4 pt-8">
                                    <div className="flex space-x-5">
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <div key={index} className={`rounded ${step > index ? 'bg-green-400' : 'bg-neutral-300'} w-20 h-1`}></div>
                                        ))}
                                    </div>
                                </div>
                        <label className="label">
                            <span className="label-text text-gray-900 text-md font-customsemibold pt-8">Your Business</span>
                        </label>
                        <input
                            name="business"
                            type="text"
                            placeholder="Enter nature of your business"
                            value={formData.business}
                            onChange={handleChange}
                            className="text-lg input bg-white text-black border-2 border-zinc-800 w-full"
                            required
                     />
                       
                    </>
                );
            case 2:
                return (
                    <> <h2 className="md:max-w-lg lg:mb-5 mb-3 text-2xl font-customsemibold tracking-tight text-black sm:text-3xl lg:text-5xl sm:leading-none pt-14">
                    Become a Plugflare Partner
                </h2>
                <p className="text-xs text-gray-500 md:text-md font-custommedium">
                    Join Plugflare to revolutionize EV charging with cutting-edge software solutions for sustainable transportation
                </p>
                <div className="flex justify mb-4 pt-8">
                    <div className="flex space-x-5">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div key={index} className={`rounded ${step > index ? 'bg-green-400' : 'bg-neutral-300'} w-20 h-1`}></div>
                        ))}
                    </div>
                </div>
                        <label className="label">
                            <span className="label-text text-gray-900 text-md font-customsemibold pt-8">Your Business Email</span>
                        </label>
                        <input
                            name="business_email"
                            type="email"
                            placeholder="Enter your business email"
                            value={formData.business_email}
                            onChange={handleChange}
                            className="text-lg input bg-white text-black border-2 border-zinc-800 w-full"
                            required
                            />
                         {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
                    </>
                );
            case 3:
                return (
                    <>
                        <h2 className="md:max-w-lg lg:mb-5 mb-3 text-2xl font-customsemibold tracking-tight text-black sm:text-3xl lg:text-5xl sm:leading-none pt-14">
                    Become a Plugflare Partner
                </h2>
                <p className="text-xs text-gray-500 md:text-md font-custommedium">
                    Join Plugflare to revolutionize EV charging with cutting-edge software solutions for sustainable transportation
                </p>
                <div className="flex justify mb-4 pt-8">
                    <div className="flex space-x-5">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div key={index} className={`rounded ${step > index ? 'bg-green-400' : 'bg-neutral-300'} w-20 h-1`}></div>
                        ))}
                    </div>
                </div>
                        <label className="label">
                            <span className="label-text text-gray-900 text-md font-customsemibold pt-8">Your Name</span>
                        </label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            className="text-lg input bg-white text-black border-2 border-zinc-800 w-full"
                            required
                        />
                        
                    </>
                );
            case 4:
                return (
                    <>
                       <h2 className="md:max-w-lg lg:mb-5 mb-3 text-2xl font-customsemibold tracking-tight text-black sm:text-3xl lg:text-5xl sm:leading-none pt-14">
                    Become a Plugflare Partner
                </h2>
                <p className="text-xs text-gray-500 md:text-md font-custommedium">
                    Join Plugflare to revolutionize EV charging with cutting-edge software solutions for sustainable transportation
                </p>
                <div className="flex justify mb-4 pt-8">
                    <div className="flex space-x-5">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div key={index} className={`rounded ${step > index ? 'bg-green-400' : 'bg-neutral-300'} w-20 h-1`}></div>
                        ))}
                    </div>
                </div>
                        <label className="label">
                            <span className="label-text text-gray-900 text-md font-customsemibold pt-8">Enter Your Position</span>
                        </label>
                        <input
                            name="position"
                            type="text"
                            placeholder="Your Position"
                            value={formData.position}
                            onChange={handleChange}
                            className="text-lg input bg-white text-black border-2 border-zinc-800 w-full"
                            required
                       />
                        
                    </>
                );
                case 5:
                return (
                    <>
                       <h2 className="md:max-w-lg lg:mb-5 mb-3 text-2xl font-customsemibold tracking-tight text-black sm:text-3xl lg:text-5xl sm:leading-none pt-14">
                    Become a Plugflare Partner
                </h2>
                <p className="text-xs text-gray-500 md:text-md font-custommedium">
                    Join Plugflare to revolutionize EV charging with cutting-edge software solutions for sustainable transportation
                </p>
                <div className="flex justify mb-4 pt-8">
                    <div className="flex space-x-5">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div key={index} className={`rounded ${step > index ? 'bg-green-400' : 'bg-neutral-300'} w-20 h-1`}></div>
                        ))}
                    </div>
                </div>
                        <label className="label">
                            <span className="label-text text-gray-900 text-md font-customsemibold pt-8">Potential Collaboration Opportunities</span>
                        </label>
                        <input
                            name="opportunities"
                            type="textarea"
                            placeholder="Potential collaboration opportunities "
                            value={formData.opportunities}
                            onChange={handleChange}
                            className="text-lg input bg-white text-black border-2 border-zinc-800 w-full"
                        />
                        
                    </>
                );
                case 6:
                    return (
                        <div>
                            <h2 className="text-2xl font-customsemibold tracking-tight text-black sm:text-3xl lg:text-5xl sm:leading-none pt-14">
                                Thanks for submitting
                            </h2>
                        </div>
                    );
            default:
                return null;
            
        }
    };

    return (
        <div>
            <Head>
                <title>GetStarted | Plugflare : EV Charging Software Insights</title>
                <meta name="description" content="Get early access to our software, by signing up to our email list. Let's get started with easy and flexible web analytics tool." />
                <meta name="viewport" content="width=device-width, initial-scale=1.0"></meta>
                <meta charSet="UTF-8"></meta>
                <link rel="icon" href="/assets/favicon.png" />
            </Head>
            <FormComponent>
            <div className="lg:flex h-screen w-screen bg-white relative mx-auto">
                <div className="z-0 flex justify-center overflow-hidden xl:pr-0 lg:w-1/2 lg:justify-end lg:bottom-0 lg:left-0 items-center">
                    <div className="bg-[url('/assets/navbar/hero-background.png')] lg:h-screen bg-cover bg-top bg-no-repeat max-w-7xl mx-auto text-center gap-4 px-4">
                        <div className="mx-auto">
                            <img className="w-52 mx-auto lg:pt-24 pt-8" src="/assets/pflogo1.png" />
                            <h1 data-tilt className="leading-[120%] pt-4 text-white font-customsemibold lg:text-5xl md:text-4xl text-3xl pb-6">
                            Effortless. Adaptable.
                                <br />Seamless Management for EV.
                            </h1>
                            <p className="text-sm text-zinc-300 md:text-lg pb-8">
                            Simplify EV Charger Management with a powerful web portal and mobile app, delivering real-time control at your fingertips.
                            </p>
                            <div className="image-wrapper lg:mt-12 pb-8">
                                <div className="home-v2-banner-right-wrap">
                                    <div className="banner-image-wrapper">
                                        <div>
                                            <img className="mx-auto w-2/3" src="/assets/getstarted/getstarted.png" />
                                        </div>
                                        <div className="banner-blur-shape-1 md:w-56 w-8"></div>
                                        <div className="banner-blur-shape-2 md:w-56 w-8"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative items-center bg-white flex justify-end py-4 mx-auto"> 
                    <div className="mt-4 sm:mt-12 lg:mt-0 items-center md:max-w-lg lg:mb-0 px-4 w-full mx-auto">

                 

                        {submitted ? (
                            <div className="text-black    p-5 text-lg font-custommedium text-center">
                                Thank you! Your submission has been received.
                            </div>
                          
                        ) : (    

 
                            <form onSubmit={handleSubmit}>
                            
                                {renderStepContent(step)}

                                <div className="mt-8">
                                    <button
                                        type="submit"
                                       // className="w-full inline-flex items-center justify-center h-12 px-6 font-medium text-lg tracking-wide text-black transition duration-200 rounded-lg shadow-md bg-green-400 hover:bg-deep-purple-accent-700 focus:shadow-outline focus:outline-none"
                                    //  className={`w-full inline-flex items-center justify-center h-12 px-6 font-medium text-lg tracking-wide text-black transition duration-200 rounded-lg shadow-md bg-green-400 hover:bg-deep-purple-accent-700 focus:shadow-outline focus:outline-none ${
                                      //   step === 5 ? 'submit-btn' : 'next-btn'
                                    //  } ${submitted ? 'clicked' : ''} transition-all ease-in-out shadow-md-inset translate-y-2px`}
                                    className={`w-full inline-flex items-center justify-center h-12 px-6 font-medium text-lg tracking-wide text-black transition duration-200 rounded-lg shadow-md bg-green-400 hover:bg-deep-purple-accent-700 focus:shadow-outline focus:outline-none ${step === 5 ? 'submit-btn' : 'next-btn'} ${submitted ? 'clicked' : ''} transition-all ease-in-out shadow-md-inset translate-y-2px`}
                                    key={step}
                                  
                                    
                                    >
                                        {step === 5  ? 'Submit' : 'Next'}
                                        
                                        
                                    </button>
                                </div>
                                {step > 1 && step < 6 && (
                                    <div className="flex justify-center mt-4  flex-col items-center">
                                         
                                        
                                        <button
            type="button"
            onClick={handlePrevious}
            className="text-black underline hover:text-gray-700 focus:outline-none pl-2 pt-2"
        >
            Previous
        </button>
                                    </div>
                                    
                                )}
                            </form>

                      )}    
                    </div>
                </div> 
            </div>
            </FormComponent>
        </div>
    );
}



function setRerender(arg0: boolean) {
    throw new Error('Function not implemented.');
}

