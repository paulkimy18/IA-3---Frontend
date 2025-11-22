import React from 'react';

const PlaceList = ({ places, setPlaces }) => {
  // Handler for deleting a place
  const deleteHandler = async (pid) => {
    if (!window.confirm('Delete this place?')) return;
    const response = await fetch(`/api/places/${pid}`, { method: 'DELETE' });
    if (response.ok) {
      setPlaces(prev => prev.filter(pl => pl._id !== pid));
    } else {
      alert("Could not delete place.");
    }
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2>All Places</h2>
      {places.map(pl => (
        <div className="place-card" key={pl._id}>
          <h4>{pl.title}</h4>
          <p>{pl.description}</p>
          <p>{pl.address}</p>
          {pl.image && (
            <img
              src={`http://localhost:5001/${pl.image}`}
              alt={pl.title}
              className="place-img"
              style={{
                display: 'block',
                margin: '0 auto 16px auto',
                borderRadius: 8,
                maxWidth: 320,
                width: 'auto',
                height: 'auto',
                maxHeight: 160,
                objectFit: 'contain',
                boxShadow: '0 2px 8px rgba(100,120,200,0.07)'
              }}
            />
          )}
          <button
            onClick={() => deleteHandler(pl._id)}
            className="place-card-button"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default PlaceList;
