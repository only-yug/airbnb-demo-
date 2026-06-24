import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import mock backend to intercept API requests
import './mockBackend/index.js';

createRoot(document.getElementById('root')).render(
  <App />
)
