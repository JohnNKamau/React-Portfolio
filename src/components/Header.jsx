function Header() {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between">

        <div>

          <h1 className="text-5xl font-extrabold text-slate-900 tracking-wide">
            My Portfolio
          </h1>

          <p className="text-gray-600 mt-2 text-lg">
            Showcase your best creative projects
          </p>

        </div>

        <nav className="mt-6 md:mt-0">

          <ul className="flex gap-8 text-lg font-semibold text-slate-800">

            <li className="hover:text-cyan-500 transition duration-300 cursor-pointer">
              Home
            </li>

            <li className="hover:text-cyan-500 transition duration-300 cursor-pointer">
              Projects
            </li>

            <li className="hover:text-cyan-500 transition duration-300 cursor-pointer">
              Services
            </li>

            <li className="hover:text-cyan-500 transition duration-300 cursor-pointer">
              Contact
            </li>

          </ul>

        </nav>

      </div>

      <div className="h-1 bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500"></div>

    </header>
  );
}

export default Header;