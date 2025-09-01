import { useState } from 'react'
import project01 from '../assets/project01.jpeg'
import project02 from '../assets/project02.png.png'
import project03 from '../assets/project03.jpeg'
import project04 from '../assets/project04.jpeg'
import project05 from '../assets/project05.webp'
import project06 from '../assets/project06.png'
import project07 from '../assets/project07.jpeg'
import project08 from '../assets/project08.jpeg'
import project09 from '../assets/project09.png'
import rob1 from '../assets/rob1.png'
import rob2 from '../assets/rob2.png'

const listing = [
    {id:1,title: "Clinic.com", category: "Clinic", price: "$5", img: project01},
    {id:2,title: "Dental.com", category: "Clinic", price: "$6", img: project02},
    {id:3,title: "Shop.com", category: "E-commerce", price: "$10", img: project03},
    {id:4,title: "Portfolio.com", category: "Portfolio", price: "$4", img: project04},
    {id:5,title: "Portfolio.com", category: "Portfolio", price: "$5", img: project05},
    {id:6,title: "Portfolio.com", category: "Portfolio", price: "$6", img: project06},
    {id:7,title: "Dashbord.com", category: "E-commerce", price: "$11", img: project07},
    {id:8,title: "Dashbord.com", category: "Portfolio", price: "$3", img: project08},
    {id:9,title: "Portfolio.com", category: "Portfolio", price: "$2", img: project09},
]
const BrowseListing = () => {
    const [selectedCategory, setSelectedCategory] = useState("All")
    const [sortOption, setSortOption] = useState("")

    const filteredListing = listing
    .filter((item) => selectedCategory === 'All' || item.category === selectedCategory)
    .sort((a,b) => {
        const priceA = parseFloat(a.price.replace('$', ""))
        const priceB = parseFloat(b.price.replace('$', ""))
        if (sortOption === "low-to-high"){
            return priceA - priceB
        } else if (sortOption === "high-to-low") {
                return priceB - priceA
            } else {
                return 0
            }
    })
  return (
    <section className="px-4 md:px-12 py-14 mt-20 overflow-hidden font-[Montserrat]">
        <div className="relative text-center mb-10" data-aos='fade-up'>
            <h1 className="text-5xl font-bold text-white mb-2">
                Browse Listing
            </h1>
            <img 
            src={rob1} 
            alt="Left Emoji" 
            className='absolute -left-4 md:left-24 top-6 md:top-1/2 -translate-y-1/2 w-24 h-24 -rotate-12' />


            <img 
            src={rob2} 
            alt="Right Emoji" 
            className='absolute -right-4 md:right-24 top-6 md:top-1/2 -translate-y-1/2 w-24 h-24 -rotate-12' />

            <p className="text-gray-400 text-sm mt-4">
                Find website, blogs, and online businesses ready to buy.

            </p>

        </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8" data-aos='fade-up'
      data-aos-delay='100'>
        <div className="flex gap-1 md:gap-4">
            {["All", "Clinic", "Portfolio", "E-commerce"].map((category) =>(
                <button key={category}
                onClick={() => setSelectedCategory(category)} className={`px-4 py-2 rounded-full text-sm border ${
                    selectedCategory === category ? "bg-purple-600 text-white": "text-gray-100 border-gray-300 hover:bg-purple-600"
                }`}>
                    {category}

                </button>

            ))}

        </div>
        <select 
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)} 
        className='border border-purple-300 bg-purple-700 rounded-md px-2 py-2 text-sm text-white' data-aos='fade-left' data-aos-delay='200'>
            <option value="">Sort by</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High To Low</option>

        </select>

      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {filteredListing.map((site, index) => (
            <div key={site.id}
            className='rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-all duration-300'
            data-aos='zoom-in' data-aos-delay={index * 100}>
                <img src={site.img} alt={site.title} className='w-full h-40 object-cover' />
                <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-800">{site.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{site.category}</p>
                    <div className="flex justify-between text-sm font-medium text-gray-700">
                        <span>{site.price}</span>
                    </div>
                    <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-md text-sm">
                        View Details

                    </button>
                </div>

            </div>
        ))}

      </div>
    </section>
  )
}

export default BrowseListing







// import { useState } from 'react'
// import project01 from '../assets/project01.png'
// import project02 from '../assets/project02.png'
// import project03 from '../assets/project03.png'
// import project04 from '../assets/project04.png'
// import project05 from '../assets/project05.png'
// import project06 from '../assets/project06.png'
// import project07 from '../assets/project07.png'
// import project08 from '../assets/project08.png'
// import project09 from '../assets/project09.png'
// import { useState } from 'react'
// import project01 from '../assets/project01.jpeg'
// import project02 from '../assets/project02.png.png'
// import project03 from '../assets/project03.jpeg'
// import project04 from '../assets/project04.jpeg'
// import project05 from '../assets/project05.webp'
// import project06 from '../assets/project06.png'
// import project07 from '../assets/project07.jpeg'
// import project08 from '../assets/project08.jpeg'
// import project09 from '../assets/project09.png'
// import rob1 from '../assets/rob1.png'
// import rob2 from '../assets/rob2.png'

// const listing = [
//   { id: 1, title: "Clinic.com", category: "Clinic", price: "$7", img: project01 },
//   { id: 2, title: "Dental.com", category: "Clinic", price: "$7", img: project02 },
//   { id: 3, title: "Shop.com", category: "E-commerce", price: "$7", img: project03 },
//   { id: 4, title: "Portfolio.com", category: "Portfolio", price: "$7", img: project04 },
//   { id: 5, title: "Portfolio.com", category: "Portfolio", price: "$7", img: project05 },
//   { id: 6, title: "Portfolio.com", category: "Portfolio", price: "$7", img: project06 },
//   { id: 7, title: "Dashboard.com", category: "E-commerce", price: "$7", img: project07 },
//   { id: 8, title: "Portfolio.com", category: "Portfolio", price: "$7", img: project08 },
//   { id: 9, title: "Portfolio.com", category: "Portfolio", price: "$7", img: project09 },
// ]

// const BrowseListing = () => {
//   const [selectedCategory, setSelectedCategory] = useState("All")
//   const [sortOption, setSortOption] = useState("")

//   const filteredListing = listing
//     .filter((item) => selectedCategory === "All" || item.category === selectedCategory)
//     .sort((a, b) => {
//       const priceA = parseFloat(a.price.replace("$", ""))
//       const priceB = parseFloat(b.price.replace("$", ""))
//       if (sortOption === "low-to-high") {
//         return priceA - priceB
//       } else if (sortOption === "high-to-low") {
//         return priceB - priceA
//       } else {
//         return 0
//       }
//     })

//   return (
//     <section className="px-4 md:px-12 py-14 mt-20 overflow-hidden font-[Montserrat]">
//       <div className="relative text-center mb-10" data-aos="fade-up">
//         <h1 className="text-5xl font-bold text-white mb-2">Browse Listing</h1>
        
//         {/* উদাহরণ: যদি rob1 থাকে */}
//         {/* <img src={rob1} alt="Left Emoji" className="absolute ..." /> */}

//         <p className="text-gray-400 text-sm mt-4">
//           Find websites, blogs, and online businesses ready to buy.
//         </p>
//       </div>

//       <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8" data-aos="fade-up" data-aos-delay="100">
//         <div className="flex gap-1 md:gap-4">
//           {["All", "Clinic", "Portfolio", "E-commerce"].map((category) => (
//             <button
//               key={category}
//               onClick={() => setSelectedCategory(category)}
//               className={`px-4 py-2 rounded-full text-sm border ${
//                 selectedCategory === category
//                   ? "bg-purple-600 text-white"
//                   : "text-gray-100 border-gray-300 hover:bg-purple-600"
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         <select
//           value={sortOption}
//           onChange={(e) => setSortOption(e.target.value)}
//           className="border border-purple-300 bg-purple-700 rounded-md px-2 py-2 text-sm text-white"
//           data-aos="fade-left"
//           data-aos-delay="200"
//         >
//           <option value="">Sort by</option>
//           <option value="low-to-high">Price: Low to High</option>
//           <option value="high-to-low">Price: High To Low</option>
//         </select>
//       </div>

//       <div className="grid md:grid-cols-3 gap-6">
//         {filteredListing.map((site, index) => (
//           <div
//             key={site.id}
//             className="rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-all duration-300"
//             data-aos="zoom-in"
//             data-aos-delay={index * 100}
//           >
//             <img src={site.img} alt={site.title} className="w-full h-40 object-cover" />
//             <div className="p-4">
//               <h3 className="text-xl font-semibold text-gray-800">{site.title}</h3>
//               <p className="text-sm text-gray-500 mb-2">{site.category}</p>
//               <div className="flex justify-between text-sm font-medium text-gray-700">
//                 <span>{site.price}</span>
//               </div>
//               <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-md text-sm">
//                 View Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default BrowseListing
       