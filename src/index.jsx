import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import {FirebaseProvider} from './firebase';
import ReduxProvider from './redux';
import MaskDiv from './components/MaskDiv'

ReactDOM.render(
    <ReduxProvider>
        <FirebaseProvider>
            <MaskDiv/>
            <App />
        </FirebaseProvider>
    </ReduxProvider>,
    document.getElementById('root')
);
