import React from 'react'
import { useParams } from 'react-router'
import { listings } from '../data/listings'
import { Link } from 'react-router'

const AMENITY_ICONS = {
  'Wi-Fi': (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 shrink-0 text-[#1C5C37]"
    >
      <path d="M2 8.8a15 15 0 0 1 20 0" />
      <path d="M5 12a10 10 0 0 1 14 0" />
      <path d="M8.5 15.5a5 5 0 0 1 7 0" />
      <path d="M12 19h.01" />
    </svg>
  ),
  Kitchen: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 shrink-0 text-[#1C5C37]"
    >
      <path d="M4 11h16l-1 9H5l-1-9Z" />
      <path d="M2 11h20" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      <path d="M12 4V2" />
    </svg>
  ),
  'Free parking': (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 shrink-0 text-[#1C5C37]"
    >
      <path d="M5 18v-7l2-5h10l2 5v7" />
      <path d="M5 12h14M3 18h18" />
      <path d="M8 15h.01M16 15h.01" />
    </svg>
  ),
}

const Details = ({favouriteIds, onToggleFavourite  }) => {
  const { id } = useParams()
  const listing = listings.find((listing) => listing.id === id)

  if (!listing) { 
    return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#1C5C37]">Stay not found</h1>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 text-[#1C5C37] hover:text-[#D8C9B2]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="M19 12H5m7 7-7-7 7-7" />
          </svg>
          <span>Back to browse</span>
        </Link>
      </div>
    )
  }

  const isFavourite = favouriteIds.includes(listing.id)
  const gallery = listing.gallery ? listing.gallery.slice(0, 2) : []

//   const handleToggleFavourite = () => {
//     onToggleFavourite(listing.id)
//   }

  return (
    <div className="mx-auto mt-5 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#1C5C37] hover:text-[#D8C9B2]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="M19 12H5m7 7-7-7 7-7" />
          </svg>
          <span>Back to browse</span>
        </Link>


     <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl text-[#1C5C37] font-bold tracking-tight sm:text-5xl">
            {listing.title}
          </h1>
          <p className="mt-1 text-lg text-[#1C5C37] ">{listing.city}, {listing.state}</p>
        </div>

        <button
          type="button"
          aria-label={`Favourite ${listing.title}`}
          aria-pressed={isFavourite}
          onClick={() => onToggleFavourite(id)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D8C9B2] px-4 py-2 font-semibold hover:bg-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-6 text-[#1C5C37]"
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>
          <span className="text-[#1C5C37]">
            {isFavourite ? 'Saved to favourites' : 'Save to favourites'}
          </span>
        </button>
      </div>

      <div className={`grid gap-3 ${gallery.length > 0 ? 'md:grid-cols-[2fr_1fr]' : ''}`}>
        <img
          src={listing.image}
          alt={listing.title}
          className="aspect-[2/1] w-full rounded-xl object-cover"
        />

        {gallery.length > 0 && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            {gallery.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${listing.title}, additional view ${index + 1}`}
                className="aspect-[2/1] w-full rounded-xl object-cover"
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 grid items-start gap-6 md:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold text-[#1C5C37]">About this stay</h2>
          <p className="mt-2 text-[#1C5C37]">
            {listing.description ?? `A stay in ${listing.city}, ${listing.state}.`}
          </p>

          {listing.amenities?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Amenities">
              {listing.amenities.map((amenity) => {
                const icon = AMENITY_ICONS[amenity]

                return (
                  <li
                    key={amenity}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm text-[#1C5C37]"
                  >
                    {icon}
                    {amenity}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <p className="rounded-xl border border-[#D8C9B2] p-4">
          <strong className="text-2xl text-[#1C5C37]">${listing.pricePerNight}</strong> <span className='text-[#1C5C37]'>per night</span> 
        </p>
      </div>
    </div>
  )
}

export default Details