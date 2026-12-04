import React from 'react'

const Filter = ({ location, maxPrice, onLocationChange, onMaxPriceChange }) => {
  return (
    <section aria-labelledby="Filter stays" className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="w-full rounded-xl border border-[#D8C9B2] px-4 py-3">
            <span className="block text-sm font-semibold text-[#1C5C37]">Location</span>
        <select className="mt-1 w-full " value={location} onChange={(event) => onLocationChange(event.target.value)}>
            <option value="">All locations</option>
            <option value="QLD">Queensland</option>
            <option value="NSW">New South Wales</option>
            <option value="VIC">Victoria</option>
            <option value="WA">Western Australia</option>
            <option value="TAS">Tasmania</option>
        </select>   
    </label>
    
    <label className="w-full rounded-xl border border-[#D8C9B2] px-4 py-3">
        <span className="block text-sm font-semibold text-[#1C5C37]">Max Price</span>
        <select className="mt-1 w-full " value={maxPrice} onChange={(event) => onMaxPriceChange(event.target.value)}>
            <option value="">Any price</option>
            <option value="175">$175</option>
            <option value="200">$200</option>
            <option value="225">$225</option>
            <option value="250">$250</option>
        </select>
    </label>
    </section>
  )
}

export default Filter