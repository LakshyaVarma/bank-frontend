import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {

  const [customer, setCustomer] = useState({

    fullName: '',
    phoneNumber: '',
    email: '',
    address: '',
    password: ''

  });

  const handleChange = (e) => {

    setCustomer({

      ...customer,
      [e.target.name]: e.target.value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(

        'http://localhost:8080/customer/add',
        customer

      );

      alert('Registration Successful');

      console.log(response.data);

    }

    catch (error) {

      console.error(error);

      alert('Registration Failed');

    }
  };

  return (

    <div className='container'>

      <div className='card p-4 shadow'>

        <h2 className='mb-4'>
          Register
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className='mb-3'>

            <label className='form-label'>
              Full Name
            </label>

            <input
              type='text'
              name='fullName'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Phone */}
          <div className='mb-3'>

            <label className='form-label'>
              Phone Number
            </label>

            <input
              type='text'
              name='phoneNumber'
              className='form-control'
              onChange={handleChange}
            />

          </div>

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

          {/* Address */}
          <div className='mb-3'>

            <label className='form-label'>
              Address
            </label>

            <input
              type='text'
              name='address'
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
            Register
          </button>

        </form>

      </div>

    </div>
  );
}