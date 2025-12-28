import React from 'react';
import Navbar from '../component/Navbar';

const Dashboard = () => {
  return (
    <>
      <Navbar pageName="Dashboard" description="Overview of sales and performance" isVisible={true}/>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-700">Here you can see key metrics and sales insights.</p>
      </div>
    </>
  );
};

export default Dashboard;
