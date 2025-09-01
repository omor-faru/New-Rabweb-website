import { Rabbit } from "lucide-react"
import { useState } from "react"
import { FiSearch } from "react-icons/fi"
import { IoIosArrowDown, IoMdMenu } from "react-icons/io"

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index)
  }

  const navLinks = [
    {
      text: 'Browse Listing',
      icon: <IoIosArrowDown />,
      dropdown: [
        { text: 'Featured Listing', href: '#' },
        { text: 'Recent Sales', href: '#' },
        { text: 'Popular Sites', href: '#' },
        { text: 'Premium Listing', href: '#' },
      ]
    },
    {
      text: 'Sell Your Site',
      icon: <IoIosArrowDown />,
      dropdown: [
        { text: 'Listing Process', href: '#' },
        { text: 'Valuation Tools', href: '#' },
        { text: 'Succes Stories', href: '#' },
      ]
    },
    { text: 'Categories', href: '#' },
    { text: 'Pricing', href: '#' },
  ]

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
    setOpenDropdown(null)
  }

  return (
    <div>
      <nav className="flex items-center justify-between px-6 py-4 md:px-16 text-white relative z-50">
        <div className="flex items-center text-2xl font-bold gap-2">
          <Rabbit className="w-12 h-12 text-white mb-4" data-aos='fade-up' />
          <span className="hidden sm:inline">Rabweb</span>
        </div>

        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link, index) => (
            <li key={index} className="relative group">
              <div
                className="flex items-center gap-2 cursor-pointer hover:text-gray-300"
                onClick={() => link.dropdown && toggleDropdown(index)}
              >
                {link.text}
                {link.icon && (
                  <span className={`transition-transform ${openDropdown === index ? 'rotate-180' : ''}`}>
                    {link.icon}
                  </span>
                )}
              </div>
              {link.dropdown && openDropdown === index && (
                <ul className="absolute left-0 mt-2 bg-black text-white rounded-lg shadow-lg py-2 w-40">
                  {link.dropdown.map((item, i) => (
                    <li key={i}>
                      <a
                        href={item.href}
                        className="block px-4 py-2 hover:bg-gray-700"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
                <input 
                type="text"
                placeholder="Search" 
                className="bg-gray-800 border-2 border-blue-100 text-sm text-white pl-8 pr-3 py-1 rounded-md placeholder:text-gray-400 focus:outline-none" />
                <FiSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"/>
            </div>
            <button className="text-sm px-3 py-1 border rounded hover:bg-white hover:text-black transition">
              Sign in
            </button>

            <button className="md:hidden text-2xl" onClick={toggleMobileMenu}>
                {isMobileMenuOpen ? <Fix/> : <IoMdMenu/>}

            </button>

        </div>
      </nav>
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900 text-white px-6 py-4">
            <div className="relative mb-4">
                <input 
                type="text"
                placeholder="Search..." 
                className="w-full bg-gray-800 border-2 border-blue-100 text-sm text-white pl-8 pr-3 py-2 rounded-md placeholder:text-gray-400 focus:outline-none"/>
                <FiSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm  "/>
            </div>
            <ul className="space-y-3">
                {navLinks.map((link, index) => (
                    <li key={index}>
                        <div className="flex items-center justify-between py-2 border-b border-gray-700 cursor-pointer hover:text-gray-300"
                        onClick={() => link.dropdown && toggleDropdown(index)}>
                            <span>
                                {link.text}
                            </span>
                            {link.icon && (
                                <span className={`transition-transform ${openDropdown === index ? 'rotate-180' : ''}`}>
                                    {link.icon}
                            </span>
                            )}
                        </div>
                        {link.dropdown && openDropdown === index && (
                            <div className="ml-4 mt-2 space-y-2">


                    {link.dropdown.map((item, i) => (
                    
                      <a 
                      key={i}
                        href={item.href}
                        className="block py-1 text-sm hover:bg-gray-300"
                      >
                        {item.text}
                      </a>
                   
                  ))}

                    </div>
                        )}

                    </li>
                ))}
            </ul>

        </div>
      )}
    </div>
  )
}

export default Navbar
