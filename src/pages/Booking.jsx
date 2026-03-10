import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, Scissors, Loader, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { bookingService } from '../services/bookingService';
import { salonService } from '../services/salonService';
import { format, addDays, isBefore, startOfToday } from 'date-fns';

const Booking = () => {
  const { salonId } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuthStore();
  
  // State
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [salon, setSalon] = useState(null);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  
  // Booking selections
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Date selection
  const [dateOffset, setDateOffset] = useState(0);
  const today = startOfToday();
  const dateOptions = [0, 1, 2, 3, 4, 5, 6].map(offset => {
    const date = addDays(today, offset);
    return {
      value: format(date, 'yyyy-MM-dd'),
      label: offset === 0 ? 'Today' : 
             offset === 1 ? 'Tomorrow' : 
             format(date, 'EEE, dd MMM')
    };
  });

  // Check if user is logged in
  useEffect(() => {
    if (!token) {
      toast.error('Please login to book an appointment');
      navigate('/login', { state: { from: `/booking/${salonId}` } });
    }
  }, [token, navigate, salonId]);

  // Fetch salon data
  useEffect(() => {
    const fetchData = async () => {
      if (!salonId) return;
      
      setLoading(true);
      try {
        // Fetch salon details
        const salonData = await salonService.getSalon(salonId);
        if (!salonData) {
          toast.error('Salon not found');
          navigate('/search');
          return;
        }
        setSalon(salonData);
        
        // Fetch services
        const servicesData = await bookingService.getServices(salonId);
        console.log('Services loaded:', servicesData);
        setServices(servicesData);
        
        // Fetch staff
        const staffData = await bookingService.getStaff(salonId);
        console.log('Staff loaded:', staffData);
        setStaff(staffData);
        
        if (servicesData.length === 0) {
          console.log('No services found for salon ID:', salonId);
        }
        
      } catch (error) {
        console.error('Error in fetchData:', error);
        toast.error('Failed to load booking data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [salonId, navigate]);

  // Fetch available slots when staff and date are selected
  useEffect(() => {
    const fetchSlots = async () => {
      if (selectedStaff && selectedDate) {
        const slots = await bookingService.getAvailableSlots(
          salonId,
          selectedStaff.id,
          selectedDate
        );
        setAvailableSlots(slots);
        setSelectedTime(''); // Reset selected time when slots change
      }
    };

    fetchSlots();
  }, [selectedStaff, selectedDate, salonId]);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleStaffSelect = (staffMember) => {
    setSelectedStaff(staffMember);
    setStep(3);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setStep(4);
  };

  const handleBooking = async () => {
    if (!selectedService || !selectedDate || !selectedTime) {
      toast.error('Please complete all steps');
      return;
    }

    setSubmitting(true);
    try {
      const bookingData = {
        salon: parseInt(salonId),
        service: selectedService.id,
        staff: selectedStaff?.id,
        appointment_date: selectedDate,
        appointment_time: selectedTime,
        notes: ''
      };

      const result = await bookingService.createBooking(bookingData);
      
      toast.success('Booking confirmed successfully!');
      
      // Navigate to bookings page
      navigate('/bookings');
    } catch (error) {
      const errorMsg = error.response?.data?.error || 
                      error.response?.data?.message || 
                      'Failed to create booking';
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Loader className="h-12 w-12 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!salon) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Salon not found</p>
          <button
            onClick={() => navigate('/search')}
            className="mt-4 text-purple-600 hover:text-purple-700"
          >
            Go back to search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Your Appointment</h1>
        <p className="text-gray-600">
          at <span className="font-semibold text-purple-600">{salon.name}</span>
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-gray-200 -translate-y-1/2"></div>
          {[
            { num: 1, label: 'Service', icon: Scissors },
            { num: 2, label: 'Staff', icon: User },
            { num: 3, label: 'Date & Time', icon: Calendar },
            { num: 4, label: 'Confirm', icon: Clock }
          ].map((item, index) => {
            const Icon = item.icon;
            const isActive = step >= item.num;
            const isPast = step > item.num;
            
            return (
              <div key={item.num} className="relative z-10 flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30'
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`mt-2 text-sm font-medium ${
                  isActive ? 'text-purple-600' : 'text-gray-400'
                }`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 1: Select Service */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose a Service</h2>
          
          {services.length === 0 ? (
            <div className="text-center py-12">
              <Scissors className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No services available at this salon</p>
              <button
                onClick={() => navigate('/search')}
                className="mt-4 text-purple-600 hover:text-purple-700"
              >
                Find another salon
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleServiceSelect(service)}
                  className="w-full group relative bg-white border-2 border-gray-200 hover:border-purple-300 rounded-xl p-6 text-left transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {service.name}
                      </h3>
                      {service.description && (
                        <p className="text-gray-500 mt-1">{service.description}</p>
                      )}
                      <div className="flex items-center mt-3 text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>{service.duration_minutes} minutes</span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-2xl font-bold text-purple-600">
                        {formatPrice(service.price)}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-xl border-2 border-purple-500 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 2: Select Staff */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Choose Staff</h2>
            <button
              onClick={() => setStep(1)}
              className="flex items-center text-gray-500 hover:text-purple-600 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleStaffSelect(null)}
              className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 ${
                selectedStaff === null
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mr-4">
                  <User className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">Any Available Staff</p>
                  <p className="text-gray-500">We'll assign the best available professional</p>
                </div>
              </div>
            </button>

            {staff.map((member) => (
              <button
                key={member.id}
                onClick={() => handleStaffSelect(member)}
                className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 ${
                  selectedStaff?.id === member.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  {member.user_details?.profile_image ? (
                    <img
                      src={member.user_details.profile_image}
                      alt={member.user_details.username}
                      className="w-12 h-12 rounded-xl object-cover mr-4"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mr-4">
                      <User className="h-6 w-6 text-purple-600" />
                    </div>
                  )}
                  <div>
                    <p className="text-lg font-semibold text-gray-900">
                      {member.user_details?.username || `Staff #${member.id}`}
                    </p>
                    {member.experience_years > 0 && (
                      <p className="text-gray-500">{member.experience_years} years experience</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Select Date & Time */}
      {step === 3 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Select Date & Time</h2>
            <button
              onClick={() => setStep(2)}
              className="flex items-center text-gray-500 hover:text-purple-600 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
          </div>

          {/* Date Selection */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Date
            </label>
            <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
              {dateOptions.map((date) => (
                <button
                  key={date.value}
                  onClick={() => handleDateSelect(date.value)}
                  disabled={isBefore(new Date(date.value), today)}
                  className={`p-3 rounded-xl border-2 text-center transition-all duration-300 ${
                    selectedDate === date.value
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <p className="text-xs font-medium">{date.label.split(',')[0]}</p>
                  <p className="text-sm font-bold mt-1">{date.label.split(',')[1] || date.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Available Time Slots
              </label>
              {availableSlots.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                  <Clock className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No slots available for this date</p>
                  <p className="text-sm text-gray-400 mt-1">Please select another date</p>
                </div>
              ) : (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => handleTimeSelect(slot)}
                      className={`p-3 rounded-xl border-2 text-center transition-all duration-300 ${
                        selectedTime === slot
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Step 4: Confirm Booking */}
      {step === 4 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Confirm Your Booking</h2>
            <button
              onClick={() => setStep(3)}
              className="flex items-center text-gray-500 hover:text-purple-600 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-purple-100">
                <span className="text-gray-600">Service</span>
                <span className="font-semibold text-gray-900">{selectedService?.name}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-purple-100">
                <span className="text-gray-600">Duration</span>
                <span className="font-semibold text-gray-900">{selectedService?.duration_minutes} mins</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-purple-100">
                <span className="text-gray-600">Price</span>
                <span className="font-semibold text-purple-600 text-lg">
                  {formatPrice(selectedService?.price)}
                </span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-purple-100">
                <span className="text-gray-600">Staff</span>
                <span className="font-semibold text-gray-900">
                  {selectedStaff?.user_details?.username || 'Any Available Staff'}
                </span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-purple-100">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold text-gray-900">
                  {format(new Date(selectedDate), 'EEEE, dd MMMM yyyy')}
                </span>
              </div>
              
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600">Time</span>
                <span className="font-semibold text-gray-900">{selectedTime}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setStep(3)}
              className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
            >
              Back
            </button>
            <button
              onClick={handleBooking}
              disabled={submitting}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <div className="flex items-center justify-center">
                  <Loader className="h-5 w-5 animate-spin mr-2" />
                  <span>Booking...</span>
                </div>
              ) : (
                'Confirm Booking'
              )}
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-4">
            By confirming, you agree to our cancellation policy and terms of service
          </p>
        </div>
      )}
    </div>
  );
};

export default Booking;