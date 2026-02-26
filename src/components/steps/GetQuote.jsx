const GetQuote = ({ onBack, formData, onReset }) => {
  const calculateTotal = () => {
    let total = 0;
    
    // Package prices
    const packagePrices = {
      basic: 45000,
      premium: 75000,
      luxury: 120000
    };
    
    if (formData.package) {
      total += packagePrices[formData.package];
    }
    
    // Accessory prices
    const accessoryPrices = {
      chimney: 15000,
      hob: 8000,
      sink: 5000,
      storage: 12000,
      lighting: 6000,
      backsplash: 10000
    };
    
    if (formData.accessories) {
      formData.accessories.forEach(acc => {
        total += accessoryPrices[acc] || 0;
      });
    }
    
    return total;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const total = calculateTotal();

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
        Your Kitchen Quote
      </h2>

      <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
        {/* Summary */}
        <div className="space-y-6">
          <div className="border-b pb-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Kitchen Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Layout</p>
                <p className="font-semibold text-gray-800 capitalize">{formData.layout?.replace('-', ' ')}</p>
              </div>
              <div>
                <p className="text-gray-600">Package</p>
                <p className="font-semibold text-gray-800 capitalize">{formData.package}</p>
              </div>
              {formData.aFeet && (
                <>
                  <div>
                    <p className="text-gray-600">Section A</p>
                    <p className="font-semibold text-gray-800">
                      {formData.aFeet} ft {formData.aInches ? `${formData.aInches} in` : ''}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Section B</p>
                    <p className="font-semibold text-gray-800">
                      {formData.bFeet} ft {formData.bInches ? `${formData.bInches} in` : ''}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {formData.accessories && formData.accessories.length > 0 && (
            <div className="border-b pb-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Selected Accessories</h3>
              <ul className="space-y-2">
                {formData.accessories.map((acc) => (
                  <li key={acc} className="flex items-center text-gray-700 capitalize">
                    <span className="text-green-500 mr-2">✓</span>
                    {acc.replace('-', ' ')}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-linear-to-r from-pink-500 to-fuchsia-600 rounded-xl p-6 text-white">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-pink-100 mb-1">Estimated Total</p>
                <p className="text-4xl font-bold">{formatPrice(total)}</p>
              </div>
              <div className="text-6xl">💰</div>
            </div>
            <p className="text-pink-100 text-sm mt-4">* Final price may vary based on materials and customization</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-8 pt-8 border-t">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Get Your Free Estimate</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
            />
            <input
              type="text"
              placeholder="City"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
            />
          </div>
          <button className="w-full mt-4 px-6 py-4 bg-linear-to-r from-pink-500 to-fuchsia-600 text-white font-bold rounded-lg hover:from-pink-600 hover:to-fuchsia-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
            Submit & Get Free Estimate
          </button>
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
          onClick={onReset}
          className="px-8 py-4 rounded-full bg-linear-to-r from-green-500 to-teal-600 text-white font-bold text-lg hover:from-green-600 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Start New Quote
        </button>
      </div>
    </div>
  );
};

export default GetQuote;
