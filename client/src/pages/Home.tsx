import { Link } from 'react-router-dom';
import { User, Store, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">Evenzo</div>
        <div className="nav-links">
          <a href="#about" className="nav-item">About</a>
          <a href="#contact" className="nav-item">Contact</a>
        </div>
      </nav>

      <main className="hero-section">
        <h1 className="hero-title">
          The Ultimate Platform for <span>Event Management</span>
        </h1>
        <p className="hero-subtitle">
          Whether you're hosting an event, providing services as a vendor, or managing the platform, 
          Evenzo provides a seamless experience for everyone.
        </p>

        <div className="roles-grid">
          {/* User Card */}
          <div className="role-card">
            <div className="role-icon">
              <User size={32} />
            </div>
            <h2 className="role-title">User</h2>
            <p className="role-desc">
              Discover events, book tickets, and manage your experiences effortlessly. Keep track of your upcoming events.
            </p>
            <div className="role-actions">
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/signup" className="btn-primary-small">Sign Up</Link>
            </div>
          </div>

          {/* Vendor Card */}
          <div className="role-card">
            <div className="role-icon">
              <Store size={32} />
            </div>
            <h2 className="role-title">Vendor</h2>
            <p className="role-desc">
              Offer your services, manage bookings, and grow your business with our comprehensive vendor tools.
            </p>
            <div className="role-actions">
              <Link to="/vendor/login" className="btn-secondary">Login</Link>
              <Link to="/vendor/signup" className="btn-primary-small">Sign Up</Link>
            </div>
          </div>

          {/* Admin Card */}
          <div className="role-card">
            <div className="role-icon">
              <ShieldCheck size={32} />
            </div>
            <h2 className="role-title">Admin</h2>
            <p className="role-desc">
              Manage users, verify vendors, and oversee platform operations completely.
            </p>
            <div className="role-actions">
              <Link to="/admin/login" className="btn-secondary">Admin Login</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
