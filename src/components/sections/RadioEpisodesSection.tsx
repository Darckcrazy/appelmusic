import React from 'react'

interface EpisodeCard {
  id: number
  title: string
  subtitle: string
  image: string
  artist?: string
  show?: string
}

const RadioEpisodesSection: React.FC = () => {
  const episodes: EpisodeCard[] = [
    {
      id: 1,
      title: "RAUW ALEJANDRO",
      subtitle: "Prólogo con Abuelo",
      image: "/assets/images/1a.png",
      artist: "Cosshantea"
    },
    {
      id: 2,
      title: "The Wanderer",
      subtitle: "FEEL MORE RADIO WITH STEPHAN MOCCIO",
      image: "/assets/images/1b.png"
    },
    {
      id: 3,
      title: "Michael Bublé, Carly Pearce & Zane Lowe",
      subtitle: "Michael Bublé & Carly Pearce",
      image: "/assets/images/1c.png"
    },
    {
      id: 4,
      title: "Stephan Moccio & Zane Lowe",
      subtitle: "Stephan Moccio: The Zane Lowe Interview",
      image: "/assets/images/2a.png"
    },
    {
      id: 5,
      title: "Guest Julia Michaels",
      subtitle: "Chart Spotlight: Julia Michaels",
      image: "/assets/images/2b.png",
      show: "THE chart SHOW"
    }
  ]

  return (
    <section className="mb-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h3 className="section-title mb-0">Nuovi episodi radio</h3>
        <i className="fas fa-chevron-right"></i>
      </div>
      <div className="episodes-container">
        <div className="row">
          {episodes.map((episode) => (
            <div key={episode.id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6 mb-4">
              <div className="episode-card h-100">
                <div className="episode-image position-relative">
                  <img src={episode.image} alt={episode.title} className="w-100 h-100 object-fit-cover" />
                  <div className="episode-overlay position-absolute top-0 end-0">
                    <img src="/assets/logos/music.svg" alt="Apple Music" className="episode-logo" />
                  </div>
                  <div className="explicit-badge position-absolute bottom-0 end-0">E</div>
                </div>
                <div className="episode-info">
                  {episode.show && (
                    <div className="episode-show mb-1">{episode.show}</div>
                  )}
                  <div className="episode-title mb-2">{episode.title}</div>
                  <div className="episode-subtitle mb-1">{episode.subtitle}</div>
                  {episode.artist && (
                    <div className="episode-artist">{episode.artist}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RadioEpisodesSection
