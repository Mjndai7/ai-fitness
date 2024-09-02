import React from 'react'

export const TrainerFolder = ({ name, title, likes, views }) => {
  return (
    <div className="p-2">
      <div
        className="h-[100px] bg-blue-300 mb-4 rounded-xl"
        style={{
          backgroundImage: "url('/icons/waterovelay.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          filter: 'grayscale(100%)',
        }}
      >
        <div className="flex h-full rounded-xl">
          <img
            src="/icons/Fitnessimage.png"
            className="ml-auto h-full filter grayscale rounded-xl"
          />
        </div>
      </div>
      <div className="mb-4">
        <h1 className="text-[18px] font-bold">{name}</h1>
        <p>{title}</p>
      </div>
      <div className="w-full flex flex-col md:flex-row justify-between items-center">
        <div className="flex gap-2 lg:gap-4">
          <div className="flex items-center">
            <img src="/icons/likes.svg" width={45} height={45} />
            <h3 className="text-[14px] pt-1 ml-2">{likes}</h3>
          </div>
          <div className="flex items-center">
            <img src="/icons/likes.svg" width={45} height={45} />
            <h3 className="text-[14px] pt-1 ml-2">{views}</h3>
          </div>
        </div>
        <a href="#" className="mt-4 md:mt-0">
          <span className="text-[#8676FE] font-bold">View Profile</span>
        </a>
      </div>
    </div>
  )
}
