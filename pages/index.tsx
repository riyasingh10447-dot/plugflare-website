
import Navbar from "../components/navbar"
import HeroSection from "../components/home/hero-section"
import MainFeatures from "../components/home/main-features"
import TopFeaturesSection from "../components/home/top-features-section"
import AllFeaturesSection from "../components/home/all-features-section"
import GetStartedSection from "../components/home/get-started-section"
import  CTASection  from "../components/home/cta"
import CTA2Section from "../components/home/cta2"
import Footer from "../components/home/footer"

import Head from 'next/head'

export default function Index() {
    return (
         <div>    

       <Head>
          <title>Plugflare : Powering Seamless EV Charging Solutions </title>
          <meta name="description" content="Plugflare empowers businesses and homes with intelligent EV charging software. Simplify station management, enhance user convenience, and drive towards a sustainable future." />
          <meta name="viewport" content="width=device-width, initial-scale=1.0"></meta>
          <meta char-set="UTF-8"></meta>

          <meta property="article:author" content="Jas" ></meta>

          <meta property="article:published_time" content="2023-12-01T08:27:00+00:00" ></meta>
          <meta property="article:modified_time" content="2023-12-01T08:27:00+00:00" ></meta>

          <link rel="icon" href="/assets/favicon.png" />
          
   {/*       
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JPCGGVY7PF"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-JPCGGVY7PF');
</script>
  */}        
       </Head> 
    
              <Navbar />
              <HeroSection />
              <TopFeaturesSection />
              <MainFeatures />
              
              <AllFeaturesSection />
              <GetStartedSection />
              <CTASection />
              <CTA2Section />
              <Footer />
         </div>
     )
  }
