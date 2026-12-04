import { useEffect, useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import BrowsePage from './pages/Browse.jsx'
import Footer from './components/Footer.jsx'
import Favourites from './pages/Favourites.jsx'
import Details from './pages/Details.jsx'

const STORAGE_KEY = 'stayfinder:favourites'

function App() {
  const [favouriteIds, setFavouriteIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favouriteIds))
  }, [favouriteIds])

  const handleToggleFavourite = (id) => {
    setFavouriteIds((previousFavourites) =>
      previousFavourites.includes(id)
        ? previousFavourites.filter((favouriteId) => favouriteId !== id)
        : [...previousFavourites, id],
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <BrowsePage
                favouriteIds={favouriteIds}
                onToggleFavourite={handleToggleFavourite}
              />
            }
          />
          <Route
            path="/favourites"
            element={
              <Favourites
                favouriteIds={favouriteIds}
                onToggleFavourite={handleToggleFavourite}
              />
            }
          />
          <Route
            path="/details/:id"
            element={
              <Details
                favouriteIds={favouriteIds}
                onToggleFavourite={handleToggleFavourite}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
