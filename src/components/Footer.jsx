import '@fortawesome/fontawesome-free/css/all.min.css';

function Footer() {
  return (
    <footer className="footer">
  <div className="footer-container">
    <div className="footer-logo">
      <h2>Chetan</h2>
    </div>
    <div className="footer-links">
      <a>Home</a>
      <a>Recipes</a>
      <a>About</a>
      <a>Contact</a>
    </div>
    <div className="footer-social">
      <a href="#"><i className="fab fa-facebook-f"></i></a>
      <a href="#"><i className="fab fa-twitter"></i></a>
      <a href="#"><i className="fab fa-instagram"></i></a>
    </div>
  </div>
  <div className="footer-bottom">
    <p>© 2025 ChetanVerma. All Rights Reserved.</p>
  </div>
</footer>

  )
}

export default Footer