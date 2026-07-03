import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, off } from 'firebase/database';

function useTrip(tripId) {
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!tripId) {
      setLoading(false);
      setError("No trip ID provided.");
      return;
    }

    const tripRef = ref(db, `trips/${tripId}`);
    const listener = onValue(tripRef, (snapshot) => {
      if (snapshot.exists()) {
        setTrip(snapshot.val());
      } else {
        setTrip(null);
        setError("Trip not found.");
      }
      setLoading(false);
    }, (err) => {
      setError(err.message);
      setLoading(false);
    });

    return () => off(tripRef, 'value', listener);
  }, [tripId]);

  return { trip, loading, error };
}

export default useTrip;