// components/Dashboard.tsx
import React, { useState, useEffect } from 'react';
import { BorrowerPipeline } from './BorrowerPipeline.tsx';
import { BorrowerDetail } from './BorrowerDetail.tsx';
import { BrokerOverview } from './BrokerOverview.tsx';
import { Header } from './Header.tsx';
import { Borrower, Broker, PipelineData } from '../types';
import { mockApi } from '../services/mockApi.ts';

const Dashboard: React.FC = () => {
  const [activeBorrower, setActiveBorrower] = useState<Borrower | null>(null);
  const [pipelineData, setPipelineData] = useState<PipelineData | null>(null);
  const [brokerData, setBrokerData] = useState<Broker | null>(null);

  useEffect(() => {
    // Fetch pipeline data
    mockApi.getBorrowerPipeline()
      .then(data => {
        setPipelineData(data);
        // Set the first borrower as active by default
        if (data.new.length > 0 && !activeBorrower) {
          fetchBorrowerDetail(data.new[0].id);
        }
      })
      .catch(err => console.error('Error fetching pipeline data:', err));

    // Fetch broker data
    mockApi.getBrokerInfo()
      .then(data => setBrokerData(data))
      .catch(err => console.error('Error fetching broker data:', err));
  }, []);

  const fetchBorrowerDetail = (id: string) => {
    mockApi.getBorrowerDetail(id)
      .then((data: Borrower) => setActiveBorrower(data))
      .catch(err => console.error('Error fetching borrower details:', err));
  };

  const handleBorrowerSelect = (borrower: Borrower) => {
    fetchBorrowerDetail(borrower.id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Panel - Borrower Pipeline (1 column) */}
          <div className="lg:col-span-1">
            <BorrowerPipeline 
              data={pipelineData} 
              onBorrowerSelect={handleBorrowerSelect}
            />
          </div>
          
          {/* Middle Panel - Borrower Details (2 columns) */}
          <div className="lg:col-span-2">
            <BorrowerDetail borrower={activeBorrower} />
          </div>
          
          {/* Right Panel - Broker Overview (1 column) */}
          <div className="lg:col-span-1">
            <BrokerOverview broker={brokerData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;