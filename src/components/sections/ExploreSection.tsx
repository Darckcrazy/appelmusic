import React from 'react'

interface ExploreCategory {
  id: number
  title: string
  icon: string
}

const ExploreSection: React.FC = () => {
  const categories: ExploreCategory[] = [
    { id: 1, title: "Esplora per genere", icon: "fas fa-music" },
    { id: 2, title: "Worldwide", icon: "fas fa-globe" },
    { id: 3, title: "Video musicali", icon: "fas fa-video" },
    { id: 4, title: "Decenni", icon: "fas fa-clock" },
    { id: 5, title: "Classifiche", icon: "fas fa-chart-bar" },
    { id: 6, title: "Nuovi artisti", icon: "fas fa-user-plus" },
    { id: 7, title: "Attività e stati d'animo", icon: "fas fa-heart" },
    { id: 8, title: "Audio spaziale", icon: "fas fa-headphones" },
    { id: 9, title: "Hit del passato", icon: "fas fa-history" }
  ]

  return (
    <section className="mb-5">
      <h3 className="section-title mb-4">Altro da esplorare</h3>
      <div className="categories-container">
        <div className="row">
          {categories.map((category) => (
            <div key={category.id} className="col-lg-4 col-md-6 col-12 mb-3">
              <div className="category-card">
                <div className="category-content d-flex align-items-center justify-content-between">
                  <i className={`${category.icon} me-3`}></i>
                  <span className="category-title flex-grow-1">{category.title}</span>
                  <i className="fas fa-chevron-right category-arrow"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExploreSection
