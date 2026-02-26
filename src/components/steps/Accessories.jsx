import { useState } from 'react';

const Accessories = ({ onNext, onBack, formData, setFormData }) => {
  const [selectedAccessories, setSelectedAccessories] = useState(formData.accessories || []);

  const accessories = [
    { id: 'chimney', name: 'Kitchen Chimney', price: '₹15,000', icon: '🌬️' },
    { id: 'hob', name: 'Gas Hob', price: '₹8,000', icon: '🔥' },
    { id: 'sink', name: 'Premium Sink', price: '₹5,000', icon: '🚰' },
    { id: 'storage', name: 'Storage Solutions', price: '₹12,000', icon: '📦' },
    { id: 'lighting', name: 'LED Lighting', price: '₹6,000', icon: '💡' },
    { id: 'backsplash', name: 'Glass Backsplash', price: '₹10,000', icon: '🪟' }
  ];

  const toggleAccessory = (id) => {
    if (selectedAccessories.includes(id)) {
      setSelectedAccessories(selectedAccessories.filter(item => item !== id));
    } else {
      setSelectedAccessories([...selectedAccessories, id]);
    }
  };

  const handleNext = () => {
    setFormData({ ...formData, accessories: selectedAccessories });
    onNext();
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
        Select Accessories
      </h2>
      <p className="text-gray-600 text-center mb-12">Choose the accessories you want to add</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {accessories.map((accessory) => (
          <div
            key={accessory.id}
            onClick={() => toggleAccessory(accessory.id)}
            className={`cursor-pointer ${
              selectedAccessories.includes(accessory.id)
                ? 'ring-4 ring-pink-500 bg-pink-50'
                : 'hover:ring-4 hover:ring-pink-300 bg-white'
            } rounded-2xl shadow-xl p-6 transition-all duration-300 transform hover:scale-105`}
          >
            {/* Checkbox */}
            <div className="flex items-start justify-between mb-4">
              <div className="text-5xl">{accessory.icon}</div>
              <div
                className={`w-6 h-6 rounded border-2 ${
                  selectedAccessories.includes(accessory.id)
                    ? 'border-pink-500 bg-pink-500'
                    : 'border-gray-300 bg-white'
                } flex items-center justify-center`}
              >
                {selectedAccessories.includes(accessory.id) && (
                  <span className="text-white text-sm">✓</span>
                )}
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">{accessory.name}</h3>
            <p className="text-2xl font-bold text-pink-600">{accessory.price}</p>
          </div>
        ))}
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
          className="px-12 py-4 rounded-full text-white font-bold text-lg bg-linear-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 transform hover:scale-105 shadow-lg transition-all duration-300"
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default Accessories;
