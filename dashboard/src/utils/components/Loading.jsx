const Loading = () => {
  return (
    <div className="min-h-screen w-full bg-[#FAF9EE] flex flex-col justify-center items-center">
      {/* Loader */}
      <div className="relative flex justify-center items-center">
        {/* Outer Ring */}
        <div className="w-20 h-20 rounded-full border-4 border-[#00C853]/20 border-t-[#00C853] animate-spin"></div>

        {/* Inner Glow */}
        <div className="absolute w-10 h-10 rounded-full bg-[#00C853]/10 blur-xl"></div>

        {/* Logo Text */}
        <span className="absolute text-[#00C853] font-bold text-xl">E</span>
      </div>

      {/* Brand */}
      <h2 className="mt-6 text-2xl font-bold text-[#171717]">
        Ecommerce<span className="text-[#00C853]">.</span>
      </h2>

      {/* Loading Text */}
      <p className="mt-2 text-sm text-slate-500 animate-pulse">
        Loading your experience...
      </p>
    </div>
  );
};

export default Loading;
