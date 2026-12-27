import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import {FirebaseProvider} from './firebase';
import ReduxProvider from './redux';
import MaskDiv from './components/MaskDiv'

createRoot(document.getElementById('root')).render(
    <ReduxProvider>
        <FirebaseProvider>
            <MaskDiv/>
            <App />
        </FirebaseProvider>
    </ReduxProvider>
);
