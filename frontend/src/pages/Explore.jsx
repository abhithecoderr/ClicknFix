function Explore() {
  return (
    <>
      <div className="flex flex-col justify-center items-center mt-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <h1 className="text-xl sm:text-xl font-bold text-center text-white mb-20 leading-tight">
          Explore the condition of any town, city or state in India
        </h1>

        <div className="w-full max-w-md relative">
          <input
            type="text"
            placeholder="Enter any town, city or state"
            className="w-full px-5 py-4 text-base border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 ease-in-out"
            aria-label="Search for a location in India"
          />
          <button
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-md transition-colors duration-200"
            aria-label="Search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

export default Explore;
