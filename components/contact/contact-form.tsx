import { useEffect, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleContactFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Contact form submitted!");

    try {
      // Use fetch to submit form data as JSON to formapi2.php
      //const response = await fetch("http://localhost/contact_test/formapi2.php", {
      const response = await fetch('https://www.plugflare.com/cpm/formapi2.php', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.status === "success") {
        setSubmitted(true); // Show the success message
      } else {
        alert("There was an error submitting the form");
      }
    } catch (error) {
      alert("Error submitting the form");
      console.error(error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white">
      <div className="mx-auto md:mt-96 mt-96 max-w-4xl sm:px-8 px-4 lg:px-4 md:py-24 py-16">
        {submitted ? (
          <div className="text-black bg-green-200 rounded-md p-5 text-lg font-custommedium text-center">
           Welcome to the world of EV charging infrastructure – we're thrilled to have you on board!
          </div>
        ) : (
          <form
            onSubmit={handleContactFormSubmit}
            className="bg-[#DBFFDC] rounded-2xl px-6 pt-4 pb-2 font-customregular"
          >
            <h1 className="font-custombold text-3xl text-black pb-8 pt-4">General Inquiries</h1>

            <div className="form-control w-full gap-6 grid sm:grid-cols-2 justify-items-stretch">
              <div className="w-full">
                <label className="label">
                  <span className="label-text text-gray-900 font-customsemibold">Your Name</span>
                </label>
                <input
                  name="name"
                  type="text"
                  placeholder="John Cooper"
                  value={formData.name}
                  onChange={handleChange}
                  className="input bg-white text-black w-full"
                />
              </div>
              <div className="w-full">
                <label className="label">
                  <span className="label-text text-gray-900 font-customsemibold">Your Email</span>
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="John@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="input bg-white text-black w-full"
                />
              </div>
              <div className="w-full">
                <label className="label">
                  <span className="label-text text-gray-900 font-customsemibold">Your Phone Number</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="1234567890"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input bg-white text-black w-full"
                />
              </div>
            </div>

            <div className="form-control w-full mt-6 gap-6 grid grid-cols-1 justify-items-stretch">
              <div className="w-full">
                <label className="label">
                  <span className="label-text text-gray-900 font-customsemibold">Write your message</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Message here..."
                  value={formData.message}
                  onChange={handleChange}
                  className="textarea text-black bg-white w-full"
                />
              </div>
            </div>

            <div className="form-control mt-6 gap-6">
              <button
                type="submit"
                className="inline-flex items-center mb-4 sm:mr-6 justify-center h-12 w-40 px-6 font-custommedium tracking-wide text-black transition duration-200 rounded-lg shadow-md bg-green-400 hover:bg-green-500 focus:shadow-outline focus:outline-none"
              >
                Submit
              </button>
            </div>
          </form>
        )}

        <div className="flex-row md:flex mt-20 justify-around text-black">
          {/* You can keep the other sections like email, phone, and office location */}
        </div>
      </div>
    </div>
  );
}


{/*import { useEffect , useState } from "react"

export default function ContactForm(){

    const [submitted , setSubmitted] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
      });

    useEffect(() => {
         
        const queryParams = new URLSearchParams(window.location.search);
        const email = queryParams.get('email');
        console.log(email);

        if(email){
            setSubmitted(true)
        }

    },[])


    const handleContactFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Contact form submitted!");
    
        try {
          const response = await fetch("https://www.plugflare.com/cpm/formapi.php", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
            mode: "no-cors",
          });
    
          if (!response.ok) {
            throw new Error("Network response was not ok.");
          }
    
          console.log("Contact form submitted successfully!");
          setSubmitted(true); // Show the success message
        } catch (error) {
          console.error("Error submitting contact form:", error);
        }
      };
    
      const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
          ...prevData,
          [name]: value,
        }));
      };

      return (
        <div className="bg-white">
          <div className="mx-auto md:mt-96 mt-96 max-w-4xl sm:px-8 px-4 lg:px-4 md:py-24 py-16">
            {submitted ? (
              <div className="text-black bg-green-200 rounded-md p-5 text-lg font-custommedium text-center">
                Thank you! Your submission has been received.
              </div>
            ) : (
              <form
                onSubmit={handleContactFormSubmit}
                className="bg-[#DBFFDC] rounded-2xl px-6 pt-4 pb-2 font-customregular"
              >
                <h1 className="font-custombold text-3xl text-black pb-8 pt-4">General Inquiries</h1>
    
                <input
                  type="hidden"
                  name="_redirect"
                  value="http://localhost:3000/contact"
                />
    
                <div className="form-control w-full gap-6 grid sm:grid-cols-2 justify-items-stretch">
                  <div className="w-full">
                    <label className="label">
                      <span className="label-text text-gray-900 font-customsemibold">Your Name</span>
                    </label>
                    <input
                      name="name"
                      type="text"
                      placeholder="John Cooper"
                      value={formData.name}
                      onChange={handleChange}
                      className="input bg-white text-black w-full"
                    />
                  </div>
                  <div className="w-full">
                    <label className="label">
                      <span className="label-text text-gray-900 font-customsemibold">Your Email</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="John@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="input bg-white text-black w-full"
                    />
                  </div>
                </div>
    
                <div className="form-control w-full mt-6 gap-6 grid grid-cols-1 justify-items-stretch">
                  <div className="w-full">
                    <label className="label">
                      <span className="label-text text-gray-900 font-customsemibold">Write your message</span>
                    </label>
                    <textarea
                      name="message"
                      placeholder="Message here..."
                      value={formData.message}
                      onChange={handleChange}
                      className="textarea text-black bg-white w-full"
                    />
                  </div>
                </div>
    
                <div className="form-control mt-6 gap-6">
                  <button
                    type="submit"
                    className="inline-flex items-center mb-4 sm:mr-6 justify-center h-12 w-40 px-6 font-custommedium tracking-wide text-black transition duration-200 rounded-lg shadow-md bg-green-400 hover:bg-green-500 focus:shadow-outline focus:outline-none"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
    
            <div className="flex-row md:flex mt-20 justify-around text-black">
              <div className="text-center">
                <p className="inline-block mx-auto md:block">
                  <img src="/assets/contact/contact-1.svg" alt="Email Icon" />
                </p>
                <p className="text-xl font-customsemibold mt-4">Send us Email</p>
                <p className="text-zinc-700">info@Plugflare.com</p>
              </div>
    
              <div className="text-center md:mt-0 mt-12">
                <p className="inline-block mx-auto md:block">
                  <img src="/assets/contact/contact-2.png" alt="Phone Icon" />
                </p>
                <p className="text-xl font-customsemibold mt-4">Call us</p>
                <p className="text-zinc-700">+1-437-229-1838</p>
              </div>
    
              <div className="text-center md:mt-0 mt-12">
                <p className="inline-block mx-auto md:block">
                  <img src="/assets/contact/contact-3.png" alt="Location Icon" />
                </p>
                <p className="text-xl font-customsemibold mt-4">Office Location</p>
                <p className="text-zinc-700">Toronto, Ontario</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

*/}


{/*

    import { useEffect , useState } from "react"

export default function ContactForm(){

    const [submitted , setSubmitted] = useState(false)

    useEffect(() => {
         
        const queryParams = new URLSearchParams(window.location.search);
        const email = queryParams.get('email');
        console.log(email);

        if(email){
            setSubmitted(true)
        }

    },[])


    return(

        <div className="bg-white ">
            <div className="mx-auto md:mt-96 mt-96  max-w-4xl sm:px-8  px-4  lg:px-4 md:py-24  py-16">

              {submitted ? 
                    <div className="text-black bg-green-200 rounded-md p-5 text-lg font-custommedium text-center">
                        Thank you ! Your submission has been received .
                    </div>
                :

                    <form  action='https://submit-form.com/9cYesnOA' className="bg-[#DBFFDC] rounded-2xl px-6 pt-4 pb-2 font-customregular ">

                        <h1 className="font-custombold text-3xl  text-black pb-8 pt-4">General Inquiries</h1>


                        <input
                            type="hidden"
                            name="_redirect"
                            value="http://localhost:3000/contact"
                        />
                    
                        <div className="form-control w-full   gap-6 grid sm:grid-cols-2 justify-items-stretch">
                            <div className="w-full ">
                                <label  className="label">
                                    <span className="label-text text-gray-900 font-customsemibold">Your Name</span>
                                </label>
                                <input name='name' type="text"   placeholder="John Cooper" className="input bg-white text-black  w-full " > 
                                </input>
                            </div>
                            <div className="w-full">
                                <label className="label">
                                <span className="label-text text-gray-900 font-customsemibold">Your Email</span>
                                </label>
                                <input name='email' type="email" placeholder="John@gmail.com" className="input bg-white text-black  w-full " > 
                                </input>
                            </div>
                        </div>

                        
                        <div className="form-control w-full  mt-6 gap-6 grid grid-cols-1 justify-items-stretch">
                            <div className="w-full ">
                                <label className="label">
                                    <span className="label-text text-gray-900 font-customsemibold">Write your message</span>
                                </label>
                                <textarea name='message' placeholder="Message here..." className="textarea text-black  bg-white  w-full " ></textarea>
                            </div>
                        
                        </div>

                        <div className="form-control mt-6 gap-6 ">
                            <button
                                type="submit"
                                className="inline-flex items-center mb-4 sm:mr-6  justify-center h-12 w-40 px-6  font-custommedium tracking-wide text-black transition duration-200 rounded-lg shadow-md bg-green-400 hover:bg-green-500 focus:shadow-outline focus:outline-none "
                            >
                                Get started
                            </button>
                        </div>


                    </form>
                }

                <div className=" flex-row md:flex  mt-20 justify-around text-black">
 
                    <div className="text-center ">
                        <p className="inline-block mx-auto md:block">
                            <img src="/assets/contact/contact-1.svg" ></img>
                        </p>
                        <p className="text-xl font-customsemibold mt-4">Send us Email</p>
                        <p className="text-zinc-700">info@Plugflare.com</p>
                    </div>

                    <div className="text-center md:mt-0 mt-12">
                       <p className="inline-block mx-auto md:block">
                            <img src="/assets/contact/contact-2.png" ></img>
                        </p>
                        <p className="text-xl font-customsemibold mt-4">Call us</p>
                        <p className="text-zinc-700">+1-437-229-1838</p>
                    </div>

                    <div className="text-center md:mt-0 mt-12">
                       <p className="inline-block mx-auto md:block">
                            <img src="/assets/contact/contact-3.png" ></img>
                        </p>
                        <p className="text-xl font-customsemibold mt-4">Office Location</p>
                        <p className="text-zinc-700">Toronto , Ontario</p>
                    </div>

                </div>

            </div>
        </div>
    )
}

*/}