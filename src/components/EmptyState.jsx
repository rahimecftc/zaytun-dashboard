function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      {/* Büyük zeytin ikonu */}
      <div className="w-20 h-20 rounded-full bg-olive/10 flex items-center justify-center mb-5">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="12" cy="14" rx="6" ry="8" fill="#6B7A52" opacity="0.3" />
          <ellipse cx="12" cy="14" rx="4" ry="6" fill="#6B7A52" opacity="0.5" />
          <path
            d="M12 6 C13 3 18 2 20 4"
            stroke="#6B7A52"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-700 mb-2">
        No products yet
      </h3>
      <p className="text-sm text-gray-400 max-w-xs">
        Add your first ZAYTUN product using the form above. Products are saved
        automatically.
      </p>
    </div>
  );
}

export default EmptyState;
