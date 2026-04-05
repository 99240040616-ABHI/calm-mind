import { supabase } from '../utils/supabase';

export default function Header({ toggleSidebar, user }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const email = user?.email || 'Student Account';
  const nameLabel = email.split('@')[0];
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(nameLabel)}&background=e0f2fe&color=0284c7`;

  return (
    <header className="top-header">
      <div className="menu-toggle" onClick={toggleSidebar}>
        <i className="fas fa-bars"></i>
      </div>
      <div className="user-profile">
        <button 
          onClick={handleLogout}
          style={{ background: 'none', border: '1px solid #e2e8f0', color: '#64748b', padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer', marginRight: '1rem', fontSize: '0.85rem', fontWeight: '500' }}
        >
          <i className="fas fa-sign-out-alt" style={{ marginRight: '6px' }}></i>
          Sign Out
        </button>
        <img 
          src={avatarUrl}
          alt="User Avatar" 
          className="avatar" 
        />
        <span>{email}</span>
      </div>
    </header>
  );
}
