import React, { useContext, useState, useEffect, useRef } from 'react';
import '../App.css';
import { dataContext, prevUser } from '../context/UserContext';
import generate from '../assets/generate.gif'
import write from '../assets/write.gif'
import { db, auth } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { FaCopy } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { MdFullscreen } from "react-icons/md";
import { toast } from 'react-toastify';

function Chat({ fileName = "wordcanvas" }) {

  const imgRef = useRef(null);
  const [content, setContent] = useState("");
  const user = auth.currentUser; // Get logged-in user

  useEffect(() => {
    const saveText = async () => {
      if (content.trim() === "" || !user) return; // Prevent empty saves
      try {
        await addDoc(collection(db, "textinput_collection"), {
          userId: user.uid, // Save the current user's ID
          content,
          timestamp: serverTimestamp(), // Save current timestamp
        });
        console.log("Text saved successfully");
      } catch (error) {
        console.error("Error saving text:", error);
      }
    };

    const timeoutId = setTimeout(saveText, 2000); // Auto-save every 2 seconds
    return () => clearTimeout(timeoutId); // Cleanup function
  }, [content, user]); // Runs when content changes

  const copyText = () => {
    navigator.clipboard.writeText(showResult);
    toast.success("Copied");
  }

  const handleDownload = async () => {
    if (!genImgUrl) {
      alert("No image available to download.");
      return;
    }

    try {
      const response = await fetch(genImgUrl, { mode: "cors" });
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${fileName}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(blobUrl); // Cleanup
      toast.success("Success Fully Download.")
    } catch (error) {
      console.error("Error downloading image:", error);
      toast.error("Failed to download image.");
    }
  };

  const handleFullscreen = () => {
    if (imgRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        imgRef.current.requestFullscreen();
      }
    }
  };


  let { input, setInput, prevInput, setPrevInput, showResult, setShowResult, feature, prevFeature, setPrevFeature, setFeature, genImgUrl, setGenImgUrl } = useContext(dataContext)

  return (
    <div className='chat-page'
      data-aos="zoom-in"
      data-aos-easing="ease-in-out"
      data-aos-delay="20"
      data-aos-anchor-placement="top-bottom">
      <div className="user">
        <h5>User</h5>
        {prevFeature == "upimg" ? <><img src={prevUser.imgUrl} alt="" />
          <span>{prevUser.prompt}</span></> : <span>{prevUser.prompt}</span>}

      </div>
      <div className="ai">
        {prevFeature == "genimg" ? <>
          {!genImgUrl ? null : <span><h5>AI</h5><button onClick={handleDownload} className='copyBtn'><MdDownload /></button><button onClick={handleFullscreen} className='copyBtn'> <MdFullscreen /></button><button></button></span>}</> :
          !showResult ? null : <span><h5>AI</h5><button onClick={copyText} className='copyBtn'><FaCopy /></button></span>}
        {prevFeature == "genimg" ? <>
          {!genImgUrl ? <span>Genarate Image... <br /><img src={generate} style={{ width: "100px", height: "100px" }} /></span> : <img src={genImgUrl} alt="" className='fullScreen' ref={imgRef} />}</> :
          !showResult ? <span>Loading... <br /><img src={write} style={{ width: "100px", height: "100px" }} /></span> : <span>{showResult}</span>}
      </div>
    </div>
  )
}

export default Chat