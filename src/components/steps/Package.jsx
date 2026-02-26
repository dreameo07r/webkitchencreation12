import { useState } from 'react';

const Package = ({ onNext, onBack, formData, setFormData }) => {
  const [selectedPackage, setSelectedPackage] = useState(formData.package || '');

  const packages = [
    {
      id: 'basic',
      name: 'Basic Package',
      price: '₹45,000',
      features: [
        'Standard Modular Cabinets',
        'Basic Hardware',
        'Standard Countertop',
        'Basic Finish'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Package',
      price: '₹75,000',
      features: [
        'Premium Modular Cabinets',
        'Soft-close Hardware',
        'Granite Countertop',
        'Premium Finish',
        '5 Year Warranty'
      ],
      popular: true
    },
    {
      id: 'luxury',
      name: 'Luxury Package',
      price: '₹1,20,000',
      features: [
        'Designer Modular Cabinets',
        'German Hardware',
        'Imported Stone Countertop',
        'Luxury Finish',
        'Built-in Appliances',
        '10 Year Warranty'
      ]
    }
  ];

  const handleNext = () => {
    if (selectedPackage) {
      setFormData({ ...formData, package: selectedPackage });
      onNext();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
        Choose Your Package
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            onClick={() => setSelectedPackage(pkg.id)}
            className={`relative cursor-pointer ${
              selectedPackage === pkg.id
                ? 'ring-4 ring-pink-500 scale-105'
                : 'hover:ring-4 hover:ring-pink-300'
            } rounded-2xl bg-white shadow-xl p-8 transition-all duration-300 ${
              pkg.popular ? 'transform scale-105 border-4 border-pink-500' : ''
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-linear-to-r from-pink-500 to-fuchsia-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                MOST POPULAR
              </div>
            )}

            {/* Radio Button */}
            <div className="absolute top-4 right-4">
              <div
                className={`w-6 h-6 rounded-full border-2 ${
                  selectedPackage === pkg.id
                    ? 'border-pink-500 bg-pink-500'
                    : 'border-gray-300 bg-white'
                } flex items-center justify-center`}
              >
                {selectedPackage === pkg.id && (
                  <div className="w-3 h-3 rounded-full bg-white"></div>
                )}
              </div>
            </div>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{pkg.name}</h3>
              <div className="text-4xl font-bold text-pink-600 mb-2">{pkg.price}</div>
              <p className="text-gray-600">Starting price</p>
            </div>

            <ul className="space-y-3">
              {pkg.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2 text-xl">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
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
          disabled={!selectedPackage}
          className={`px-12 py-4 rounded-full text-white font-bold text-lg transition-all duration-300 ${
            selectedPackage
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

export default Package;
