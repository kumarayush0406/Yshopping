import React, { useState } from 'react'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('Home');
    const [hoveredLink, setHoveredLink] = useState (null);

    const NavLinks = ['Home','Shop','Collection','Sale', 'Deals'];
  return (
    <nav className='relative z-50' data-aos='fade-down'>
        <div className='container mx-auto px-4 md:px-8 lg:px-16 py-6'>
            <div className='flex items-center justify-between'>
                <div className='text-black text-2xl font-bold tracking-tight'>
                    Fashion
                    <span className='text-xs align-top ml-0.5'>@</span>
                </div>
                <div className='hidden md:flex items-center justify-center flex-1'>
                    <div className='flex gap-8 lg:gap-12 text-white'>
                        {NavLinks.map((link)=>(
                            <a href='#' key={link}
                            onClick={()=> setActiveLink(link)}
                            onMouseEnter={()=> setHoveredLink(link)}
                            onMouseLeave={()=> setHoveredLink(null)}
                            className={`relative font-medium transition-opacity hover:opacity-70
                        ${
                            activeLink === link
                            ?'opacity-100'
                            :'opacity-80'
                            }`}>
                                {link}
                                {(hoveredLink === link || activeLink )&&(
                                    <span className='absolute bottom-2 left-0 right-0 h-0.5 bg-white rounded-full animate-fade-in'></span>
                                )}
                            </a>
                        ))}
                    </div>
                </div>
                <div className='flex items-center gap-4 text-white'>
<button className='hover:opacity-70 transition-opacity relative'></button>
<button className='hover:opacity-70 transition-opacity relative'></button>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar 