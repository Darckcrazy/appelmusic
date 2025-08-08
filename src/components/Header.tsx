import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../store/store'
import { togglePlayPause, setVolume } from '../store/musicSlice'

const Header: React.FC = () => {
  const dispatch = useDispatch()
  const { isPlaying, volume } = useSelector((state: RootState) => state.music)
  const [isShuffled, setIsShuffled] = useState(false)
  const [isRepeating, setIsRepeating] = useState(false)

  const handlePlayPause = () => {
    dispatch(togglePlayPause())
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setVolume(Number(e.target.value)))
  }

  const handleShuffle = () => {
    setIsShuffled(!isShuffled)
  }

  const handleRepeat = () => {
    setIsRepeating(!isRepeating)
  }

  return (
    <header className="header d-flex align-items-center justify-content-between px-4 py-3">
      {/* Left - Hamburger Menu (Mobile/Tablet) / Player Controls (Desktop) */}
      <div className="d-flex align-items-center">
        <div className="d-lg-none">
          <button className="btn btn-link text-white p-0 border-0 bg-transparent">
            <i className="fas fa-bars fs-5"></i>
          </button>
        </div>
        <div className="d-none d-lg-block">
          <div className="player-controls d-flex align-items-center gap-3">
            <button
              className={`control-btn btn border-0 bg-transparent ${isShuffled ? 'active' : ''}`}
              onClick={handleShuffle}
              title="Shuffle"
              aria-label="Shuffle"
            >
              <i className="fas fa-random"></i>
            </button>
            <button 
              className="control-btn btn border-0 bg-transparent" 
              title="Previous" 
              aria-label="Previous track"
            >
              <i className="fas fa-step-backward"></i>
            </button>
            <button
              className="play-btn btn border-0"
              onClick={handlePlayPause}
              title={isPlaying ? 'Pause' : 'Play'}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
              <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
            </button>
            <button 
              className="control-btn btn border-0 bg-transparent" 
              title="Next" 
              aria-label="Next track"
            >
              <i className="fas fa-step-forward"></i>
            </button>
            <button
              className={`control-btn btn border-0 bg-transparent ${isRepeating ? 'active' : ''}`}
              onClick={handleRepeat}
              title="Repeat"
              aria-label="Repeat"
            >
              <i className="fas fa-redo"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Center - Apple Logo + Music Text */}
      <div className="d-flex align-items-center justify-content-center flex-grow-1">
        <div className="d-flex align-items-center">
          <img src="/assets/logos/apple.svg" alt="Apple" className="apple-logo-small me-2" />
          <span className="d-md-none text-white fw-semibold">Music</span>
        </div>
      </div>

      {/* Right - Volume Control and Login */}
      <div className="d-flex align-items-center">
        <div className="d-none d-lg-block me-3">
          <div className="volume-control d-flex align-items-center gap-2">
            <i className="fas fa-volume-up text-muted"></i>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
              title={`Volume: ${volume}%`}
              aria-label={`Volume control: ${volume}%`}
            />
          </div>
        </div>
        <div className="user-controls">
          <button
            className="login-btn btn d-flex align-items-center px-3 py-2"
            title="Sign In"
            aria-label="Sign in to Apple Music"
          >
            <i className="fas fa-user me-2"></i>
            <span className="d-none d-sm-inline">Accedi</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
