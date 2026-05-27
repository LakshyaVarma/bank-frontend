import React, { useState } from 'react';
import axios from 'axios';

export default function Transaction() {

  const [transaction, setTransaction] = useState({

    accountId: '',
    transactionType: '',
    amount: '',
    description: ''

  });

  const handleChange = (e) => {

    setTransaction({

      ...transaction,
      [e.target.name]: e.target.value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token =
        localStorage.getItem('token');

      const response = await axios.post(

        'http://localhost:8080/transaction/add',

        {

          account: {
            accountId: transaction.accountId
          },

          transactionType:
            transaction.transactionType,

          amount:
            transaction.amount,

          description:
            transaction.description

        },

        {

          headers: {

            Authorization:
              `Bearer ${token}`

          }
        }

      );

      alert('Transaction Successful');

      console.log(response.data);

    }

    catch (error) {

      console.error(error);

      alert('Transaction Failed');

    }
  };

  return (

    <div className='container'>

      <div className='card p-4 shadow'>

        <h2 className='mb-4'>
          Add Transaction
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Account ID */}
          <div className='mb-3'>

            <label className='form-label'>
              Account ID
            </label>

            <input
              type='number'
              name='accountId'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Transaction Type */}
          <div className='mb-3'>

            <label className='form-label'>
              Transaction Type
            </label>

            <input
              type='text'
              name='transactionType'
              className='form-control'
              placeholder='DEPOSIT / WITHDRAW'
              onChange={handleChange}
            />

          </div>

          {/* Amount */}
          <div className='mb-3'>

            <label className='form-label'>
              Amount
            </label>

            <input
              type='number'
              name='amount'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          {/* Description */}
          <div className='mb-3'>

            <label className='form-label'>
              Description
            </label>

            <input
              type='text'
              name='description'
              className='form-control'
              onChange={handleChange}
            />

          </div>

          <button
            type='submit'
            className='btn btn-primary'
          >
            Add Transaction
          </button>

        </form>

      </div>

    </div>
  );
}