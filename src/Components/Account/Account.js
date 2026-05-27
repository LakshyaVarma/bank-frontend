import React, { useState } from 'react';
import axios from 'axios';

export default function Account() {

  const [account, setAccount] = useState({

    customerId: '',
    accountType: '',
    balance: '',
    branchName: '',
    accountStatus: ''

  });

  const handleChange = (e) => {

    setAccount({

      ...account,
      [e.target.name]: e.target.value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token =
        localStorage.getItem('token');

      const response = await axios.post(

        'http://localhost:8080/account/add',

        {
          customer: {
            customerId: account.customerId
          },

          accountType: account.accountType,
          balance: account.balance,
          branchName: account.branchName,
          accountStatus: account.accountStatus
        },

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }

      );

      alert('Account Created');

      console.log(response.data);

    }

    catch (error) {

      console.error(error);

      alert('Failed To Create Account');

    }
  };

  return (

    <div className='container'>

      <div className='card p-4 shadow'>

        <h2 className='mb-4'>
          Create Account
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Customer ID */}
          <div className='mb-3'>

            <label className='form-label'>
              Customer ID
            </label>

            <input
              type='number'
              name='customerId'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Account Type */}
          <div className='mb-3'>

            <label className='form-label'>
              Account Type
            </label>

            <input
              type='text'
              name='accountType'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Balance */}
          <div className='mb-3'>

            <label className='form-label'>
              Balance
            </label>

            <input
              type='number'
              name='balance'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Branch */}
          <div className='mb-3'>

            <label className='form-label'>
              Branch Name
            </label>

            <input
              type='text'
              name='branchName'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Status */}
          <div className='mb-3'>

            <label className='form-label'>
              Account Status
            </label>

            <input
              type='text'
              name='accountStatus'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          <button
            type='submit'
            className='btn btn-primary'
          >
            Create Account
          </button>

        </form>

      </div>

    </div>
  );
}