import React from 'react'
import NovitaSection from './sections/NovitaSection.tsx'
import RadioEpisodesSection from './sections/RadioEpisodesSection.tsx'
import NewReleasesSection from './sections/NewReleasesSection.tsx'
import ExploreSection from './sections/ExploreSection.tsx'
import Footer from './Footer.tsx'

const MainContent: React.FC = () => {
  return (
    <main className="main-content p-4">
      <div className="container-fluid">
        <NovitaSection />
        <RadioEpisodesSection />
        <NewReleasesSection />
        <ExploreSection />
        <Footer />
      </div>
    </main>
  )
}

export default MainContent
