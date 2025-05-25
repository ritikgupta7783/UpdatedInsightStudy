import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthstore.js';
import { useNavigate } from 'react-router-dom';

const OtpVerification = () => {
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [timer, setTimer] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  
  const inputRefs = useRef([]);

  const navigate = useNavigate();

  const { verifyotp,sendotp,authUser } = useAuthStore();
  
  // Handle input change
  const handleChange = (element, index) => {
    const value = element.value;
    // Only allow numbers
    if (isNaN(value)) return;
    
    // Update the OTP array
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Move to next input if current field is filled
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
    
    // Clear error when user starts typing
    if (error) setError('');
  };
  
  // Handle backspace key
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      // Focus previous input on backspace if current is empty
      inputRefs.current[index - 1].focus();
    }
  };
  
  // Handle paste event
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text/plain').slice(0, 6);
    
    if (!/^\d+$/.test(pasteData)) {
      setError('Only numbers are allowed');
      return;
    }
    
    const newOtp = [...otp];
    pasteData.split('').forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    
    setOtp(newOtp);
    
    // Focus on the next empty input or the last one if all filled
    const lastFilledIndex = Math.min(pasteData.length - 1, 5);
    inputRefs.current[lastFilledIndex].focus();
  };
  
  // Submit OTP
  const verifyOtp = async() => {
    const otpValue = otp.join('');
    
    console.log(otpValue);

    // Check if OTP is complete
    if (otpValue.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }
    
   

    try {
      await verifyotp({ otp: otpValue }); // Send as object
      // If successful, the toast will show from the store
      // You might want to navigate here if verification succeeds
      if(!authUser) return;
      navigate('/'); // Example redirect
    } catch (error) {
      // This will catch any errors thrown by verifyotp
      setError(error.message || 'OTP verification failed');
    }
    
  };
  
  // Resend OTP
  const resendOtp = () => {
    // Reset the OTP fields
    setOtp(new Array(6).fill(''));
    
    // Reset timer
    setTimer(60);
    setIsTimerRunning(true);
    
    // Clear any existing errors
    setError('');
    
    // Here you would typically make an API call to request a new OTP
    // console.log('Resending OTP...');

    sendotp();
  };
  
  // Timer effect
  useEffect(() => {
    let interval = null;
    
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
      clearInterval(interval);
    }
    
    return () => {
      clearInterval(interval);
    };
  }, [timer, isTimerRunning]);
  
  return (
    <div className={`flex flex-col items-center justify-center  min-h-screen bg-gray-100 p-4`}>
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Verification Code</h2>
          <p className="text-gray-600 mt-2">
            We have sent a verification code to your phone
          </p>
        </div>
        
        {/* OTP Input Fields */}
        <div className="flex justify-center space-x-2 mb-6">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={data}
              ref={el => inputRefs.current[index] = el}
              onChange={e => handleChange(e.target, index)}
              onKeyDown={e => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className="w-12 h-12 text-center text-xl font-bold border-2 rounded-lg focus:border-blue-500 focus:outline-none transition"
            />
          ))}
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="text-red-500 text-center mb-4">
            {error}
          </div>
        )}
        
        {/* Success Message */}
        {success && (
          <div className="text-green-500 text-center mb-4">
            OTP verified successfully!
          </div>
        )}
        
        {/* Verify Button */}
        <button
          onClick={verifyOtp}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white rounded-lg font-medium transition mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Verify OTP
        </button>
        
        {/* Resend OTP */}
        <div className="text-center">
          <p className="text-gray-600 mb-2">
            Didn't receive the code?
          </p>
          {timer > 0 ? (
            <p className="text-gray-500">
              Resend in <span className="font-medium">{timer}</span> seconds
            </p>
          ) : (
            <button
              onClick={resendOtp}
              className="text-blue-600 hover:text-blue-800 font-medium focus:outline-none cursor-pointer"
            >
              Resend OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;