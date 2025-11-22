import React, { useState } from 'react';
import ImageUpload from './ImageUpload';

const NewPlace = ({ userId, places, setPlaces }) => {
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    address: '',
    image: null
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const inputChangeHandler = e => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const imageInputHandler = imgFile => {
    setFormState(prev => ({
      ...prev,
      image: imgFile
    }));
  };

  const submitHandler = async e => {
    e.preventDefault();
    if (!formState.image) {
      setError('Please select an image.');
      return;
    }
    setStatus('uploading');
    const formData = new FormData();
    formData.append('title', formState.title);
    formData.append('description', formState.description);
    formData.append('address', formState.address);
    formData.append('creator', userId);
    formData.append('image', formState.image);

    try {
      const response = await fetch('/api/places', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      setStatus(response.ok ? 'success' : 'fail');
      alert(data.message || "Place created!");
      if (response.ok && data.place) {
        // Add new place to shared places state
        setPlaces(prev => [data.place, ...prev]);
        // Optionally clear form
        setFormState({
          title: '',
          description: '',
          address: '',
          image: null
        });
      }
    } catch {
      setStatus('fail');
      alert('Could not create place.');
    }
  };

  return (
    <div>
      <h2>Add New Place</h2>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          name="title"
          value={formState.title}
          onChange={inputChangeHandler}
          placeholder="Title"
          required
        />
        <input
          type="text"
          name="description"
          value={formState.description}
          onChange={inputChangeHandler}
          placeholder="Description"
          required
        />
        <input
          type="text"
          name="address"
          value={formState.address}
          onChange={inputChangeHandler}
          placeholder="Address"
          required
        />
        <ImageUpload onInput={imageInputHandler} />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" disabled={status === 'uploading'}>
          Add Place
        </button>
      </form>
      {status === 'success' && <p>Place Added!</p>}
      {status === 'fail' && <p>Failed, try again.</p>}
    </div>
  );
};

export default NewPlace;
