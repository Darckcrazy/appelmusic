import React from 'react'

const NovitaSection: React.FC = () => {
  return (
    <section className="mb-5">
      <h2 className="section-title mb-4">Novità</h2>
      <div className="radio-stations">
        <div className="row g-4">
          <div className="col-lg-6 col-md-12">
            <div className="radio-card chill-card h-100 rounded-3 shadow">
              <div className="card-content d-flex flex-column h-100 p-4">
                <div className="card-subtitle mb-2">NUOVA STAZIONE RADIO</div>
                <div className="card-description mb-4">
                  Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill
                </div>
                <div className="card-image flex-grow-1 d-flex align-items-center justify-content-center">
                  <div className="chill-background position-relative">
                    <span className="chill-text">Chill</span>
                  </div>
                </div>
                <div className="card-logo d-flex align-items-center mt-3">
                  <img src="/assets/logos/music.svg" alt="Apple Music" className="me-2" />
                  <span>Apple Music Radio</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="radio-card musica-uno-card h-100 rounded-3 shadow">
              <div className="card-content d-flex flex-column h-100 p-4">
                <div className="card-subtitle mb-2">NUOVA STAZIONE RADIO</div>
                <div className="card-description mb-4">
                  Ecco la nuova casa della musica latina
                </div>
                <div className="card-image flex-grow-1 d-flex align-items-center justify-content-center">
                  <div className="musica-uno-background position-relative">
                    <span className="musica-uno-text">MÚSICA UNO</span>
                  </div>
                </div>
                <div className="card-logo d-flex align-items-center mt-3">
                  <img src="/assets/logos/music.svg" alt="Apple Music" className="me-2" />
                  <span>Apple Music Radio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NovitaSection
