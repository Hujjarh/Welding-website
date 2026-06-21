
const Hero = () => {
  return (
    <div>
      <section id="home" className="min-h-[90vh] flex items-center justify-center px-6">
        <div className="text-center text-white max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">Professional Welding and Fabrication Services</h1>

            <p className="text-lg text-gray-300 mb-8" >We Specialize in custom gates, railings, stainless steel works, structural fabrication and high quality welding solutions.</p>

            <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
              <a href="#contact">Request a Quote</a>
              </button>
        </div>
      </section>
    </div>
  )
}

export default Hero
