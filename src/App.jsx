import React from 'react';

export default function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div
        style={{
          maxWidth: '640px',
          width: '100%',
          background: '#1e293b',
          border: '1px solid #334155',
          borderTop: '4px solid #2dd4bf',
          borderRadius: '14px',
          padding: '2rem 2.25rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#5eead4',
            background: '#13313e',
            border: '1px solid #0d9488',
            borderRadius: '999px',
            padding: '0.28rem 0.85rem',
            marginBottom: '1rem',
          }}
        >
          DevOps Bootcamp · GitOps Lecture 1
        </div>
        <h1 style={{ margin: '0 0 0.75rem', fontSize: '2rem', color: '#ffffff' }}>
          Argo CD + GitHub Actions Live Demo
        </h1>
        <p style={{ margin: '0 0 1.25rem', color: '#cbd5e1', lineHeight: 1.6 }}>
          Deployed declaratively via the <strong>App of Apps</strong> pattern on{' '}
          <code>kind-argocd-lab</code> with automated GHCR image tag updates.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ background: '#0f172a', padding: '0.75rem', borderRadius: '8px' }}>
            <div style={{ color: '#94a3b8', fontSize: '0.72rem' }}>CI Pipeline</div>
            <div style={{ color: '#38bdf8', fontWeight: 700 }}>GitHub Actions</div>
          </div>
          <div style={{ background: '#0f172a', padding: '0.75rem', borderRadius: '8px' }}>
            <div style={{ color: '#94a3b8', fontSize: '0.72rem' }}>CD Engine</div>
            <div style={{ color: '#4ade80', fontWeight: 700 }}>Argo CD Sync</div>
          </div>
          <div style={{ background: '#0f172a', padding: '0.75rem', borderRadius: '8px' }}>
            <div style={{ color: '#94a3b8', fontSize: '0.72rem' }}>Status</div>
            <div style={{ color: '#fbbf24', fontWeight: 700 }}>Synced &amp; Healthy</div>
          </div>
        </div>
      </div>
    </main>
  );
}
