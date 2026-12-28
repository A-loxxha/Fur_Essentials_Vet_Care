import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-4 align-items-start">

          <div className="col-md-5">
            <Link href="#" className="footer-brand">Fur Essentials</Link>
            <p className="footer-text mt-3 mb-0">
              Care and Protection for your furry little ones
            </p>
          </div>

          <div className="col-6 col-md-3 offset-md-1">
            <h6 className="footer-heading">Explore</h6>
            <ul className="list-unstyled mb-0">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/store">Store</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h6 className="footer-heading">Socials</h6>
            <ul className="list-unstyled mb-0">
              <li><Link to="https://www.instagram.com/fur_essentials/">Instagram</Link></li>
              <li><Link to="https://www.tiktok.com/@furessentialsvetcare">Tiktok</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom d-flex flex-column flex-sm-row justify-content-between gap-2">
          <span>&copy; {year} Fur Essentials. All rights reserved.</span>
          <span>
            {/* <Link href="#">Privacy</Link>
            <Link href="#" className="ms-3">Terms</Link> */}
          </span>
        </div>
      </div>
    </footer>
  );
}