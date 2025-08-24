import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
              <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} alt="" />
            <p className='w-full md:w-2/3 text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Inventore beatae, ab magni facere quaerat enim eius eveniet optio, fuga dolore sint, ea iure voluptate debitis repellat cumque velit sit odit.</p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>
                Company
            </p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li><Link to="/" className="hover:text-gray-800 transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-gray-800 transition-colors">About Us</Link></li>
                <li className="cursor-pointer hover:text-gray-800 transition-colors">Delivery</li>
                <li className="cursor-pointer hover:text-gray-800 transition-colors">Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>
                Get In Touch 
            </p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li className="cursor-pointer hover:text-gray-800 transition-colors">📞 1234567890</li>
                <li className="cursor-pointer hover:text-gray-800 transition-colors">✉️ 123@gmail.com</li>
            </ul>
        </div>
      </div>
    </div>
  )
}

export default Footer
