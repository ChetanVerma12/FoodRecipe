import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PopularSlider() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s");
      const data = await api.json();
      setData(data.meals);
    };

    fetchData();
  }, []);

  return (
    <>
      <h1 className="heding">Popular Food Recipe</h1>

      <div className="card-container">
        {data.map((card, index) => (
          <Link to={`/${card.idMeal}`} key={index} className="card-item">
            <img src={card.strMealThumb} alt={card.strMeal} />
            <div className="card-content">
              <h2>{card.strMeal}</h2>
              <p>{card.strInstructions.slice(0, 80)}...</p>
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        .card-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          padding: 20px;
        }

        .card-item {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          text-decoration: none;
          color: black;
          box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card-item:hover {
          transform: translateY(-8px);
          box-shadow: 0px 8px 16px rgba(0,0,0,0.2);
        }

        .card-item img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .card-content {
          padding: 15px;
        }

        .card-content h2 {
          font-size: 1.2rem;
          margin: 0 0 10px;
          color: #333;
        }

        .card-content p {
          font-size: 0.9rem;
          color: #666;
          line-height: 1.4;
        }

        /* Responsive tweaks */
        @media (max-width: 768px) {
          .card-item img {
            height: 160px;
          }
        }

        @media (max-width: 480px) {
          .card-item img {
            height: 140px;
          }
          .card-content h2 {
            font-size: 1rem;
          }
          .card-content p {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </>
  );
}

export default PopularSlider;
