// import { useEffect, useState } from 'react'
// import { useParams,Link } from 'react-router-dom'
// import Navbar from './Navbar'
// import TrendingSlider from './TrendingSlider'
// import Footer from './Footer';

// function SearchElement() {
//      // console.log(useParams())
//     const {searchTerm} = useParams();
//     const [data, setData] = useState([])

//     useEffect(() => {
//       const fetchData = async () => {
//         const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`)
//         const data = await api.json();
  
//         // console.log(data.meals);
//         setData(data.meals)
//         // console.log(data)
//       }
  
//       fetchData();
//     }, [searchTerm])

//   return (
//   <>
//     <Navbar/>
//         <div style={{
//          width:'90%',
//          margin:'auto',
//          display:'grid',
//          gridTemplateColumns:'repeat(auto-fit, minmax(15rem, 1fr))',
//          gridGap:'1rem',
//          marginTop:'2rem'}}>
//        {
//         data.map((d)=>{
//           return(
//             <Link to={`/${d.idMeal}`} className='link'>
//             <div style={{textAlign:'center'}}>
//                 <div className="img">
//                     <img src={d.strMealThumb} alt="" style={{width:'13rem'}} />
//                 </div>
//                  <h3>{d.strMeal}</h3>
//             </div>
//             </Link>
//         )
//     })
//  }
//  </div>
//  <TrendingSlider/>
//  <Footer/>
//     </>
//   )
// }

// export default SearchElement

import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from './Navbar'
import TrendingSlider from './TrendingSlider'
import Footer from './Footer';

function SearchElement() {
    const { searchTerm } = useParams();
    const [data, setData] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`);
                const result = await api.json();

                if (result.meals) {
                    setData(result.meals);
                    setError('');
                } else {
                    setData([]);
                    setError('No results found for your search.');
                }
            } catch (err) {
                setData([]);
                setError('Something went wrong. Please try again.');
            }
        };

        fetchData();
    }, [searchTerm]);

    return (
        <>
            <Navbar />
            <h1 className='heding'>{`${searchTerm} recipes`}</h1>
            <div className='search-results-grid' style={{
                width: '90%',
                margin: 'auto',
                // height: '40vh',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))',
                gridGap: '1rem',
                marginTop: '2rem'
            }}>
                {error ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'red' }}>{error}</div>
                ) : (
                    data.map((d) => (
                        <Link to={`/${d.idMeal}`} className='link' key={d.idMeal}>
                            <div style={{ textAlign: 'center' }}>
                                <div className="img">
                                    <img src={d.strMealThumb} alt="" style={{ width: '13rem' }} />
                                </div>
                                <h3>{d.strMeal}</h3>
                            </div>
                        </Link>
                    ))
                )}
            </div>
            <TrendingSlider />
        </>
    )
}

export default SearchElement