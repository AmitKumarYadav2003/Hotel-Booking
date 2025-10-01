import React, { useState } from 'react'
import { assets, facilityIcons, roomsDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import StarRating from '../components/StarRating'
import CheckBox from '../components/CheckBox'
import RadioButton from '../components/RadioButton'

const AllRooms = () => {
    const navigate = useNavigate();
    const [openFilters, setOpenFilters] = useState(false);

    const roomTypes = [
        "Single Bed",
        "Double Bed",
        "Luxury Room",
        "Family Suite",
    ];
    const priceRanges = [
        '0 to 500',
        '500 to 1000',
        '1000 to 2000',
        '2000 to 3000',
    ];
    
    const sortOptions = [
        "Price Low to High",
        "Price High to Low",
        "Newest First",
    ];

  return (
    <div className='flex flex-col-reverse lg:flex-row items-start justify-between pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32 gap-8'>
        <div className='w-full lg:w-auto lg:flex-1'>
            <div className='flex flex-col items-start text-left mb-8'>
                <h1 className='font-playfair text-4xl md:text-[40px] bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent'>Hotel Rooms</h1>
                <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-2xl'>Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.</p>
            </div>

        {roomsDummyData.map((room, index)=>(
            <div key={room._id} className='flex flex-col lg:flex-row items-start py-8 lg:py-12 gap-6 border-b border-gray-200 last:pb-30 last:border-0 hover:bg-gray-50/50 rounded-xl p-4 transition-all duration-300'>
                <div className='w-full lg:w-1/2'>
                  <img onClick={()=> {navigate(`/rooms/${room._id}`); scrollTo(0,0)}}
                  src={room.images[0]} alt="hotel-img" title='View Room Details' className='w-full h-64 lg:h-80 rounded-2xl shadow-lg object-cover cursor-pointer hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]'/>
                </div>
                <div className='w-full lg:w-1/2 flex flex-col gap-3'>
                    <p className='text-blue-600 font-medium text-sm'>{room.hotel.city}</p>
                    <p onClick={()=> {navigate(`/rooms/${room._id}`); scrollTo(0,0)}} 
                    className='text-gray-800 text-2xl lg:text-3xl font-playfair cursor-pointer hover:text-blue-600 transition-colors'>{room.hotel.name}</p>
                    <div className='flex items-center gap-2'>
                        <StarRating />
                        <p className='text-gray-600 text-sm'>200+ reviews</p>
                    </div>
                    <div className='flex items-center gap-2 text-gray-500 mt-2 text-sm'>
                        <img src={assets.locationIcon} alt="location-icon" className='w-4 h-4'/>
                        <span>{room.hotel.address}</span>
                    </div>
                    {/* {Room Amenities} */}
                    <div className='flex flex-wrap items-center mt-4 mb-6 gap-3'>
                        {room.amenities.slice(0, 4).map((item, index)=>(
                            <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-full bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors'>
                                <img src={facilityIcons[item]} alt={item} className='w-4 h-4'/>
                                <p className='text-xs text-blue-700 font-medium'>{item}</p>
                            </div>
                        ))}
                    </div>
                    {/* Room Price per night */}
                    <div className='flex items-center justify-between mt-auto'>
                      <p className='text-xl font-bold text-gray-800'>${room.pricePerNight} <span className='text-sm font-normal text-gray-500'>/night</span></p>
                      <button className='px-6 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white shadow-md hover:from-blue-700 hover:to-cyan-500 active:scale-95 transition-all duration-300 cursor-pointer'>Book Now</button>
                    </div>
                </div>
            </div>
        ))}

        </div>
        {/*Filters */}
        <div className='bg-white w-full lg:w-80 border border-gray-200 rounded-2xl shadow-lg sticky top-32 max-lg:order-first'>
            <div className={`flex items-center justify-between px-6 py-4 border-b border-gray-200 ${openFilters && "border-b"}`}>
                <p className='text-lg font-semibold text-gray-800'>FILTERS</p>
                <div className='text-sm cursor-pointer'>
                    <span onClick={()=> setOpenFilters(!openFilters)} className='lg:hidden text-blue-600 hover:text-blue-700'>
                        {openFilters ? 'HIDE' : 'SHOW'}
                    </span>
                    <span className='hidden lg:block text-blue-600 hover:text-blue-700'>CLEAR</span>
                </div>
            </div>

            <div className={`${openFilters ? 'h-auto' : "h-0 lg:h-auto"} overflow-hidden transition-all duration-700`}>
            <div className='px-6 pt-6'>
                <p className='font-semibold text-gray-800 pb-3'>Popular filters</p>
                {roomTypes.map((room, index)=>(
                    <CheckBox key={index} label={room}/>
                ))}
            </div>
             <div className='px-6 pt-6'>
                <p className='font-semibold text-gray-800 pb-3'>Price Range</p>
                {priceRanges.map((range, index)=>(
                    <CheckBox key={index} label={`$ ${range}`}/>
                ))}
            </div> 
            <div className='px-6 pt-6 pb-8'>
                <p className='font-semibold text-gray-800 pb-3'>Sort By</p>
                {sortOptions.map((option, index)=>(
                    <RadioButton key={index} label={option}/>
                ))}
            </div> 
            </div>
        </div>
    </div>
  )
}

export default AllRooms
