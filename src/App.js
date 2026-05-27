import { useState } from 'react';

import TopNavbar from './Components/TopNavBar/TopNavBar.js';
import SideNavbar from './Components/SideNavBar/SideNavBar.js';

import Dashboard from './Components/Dashboard/Dashboard';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import Account from './Components/Account/Account.js';
import Transaction from './Components/Transaction/Transaction.js';

function App() {

  const [activeTab, setActiveTab] =
    useState('dashboard');

  const renderContent = () => {

    if (activeTab === 'dashboard') {
      return <Dashboard />
    }

    if (activeTab === 'login') {
      return <Login />
    }

    if (activeTab === 'register') {
      return <Register />
    }

    if (activeTab === 'account') {
  return <Account />
}

if (activeTab === 'transaction') {
  return <Transaction />
}

    return null;
  }

  return (
    <div>

      <TopNavbar />

      <div className='d-flex'>

        <SideNavbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <main className='p-4 w-100'>
          {renderContent()}
        </main>

      </div>

    </div>
  );
}

export default App;