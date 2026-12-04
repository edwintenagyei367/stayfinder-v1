import Listing from '../components/Listing'
import { listings } from '../data/listings'

const Favourites = ({ favouriteIds, onToggleFavourite }) => {
  const favouriteListings = listings.filter((listing) =>
    favouriteIds.includes(listing.id),
  )

  return (
    <div className="mx-auto mt-5 max-w-7xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-[#1C5C37] sm:text-5xl">
        Favourites
      </h1>

      {favouriteListings.length === 0 ? (
        <p className="mt-4 text-[#1C5C37]">You have no favourite listings.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favouriteListings.map((listing) => (
            <Listing
              key={listing.id}
              listing={listing}
              isFavourite
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favourites