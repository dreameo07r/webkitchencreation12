import { useState } from 'react';

const KitchenLayout = ({ onNext, formData, setFormData }) => {
  const [selectedLayout, setSelectedLayout] = useState(formData.layout || '');

  const layouts = [
    {
      id: 'l-shaped',
      name: 'L-shaped',
      description: 'Ideal for small to medium kitchens'
    },
    {
      id: 'u-shaped',
      name: 'U-shaped',
      description: 'Maximum storage and workspace'
    },
    {
      id: 'straight',
      name: 'Straight',
      description: 'Perfect for compact spaces'
    },
    {
      id: 'parallel',
      name: 'Parallel',
      description: 'Best for through kitchens'
    }
  ];

  const handleNext = () => {
    if (selectedLayout) {
      setFormData({ ...formData, layout: selectedLayout });
      onNext();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
        Select the layout of your kitchen
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {layouts.map((layout) => (
          <div
            key={layout.id}
            onClick={() => setSelectedLayout(layout.id)}
            className={`relative cursor-pointer group ${
              selectedLayout === layout.id
                ? 'ring-4 ring-pink-500'
                : 'hover:ring-4 hover:ring-pink-300'
            } rounded-2xl bg-linear-to-br from-pink-50 to-purple-50 p-8 transition-all duration-300 transform hover:scale-105`}
          >
            {/* Radio Button */}
            <div className="absolute top-4 right-4">
              <div
                className={`w-6 h-6 rounded-full border-2 ${
                  selectedLayout === layout.id
                    ? 'border-pink-500 bg-pink-500'
                    : 'border-gray-300 bg-white'
                } flex items-center justify-center`}
              >
                {selectedLayout === layout.id && (
                  <div className="w-3 h-3 rounded-full bg-white"></div>
                )}
              </div>
            </div>

            {/* Kitchen Layout Illustration */}
            <div className="bg-white rounded-xl p-6 mb-4 h-48 flex items-center justify-center">
              {/* L-shaped */}
              {layout.id === 'l-shaped' && (
                <div className="relative w-full h-full">
                  <div className="absolute bottom-0 left-0 w-2/5 h-3/5 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute top-0 left-0 w-3/5 h-2/5 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute top-2 right-8 w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center text-2xl">🍳</div>
                  <div className="absolute top-2 left-16 w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center text-2xl">🔪</div>
                  <div className="absolute bottom-8 left-2 w-12 h-12 bg-purple-300 rounded-lg flex items-center justify-center text-2xl">❄️</div>
                </div>
              )}

              {/* U-shaped */}
              {layout.id === 'u-shaped' && (
                <div className="relative w-full h-full">
                  <div className="absolute bottom-0 left-0 w-1/4 h-4/5 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute top-0 left-0 w-full h-1/3 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute bottom-0 right-0 w-1/4 h-2/3 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center text-2xl">🔪</div>
                  <div className="absolute bottom-4 left-2 w-10 h-10 bg-purple-300 rounded-lg flex items-center justify-center text-xl">❄️</div>
                  <div className="absolute bottom-8 right-2 w-10 h-10 bg-red-300 rounded-lg flex items-center justify-center text-xl">🍳</div>
                </div>
              )}

              {/* Straight */}
              {layout.id === 'straight' && (
                <div className="relative w-full h-full">
                  <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-2/5 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-4 w-12 h-12 bg-purple-300 rounded-lg flex items-center justify-center text-2xl">❄️</div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center text-2xl">🔪</div>
                  <div className="absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 bg-red-300 rounded-lg flex items-center justify-center text-2xl">🍳</div>
                </div>
              )}

              {/* Parallel */}
              {layout.id === 'parallel' && (
                <div className="relative w-full h-full">
                  <div className="absolute top-0 left-0 w-full h-2/5 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute bottom-0 left-0 w-full h-2/5 bg-pink-200 rounded-lg border-4 border-pink-400"></div>
                  <div className="absolute top-2 left-4 w-10 h-10 bg-purple-300 rounded-lg flex items-center justify-center text-xl">❄️</div>
                  <div className="absolute top-2 right-1/3 w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center text-xl">🔪</div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-red-300 rounded-lg flex items-center justify-center text-xl">🍳</div>
                </div>
              )}
            </div>

            {/* Layout Name */}
            <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
              {layout.name}
            </h3>
            <p className="text-sm text-gray-600 text-center">{layout.description}</p>
          </div>
        ))}
      </div>

      {/* Next Button */}
      <div className="flex justify-center">
        <button
          onClick={handleNext}
          disabled={!selectedLayout}
          className={`px-12 py-4 rounded-full text-white font-bold text-lg transition-all duration-300 ${
            selectedLayout
              ? 'bg-linear-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 transform hover:scale-105 shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default KitchenLayout;
