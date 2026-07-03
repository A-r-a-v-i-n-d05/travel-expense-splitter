import React from 'react';
import HomePage from './pages/HomePage';
import TripPage from './pages/TripPage';

function App() {
  const [path, setPath] = React.useState(window.location.pathname);

  const navigate = (newPath) => {
    window.history.pushState({}, '', newPath);
    setPath(newPath);
  };

  if (path.startsWith('/trip/')) {
    const tripId = path.split('/trip/')[1];
    return <TripPage tripId={tripId} navigate={navigate} />;
  }

  return <HomePage navigate={navigate} />;
}

export default App;