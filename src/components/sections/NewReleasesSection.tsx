import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setCurrentTrack } from '../../store/musicSlice'
import { Track } from '../../store/musicSlice'
import axios from 'axios'

interface DeezerTrack {
  id: number
  title: string
  artist: {
    name: string
  }
  album: {
    title: string
    cover: string
  }
  preview: string
  duration: number
}

const SkeletonLoader: React.FC = () => (
  <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6 mb-4">
    <div className="track-card placeholder h-100 rounded-3 shadow">
      <div className="track-image d-flex align-items-center justify-content-center position-relative">
        <div className="skeleton-image w-100 h-100" style={{
          background: 'linear-gradient(90deg, #3a3a3a 25%, #4a4a4a 50%, #3a3a3a 75%)',
          backgroundSize: '200% 100%',
          animation: 'loading 1.5s infinite'
        }}></div>
        <div className="position-absolute top-50 start-50 translate-middle">
          <div className="skeleton-icon rounded-circle" style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(90deg, #666 25%, #888 50%, #666 75%)',
            backgroundSize: '200% 100%',
            animation: 'loading 1.5s infinite'
          }}></div>
        </div>
      </div>
      <div className="track-info p-3">
        <div className="skeleton-title mb-2" style={{
          height: '20px',
          background: 'linear-gradient(90deg, #3a3a3a 25%, #4a4a4a 50%, #3a3a3a 75%)',
          backgroundSize: '200% 100%',
          animation: 'loading 1.5s infinite',
          borderRadius: '4px'
        }}></div>
        <div className="skeleton-artist" style={{
          height: '16px',
          width: '70%',
          background: 'linear-gradient(90deg, #3a3a3a 25%, #4a4a4a 50%, #3a3a3a 75%)',
          backgroundSize: '200% 100%',
          animation: 'loading 1.5s infinite',
          borderRadius: '4px'
        }}></div>
      </div>
    </div>
  </div>
)

const NewReleasesSection: React.FC = () => {
  const [tracks, setTracks] = useState<Track[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await axios.get('https://striveschool-api.herokuapp.com/api/deezer/search?q=queen')
        const deezerTracks: DeezerTrack[] = response.data.data
        
        const formattedTracks: Track[] = deezerTracks.slice(0, 10).map(track => ({
          id: track.id,
          title: track.title,
          artist: track.artist.name,
          album: track.album.title,
          cover: track.album.cover,
          preview: track.preview,
          duration: track.duration
        }))
        
        setTracks(formattedTracks)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching tracks:', error)
        setError('Errore nel caricamento delle tracce')
        setLoading(false)
      }
    }

    fetchTracks()
  }, [])

  const handleTrackClick = (track: Track) => {
    dispatch(setCurrentTrack(track))
  }

  if (loading) {
    return (
      <section className="mb-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h3 className="section-title mb-0">Nuove uscite</h3>
          <i className="fas fa-chevron-right text-muted"></i>
        </div>
        <div className="tracks-container">
          <div className="row g-4">
            {[...Array(10)].map((_, index) => (
              <SkeletonLoader key={index} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="mb-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h3 className="section-title mb-0">Nuove uscite</h3>
          <i className="fas fa-chevron-right text-muted"></i>
        </div>
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          <span className="flex-grow-1">{error}</span>
          <button 
            className="btn btn-outline-light btn-sm"
            onClick={() => window.location.reload()}
          >
            Riprova
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mb-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h3 className="section-title mb-0">Nuove uscite</h3>
        <i className="fas fa-chevron-right text-muted"></i>
      </div>
      <div className="tracks-container">
        <div className="row g-4">
          {tracks.map((track) => (
            <div key={track.id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="track-card h-100 rounded-3 shadow cursor-pointer" onClick={() => handleTrackClick(track)}>
                <div className="track-image position-relative">
                  <img src={track.cover} alt={track.title} className="w-100 h-100 object-fit-cover rounded-top" />
                  <div className="track-overlay position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center justify-content-center opacity-0">
                    <i className="fas fa-play"></i>
                  </div>
                  <div className="explicit-badge position-absolute bottom-0 end-0 m-2">E</div>
                </div>
                <div className="track-info p-3">
                  <div className="track-title mb-2 fw-semibold">{track.title}</div>
                  <div className="track-artist text-muted small">{track.artist}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewReleasesSection
