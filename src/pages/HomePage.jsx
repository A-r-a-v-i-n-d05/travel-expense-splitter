import React, { useState } from 'react';
import { db } from '../firebase';
import { ref, set, get } from 'firebase/database';
import { generateTripId } from '../utils/tripId';
import useLocalStorage from '../hooks/useLocalStorage';

function HomePage({ navigate }) {
  const [tripName, setTripName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [error, setError] = useState('');
  const [myTrips, setMyTrips] = useLocalStorage('myTrips', []);

  const handleCreateTrip = async () => {
    const trimmedName = tripName.trim();
    if (!trimmedName) {
      setError('Travel name is required.');
      return;
    }

    let newTripId;
    let idExists = true;
    while (idExists) {
      newTripId = generateTripId();
      const tripRef = ref(db, `trips/${newTripId}`);
      const snapshot = await get(tripRef);
      idExists = snapshot.exists();
    }

    const tripRef = ref(db, `trips/${newTripId}`);
    await set(tripRef, { name: trimmedName });

    if (!myTrips.find(t => t.id === newTripId)) {
      setMyTrips([...myTrips, { id: newTripId, name: trimmedName }]);
    }

    navigate(`/trip/${newTripId}`);
  };

  const handleJoinTrip = async () => {
    const trimmedCode = joinCode.trim();
    if (!trimmedCode) {
      setError('Trip code is required.');
      return;
    }
    const tripRef = ref(db, `trips/${trimmedCode}`);
    const snapshot = await get(tripRef);
    if (snapshot.exists()) {
      navigate(`/trip/${trimmedCode}`);
    } else {
      setError('Trip not found. Please check the code.');
    }
  };

  return (
    <div>
      <h1>Travel Expense Splitter</h1>
      <div className="card">
        <h2>+ New Travel</h2>
        <input type="text" value={tripName} onChange={(e) => setTripName(e.target.value)} placeholder="e.g., Goa Trip" />
        <button onClick={handleCreateTrip}>Create</button>
      </div>
      <div className="card">
        <h2>Join Existing Trip</h2>
        <input type="text" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder="Enter trip code" />
        <button onClick={handleJoinTrip}>Join</button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div className="card">
        <h2>Your Trips</h2>
        {myTrips.length > 0 ? (
          <ul>
            {myTrips.map(trip => (
              <li key={trip.id}><a href={`/trip/${trip.id}`} onClick={(e) => { e.preventDefault(); navigate(`/trip/${trip.id}`) }}>{trip.name} ({trip.id})</a></li>
            ))}
          </ul>
        ) : <p>No trips yet. Create or join one!</p>}
      </div>
    </div>
  );
}

export default HomePage;