import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios'; // ✅ Add this
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import image from '../assets/image.png';
import { db } from '../firebase';
import { addDoc, collection, serverTimestamp, doc, getDoc, query, where, getDocs, setDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import Logo from '../assets/Logo.svg';
import { Link } from 'react-router-dom';
import { MdDownload } from "react-icons/md";
import { MdFullscreen } from "react-icons/md";
import { FaCopy } from "react-icons/fa";
import { LuSpeech } from "react-icons/lu";
import { FaMicrophoneSlash } from 'react-icons/fa';
import { SiOpenai } from 'react-icons/si';
import { toast } from 'react-toastify';
import { BiMailSend } from "react-icons/bi";
import { FaDeleteLeft } from "react-icons/fa6";
import { TfiMenu } from "react-icons/tfi";


const Voice = ({ fileName = "wordcanvas" }) => {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState(''); // ✅ For the generated image
  const { transcript, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();
  const auth = getAuth();
  const user = auth.currentUser;
  const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
  const [userDetails, setUserDetails] = useState(null)
  const imgRef = useRef(null);
  const [textHidden, setTextHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fetch user details
  useEffect(() => {
    const fetchUserData = async () => {
      auth.onAuthStateChanged(async (user) => {
        if (user) {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserDetails(docSnap.data());
            console.log(docSnap.data());
          } else {
            console.log("User document not found");
          }
        } else {
          console.log("No user is logged in");
        }
      });
    };

    fetchUserData();
  }, []);


  async function handleLogout() {
    try {
      await auth.signOut();
      window.location.href = "/";
      console.log("user logged out successfully");
      toast.success("User logged out Successfully!"), {
        position: "top-right",
      }
    } catch (error) {
      console.error("Error logged out:", error.message);

    }
  }

  useEffect(() => {
    setText(transcript);
  }, [transcript]);

  if (!browserSupportsSpeechRecognition) {
    return <p>Your browser does not support Speech Recognition.</p>;
  }

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    console.log(text);

    if (!text.trim()) return;

    try {
      // ✅ Check for duplicate entry in Firestore
      const q = query(
        collection(db, 'voicegenerateimage'),
        where('userid', '==', user.uid),
        where('text', '==', text)
      );
      const existing = await getDocs(q);

      if (!existing.empty) {
        alert('You have already generated an image for this text.');
        return;
      }

      // ✅ Generate the image
      const response = await axios.post(
        'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-dev',
        { inputs: text },
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            'Content-Type': 'application/json',
          },
          responseType: 'blob',
        }
      );

      const img = URL.createObjectURL(response.data);
      setImageUrl(img);

      // ✅ Save to Firestore with all required fields, including imageid
      if (user) {
        const docRef = await addDoc(collection(db, 'voicegenerateimage'), {
          text: text,
          imageurl: img,
          userid: user.uid,
          createtime: serverTimestamp(),
        });

        // Add imageid to the document
        await setDoc(doc(db, 'voicegenerateimage', docRef.id), {
          imageid: docRef.id
        }, { merge: true });

        console.log('Saved to Firestore!');
      }

    } catch (err) {
      console.error('Image generation error:', err);
    }
    setLoading(false);
  };



  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleDownload = async () => {
    if (!imageUrl) {
      alert("No image available to download.");
      return;
    }

    try {
      const response = await fetch(imageUrl, { mode: "cors" });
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
  const page = () => {
    window.location.href = "/home";
  }

  const handleDelete = () => {
    setText('');
    resetTranscript();
    toast.success("Text deleted successfully.");
  };


  const email = userDetails?.email;
  const subject = `Hello! ${userDetails?.firstname} ${userDetails?.lastname}`;
  const body = `Hi,\n\nHere's the image you generated:\n\nCopy Image and Paste the Image:- \n\nEnjoy!`;
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return (
    <>
      <nav>
        <div className='logo-img' onClick={() => {
          setFeature("chat")
          setStartRes(false)
          user.data = null
          user.mime_type = null
          user.imgUrl = null
          setPopUp(false)
        }}><img src={Logo} className='logo1' /></div>
        <button className="menu-icon" onClick={() => setMenuOpen(prev => !prev)}>
          <TfiMenu />
        </button>
        <div className={`nav-bar ${menuOpen ? "show" : ""}`}><p className='page-home' onClick={page}>Home</p>
        </div>
        <br /><br />
        <div>
          {userDetails ? (
            <>
              <div>
                <p className='showmail'>Email: {userDetails?.email}</p>
                <button className='logout' onClick={handleLogout}>Log-Out</button>
                <a href={gmailLink} target='_black' className='mailIcon'><BiMailSend /></a>
              </div>
            </>
          ) : (<h3>Loading...</h3>)}
        </div>
      </nav>
      <div className='Container'>
        <h2>You can speech to text convert or text to image</h2>
        <br />
        <p className='showmail'>Hello, {userDetails?.firstname} {userDetails?.lastname}</p>
        <form onSubmit={handleSubmit}>
          <textarea
            value={text}
            onChange={handleChange}
            placeholder="Speak or type here..."
            rows={5}
          />
          <div className="btn-style">
            <button type="button" className='main-button' onClick={() => { navigator.clipboard.writeText(text); toast.success("Copy Text Successfully.") }}><FaCopy /></button>
            <button type="button" className='main-button' onClick={startListening}><LuSpeech /></button>
            <button type="button" className='main-button' onClick={SpeechRecognition.stopListening}><FaMicrophoneSlash /></button>
            <button type="submit" className='main-button'><SiOpenai /></button>
            <button type="button" className='main-button' onClick={handleDelete}><FaDeleteLeft /></button>
          </div>
        </form>
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontSize: "2rem" }}>Generated Image:</h2>
          {loading ? (
            <div>
              <div class="loader"></div>
            </div>
          ) : (
            !imageUrl ? (
              <img src={image} alt="" width="400" />
            ) : (
              <span>
                <button onClick={handleDownload} className="copyBtn"><MdDownload /></button>
                <button onClick={handleFullscreen} className="copyBtn"><MdFullscreen /></button>
                <br />
                <img src={imageUrl} alt="Generated" width="400" ref={imgRef} />
              </span>
            )
          )}
        </div>

      </div>
    </>
  );
};

export default Voice;
