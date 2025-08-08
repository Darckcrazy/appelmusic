import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="footer py-4 mt-5">
      <div className="footer-content container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-12 mb-3 mb-lg-0">
            <div className="language-selector d-flex align-items-center">
              <span>Italia</span>
              <span className="separator mx-2">|</span>
              <span>English (UK)</span>
            </div>
          </div>
          <div className="col-lg-4 col-md-12 mb-3 mb-lg-0 text-center">
            <div className="copyright">
              Copyright © 2024 Apple Inc. Tutti i diritti riservati.
            </div>
          </div>
          <div className="col-lg-4 col-md-12">
            <div className="footer-links d-flex flex-wrap justify-content-lg-end justify-content-center">
              <a href="#" className="footer-link me-3 mb-1">Condizioni dei servizi internet</a>
              <a href="#" className="footer-link me-3 mb-1">Apple Music e privacy</a>
              <a href="#" className="footer-link me-3 mb-1">Avviso sui cookie</a>
              <a href="#" className="footer-link me-3 mb-1">Supporto</a>
              <a href="#" className="footer-link mb-1">Feedback</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
