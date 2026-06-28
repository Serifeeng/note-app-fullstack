import React, { useEffect, useState } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Start exit animation after 3 seconds
    const timer = setTimeout(() => {
      setIsExiting(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return (
          <span className="toast-emoji-icon">🌸</span>
        );
      case 'error':
        return (
          <span className="toast-emoji-icon">⚠️</span>
        );
      case 'info':
      default:
        return (
          <span className="toast-emoji-icon">⭐️</span>
        );
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'success':
        return 'basarili.exe';
      case 'error':
        return 'hata_raporu.exe';
      case 'info':
      default:
        return 'sistem_mesaji.exe';
    }
  };

  return (
    <div className={`toast ${type} ${isExiting ? 'exit' : 'enter'}`}>
      {/* Toast Titlebar */}
      <div className="window-titlebar" style={{ padding: '4px 10px', fontSize: '1.1rem', borderBottom: '2px solid #332c25' }}>
        <div className="window-title-content">
          <span className="window-icon">💬</span>
          <span>{getTitle()}</span>
        </div>
        <div className="window-controls">
          <button 
            onClick={() => { setIsExiting(true); setTimeout(onClose, 300); }} 
            className="win-btn close" 
            title="Kapat"
            style={{ width: '16px', height: '16px', fontSize: '8px', border: '1.5px solid #332c25', boxShadow: '0.75px 0.75px 0px #332c25' }}
          >
            ×
          </button>
        </div>
      </div>

      <div className="toast-content">
        <div className="toast-icon">
          {getIcon()}
        </div>
        <span className="toast-message">{message}</span>
      </div>
    </div>
  );
};

export default Toast;
