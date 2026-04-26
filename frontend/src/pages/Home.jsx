import React from 'react';

const Home = () => {
  return (
    <div className="container mt-4 animate-fade-in text-center">
      <h1 className="mb-4" style={{ fontSize: '3rem', color: 'var(--primary)' }}>
        Welcome to <span style={{ color: 'var(--secondary)' }}>Workify</span>
      </h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }} className="mb-4">
        Your trusted marketplace for reliable services. Connect with skilled professionals today.
      </p>
      <div className="flex justify-center gap-4 mt-4">
        <a href="/register" className="btn btn-primary">Join as Professional</a>
        <a href="/search" className="btn btn-secondary">Find a Service</a>
      </div>
      
      <div className="mt-4" style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card text-center">
          <h3>Trust & Safety</h3>
          <p className="mt-4 text-muted">All our workers are vetted for quality and reliability.</p>
        </div>
        <div className="card text-center">
          <h3>Secure Payments</h3>
          <p className="mt-4 text-muted">Complete your transactions with peace of mind.</p>
        </div>
        <div className="card text-center">
          <h3>Verified Reviews</h3>
          <p className="mt-4 text-muted">Read genuine feedback from previous customers.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
