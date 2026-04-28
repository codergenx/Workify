import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="hero-section">
      <h1>Register as a Worker</h1>
      <p>All opportunities under one roof, without any hassle</p>
      <Link to="/register" className="btn-cta">Get started</Link>
    </div>
  );
};

export default Landing;
