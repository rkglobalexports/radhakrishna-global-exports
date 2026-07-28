function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-green-700">
            RadhaKrishna
          </h1>

          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
            Global Exports
          </p>
        </div>

        <nav className="hidden md:flex gap-8 font-medium text-gray-700">

  <a href="#home" className="hover:text-green-700 transition">
    Home
  </a>

  <a href="#about" className="hover:text-green-700 transition">
    About
  </a>

  <a href="#products" className="hover:text-green-700 transition">
    Products
  </a>

  <a href="#quote" className="hover:text-green-700 transition">
    Contact
  </a>

</nav>
        <a
  href="#quote"
  className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full transition rounded-full"
>
  Request Quote
</a>
      </div>
    </header>
  );
}

export default Navbar;