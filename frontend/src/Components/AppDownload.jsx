import React from 'react'
import { assets } from '../assets/assets'

const AppDownload = () => {
  return (
    <div className="w-full flex items-center justify-center py-16 px-4 bg-white"
    id="App-download">

      <div className="text-center max-w-lg">

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Download <span className="text-orange-500">Food Dash</span> App
        </h2>

        <p className="mt-4 text-gray-500 text-sm md:text-base">
          Order food faster, track deliveries in real-time, and enjoy exclusive offers.
        </p>

        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <img
            src={assets.play_store}
            alt="Play Store"
            className="w-36 cursor-pointer hover:opacity-80 transition"
          />

          <img
            src={assets.app_store}
            alt="App Store"
            className="w-36 cursor-pointer hover:opacity-80 transition"
          />
        </div>

      </div>

    </div>
  )
}

export default AppDownload