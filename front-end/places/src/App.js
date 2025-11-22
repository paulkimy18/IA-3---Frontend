import React, { useState, useEffect } from 'react';
import Auth from './Auth';
import NewPlace from './NewPlace';
import PlaceList from './PlaceList';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [places, setPlaces] = useState([]);

  // Fetch places when logged in
  useEffect(() => {
    if (user) {
      fetch('/api/places')
        .then(res => res.json())
        .then(data => setPlaces(data.places || []));
    }
  }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setPlaces([]);
  };

  return (
    <div className="centered-container">
      <h1>Places App Demo</h1>
      {!user && <Auth onLogin={handleLogin} />}
      {user && (
        <>
          <div className="profile-section">
            {user.image && (
              <div className="profile-pic-wrapper">
                <img
                  className="profile-pic"
                  src={`http://localhost:5001/${user.image}`}
                  alt="profile"
                />
              </div>
            )}
            <div className="profile-info">
              <p style={{ margin: 0, fontWeight: 'bold' }}>{user.name}</p>
              <p style={{ margin: '3px 0' }}>{user.email}</p>
              <button
                className="profile-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
          <NewPlace userId={user.userId} places={places} setPlaces={setPlaces} />
          <PlaceList places={places} setPlaces={setPlaces} />
        </>
      )}
    </div>
  );
}

export default App;
