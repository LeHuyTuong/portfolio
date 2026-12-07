import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '50vh',
          padding: '2rem',
          textAlign: 'center',
          fontFamily: 'Inter, sans-serif',
          color: 'var(--text-primary, #0f172a)',
          background: 'var(--bg-primary, #f8fafc)',
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Không tải được nội dung trang này</h2>
          <p style={{ color: 'var(--text-secondary, #64748b)', marginBottom: '1.5rem' }}>
            Phiên bản đang mở có thể đã cũ. Hãy tải lại trang; nếu vẫn lỗi, quay về trang chính.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 24px',
              background: '#1e3a8a',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Tải lại trang
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
