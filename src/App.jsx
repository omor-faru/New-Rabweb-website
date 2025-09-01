import AOS from "aos"
import 'aos/dist/aos.css'
import { useEffect } from "react"
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import BrowseListing from "./Components/BrowseListing"
import Sell from "./Components/Sell"
import Categories from "./Components/Categories"
import Pricing from "./Components/Pricing"
import Footer from "./Components/Footer"

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    })
  }, [])
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#10023f] to-[#300c92] text-white">
      <Navbar/>
      <Hero/>
      <BrowseListing/>
      <Sell/>
      <Categories/>
      <Pricing/>
      <Footer/>
    </div>
  )
}

export default App
