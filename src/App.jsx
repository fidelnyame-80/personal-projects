import React, { useState } from 'react'
import FormInput from './Components/FormInput';
import FormData from './Components/FormData';



const App = () => {
  const [submittedInput, setSubmittedInput] = useState([]);

  const handleInputSubmit = (data) => {
    setSubmittedInput((prev) => [...prev, data]);
  };

  return (
    <div className="flex py-3">
      <div className='scale-90 space-x-3 ml-40'><FormInput onSubmit={handleInputSubmit} /></div>
      <div className='mt-20'><span className='text-xl font-[600] '>Order Details</span>{submittedInput.map((data, index) => (
        <FormData key={index} data={data} />
      ))}</div>
      
    </div>
  );
};

export default App;
