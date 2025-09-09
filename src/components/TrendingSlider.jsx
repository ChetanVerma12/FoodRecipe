import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function TrendingSlider() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(
        "https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian"
      );
      const data = await api.json();
      setData(data.meals);
    };
    fetchData();
  }, []);

  return (
     <>
     <h1 className="heding">Trending Food Recipe</h1>
    <div className="slider-wrapper">
      <div className="slider-track">
        {data.concat(data).map((slide, i) => (
         <Link to={`/${slide.idMeal}`}>
          <img
            key={i}
            src={slide.strMealThumb}
            alt={slide.strMeal}
            className="slide-img"
          />
         </Link>
        ))}
      </div>

      <style>{`
        .slider-wrapper {
          overflow: hidden;
          width: 100%;
          margin-top:40px;
          padding: 1rem 0;
        }

        .slider-track {
          display: flex;
          width: max-content;
          animation: scroll 25s linear infinite;
        }

        .slide-img {
          flex: 0 0 auto;
          width: 200px;
          height: 150px;
          margin: 0 10px;
          border-radius: 10px;
          object-fit: cover;
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 1024px) {
          .slide-img { width: 180px; height: 140px; }
        }

        @media (max-width: 768px) {
          .slide-img { width: 150px; height: 120px; }
        }

        @media (max-width: 480px) {
          .slide-img { width: 120px; height: 100px; }
        }

        @media (max-width: 360px) {
          .slide-img { width: 100px; height: 80px; }
        }
      `}</style>
    </div>
     </>
  );
}

export default TrendingSlider;
