import { useEffect, useState } from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';

function PopularSlider() {
   const [data, setData] = useState([])

   useEffect(() => {

      const fetchData = async () => {
      const api = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s")
      const data = await api.json();

      //console.log(data.meals);
      setData(data.meals);
    }

    fetchData();
  }, [])


  const settings = {
    //dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,   // desktop default
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
     <>
      <div style={{
        height:'56vh',
        width:'90%',
        margin:'auto',
        // backgroundColor:'yellow'
      }} >
        <h1 className='heding'>Popular Food Recipe</h1>
        <Slider {...settings}
      style={{
       margin:'1rem'
      }} 
        >
          {data.map((d) => {
            return (
              <Link to={`/${d.idMeal}`}  key={d.idMeal}>
              <div className='slider'>
                <img src={d.strMealThumb} alt="" style={{ width:'18rem', height:'17rem' }} />
              </div>
              </Link>
            )
          })}
        </Slider>
      </div>
    </>
  )
}

export default PopularSlider