import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, facilityIcons, roomCommonData, roomsDummyData } from '../assets/assets'
import StarRating from '../components/StarRating'

const RoomDetails = () => {
    const {id} = useParams()
    const [room, setRoom] = useState(null)
    const [mainImage, setMainImage] = useState(null)

    useEffect(() => {
    const room =  roomsDummyData.find(room => room._id === id)
    room && setRoom(room)
    room && setMainImage(room.images[0])
    }, [])
    
  return room && (
    <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>
     {/* Room Details */}
     <div className='flex flex-col md:flex-row items-start md:items-center gap-4 mb-6'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl font-playfair bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent'>
          {room.hotel.name} <span className='font-inter text-sm md:text-base'>({room.roomType})</span>
        </h1>
        <p className='text-xs font-inter py-2 px-4 text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg'>20% OFF</p>
     </div>

     {/* Room Rating */}
     <div className='flex items-center gap-2 mb-4'>
      <StarRating/>
      <p className='text-gray-600 font-medium'>200+ reviews</p>
     </div>

     {/* Room Address */}
     <div className='flex items-center gap-2 text-gray-500 mb-8'>
      <img src={assets.locationIcon} alt="location-icon" className='w-5 h-5'/>
      <span className='text-lg'>{room.hotel.address}</span>
     </div>

     {/* Room Images */}
    <div className='flex flex-col lg:flex-row mt-8 gap-6 mb-12'>
      <div className='lg:w-2/3 w-full'>
        <img src={mainImage} alt="Room Image"
        className='w-full h-80 lg:h-96 rounded-2xl shadow-2xl object-cover hover:shadow-3xl transition-all duration-500' />
      </div>
      <div className='grid grid-cols-2 gap-4 lg:w-1/3 w-full'>
        {room.images.length > 1 && room.images.map((image, index)=>(
          <img onClick={()=> setMainImage(image)}
          key={index} src={image} alt="Room Image"
          className={`w-full h-32 lg:h-40 rounded-xl shadow-lg object-cover cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 ${mainImage === image ? 'ring-4 ring-blue-500 ring-opacity-50' : 'hover:ring-2 hover:ring-blue-300'}`} />
        ))}
      </div>
    </div>

    {/* Room Highlights */}
    <div className='flex flex-col lg:flex-row lg:justify-between gap-8 mb-12'>
        <div className='flex flex-col lg:w-2/3'> 
          <h2 className='text-3xl md:text-4xl font-playfair mb-6 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent'> Experience Luxury Like Never Before</h2>
          <div className='flex flex-wrap items-center gap-4'>
            {room.amenities.map((item, index)=>(
              <div key={index} className='flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 hover:from-blue-100 hover:to-cyan-100 transition-all duration-300 shadow-sm'>
                  <img src={facilityIcons[item]} alt={item} className='w-5 h-5'/>
                  <p className='text-sm font-medium text-blue-700'>{item}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Room Price */}
        <div className='lg:w-1/3 flex flex-col items-center lg:items-end justify-center'>
          <p className='text-3xl md:text-4xl font-bold text-gray-800 mb-2'>${room.pricePerNight}</p>
          <p className='text-lg text-gray-500'>per night</p>
        </div>
    </div>

    {/* CheckIn CheckOut Form */}
    <form className='flex flex-col lg:flex-row items-start lg:items-center justify-between bg-white shadow-2xl p-8 rounded-2xl mx-auto mb-16 max-w-6xl border border-gray-100'>
      <div className='flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-10 text-gray-700 w-full lg:w-auto'>
            <div className='flex flex-col w-full lg:w-auto'>
              <label htmlFor="checkInDate" className='font-semibold text-gray-800 mb-2'>Check-In</label>
              <input type="date" id='checkInDate' placeholder='Check-In' className='w-full lg:w-48 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all' required/>
            </div>
            <div className='w-px h-16 bg-gray-300/70 max-lg:hidden'></div>
             <div className='flex flex-col w-full lg:w-auto'>
              <label htmlFor="checkOutDate" className='font-semibold text-gray-800 mb-2'>Check-Out</label>
              <input type="date" id='checkOutDate' placeholder='Check-Out' className='w-full lg:w-48 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all' required/>
            </div> 
            <div className='w-px h-16 bg-gray-300/70 max-lg:hidden'></div>
             <div className='flex flex-col w-full lg:w-auto'>
              <label htmlFor="guests" className='font-semibold text-gray-800 mb-2'>Guests</label>
              <input type="number" id='guests' placeholder='0' className='w-full lg:w-32 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all' required/>
            </div>
      </div>

  <button
  type='submit'
  className='relative overflow-hidden group w-full lg:w-auto rounded-xl px-10 py-4 font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300 mt-6 lg:mt-0'
>
  <span className='relative z-10 group-hover:text-white transition-colors duration-300'>
    Check Availability
  </span>
  <span
    className='absolute top-0 left-0 h-full w-0 group-hover:w-full bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 transition-all duration-500 ease-in-out z-0'
  ></span>
</button>

    </form>

    {/* Common Specifications */}
      <div className='mt-16 space-y-6 mb-16'>
            {roomCommonData.map((spec, index)=>(
              <div key={index} className='flex items-start gap-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors'>
                <img src={spec.icon} alt={`${spec.title}-icon`} className='w-8 h-8 mt-1'/>
                <div>
                  <p className='text-lg font-semibold text-gray-800 mb-1'>{spec.title}</p>
                  <p className='text-gray-600'>{spec.description}</p>
                </div>
              </div>
            ))}
      </div> 

      <div className='max-w-4xl border-y border-gray-200 my-16 py-12 text-gray-600 bg-gray-50 rounded-xl px-8'>
        <p className='text-lg leading-relaxed'>Guests will be allocated to ground floor according to availability. You get a comfortable Two bedroom apartment has a true city feeling. The price quoted is for two guest, at the guest slot please mark the number of guests to get the exact price for groups. </p>
      </div>  

          {/* Hosted by */}
      <div className='flex flex-col lg:flex-row items-start lg:items-center gap-8 bg-white p-8 rounded-2xl shadow-lg border border-gray-100'>
            <div className='flex gap-6 items-center'>
              <img src={room.hotel.owner.image} alt="Host" className='h-16 w-16 lg:h-20 lg:w-20 rounded-full shadow-lg' />
              <div>
                <p className='text-xl lg:text-2xl font-semibold text-gray-800'>Hosted by {room.hotel.name}</p>
                <div className='flex items-center mt-2'>
                  <StarRating/>
                  <p className='ml-2 text-gray-600'>200+ reviews</p>
                </div>
              </div>
            </div>
            <button className='relative overflow-hidden group w-full lg:w-auto rounded-xl px-10 py-4 font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300'
>
              <span className='relative z-10 group-hover:text-white transition-colors duration-300'>
    Contact Now
  </span>
  <span
    className='absolute top-0 left-0 h-full w-0 group-hover:w-full bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 transition-all duration-500 ease-in-out z-0'
  ></span>
            </button>
      </div>   
    </div>
  )
}

export default RoomDetails
