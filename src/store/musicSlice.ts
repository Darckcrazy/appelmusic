import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Track {
  id: number
  title: string
  artist: string
  album: string
  cover: string
  preview: string
  duration: number
}

export interface PlayerState {
  currentTrack: Track | null
  isPlaying: boolean
  volume: number
  favorites: Track[]
}

const initialState: PlayerState = {
  currentTrack: null,
  isPlaying: false,
  volume: 50,
  favorites: [],
}

const musicSlice = createSlice({
  name: 'music',
  initialState,
  reducers: {
    setCurrentTrack: (state, action: PayloadAction<Track>) => {
      state.currentTrack = action.payload
      state.isPlaying = true
    },
    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload
    },
    addToFavorites: (state, action: PayloadAction<Track>) => {
      if (!state.favorites.find(track => track.id === action.payload.id)) {
        state.favorites.push(action.payload)
      }
    },
    removeFromFavorites: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter(track => track.id !== action.payload)
    },
  },
})

export const { 
  setCurrentTrack, 
  togglePlayPause, 
  setVolume, 
  addToFavorites, 
  removeFromFavorites 
} = musicSlice.actions

export default musicSlice.reducer
