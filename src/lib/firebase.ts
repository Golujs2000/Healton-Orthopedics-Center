import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyBPOv_UNEJ6BLXvonfjkkIkA5BpsERcoE4',
  authDomain: 'nirviai-projects.firebaseapp.com',
  projectId: 'nirviai-projects',
  storageBucket: 'nirviai-projects.firebasestorage.app',
  messagingSenderId: '592692096962',
  appId: '1:592692096962:web:89cc3724b34c6a7576705b',
  measurementId: 'G-D4EWRJLXGB',
};

export const firebaseApp = initializeApp(firebaseConfig);

export const analyticsPromise =
  typeof window !== 'undefined'
    ? isSupported().then((ok) => (ok ? getAnalytics(firebaseApp) : null))
    : Promise.resolve(null);
