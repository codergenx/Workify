import { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Sidebar from '../components/Sidebar';
import { Type, HelpCircle, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const Settings = () => {
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const [fontSize, setFontSize] = useState(16);
  const [openFaq, setOpenFaq] = useState(null);

  const applyFontSize = (size) => {
    setFontSize(size);
    document.documentElement.style.fontSize = `${size}px`;
  };

  const handleResetFont = () => applyFontSize(16);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleDeleteAccount = async () => {
    const promptValue = window.prompt("Type 'DELETE' in all caps to confirm.");
    if (!promptValue) return;

    if (promptValue.trim() === 'DELETE') {
      try {
        const res = await api.delete('/api/auth/me');
        addToast(res.data?.message || 'Account wiped successfully', 'success');
        
        localStorage.clear();
        logout();
        
        setTimeout(() => {
          window.location.href = '/login';
        }, 1000);
      } catch (err) {
        const msg = err.response?.data?.error || err.message || 'Unknown deletion error';
        console.error('Delete fail:', err);
        addToast(`Deletion Failed: ${msg}`, 'error');
      }
    } else {
      addToast('Invalid confirmation text', 'warning');
    }
  };

  const customerFaqs = [
    { q: "How do I book a worker?", a: "Browse the 'Find Professionals' page, select a worker to view their profile, and click 'Request Service' to send a booking request." },
    { q: "Can I cancel my booking?", a: "Yes, you can manage your bookings in the 'My Bookings' section. Cancellations are subject to the individual worker's policies." },
    { q: "Are reviews anonymous?", a: "Yes, to protect your privacy, your name is hidden from workers and other customers. Only admins can see your identity." }
  ];

  const workerFaqs = [
    { q: "How do I get more jobs?", a: "Ensure your profile is complete with a clear description, relevant skills, and a professional photo. Jobs depend on customer demand in your area." },
    { q: "Why can't I see customer reviews?", a: "To maintain an objective work environment, individual review comments are hidden from workers. You can see your overall rating and performance metrics." },
    { q: "How long until I'm approved?", a: "Admin reviews usually take 24-48 hours. You will be notified via the dashboard once your profile is approved and visible to customers." }
  ];

  const adminFaqs = [
    { q: "How do I deal with flagged reviews?", a: "Navigate to the 'Review Management' page. You can permanently hide reviews that violate community guidelines or make them visible if they are appropriate." },
    { q: "What should I check before approving a worker?", a: "Verify their profile description, ensure they have listed relevant skills, and check that their pricing is reasonable for the service provided." },
    { q: "Can I block users?", a: "Yes, in the 'User Management' section, you can block any user who violates platform terms of service." }
  ];

  const faqs = user?.role === 'ADMIN' ? adminFaqs : (user?.role === 'WORKER' ? workerFaqs : customerFaqs);

  return (
    <div className="dashboard-layout">
      <Sidebar variant={user?.role?.toLowerCase() === 'admin' ? 'admin' : (user?.role?.toLowerCase() === 'customer' ? 'customer' : 'worker')} />
      <main className="dashboard-main" style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        <h1 className="dashboard-title" style={{ marginBottom: '2rem' }}>Account Settings</h1>

        {/* Font Adjuster */}
        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem', borderRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
            <Type size={24} />
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Accessibility / Font Size</h2>
          </div>
          <p className="text-muted" style={{ marginBottom: '1rem' }}>Adjust the global typography size for your dashboard experience.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn-sm-outline" onClick={() => applyFontSize(fontSize - 1)}>A- Decrease</button>
            <span style={{ fontWeight: 'bold' }}>{fontSize}px</span>
            <button className="btn-sm-outline" onClick={() => applyFontSize(fontSize + 1)}>A+ Increase</button>
            <button className="btn-sm-outline" style={{ marginLeft: '1rem' }} onClick={handleResetFont}>Reset Default</button>
          </div>
        </div>

        {/* FAQ Area */}
        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem', borderRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
            <HelpCircle size={24} />
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Help & FAQ</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                <button
                  onClick={() => toggleFaq(i)}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--background)', outline: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', color: 'var(--text-dark)' }}
                >
                  {faq.q}
                  {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {openFaq === i && (
                  <div style={{ padding: '1rem', background: 'white', color: 'var(--text-muted)', borderTop: '1px solid var(--border)' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="card" style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--danger)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--danger)' }}>
            <Trash2 size={24} />
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Danger Zone</h2>
          </div>
          <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
            Permanently delete your account. This action cannot be reversed.
          </p>
          <button className="btn-submit" style={{ background: 'var(--danger)', width: 'auto', padding: '0.75rem 2rem' }} onClick={handleDeleteAccount}>
            Delete Account
          </button>
        </div>
      </main>
    </div>
  );
};
export default Settings;
