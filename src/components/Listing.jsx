import {Link} from 'react-router'


const Listing = ({ listing, isFavourite, onToggleFavourite }) => {
  const { id, title, city, state, pricePerNight, image } = listing

  return (
    <article className="relative overflow-hidden rounded-2xl border border-[#D8C9B2] bg-white">
      <Link to={`/details/${id}`} className="block">
        <img
          src={image}
          alt={title}
          className="aspect-[2/1] w-full object-cover"
        />
        <div className="px-4 py-3">
          <h2 className="text-xl font-bold text-[#1C5C37]">{title}</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="text-[#1C5C37]">
              {city}, {state}
            </p>
            <p className="font-bold text-[#1C5C37]">
              ${pricePerNight} per night
            </p>
          </div>
        </div>
      </Link>

      <button
        type="button"
        aria-label={`Favourite ${title}`}
        aria-pressed={isFavourite}
        onClick={() => onToggleFavourite(id)}
        className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[#1C5C37] shadow-sm"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill={isFavourite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
        </svg>
      </button>
    </article>
  )
}

export default Listing
