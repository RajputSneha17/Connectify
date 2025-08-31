import { SignIn } from "@clerk/clerk-react";

const Login = () => {
  return (
    <div
      style={{ backgroundImage: "url('bgimg.jpg')" }}
      className="min-h-screen w-screen bg-center bg-cover flex flex-col"
    >
      {/* Header */}
      <h3 className="flex items-center gap-2 p-4 lg:ml-9">
        <span
          className="border-2 border-[tomato] rounded-full bg-gradient-to-r from-[#ffcc70] to-[#ff8c42] flex items-center justify-center 
                  h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-12 lg:w-12"
        >
          <img
            src="logo.png"
            alt="Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-10 lg:w-10"
          />
        </span>
        <span
          className="text-base md:text-xl lg:text-2xl font-bold 
             bg-gradient-to-r from-[tomato] via-yellow-400 to-pink-500 
             bg-clip-text text-transparent"
        >
          Connectify
        </span>
      </h3>

      {/* Centered Content */}
      <div className="flex flex-1 justify-center items-center gap-20 flex-wrap p-6">
        <div className="text-center md:text-left max-w-md">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            More than just friends, truly connect
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80">
            Connect with global community on Connectify
          </p>
        </div>

        <div className="bg-white/80 p-6 rounded-xl shadow-lg">
          <SignIn />
        </div>
      </div>
    </div>
  );
};

export default Login;
