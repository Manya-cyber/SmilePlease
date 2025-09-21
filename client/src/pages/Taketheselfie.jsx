import React from 'react'
import WebcamCapture from '../WebcamCapture'


function Taketheselfie() {
  return (
    <div className="bg-yellow-200 h-screen flex items-center justify-center">
      <div className="border-8 border-yellow-500 p-4 rounded-xl">
        <WebcamCapture />
      </div>
    </div>
  );
}


export default Taketheselfie