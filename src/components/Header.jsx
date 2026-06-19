function Header() {
  return (
    <header className="bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Marka logosu ve adı */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-olive flex items-center justify-center">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="12" cy="13" rx="5" ry="7" fill="#F6F1E9" />
              <path
                d="M12 6 C12 6 15 2 19 3"
                stroke="#F6F1E9"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-olive tracking-wide leading-none">
              ZAYTUN
            </h1>
            <p className="text-xs text-gray-400 leading-tight mt-0.5">
              Product Management
            </p>
          </div>
        </div>

        {/* Sağ taraf: küçük badge */}
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-terracotta bg-terracotta/10 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
          Admin Panel
        </span>
      </div>
    </header>
  );
}

export default Header;
