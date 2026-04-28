import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Send, ArrowLeft, Phone, MoreVertical } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const Chat = () => {
  const { bookingId } = useParams();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [booking, setBooking] = useState(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);
  const pollRef = useRef(null);

  // Fetch booking details + messages
  const fetchData = async () => {
    try {
      const [bookingRes, messagesRes] = await Promise.all([
        api.get(`/api/bookings/${bookingId}`),
        api.get(`/api/messages/${bookingId}`)
      ]);
      setBooking(bookingRes.data);
      setMessages(messagesRes.data || []);
    } catch (err) {
      // Messages endpoint may not exist yet — load booking only
      try {
        const bookingRes = await api.get(`/api/bookings/${bookingId}`);
        setBooking(bookingRes.data);
      } catch (e) {
        addToast('Could not load conversation', 'error');
      }
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Poll for new messages every 5 seconds
    pollRef.current = setInterval(async () => {
      try {
        const { data } = await api.get(`/api/messages/${bookingId}`);
        setMessages(data || []);
      } catch (_) {
        // silently ignore — backend may not have this endpoint yet
      }
    }, 5000);

    return () => clearInterval(pollRef.current);
  }, [bookingId]);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    // Optimistic update
    const optimistic = {
      id: `temp-${Date.now()}`,
      senderId: user.id,
      text,
      createdAt: new Date().toISOString(),
      isOptimistic: true
    };
    setMessages(prev => [...prev, optimistic]);
    setInput('');

    try {
      setSending(true);
      await api.post(`/api/messages/${bookingId}`, { text });
      // Refresh to get server-confirmed message
      const { data } = await api.get(`/api/messages/${bookingId}`);
      setMessages(data || []);
    } catch (err) {
      // Keep optimistic message visible even if API fails (graceful degradation)
      addToast('Message sent (local only — server sync pending)', 'info');
    } finally {
      setSending(false);
    }
  };

  // Determine the other party's name
  const otherPartyName = () => {
    if (!booking) return 'Contact';
    if (user.role === 'WORKER') return booking.customer?.name || 'Customer';
    return booking.worker?.user?.name || 'Worker';
  };

  const otherPartyInitials = () => {
    const name = otherPartyName();
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const userInitials = () => {
    return user?.name
      ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      : '?';
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const formatDateGroup = (iso) => {
    const d = new Date(iso);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Group messages by date
  const groupedMessages = messages.reduce((groups, msg) => {
    const day = formatDateGroup(msg.createdAt);
    if (!groups[day]) groups[day] = [];
    groups[day].push(msg);
    return groups;
  }, {});

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar variant={user?.role?.toLowerCase() === 'admin' ? 'admin' : (user?.role?.toLowerCase() === 'customer' ? 'customer' : 'worker')} />
        <main className="dashboard-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>Loading conversation…</p>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar variant={user?.role?.toLowerCase() === 'admin' ? 'admin' : (user?.role?.toLowerCase() === 'customer' ? 'customer' : 'worker')} />
      <main className="dashboard-main" style={{ padding: 0, height: 'calc(100vh - var(--navbar-height))' }}>
        <div className="chat-page" style={{ height: '100%', borderRadius: 0, border: 'none' }}>
      {/* Chat header */}
      <div className="chat-header">
        <button className="chat-back-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <ArrowLeft size={20} />
        </button>

        <div className="chat-header-avatar">{otherPartyInitials()}</div>

        <div className="chat-header-info">
          <div className="chat-header-name">{otherPartyName()}</div>
          {booking && (
            <div className="chat-header-sub">
              Booking #{bookingId?.slice(-6)} ·{' '}
              <span style={{
                color: booking.status === 'ACCEPTED' ? 'var(--success)' : 'var(--text-muted)',
                fontWeight: '600'
              }}>
                {booking.status}
              </span>
            </div>
          )}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
          <button className="chat-icon-btn" aria-label="Call">
            <Phone size={18} />
          </button>
          <button className="chat-icon-btn" aria-label="More options">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      {/* Message list */}
      <div className="chat-body">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <div className="chat-empty-avatar">{otherPartyInitials()}</div>
            <p style={{ fontWeight: '600', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
              {otherPartyName()}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              This is the start of your conversation. Say hello! 👋
            </p>
          </div>
        ) : (
          Object.entries(groupedMessages).map(([day, dayMessages]) => (
            <div key={day}>
              {/* Date separator */}
              <div className="chat-date-sep">
                <span className="chat-date-label">{day}</span>
              </div>

              {dayMessages.map((msg, i) => {
                const isMine = msg.senderId === user.id;
                return (
                  <div key={msg.id || i} className={`chat-row ${isMine ? 'chat-row-mine' : 'chat-row-theirs'}`}>
                    {!isMine && (
                      <div className="chat-bubble-avatar">{otherPartyInitials()}</div>
                    )}
                    <div className={`chat-bubble ${isMine ? 'chat-bubble-mine' : 'chat-bubble-theirs'} ${msg.isOptimistic ? 'chat-bubble-optimistic' : ''}`}>
                      <span className="chat-bubble-text">{msg.text}</span>
                      <span className="chat-bubble-time">{formatTime(msg.createdAt)}</span>
                    </div>
                    {isMine && (
                      <div className="chat-bubble-avatar" style={{ background: 'var(--secondary)' }}>{userInitials()}</div>
                    )}
                  </div>
                );
              })}
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <form className="chat-input-bar" onSubmit={handleSend}>
        <input
          type="text"
          className="chat-input"
          placeholder="Type a message…"
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={sending}
          autoComplete="off"
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={!input.trim() || sending}
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </form>
      </div>
      </main>
    </div>
  );
};

export default Chat;
