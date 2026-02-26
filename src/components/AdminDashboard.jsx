import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import KitchenLayout from './steps/KitchenLayout';
import Measurements from './steps/Measurements';
import Package from './steps/Package';
import Accessories from './steps/Accessories';
import GetQuote from './steps/GetQuote';

const AdminDashboard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  const steps = [
    { number: 1, label: 'Kitchen Layout' },
    { number: 2, label: 'Measurements' },
    { number: 3, label: 'Package' },
    { number: 4, label: 'Accessories' },
    { number: 5, label: 'Get Quote' }
  ];

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setFormData({});
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold bg-linear-to-r from-pink-500 to-fuchsia-600 bg-clip-text text-transparent">
              Kriti Kreations
            </h1>
            <span className="text-gray-600 text-sm">Admin Panel</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-semibold">+91-7978603683</span>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-linear-to-r from-pink-500 to-fuchsia-600 bg-clip-text text-transparent">
              Modular Kitchen Instant Price Calculator
            </span>
          </h2>
          <p className="text-xl text-gray-700">
            Calculate the cost of your modular kitchen in few steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-center max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                {/* Step Circle */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                      currentStep >= step.number
                        ? 'bg-linear-to-r from-pink-500 to-fuchsia-600 text-white shadow-lg'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step.number}
                  </div>
                  <span className={`mt-2 text-sm font-semibold text-center ${
                    currentStep >= step.number ? 'text-pink-600' : 'text-gray-500'
                  }`}>
                    {step.label}
                  </span>
                </div>
                
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                    currentStep > step.number ? 'bg-linear-to-r from-pink-500 to-fuchsia-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {currentStep === 1 && (
            <KitchenLayout onNext={handleNext} formData={formData} setFormData={setFormData} />
          )}
          {currentStep === 2 && (
            <Measurements onNext={handleNext} onBack={handleBack} formData={formData} setFormData={setFormData} />
          )}
          {currentStep === 3 && (
            <Package onNext={handleNext} onBack={handleBack} formData={formData} setFormData={setFormData} />
          )}
          {currentStep === 4 && (
            <Accessories onNext={handleNext} onBack={handleBack} formData={formData} setFormData={setFormData} />
          )}
          {currentStep === 5 && (
            <GetQuote onBack={handleBack} formData={formData} onReset={handleReset} />
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">Kriti Kreations</h3>
          <p className="text-gray-300 mb-4">Building a home of your dream</p>
          <div className="flex justify-center space-x-4 mb-4">
            <a href="#" className="hover:text-pink-400 transition-colors">Home</a>
            <span>•</span>
            <a href="#" className="hover:text-pink-400 transition-colors">About Us</a>
            <span>•</span>
            <a href="#" className="hover:text-pink-400 transition-colors">Contact</a>
          </div>
          <p className="text-gray-400 text-sm">© 2026 Kriti Kreations. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;
