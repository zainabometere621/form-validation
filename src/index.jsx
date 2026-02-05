import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../src/App';


// const root = createRoot(document.getElementById("root"));
// root.render(<App />);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);