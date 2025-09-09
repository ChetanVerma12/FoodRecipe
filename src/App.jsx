import {Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import './App.css'
import Category from './components/Category'
import SearchElement from './components/SearchElement'
import RecipeId from './pages/RecipeId'


function App() {
  return (
   <> 
    <Routes>
      <Route path='/' element={ <Home />} />
      <Route path='/:idMeal' element={<RecipeId/>} />
      <Route path='/category/:name' element={<Category/>} />
      <Route path='/search/:searchTerm' element={<SearchElement/>}/>
    </Routes>
  </>
  )
}

export default App