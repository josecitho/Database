import React, { useState } from 'react';
import { Calendar, Clock, User, CreditCard, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BookingStep {
  id: number;
  title: string;
  component: React.ReactNode;
}

const BookingPage: React.FC = () => {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    date: '',
    time: '',
    staff: '',
    customer: {
      name: '',
      email: '',
      phone: ''
    },
    notes: ''
  });

  const services = [
    { id: 'facial', name: t('services.facial'), price: 75, duration: 60 },
    { id: 'haircut', name: t('services.haircut'), price: 65, duration: 90 },
    { id: 'coloring', name: t('services.coloring'), price: 120, duration: 150 },
    { id: 'balayage', name: t('services.balayage'), price: 180, duration: 210 },
    { id: 'lashes', name: t('services.lashes'), price: 120, duration: 120 },
    { id: 'makeup', name: t('services.makeup'), price: 80, duration: 60 }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM'
  ];

  const staff = [
    { id: 'ana', name: 'Ana Rodriguez', specialty: 'Hair Specialist' },
    { id: 'sofia', name: 'Sofia Martinez', specialty: 'Facial Expert' },
    { id: 'lucia', name: 'Lucia Fernandez', specialty: 'Beauty Specialist' },
    { id: 'any', name: 'Any Available', specialty: 'Best Match' }
  ];

  const updateBookingData = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setBookingData(prev => ({
        ...prev,
        [parent]: { ...prev[parent as keyof typeof prev], [child]: value }
      }));
    } else {
      setBookingData(prev => ({ ...prev, [field]: value }));
    }
  };

  // Step 1: Service Selection
  const ServiceSelection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Your Service</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => updateBookingData('service', service.id)}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
              bookingData.service === service.id
                ? 'border-mentha-500 bg-mentha-50'
                : 'border-gray-200 hover:border-rose-300'
            }`}
          >
            <h3 className="font-semibold text-lg text-gray-900 mb-2">{service.name}</h3>
            <div className="flex justify-between text-sm text-gray-600">
              <span>${service.price}</span>
              <span>{service.duration} min</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Step 2: Date & Time Selection
  const DateTimeSelection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Date & Time</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Date
          </label>
          <input
            type="date"
            value={bookingData.date}
            onChange={(e) => updateBookingData('date', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-mentha-500 focus:border-mentha-500"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Time
          </label>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => updateBookingData('time', time)}
                className={`p-2 text-sm rounded-lg border transition-colors ${
                  bookingData.time === time
                    ? 'bg-mentha-500 text-white border-mentha-500'
                    : 'border-gray-300 hover:border-mentha-300'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preferred Specialist
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((member) => (
            <div
              key={member.id}
              onClick={() => updateBookingData('staff', member.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                bookingData.staff === member.id
                  ? 'border-mentha-500 bg-mentha-50'
                  : 'border-gray-200 hover:border-mentha-300'
              }`}
            >
              <h3 className="font-semibold text-gray-900">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Step 3: Customer Information
  const CustomerInformation = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={bookingData.customer.name}
            onChange={(e) => updateBookingData('customer.name', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-mentha-500 focus:border-mentha-500"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={bookingData.customer.email}
            onChange={(e) => updateBookingData('customer.email', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-mentha-500 focus:border-mentha-500"
            placeholder="Enter your email"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={bookingData.customer.phone}
            onChange={(e) => updateBookingData('customer.phone', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-mentha-500 focus:border-mentha-500"
            placeholder="Enter your phone number"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Special Notes (Optional)
          </label>
          <textarea
            value={bookingData.notes}
            onChange={(e) => updateBookingData('notes', e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-mentha-500 focus:border-mentha-500"
            placeholder="Any special requests or notes..."
          />
        </div>
      </div>
    </div>
  );

  // Step 4: Payment & Confirmation
  const PaymentConfirmation = () => {
    const selectedService = services.find(s => s.id === bookingData.service);
    const selectedStaff = staff.find(s => s.id === bookingData.staff);

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Confirm & Pay</h2>
        
        {/* Booking Summary */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-lg text-gray-900 mb-4">Booking Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Service:</span>
              <span className="font-medium">{selectedService?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date & Time:</span>
              <span className="font-medium">{bookingData.date} at {bookingData.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Specialist:</span>
              <span className="font-medium">{selectedStaff?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration:</span>
              <span className="font-medium">{selectedService?.duration} minutes</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span className="text-mentha-600">${selectedService?.price}</span>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="font-semibold text-lg text-gray-900 mb-4 flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Payment Information
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number *
              </label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"
                placeholder="1234 5678 9012 3456"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date *
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVC *
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-rose-500 focus:border-rose-500"
                  placeholder="123"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Cancellation Policy:</strong> You can cancel or reschedule your appointment up to 24 hours before your scheduled time without penalty.
          </p>
        </div>
      </div>
    );
  };

  const steps: BookingStep[] = [
    { id: 1, title: 'Select Service', component: <ServiceSelection /> },
    { id: 2, title: 'Date & Time', component: <DateTimeSelection /> },
    { id: 3, title: 'Your Info', component: <CustomerInformation /> },
    { id: 4, title: 'Confirm & Pay', component: <PaymentConfirmation /> }
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleBooking = () => {
    // Handle booking submission
    alert('Booking confirmed! You will receive a confirmation email shortly.');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return bookingData.service !== '';
      case 2:
        return bookingData.date !== '' && bookingData.time !== '' && bookingData.staff !== '';
      case 3:
        return bookingData.customer.name !== '' && 
               bookingData.customer.email !== '' && 
               bookingData.customer.phone !== '';
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step.id
                    ? 'bg-mentha-600 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    step.id
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-4 ${
                    currentStep > step.id ? 'bg-mentha-600' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            {steps.map((step) => (
              <span key={step.id} className="text-center">
                {step.title}
              </span>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          {steps[currentStep - 1].component}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              currentStep === 1
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gray-600 text-white hover:bg-gray-700'
            }`}
          >
            Previous
          </button>

          {currentStep === steps.length ? (
            <button
              onClick={handleBooking}
              disabled={!isStepValid()}
              className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                isStepValid()
                  ? 'bg-mentha-600 text-white hover:bg-mentha-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Confirm Booking
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                isStepValid()
                  ? 'bg-mentha-600 text-white hover:bg-mentha-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next Step
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;