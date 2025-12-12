import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState('');
  const navigate = useNavigate();

  const formhandle = (e) => {
    e.preventDefault();
    if (!Email || !Password) {
      alert("Please fill all fields.");
      return;
    }
    alert(`Logged in as: ${Email}`);
    setEmail('');
    setPassword('');
  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-500'>
      <div className='bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm'>
        <h1 className='text-2xl font-bold mb-6 text-center text-gray-800'>Login</h1>

        <form onSubmit={formhandle}>
          <label className="block mb-2 text-gray-700">Email:</label>
          <input
            type="email"
            placeholder='Enter your email'
            className='border border-gray-300 w-full p-2 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400'
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="block mb-2 text-gray-700">Password:</label>
          <input
            type="password"
            placeholder='Enter your password'
            className='w-full border border-gray-300 p-2 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400'
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className='w-full active:scale-95 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-all'
          >
            Sign In
          </button>
        </form>

        <p className='text-center mt-4 text-gray-600'>
          Don't have an account?{' '}
          <span 
            onClick={() => navigate('/signup')} // ✅ properly wrapped in a function
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
