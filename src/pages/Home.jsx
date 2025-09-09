import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import PopularSlider from "../components/PopularSlider"
import TrendingSlider from "../components/TrendingSlider"

function Home() {
  return (
    <>
      <div className="main">
        <Navbar/>
        <PopularSlider/>
        <TrendingSlider/>
        <Footer/>
      </div>
    </>
  )
}

export default Home