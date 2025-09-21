import React, { useRef, useCallback, useState, useEffect } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import { FaceMesh } from "@mediapipe/face_mesh";
import { Camera } from "@mediapipe/camera_utils";

const WebcamCapture = () => {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [message, setMessage] = useState("");
  const [canCapture, setCanCapture] = useState(false);

  useEffect(() => {
    const faceMesh = new FaceMesh({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    faceMesh.onResults((results) => {
      if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        const landmarks = results.multiFaceLandmarks[0];

        // Mouth landmarks
        const upperLip = landmarks[13];
        const lowerLip = landmarks[14];
        const leftMouth = landmarks[61];
        const rightMouth = landmarks[291];
       


        // Check mouth openness + smile width
        const faceWidth = Math.abs(landmarks[234].x - landmarks[454].x); // left vs right cheek
        const mouthOpen = (Math.abs(upperLip.y - lowerLip.y) / faceWidth) > 0.05;
        const smiling = (Math.abs(leftMouth.x - rightMouth.x) / faceWidth) > 0.4;


        if (mouthOpen && smiling) {
          setCanCapture(true);
          setMessage("😁 You have the prettiest smiles!! Ready to capture.");
        } else {
          setCanCapture(false);
          setMessage("Common show those beautiful teeths!!");
        }
      }
    });

    if (webcamRef.current && webcamRef.current.video) {
      const camera = new Camera(webcamRef.current.video, {
        onFrame: async () => {
          await faceMesh.send({ image: webcamRef.current.video });
        },
        width: 640,
        height: 480,
      });
      camera.start();
    }
  }, []);

  const capture = useCallback(() => {
    if (!canCapture) {
      setMessage("⚠️ Not smiling with teeth!");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);

    axios
      .post("http://localhost:8000/api/photos", { image: imageSrc })
      .then((res) => {
        setMessage("Photo saved ✅");
        console.log("Saved:", res.data);
      })
      .catch((err) => {
        setMessage("Upload failed ❌");
        console.error("Error uploading photo:", err);
      });
  }, [webcamRef, canCapture]);

  return (
    <div className="flex flex-col items-center">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={700}
        videoConstraints={{
          width: 1280,
          height: 720,
          facingMode: "user",
        }}
        className="rounded-xl shadow-lg border-8 border-yellow-500"
      />

      <button
        onClick={capture}
        disabled={!canCapture}
        className={`m-4 flex items-center px-6 py-3 rounded-full 
          ${canCapture ? "bg-yellow-400 hover:bg-yellow-500" : "bg-gray-400 cursor-not-allowed"}`}
      >
        Capture
      </button>

      {message && <p className="mt-2 text-sm">{message}</p>}
    </div>
  );
};

export default WebcamCapture;
