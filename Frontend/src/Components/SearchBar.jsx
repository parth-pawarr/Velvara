import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const SearchBar = () => {

    const {search, setSearch, showSearch, setShowSearch} = useContext(ShopContext)
    const location = useLocation()
    const [visible, setVisible] = useState(false)

    useEffect(()=> {
        //console.log(location.pathname);
        if(location.pathname.includes('collection')){
            setVisible(true)
        }
        else{
            setVisible(false)
        }
    }, [location])

  return showSearch && visible ? (
    <div className='bg-gray-50 border-t border-b border-gray-200 py-4'>
      <div className='max-w-2xl mx-auto px-4'>
        <div className='flex items-center justify-center gap-3'>
          {/* Search Input */}
          <div className='flex-1 relative'>
            <input 
              type="text" 
              placeholder='Search' 
              className='w-full pl-4 pr-12 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 transition-colors duration-200 placeholder-gray-500'
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            
            {/* Search Icon */}
            <div className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400'>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          {/* Close Button */}
          <button 
            onClick={() => setShowSearch(false)}
            className='flex items-center justify-center w-8 h-8 text-gray-500 hover:text-gray-700 transition-colors duration-200'
            aria-label="Close search"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  ) : null
}

export default SearchBar
