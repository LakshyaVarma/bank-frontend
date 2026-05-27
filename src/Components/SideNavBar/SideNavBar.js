import React from 'react';

export default function SideNavbar({
  activeTab,
  setActiveTab
}) {

  return (

    <div
      className='bg-light border-end vh-100 p-3'
      style={{ width: "220px" }}
    >

      <h5 className='mb-4'>
        Menu
      </h5>

      {/* Dashboard */}
      <button
        className={`btn w-100 mb-2 ${
          activeTab === 'dashboard'
            ? 'btn-primary'
            : 'btn-outline-primary'
        }`}
        onClick={() =>
          setActiveTab('dashboard')
        }
      >
        Dashboard
      </button>

      {/* Login */}
      <button
        className={`btn w-100 mb-2 ${
          activeTab === 'login'
            ? 'btn-primary'
            : 'btn-outline-primary'
        }`}
        onClick={() =>
          setActiveTab('login')
        }
      >
        Login
      </button>

      {/* Register */}
      <button
        className={`btn w-100 mb-2 ${
          activeTab === 'register'
            ? 'btn-primary'
            : 'btn-outline-primary'
        }`}
        onClick={() =>
          setActiveTab('register')
        }
      >
        Register
      </button>

      <button
  className={`btn w-100 mb-2 ${
    activeTab === 'account'
      ? 'btn-primary'
      : 'btn-outline-primary'
  }`}
  onClick={() =>
    setActiveTab('account')
  }
>
  Account
</button>

<button
  className={`btn w-100 mb-2 ${
    activeTab === 'transaction'
      ? 'btn-primary'
      : 'btn-outline-primary'
  }`}
  onClick={() =>
    setActiveTab('transaction')
  }
>
  Transaction
</button>

    </div>
  );
}