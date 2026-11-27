import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';
import firebaseConfig from './config/firebase.json';

// Initialize Firebase using Vite env variables
if (window.firebase && !window.firebase.apps?.length) {
    window.firebase.initializeApp({
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY || firebaseConfig.apiKey,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || firebaseConfig.authDomain,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || firebaseConfig.projectId,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || firebaseConfig.storageBucket,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || firebaseConfig.messagingSenderId,
        appId: import.meta.env.VITE_FIREBASE_APP_ID || firebaseConfig.appId,
    });
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <HashRouter>
            <App />
            <Toaster
                position="bottom-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#1a1a2e',
                        color: '#e2d9c5',
                        border: '1px solid rgba(212,175,55,0.25)',
                        borderRadius: '8px',
                        fontSize: '14px',
                    },
                    success: { iconTheme: { primary: '#d4af37', secondary: '#1a1a2e' } },
                    error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
                }}
            />
        </HashRouter>
    </React.StrictMode>
);
