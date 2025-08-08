import React from 'react'

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar-container">
      <div className="sidebar d-flex flex-column h-100">
        {/* Logo */}
        <div className="d-flex align-items-center mb-4">
          <img src="/assets/logos/apple.svg" alt="Apple" className="apple-icon me-2" />
          <span className="text-white fw-semibold fs-5">Music</span>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Cerca in Apple Music"
            className="form-control search-input border-0"
          />
        </div>

        {/* Navigation */}
        <nav className="flex-grow-1">
          <ul className="nav flex-column gap-1">
            <li className="nav-item">
              <a href="#" className="nav-link active py-2 px-3">
                <i className="fas fa-home me-2"></i>
                Inizio
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link py-2 px-3">
                <i className="fas fa-search me-2"></i>
                Cerca
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link py-2 px-3">
                <i className="fas fa-book me-2"></i>
                Libreria
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link py-2 px-3">
                <i className="fas fa-music me-2"></i>
                Radio
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link py-2 px-3">
                <i className="fas fa-heart me-2"></i>
                Brani che ti piacciono
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link py-2 px-3">
                <i className="fas fa-download me-2"></i>
                Scaricati
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link py-2 px-3">
                <i className="fas fa-list me-2"></i>
                Playlist
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Sidebar
