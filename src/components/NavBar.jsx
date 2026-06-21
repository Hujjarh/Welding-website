

const NavBar = () => {
  return (
    <nav className="bg-black text-white px-8 py-5 flex justify-between items-center">
        <h1 className='text-2xl font-bold text-yellow-500'>HM Welding</h1>

        <ul className="flex gap-8">
            <li>
              <a href="#home" className=" hover:text-yellow-500">Home</a>
            </li>
            <li>
              <a href="#about" className=" hover:text-yellow-500">About</a>
            </li>
            <li>
              <a href="#services" className=" hover:text-yellow-500">Services</a>
            </li>
            <li>
              <a href="#portfolio" className=" hover:text-yellow-500">Portfolio</a>
            </li>
            <li>
              <a href="#contact" className=" hover:text-yellow-500">Contact</a>
            </li>
            
        </ul>
    </nav>
  )
}

export default NavBar
