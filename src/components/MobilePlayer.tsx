import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../store/store'
import { togglePlayPause } from '../store/musicSlice'

const MobilePlayer: React.FC = () => {
  const dispatch = useDispatch()
  const { isPlaying, currentTrack } = useSelector((state: RootState) => state.music)

  const handlePlayPause = () => {
    dispatch(togglePlayPause())
  }

  return (
    <div className="mobile-player d-lg-none d-flex align-items-center justify-content-between px-4 py-2">
      <div className="d-flex align-items-center flex-grow-1">
        <div className="d-flex flex-column me-3">
          <div className="mobile-track-title text-white fw-semibold small">
            {currentTrack?.title || 'Nessuna traccia'}
          </div>
          <div className="mobile-track-artist text-muted small">
            {currentTrack?.artist || 'Apple Music'}
          </div>
        </div>
      </div>
      
      <div className="d-flex align-items-center justify-content-center flex-grow-1">
        <button
          className="mobile-play-btn btn border-0 rounded-circle d-flex align-items-center justify-content-center"
          onClick={handlePlayPause}
          title={isPlaying ? 'Pause' : 'Play'}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
        </button>
      </div>
      
      <div className="d-flex align-items-center gap-2 flex-grow-1 justify-content-end">
        <button
          className="mobile-control-btn btn border-0 bg-transparent text-muted"
          title="Previous"
          aria-label="Previous track"
        >
          <i className="fas fa-backward"></i>
        </button>
        <button
          className="mobile-control-btn btn border-0 bg-transparent text-muted"
          title="Next"
          aria-label="Next track"
        >
          <i className="fas fa-forward"></i>
        </button>
      </div>
    </div>
  )
}

export default MobilePlayer
