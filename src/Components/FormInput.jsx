import React, { useState } from 'react';
import { User, Mail, Home, Building, Folder, CreditCard, MapPin } from 'lucide-react';

const FormInput = ({ onSubmit }) => {
  const formInput = {
    firstName: '',
    email: '',
    street: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  };
  const [input, setInput] = useState(formInput);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(input);
    setInput(formInput);
  };

  return (
    <div className='backdrop-blur-xl rounded-xl shadow-md max-w-md mx-auto px-5 py-5 bg-white/90 mt-8'>
      <p className='text-center font-semibold text-black/65 text-xl mb-4'>
        Personal Information
      </p>

      <div className='pt-5'>
        <div className='space-y-4'>
          {/* Full Name */}
          <div className='relative'>
            <User size={20} className='absolute left-3 top-1/2 -translate-y-1/2 text-black/50' />
            <input
              type="text"
              name='firstName'
              value={input.firstName}
              placeholder='Full Name'
              className='bg-white text-black pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md'
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className='relative'>
            <Mail size={20} className='absolute left-3 top-1/2 -translate-y-1/2 text-black/50' />
            <input
              type="email"
              name='email'
              value={input.email}
              placeholder='Email'
              onChange={handleChange}
              className='bg-white border border-gray-300 rounded-md text-black pl-10 pr-3 py-2 w-full'
              required
            />
          </div>

          {/* Address */}
          <div className='relative'>
            <Home size={20} className='absolute left-3 top-1/2 -translate-y-1/2 text-black/50' />
            <input
              type="text"
              name='street'
              value={input.street}
              placeholder='Address'
              onChange={handleChange}
              className='bg-white pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md'
              required
            />
          </div>

          {/* City and Zip */}
          <div className='flex gap-3'>
            <div className='relative flex-1'>
              <Building size={20} className='absolute left-3 top-1/2 -translate-y-1/2 text-black/50' />
              <input
                type="text"
                name='city'
                value={input.city}
                onChange={handleChange}
                className='bg-white text-black border border-gray-300 rounded-md pl-10 pr-3 py-2 w-full'
                placeholder='City'
                required
              />
            </div>

            <div className='relative flex-1'>
              <Folder size={20} className='absolute left-3 top-1/2 -translate-y-1/2 text-black/50' />
              <input
                type="text"
                name='zip'
                value={input.zip}
                onChange={handleChange}
                placeholder='Zip Code'
                className='bg-white text-black border border-gray-300 rounded-md pl-10 pr-3 py-2 w-full'
                required
              />
            </div>
          </div>

          {/* Payment Section */}
          <p className='text-black font-semibold mt-6 mb-3'>
            Payment
          </p>

          <div className='flex items-center justify-between bg-blue-100 px-5 py-3 rounded-md border-2 border-blue-500'>
            <div className='flex items-center gap-2'>
              <CreditCard className='text-blue-400' />
              <span className='text-blue-500 font-semibold'>
                Credit Card
              </span>
            </div>
            <div className='border-2 border-blue-400 w-5 h-5 rounded-full flex items-center justify-center'>
              <div className='w-3 h-3 rounded-full bg-blue-400'></div>
            </div>
          </div>

          {/* Card Number */}
          <div className='relative'>
            <CreditCard size={20} className='absolute left-3 top-1/2 -translate-y-1/2 text-black/50' />
            <input
              type="number"
              name='cardNumber'
              value={input.cardNumber}
              onChange={handleChange}
              placeholder='Card Number'
              className='bg-white border border-gray-300 rounded-md pl-10 pr-3 py-2 w-full'
              autoComplete='off'
              data-form-type="other"
              required
            />
          </div>

          {/* Expiry and CVV */}
          <div className='flex gap-3'>
            <input
              type="text"
              name='expiry'
              value={input.expiry}
              onChange={handleChange}
              placeholder='MM/YY'
              className='bg-white border border-gray-300 rounded-md px-3 py-2 flex-1'
              required
            />
            <input
              type="text"
              name='cvv'
              value={input.cvv}
              onChange={handleChange}
              placeholder='CVV'
              className='bg-white border border-gray-300 rounded-md px-3 py-2 w-24'
              required
            />
          </div>

          <button
            type='submit'
            onClick={handleSubmit}
            className='text-white bg-blue-500 px-6 shadow-lg font-semibold cursor-pointer hover:bg-blue-600 py-3 rounded-md w-full mt-6 transition-colors'
          >
            CONFIRM
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormInput;