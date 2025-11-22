import React, { useRef, useState, useEffect } from 'react';

const ImageUpload = ({ onInput }) => {
  const filePickerRef = useRef();
  const [file, setFile] = useState();
  const [previewUrl, setPreviewUrl] = useState();

  useEffect(() => {
    if (!file) {
      setPreviewUrl(undefined);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = () => setPreviewUrl(fileReader.result);
    fileReader.readAsDataURL(file);
  }, [file]);

  const pickedHandler = event => {
    let pickedFile;
    if (event.target.files && event.target.files.length === 1) {
      pickedFile = event.target.files[0];
      setFile(pickedFile);
      onInput(pickedFile);
    }
  };

  return (
    <div>
      <input
        ref={filePickerRef}
        style={{ display: 'none' }}
        type="file"
        accept=".jpg,.png,.jpeg"
        onChange={pickedHandler}
      />
      <button type="button" onClick={() => filePickerRef.current.click()}>
        Pick Image
      </button>
      {previewUrl && <img src={previewUrl} alt="Preview" width={100} />}
    </div>
  );
};

export default ImageUpload;
