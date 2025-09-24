import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import demoOne from "../assets/demoOne.mp4"
import demoTwo from "../assets/demoTwo.mp4"
import demoThree from "../assets/demoThree.png"
import Footer from "./Footer"
import Navbar from "./Navbar"
import andresDad from "../assets/andresDad.png"
import bankingOne from "../assets/bankingOne.png"
import entertainmentLaw from "../assets/entertainmentLaw.png"

const HomePage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <div id="a" className="hero min-h-[70vh] bg-base-200 font-1">
        <div className="hero-content text-center">
          <div className="max-w-xl">
            <h1 className="text-6xl font-bold mb-8">Law Services in your back pocket</h1>
            <div className="text-4xl font-semibold text-primary ">
              <Typewriter
                options={{
                  strings: [
                    "Whether you're a musician",
                    "Whether you're an artist",
                    "Whether you're an athlete",
                    "Whether you're an intermediary"
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 50,
                }}
              />
            </div>

            <div className='mb-8 mt-4'>
              <h2 className='text-2xl font-bold '>We will protect your interests</h2>
            </div>
                <div className="flex flex-row gap-2 w-fit mx-auto">
                <a href="tel:(202)262-5748" className="btn btn-primary btn-lg">Get Started</a>
                <a href="#aboutme" className="btn btn-lg btn-ghost">Learn more<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
</svg>
</a>
                </div>
              
          </div>
        </div>
      </div>

      {/* Features/How it works */}
      <div className='p-10'>
        {/* <p className='text-center font-1 text-xl mb-8 text-primary'>Why us?</p> */}


        <div className='grid font-1 md:grid-cols-3 grid-cols-1 items-start justify-items-center gap-12 p-10'>

          <div className='flex flex-col items-center gap-4 text-center'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
  <path d="M15.75 8.25a.75.75 0 0 1 .75.75c0 1.12-.492 2.126-1.27 2.812a.75.75 0 1 1-.992-1.124A2.243 2.243 0 0 0 15 9a.75.75 0 0 1 .75-.75Z" />
  <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM4.575 15.6a8.25 8.25 0 0 0 9.348 4.425 1.966 1.966 0 0 0-1.84-1.275.983.983 0 0 1-.97-.822l-.073-.437c-.094-.565.25-1.11.8-1.267l.99-.282c.427-.123.783-.418.982-.816l.036-.073a1.453 1.453 0 0 1 2.328-.377L16.5 15h.628a2.25 2.25 0 0 1 1.983 1.186 8.25 8.25 0 0 0-6.345-12.4c.044.262.18.503.389.676l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.575 15.6Z" clipRule="evenodd" />
</svg>

            <h4 className='font-bold text-2xl'>Work with the best in <br/> the business</h4>

            <p>Why sacrifice quality and reputation when you can work with an industry leader in escrow and paymaster services for the commodities sector and entertainment law?</p>
          </div>

          <div className='flex flex-col items-center gap-4 text-center'>
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
  <path fillRule="evenodd" d="M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
  <path d="M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z" />
</svg>

            <h4 className='font-bold text-2xl'>Legal Experience</h4>

            <p>We have the best skilled lawyers with many years of background knowledge and experience.</p>
          </div>

        <div className='flex flex-col items-center gap-4 text-center'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
</svg>


            <h4 className='font-bold text-2xl'>Achievements</h4>

            <p>Closed multiple securitization facilities in excess of 500 million dollars.
Closed some of the most iconic entertainment transactions in the last decade</p>
          </div>
        </div>

        {/* <div className='grid grid-cols-2 gap-2 p-2 rounded-box'>
          <div className='p-3'>
            <div className='badge badge-primary font-1'>Gamechanger</div>
            <p className='font-1 text-5xl my-2 text-base-content'><span className="landing-gradiant">AI-Powered</span> voice screenings</p>

            <p className='font-1 text-lg text-base-content'>We understand how time consuming and frustruating live screenings are. Let's change that...</p>
            <div className='bg-base-300  mt-3 rounded-box p-3 font-1'>
              <p className='font-1 text-lg font-semibold'>Hicruit Automatically:</p>
              <ul className=''>
                <li className='flex flex-row gap-2'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
</svg>
Asks questions to the candidate</li>
                <li className='flex flex-row gap-2'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
</svg>
Analyze candidate based on predefined criteria</li>
                <li className='flex flex-row gap-2'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
</svg>
Saves you hours</li>
              </ul>
            </div>
            <button className='btn font-1 mt-2 btn-lg btn-primary btn-outline !text-normal'>Try it for yourself<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z" clipRule="evenodd" />
</svg>
</button>
          </div>
          <div>
            <img src="https://framerusercontent.com/images/Ilavd5UZHEYKyEqxSrcQvLwU4g.png?scale-down-to=1024" className='w-full h-full object-cover' />
          </div>
          
        </div> */}
      </div>

      {/* Demo Section */}

      <div id="aboutme" className="container mx-auto px-4 py-16">
        <div className="space-y-32">
          {/* First Demo Section */}
          <div className="flex flex-col lg:flex-row items-center gap-8 font-1">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold mb-4">About me</h2>
              <p className="text-lg mb-4">As a legal professional for over 25 years, I have been active in numerous securitizations in excess of 500 million dollars, closed some of the most iconic entertainment transactions in the past decade, and am an expert in financial due diligence in the financial and banking industries.
<br/><br/>
Due to my clearances in the banking industry and by the federal government, I am the most sought-after escrow agent and paymaster in the commodities sector currently and have over 100 transactions in process at any given time. Having a profound understanding of banking compliance and government regulations ensures that your funds are never at risk and will not be blocked and disbursements will not be delayed.</p>
              <div className="stats shadow">
                <div className="stat">
                  <div className="stat-title">Money handled</div>
                  <div className="stat-value text-success">500M+</div>
                  <div className="stat-desc">100% qualified. anytime. anywhere</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-fit h-fit">
              <div className=" rounded-box bg-base-300">
                <img src={andresDad} className='rounded-box' />
                   
                  {/* <div className="w-full h-64 bg-base-100 flex items-center justify-center">
                    <span className="loading loading-spinner loading-lg"></span>
                    Demo Video: Job Posting Interface
                  </div> */}
              
              </div>
            </div>
          </div>

          {/* Second Demo Section */}
          
        </div>
      </div>

      {/* Feature Cards */}
      <div id="services" className="mx-auto px-4 py-16 bg-base-100 font-1">
        <div className='sm:w-5/6 w-full mx-auto'>
         <h2 className="text-3xl font-bold text-center">My Expertise</h2>
        <h3 className='text-4xl text-center my-2 mb-12'>Legal Practice Areas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-base-200">
            <div className="">
              <img className='w-full h-full object-cover' src={bankingOne}></img>
              <div className=' p-4 bg-base-300 text-center'>
                 <h2 className="font-semibold text-center font-1 text-xl mb-3">Domestic and International Paymaster Services</h2>
                
                  <p>An Attorney Paymaster acts as a neutral third party, receiving fees in escrow for any transaction between two individuals or legal entities. </p>

              </div>
             
            </div>
          </div>

          <div className="bg-base-200">
            <div className="">
              <img className='w-full h-full object-cover' src={entertainmentLaw}></img>
              <div className='p-4 bg-base-300 w-full text-center'>
                 <h2 className=" font-semibold text-center font-1 text-xl mb-3">Entertainment Law Consulting</h2>
                
                  <p>Entertainment law is a broad legal area that encompasses a wide variety of issues, including intellectual property protection, sales of music catalogs, endorsements, licensing, and personal brands.</p>

              </div>
             
            </div>
          </div>


          <div className="bg-base-200">
            <div className="">
              <img className='w-full h-full object-cover' src={bankingOne}></img>
              <div className=' p-4 bg-base-300 text-center'>
                 <h2 className="font-semibold text-center font-1 text-xl mb-3">Domestic and International Third-Party Escrow Services</h2>
                
                  <p>Escrow is a type of legal holding account for funds or other assets which cannot be released until predetermined conditions are satisfied. </p>

              </div>
             
            </div>
          </div>



        </div>

        </div>
       
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;