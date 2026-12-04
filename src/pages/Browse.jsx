import { useState } from 'react'
import Filter from '../components/Filter'
import Listing from '../components/Listing'
import { listings } from '../data/listings'

const BrowsePage = ({ favouriteIds, onToggleFavourite }) => {
  const [location, setLocation] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const handleToggleFavourite = (id) => {
    onToggleFavourite(id)
  }

  const filteredListings = listings.filter((listing) => {
    const matchesLocation = !location || listing.state === location
    const matchesPrice = !maxPrice || listing.pricePerNight <= Number(maxPrice)
    return matchesLocation && matchesPrice
  })

  return (
    <div className="mx-auto mt-5 max-w-7xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-[#1C5C37] sm:text-5xl">
        Find your next stay
      </h1>

      <p className="mt-2 text-base text-[#1C5C37] sm:text-lg">
        Explore cabins, coastal escapes and city stays across Australia.
      </p>

      <Filter
        onLocationChange={setLocation}
        onMaxPriceChange={setMaxPrice}
        location={location}
        maxPrice={maxPrice}
      />

      <section aria-label="Available stays">
        <p aria-live="polite" className="mb-4 mt-6 text-lg text-[#1C5C37] font-bold">
          {filteredListings.length}{' '}
          {filteredListings.length === 1 ? 'stay' : 'stays'}
        </p>

        {filteredListings.length === 0 ? (
          <p>Try a different location or a higher maximum price.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <Listing
                key={listing.id}
                listing={listing}
                isFavourite={favouriteIds.includes(listing.id)}
                onToggleFavourite={onToggleFavourite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default BrowsePage