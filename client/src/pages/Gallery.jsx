import React, { useEffect, useState } from "react";
import axios from "axios";
import { IoIosClose } from "react-icons/io";

function Gallery() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/photos");
        setPhotos(res.data);
      } catch (err) {
        console.error("Error fetching photos:", err);
      }
    };
    fetchPhotos();
  }, []);

  const handleDel = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/photos/${id}`);
      setPhotos(photos.filter((photo) => photo._id !== id));
    } catch (err) {
      console.error("Error deleting photo:", err);
    }
  };

  return (
 <div>
  {photos.length>0 ?

     <div className="grid grid-cols-3 gap-4 p-4">
    
      
      {photos.map((photo) => (
        <div key={photo._id} className="relative">
          <img
            src={photo.image}
            alt="Captured"
            className="rounded-lg shadow-md"
          />
          <button
            onClick={() => handleDel(photo._id)}
            className="absolute top-2 right-2 hover:bg-white rounded-full "
          >
          <IoIosClose />
          </button>
        </div>
      ))}
    </div>
  
  
  :
  
  <h1 className="m-4 p-4 text-2xl text-yellow-800">Seems like you are not smiling these days 😞</h1>}
 </div>
  );
}

export default Gallery;
