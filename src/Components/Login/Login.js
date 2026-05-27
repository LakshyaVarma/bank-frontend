import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {

  const [loginData, setLoginData] = useState({

    email: '',
    password: ''

  });

  const handleChange = (e) => {

    setLoginData({

      ...loginData,
      [e.target.name]: e.target.value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(

        'http://localhost:8080/customer/login',

        loginData

      );

      // SAVE TOKEN
      localStorage.setItem(

        'token',
        response.data

      );

      alert('Login Successful');

      console.log(response.data);

    }

    catch (error) {

      console.error(error);

      alert('Invalid Credentials');

    }
  };

  return (

    <div className='container'>

      <div className='card p-4 shadow'>

        <h2 className='mb-4'>
          Login
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className='mb-3'>

            <label className='form-label'>
              Email
            </label>

            <input
              type='email'
              name='email'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Password */}
          <div className='mb-3'>

            <label className='form-label'>
              Password
            </label>

            <input
              type='password'
              name='password'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          <button
            type='submit'
            className='btn btn-primary'
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}