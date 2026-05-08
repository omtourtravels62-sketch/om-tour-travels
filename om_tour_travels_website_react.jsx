import { motion } from "framer-motion";

export default function OMTourTravelsWebsite() {
  const services = [
    "Local Taxi Service",
    "Airport Pickup & Drop",
    "One Way Taxi",
    "Round Trip Taxi",
    "Outstation Cab Service",
    "Railway Station Pickup & Drop",
    "Corporate Cab Service",
    "Wedding & Event Taxi",
    "All India Tour Packages",
  ];

  const cars = [
    {
      name: "Swift Dzire",
      image:
        "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Innova Crysta",
      image:
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Scorpio Classic",
      image:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const destinations = [
    {
      name: "Taj Mahal",
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Jaipur",
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Varanasi",
      image:
        "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Goa",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const reviews = [
    {
      name: "Rahul Sharma",
      text: "Excellent taxi service with clean cars and professional drivers.",
    },
    {
      name: "Ankit Verma",
      text: "Best cab service in Gwalior. Affordable pricing and quick response.",
    },
    {
      name: "Priya Singh",
      text: "Comfortable journey and very polite driver. Highly recommended.",
    },
  ];

  const faqs = [
    {
      q: "Do you provide airport pickup and drop service?",
      a: "Yes, we provide 24x7 airport pickup and drop service.",
    },
    {
      q: "Do you provide outstation cab service?",
      a: "Yes, we provide outstation taxi service all over India.",
    },
    {
      q: "Which cars are available?",
      a: "Swift Dzire, Innova Crysta, Scorpio Classic and more vehicles are available.",
    },
  ];

  return (
    <div className="bg-gray-100 text-gray-800 font-sans overflow-x-hidden">
      {/* Navbar */}
      <div className="bg-yellow-400 text-black text-center py-3 font-bold text-sm md:text-base tracking-wide">
        24x7 CAB SERVICE AVAILABLE • CALL NOW: 7772949765
      </div>

      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md text-white shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl md:text-3xl font-extrabold text-yellow-400">
            OM TOUR & TRAVELS
          </h1>

          <div className="hidden md:flex gap-8 text-lg font-medium">
            <a href="#services" className="hover:text-yellow-400">Services</a>
            <a href="#fleet" className="hover:text-yellow-400">Fleet</a>
            <a href="#tour" className="hover:text-yellow-400">Tours</a>
            <a href="#reviews" className="hover:text-yellow-400">Reviews</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex items-center justify-center text-center px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1800&auto=format&fit=crop')",
        }}
      >
        <div className="max-w-5xl text-white mt-20">
          <p className="text-yellow-400 text-xl font-semibold mb-4">
            Trusted Cab Service in Gwalior
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Reliable Cab Booking for Local, Airport & Outstation Travel
          </h1>

          <p className="text-lg md:text-2xl leading-relaxed text-gray-200 mb-8">
            Safe Journey • Luxury Vehicles • Affordable Rates • 24x7 Support
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-10">
            <a
              href="tel:+917772949765"
              className="bg-yellow-400 text-black px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:scale-110 hover:shadow-yellow-300/50 transition-all duration-300 inline-block cursor-pointer"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/917772949765?text=Hello%20OM%20TOUR%20%26%20TRAVELS,%20I%20want%20to%20book%20a%20cab."
              
              className="bg-green-500 px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:scale-110 hover:shadow-green-300/50 transition-all duration-300 inline-block cursor-pointer"
            >
              WhatsApp Booking
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="text-4xl font-extrabold text-yellow-400">5000+</h3>
              <p className="text-lg mt-2">Happy Customers</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="text-4xl font-extrabold text-yellow-400">24x7</h3>
              <p className="text-lg mt-2">Customer Support</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="text-4xl font-extrabold text-yellow-400">100%</h3>
              <p className="text-lg mt-2">Safe Journey</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="text-4xl font-extrabold text-yellow-400">All India</h3>
              <p className="text-lg mt-2">Cab Service</p>
            </div>
          </div>
                  
                  
        </div>
      </motion.section>

      {/* Services */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center text-blue-900 mb-14">
          Our Services
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div className="bg-white rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop"
              alt="Airport Railway Transfers"
              className="h-72 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Airport/Railway Transfers</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Explore Gwalior’s top attractions, Customized sightseeing tours with knowledgeable drivers and well-maintained cabs.
              </p>

              <a
                href="tel:+917772949765"
                
                className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold hover:scale-105 transition"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="bg-white rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
              alt="Outstation Trips"
              className="h-72 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Outstation Trips</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Professional cab services tailored for business meetings, corporate events, VIP guests. Punctuality and presentation guaranteed.
              </p>

              <a
                href="tel:+917772949765"
                
                className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold hover:scale-105 transition"
              >
                Book Now
              </a>
            </div>
          </div>
          <div className="bg-white rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop"
              alt="Tourist Packages"
              className="h-72 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Tourist Packages</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Premium luxury cars for weddings, special events, and VIP travel. Travel in style and comfort with experienced, uniformed drivers.
              </p>

              <a
                href="tel:+917772949765"
                
                className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold hover:scale-105 transition"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="bg-white rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
              alt="Corporate Travel"
              className="h-72 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Corporate Travel</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                On-time pickups and drops to Gwalior Airport or railway station with professional drivers and prompt, stress-free service every time.
              </p>

              <a
                href="tel:+917772949765"
                
                className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold hover:scale-105 transition"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="bg-white rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://i.postimg.cc/139mn2wc/car-rental.jpg"
              alt="Luxury Car Rental"
              className="h-72 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Luxury Car Rental</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Premium luxury cars for weddings, special events, and VIP travel. Travel in style and comfort with experienced, uniformed drivers.
              </p>

              <a
                href="tel:+917772949765"
                className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold hover:scale-105 transition"
              >
                Book Now
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="fleet" className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center mb-14">
          <p className="text-yellow-500 text-xl font-bold mb-3">
            Explore the best one
          </p>

          <h2 className="text-5xl font-extrabold text-blue-900 mb-6">
            Our Premium Fleet
          </h2>

          <p className="text-gray-600 text-xl max-w-4xl mx-auto leading-relaxed">
            At OM TOUR & TRAVELS, we maintain a diverse fleet of well-maintained vehicles to suit every travel need and budget.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
        >
          <div className="bg-gray-50 rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://i.postimg.cc/Kj44CVcC/20241227062847-maruti-ertiga-showroom.jpg"
              alt="Maruti Suzuki Ertiga"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />

            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Maruti Suzuki Ertiga
              </h3>

              <p className="text-lg text-gray-700 mb-2">
                <strong>PerDay Charge:</strong> ₹2750/Day
              </p>

              <p className="text-lg text-gray-700 mb-5">
                <strong>Passengers:</strong> 6+1
              </p>

              <a
                href="tel:+917772949765"
                className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="bg-gray-50 rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://i.postimg.cc/mZVQJfVb/rear-right-side-48.jpg"
              alt="Toyota Innova"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />

            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Hyundai Aura
              </h3>

              <p className="text-lg text-gray-700 mb-2">
                <strong>PerDay Charge:</strong> ₹2300/Day
              </p>

              <p className="text-lg text-gray-700 mb-5">
                <strong>Passengers:</strong> 4+1
              </p>

              <a
                href="tel:+917772949765"
                className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="bg-gray-50 rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://i.postimg.cc/qRDvcLX0/2022-Toyota-Kijang-Innova-2-4-G-GUN142R-(20220302).jpg"
              alt="Toyota Innova Crysta"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />

            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Toyota Innova Crysta
              </h3>

              <p className="text-lg text-gray-700 mb-2">
                <strong>PerDay Charge:</strong> ₹3550/Day
              </p>

              <p className="text-lg text-gray-700 mb-5">
                <strong>Passengers:</strong> 7+1
              </p>

              <a
                href="tel:+917772949765"
                className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="bg-gray-50 rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="https://i.postimg.cc/kX6BckpH/side-view-(left)-90.jpg"
              alt="Innova Hycross"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />

            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Innova Hycross
              </h3>

              <p className="text-lg text-gray-700 mb-2">
                <strong>PerDay Charge:</strong> ₹4050/Day
              </p>

              <p className="text-lg text-gray-700 mb-5">
                <strong>Passengers:</strong> 6+1
              </p>

              <a
                href="tel:+917772949765"
                className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full text-lg font-bold"
              >
                Book Now
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Destinations */}
      <section id="tour" className="py-20 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <h2 className="text-5xl font-extrabold text-center text-blue-900 mb-14">
          Popular Tourist Destinations
        </h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto"
        >
          {destinations.map((place, index) => (
            <div
              key={index}
              className="rounded-[30px] overflow-hidden shadow-2xl bg-white hover:-translate-y-2 transition"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-72 w-full object-cover hover:scale-110 transition-transform duration-700"
              />

              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-blue-900">
                  {place.name}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Booking Form */}
      <section className="py-20 px-6 bg-blue-900 text-white">
        <div className="max-w-5xl mx-auto bg-white text-black rounded-[35px] shadow-2xl p-10">
          <h2 className="text-5xl font-extrabold text-center text-blue-900 mb-10">
            Book Your Taxi Online
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input className="border p-4 rounded-2xl text-lg" placeholder="Your Name" />
            <input className="border p-4 rounded-2xl text-lg" placeholder="Phone Number" />
            <input className="border p-4 rounded-2xl text-lg" placeholder="Pickup Location" />
            <input className="border p-4 rounded-2xl text-lg" placeholder="Drop Location" />
          </div>

          <textarea
            className="border p-4 rounded-2xl text-lg w-full mt-6 h-40"
            placeholder="Trip Details"
          />

          <div className="text-center mt-8">
            <button className="bg-yellow-400 text-black px-10 py-4 rounded-full text-xl font-bold shadow-xl hover:scale-105 transition">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 px-6 bg-gray-100">
        <h2 className="text-5xl font-extrabold text-center text-blue-900 mb-14">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-[30px] shadow-2xl">
              <div className="text-4xl mb-4">⭐️⭐️⭐️⭐️⭐️</div>

              <p className="text-lg text-gray-700 leading-relaxed mb-5">
                {review.text}
              </p>

              <h4 className="text-2xl font-bold text-blue-900">
                {review.name}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-20 px-6 bg-white">
        <h2 className="text-5xl font-extrabold text-center text-blue-900 mb-14">
          Popular Tour Packages
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="rounded-[30px] overflow-hidden shadow-2xl bg-gray-50">
            <img
              src="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?q=80&w=1200&auto=format&fit=crop"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-3">Gwalior Tour</h3>
              <p className="text-gray-600 text-lg">Explore forts, temples and famous attractions in Gwalior.</p>
            </div>
          </div>

          <div className="rounded-[30px] overflow-hidden shadow-2xl bg-gray-50">
            <img
              src="https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-3">Rajasthan Tour</h3>
              <p className="text-gray-600 text-lg">Luxury cab packages for Jaipur, Udaipur and Jodhpur.</p>
            </div>
          </div>

          <div className="rounded-[30px] overflow-hidden shadow-2xl bg-gray-50">
            <img
              src="https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop"
              className="h-64 w-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-3">Agra Tour</h3>
              <p className="text-gray-600 text-lg">Comfortable taxi service for Taj Mahal and Agra sightseeing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <h2 className="text-5xl font-extrabold text-center text-blue-900 mb-14">
          Frequently Asked Questions
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{faq.q}</h3>
              <p className="text-lg text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <footer className="bg-black text-white pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h2 className="text-4xl font-extrabold text-yellow-400 mb-6">
              OM TOUR & TRAVELS
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              We serve solo travelers, families, business clients, and tourists with equal dedication.
            </p>

            <div className="space-y-4">
              <div className="bg-white text-black px-5 py-3 rounded-2xl font-bold inline-block">
                Download on the App Store
              </div>

              <div className="bg-white text-black px-5 py-3 rounded-2xl font-bold inline-block">
                Get it on Google Play
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-yellow-400 mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-lg text-gray-300">
              <li><a href="#about" className="hover:text-yellow-400 transition">About Us</a></li>
              <li><a href="#gallery" className="hover:text-yellow-400 transition">Gallery</a></li>
              <li><a href="#tour" className="hover:text-yellow-400 transition">Destination</a></li>
              <li><a href="#fleet" className="hover:text-yellow-400 transition">Cabs</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Services</a></li>
              <li><a href="#contact" className="hover:text-yellow-400 transition">Contact us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-yellow-400 mb-6">
              Services
            </h3>

            <ul className="space-y-4 text-lg text-gray-300">
              <li><a href="#services" className="hover:text-yellow-400 transition">Local City Rides</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Outstation Trips</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Airport/Railway Transfers</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Tourist Packages</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Corporate Travel</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition">Luxury Car Rental</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-yellow-400 mb-6">
              Contact Info
            </h3>

            <div className="space-y-5 text-lg text-gray-300 leading-relaxed">
              <p>Vishnu Colony, Sikander Kampoo, Gwalior, Madhya Pradesh - 474001</p>

              

              <a
                href="tel:+917772949765"
                className="inline-block text-yellow-400 font-bold text-2xl"
              >
                7772949765
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-14 pt-6 text-center text-gray-400 text-lg">
          © 2026 OM TOUR & TRAVELS | Premium Taxi Service in Gwalior
        </div>
      </footer>
    </div>
  );
}
