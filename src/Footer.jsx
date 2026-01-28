import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row">

          {/* Brand and Tagline */}
          <div className="col-md-4 mb-3">
            <h5>MyStore</h5>
            <p>Your go-to destination for premium men's fashion and accessories.</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#" className="text-light text-decoration-none"> Collection</a></li>
              <li><a href="#" className="text-light text-decoration-none">Payment</a></li>
            </ul>
          </div>

         
          <div className="col-md-4 mb-3">
            <h5>Contact Us</h5>
            <p>Email: obaidullahyahya5@gmail.com</p>
            <p>Phone: +92 3439788232</p>
            <div>
              <a href="#" className="text-light me-2"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light me-2"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-light"><i className="bi bi-instagram"></i></a>
            </div>
          </div>

        </div>

        
        <div className="text-center mt-3">
          <small>&copy; {new Date().getFullYear()} MyStore. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;