# Food Recipe App

A responsive React web application to search, browse, and view food recipes using [TheMealDB API](https://www.themealdb.com/). The app features trending and popular sliders, category-based browsing, detailed recipe pages, and a modern UI.

## Features

- 🔍 **Search Recipes:** Search any recipe by name.
- 📊 **Trending & Popular Sliders:** Browse trending and popular recipes in interactive carousels.
- 🗂️ **Category Browsing:** Explore recipes by cuisine (Indian, American, British, Chinese, Thai, etc.).
- 📄 **Recipe Details:** View ingredients and instructions for each recipe.
- ⚡ **Responsive Design:** Works smoothly on desktop, tablet, and mobile devices.
- 🛠️ **Error Handling:** User-friendly messages for failed searches or API errors.
- 🧭 **Navigation:** Simple navigation bar and footer.

## Tech Stack

- **React** (with hooks)
- **React Router DOM**
- **Slick Carousel** (`react-slick`)
- **Font Awesome** (for footer icons)
- **CSS** (custom and responsive)

## Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ChetanVerma12/food-recipe-app.git
   cd food-recipe-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Folder Structure

```
src/
  components/
    Navbar.jsx
    Footer.jsx
    TrendingSlider.jsx
    PopularSlider.jsx
    Category.jsx
    SearchElement.jsx
  pages/
    Home.jsx
    RecipeId.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

## API Reference

- [TheMealDB API](https://www.themealdb.com/api.php)

## Customization

- **Add more categories:** Edit `Navbar.jsx` for more cuisine links.
- **Change theme:** Update `App.css` for colors and layout.
- **Improve error messages:** Edit error handling in `SearchElement.jsx`.

## License

This project is open source and free to use.

**Made by Chetan Verma**
