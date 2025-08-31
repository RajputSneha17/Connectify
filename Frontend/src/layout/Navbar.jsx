

const Navbar = () => {
  return (
    <>
      <h3 className="flex items-center gap-2 lg:ml-9">
        <span
          className="hidden sm:block border-2 border-[tomato] rounded-full bg-gradient-to-r from-[#ffcc70] to-[#ff8c42] flex items-center justify-center 
                  h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-12 lg:w-12"
        >
          <img
            src="logo.png"
            alt="Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-10 lg:w-10"
          />
        </span>
        <span
          className="hidden sm:block text-base md:text-xl lg:text-2xl font-bold 
             bg-gradient-to-r from-[tomato] via-yellow-400 to-pink-500 
             bg-clip-text text-transparent"
        >
          Connectify
        </span>
      </h3>
    </>
  );
};

export default Navbar;
