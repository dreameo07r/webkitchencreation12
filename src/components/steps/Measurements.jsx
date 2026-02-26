import { useState } from 'react';

const Measurements = ({ onNext, onBack, formData, setFormData }) => {
  const [measurements, setMeasurements] = useState({
    aFeet: formData.aFeet || '',
    aInches: formData.aInches || '',
    bFeet: formData.bFeet || '',
    bInches: formData.bInches || ''
  });

  const selectedLayout = formData.layout || 'l-shaped';

  const handleNext = () => {
    if (measurements.aFeet && measurements.bFeet) {
      setFormData({ ...formData, ...measurements });
      onNext();
    }
  };

  // Render layout diagram based on selected layout
  const renderLayoutDiagram = () => {
    if (selectedLayout === 'l-shaped') {
      return (
        <div className="relative w-full h-64 bg-pink-50 rounded-xl p-8 flex items-center justify-center">
          <div className="relative w-48 h-48">
            {/* Section A - Vertical part */}
            <div className="absolute bottom-0 left-0 w-20 h-32 bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-700">A</span>
            </div>
            {/* Section B - Horizontal part */}
            <div className="absolute top-0 left-0 w-40 h-20 bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-700">B</span>
            </div>
          </div>
        </div>
      );
    } else if (selectedLayout === 'u-shaped') {
      return (
        <div className="relative w-full h-64 bg-pink-50 rounded-xl p-8 flex items-center justify-center">
          <div className="relative w-56 h-48">
            {/* Section A - Left vertical */}
            <div className="absolute bottom-0 left-0 w-16 h-32 bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-700">A</span>
            </div>
            {/* Section B - Top horizontal */}
            <div className="absolute top-0 left-0 w-full h-16 bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-700">B</span>
            </div>
            {/* Right side (unlabeled) */}
            <div className="absolute bottom-0 right-0 w-16 h-28 bg-pink-100 border-2 border-pink-300 rounded"></div>
          </div>
        </div>
      );
    } else if (selectedLayout === 'straight') {
      return (
        <div className="relative w-full h-64 bg-pink-50 rounded-xl p-8 flex items-center justify-center">
          <div className="relative w-64 h-24">
            {/* Section A - Left half */}
            <div className="absolute left-0 top-0 w-28 h-full bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-700">A</span>
            </div>
            {/* Section B - Right half */}
            <div className="absolute right-0 top-0 w-28 h-full bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-700">B</span>
            </div>
          </div>
        </div>
      );
    } else if (selectedLayout === 'parallel') {
      return (
        <div className="relative w-full h-64 bg-pink-50 rounded-xl p-8 flex items-center justify-center">
          <div className="relative w-64 h-48">
            {/* Section A - Top */}
            <div className="absolute top-0 left-0 w-full h-20 bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-700">A</span>
            </div>
            {/* Section B - Bottom */}
            <div className="absolute bottom-0 left-0 w-full h-20 bg-pink-200 border-2 border-pink-400 rounded flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-700">B</span>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
        Now review the measurements for accuracy
      </h2>

      {/* Layout Diagram */}
      <div className="mb-8">
        {renderLayoutDiagram()}
      </div>

      {/* Standard Size Banner */}
      <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 mb-8 text-center">
        <p className="text-gray-800 font-medium">Standard size has been set for your convenience</p>
      </div>

      {/* Measurement Inputs */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="space-y-6">
          {/* Section A */}
          <div className="flex items-center gap-4">
            <label className="text-2xl font-bold text-gray-800 w-12">A:</label>
            <input
              type="number"
              value={measurements.aFeet}
              onChange={(e) => setMeasurements({ ...measurements, aFeet: e.target.value })}
              className="w-32 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition"
              placeholder="0"
              min="0"
            />
            <span className="text-gray-700 font-medium">ft.</span>
            <input
              type="number"
              value={measurements.aInches}
              onChange={(e) => setMeasurements({ ...measurements, aInches: e.target.value })}
              className="w-32 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition"
              placeholder="0"
              min="0"
              max="11"
            />
            <span className="text-gray-700 font-medium">in.</span>
          </div>

          {/* Section B */}
          <div className="flex items-center gap-4">
            <label className="text-2xl font-bold text-gray-800 w-12">B:</label>
            <input
              type="number"
              value={measurements.bFeet}
              onChange={(e) => setMeasurements({ ...measurements, bFeet: e.target.value })}
              className="w-32 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition"
              placeholder="0"
              min="0"
            />
            <span className="text-gray-700 font-medium">ft.</span>
            <input
              type="number"
              value={measurements.bInches}
              onChange={(e) => setMeasurements({ ...measurements, bInches: e.target.value })}
              className="w-32 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition"
              placeholder="0"
              min="0"
              max="11"
            />
            <span className="text-gray-700 font-medium">in.</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-8 py-4 rounded-full bg-gray-200 text-gray-700 font-bold text-lg hover:bg-gray-300 transition-all duration-300"
        >
          BACK
        </button>
        <button
          onClick={handleNext}
          disabled={!measurements.aFeet || !measurements.bFeet}
          className={`px-12 py-4 rounded-full text-white font-bold text-lg transition-all duration-300 ${
            measurements.aFeet && measurements.bFeet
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

export default Measurements;
