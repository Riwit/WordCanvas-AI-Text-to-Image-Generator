import React, { useContext, useState, useEffect } from 'react';
import "../App.css";
import { Link } from 'react-router-dom'
import { RiImageAiLine } from "react-icons/ri";
import { GrDocumentUpload } from "react-icons/gr";
import { AiOutlinePlus } from "react-icons/ai";
import { IoMdArrowRoundUp } from "react-icons/io";
import { dataContext, user, prevUser } from '../context/UserContext';
import Chat from './Chat';
import { generateResponse } from '../gemini';
import { query } from '../huggingface';
import { auth, db } from '../firebase';
import { toast } from 'react-toastify'
import { doc, getDoc } from 'firebase/firestore';
import Logo from '../assets/Logo.svg'
import 'aos/dist/aos.css';
import { collection, addDoc, serverTimestamp, getDocs, where, query as firestoreQuery } from "firebase/firestore";
import { IoMic, IoImage } from 'react-icons/io5';
import { BiMailSend } from "react-icons/bi";
import { TfiMenu } from "react-icons/tfi";


function Home() {

    const [input, setInput] = useState("");
    const [userDetails, setUserDetails] = useState(null)
    const [menuOpen, setMenuOpen] = useState(false);


    // Fetch user details
    const fetchUserData = async () => {
        auth.onAuthStateChanged(async (user) => {
            console.log(user);
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setUserDetails(docSnap.data())
                console.log(docSnap.data());
            } else {
                console.log("User is not logged in")
            }
        })
    }
    useEffect(() => {
        fetchUserData()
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

    let { startRes, setStartRes, popUp, setPopUp, /*input, setInput,*/ feature, setFeature, showResult, setShowResult, prevFeature, setPrevFeature, genImgUrl, setGenImgUrl } = useContext(dataContext)

    async function handleSumbit(e) {
        e.preventDefault();
        setStartRes(true)
        setPrevFeature(feature)
        setShowResult("")
        prevUser.data = user.data,
            prevUser.mime_type = user.mime_type,
            prevUser.imgUrl = user.imgUrl,
            prevUser.prompt = input,
            user.data = null
        user.mime_type = null
        user.imgUrl = null

        setInput("")
        let result = await generateResponse()
        setShowResult(result)
        setFeature("chat")

    }

    function handleImage(e) {
        setFeature("upimg")
        let file = e.target.files[0]

        let reader = new FileReader()
        reader.onload = (event) => {
            let base64 = event.target.result.split(",")[1]
            user.data = base64
            user.mime_type = file.type
            // console.log(event);
            user.imgUrl = `data:${user.mime_type};base64,${user.data}`
        }
        reader.readAsDataURL(file)
    }

    //  this is generateimage 
    async function handleGenerateImg() {
        if (!input.trim()) return; // Prevent empty submissions

        setStartRes(true);
        setPrevFeature(feature);
        setGenImgUrl("");

        let textId = new Date().getTime().toString(); // Unique ID for text input
        prevUser.prompt = input;

        try {
            let result = await query(); // Pass input to query()

            if (result) {
                let imageUrl = URL.createObjectURL(result); // Convert image blob to URL
                setGenImgUrl(imageUrl);

                // Store generated image in Firestore
                if (auth.currentUser) {
                    await addDoc(collection(db, "generateimage"), {
                        imageid: new Date().getTime().toString(),
                        textid: textId, // Linking image to text
                        userid: auth.currentUser.uid,
                        imageurl: imageUrl,
                        createdAt: serverTimestamp(),
                    });

                    console.log("Generated image stored successfully!");
                } else {
                    alert("You must be logged in to save images.");
                }
            } else {
                console.error("Image generation failed.");
            }

        } catch (error) {
            console.error("Error generating image or storing in Firestore:", error);
        }

        setInput("");
        setFeature("chat");
    }



    // stop 



    // user can enter the text 
    // Function to store user input in Firestore
    const storeUserInput = async () => {
        if (!input.trim()) return; // Prevent empty submissions

        if (auth.currentUser) {
            try {
                await addDoc(collection(db, "textinput_collection"), {
                    textid: new Date().getTime().toString(),
                    userid: auth.currentUser.uid,
                    text: input,
                    timestamp: serverTimestamp(),
                });
                setInput(""); // Clear input after storing
                console.log("Text saved successfully!");
            } catch (error) {
                console.error("Error storing data:", error);
            }
        } else {
            alert("You must be logged in to save text.");
        }
    };

    const page = () => {
        window.location.href = "/voice";
    }

    const email = userDetails?.email;
    const subject = `Hello! ${userDetails?.firstname} ${userDetails?.lastname}`;
    const body = `Hi,\n\nHere's the image you generated:\n\nCopy Image and Paste the Image:- \n\nEnjoy!`;
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // stop the code

    return (
        <div className='home'
            data-aos="zoom-in"
            data-aos-easing="ease-in-out"
            data-aos-delay="20"
            data-aos-anchor-placement="top-bottom">
            {/* navabar for website logo and user name and logout button */}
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
                <div className={`nav-bar ${menuOpen ? "show" : ""}`}><p className='page' onClick={page}>Voice image</p>
                    <p className='page-upload' onClick={() => {
                        document.getElementById("inputImg").click()
                    }}>Upload Image</p>
                    <p className='page-generate' onClick={() => {
                        setPopUp(false)
                        setFeature("genimg")
                    }}>Generate Image</p>
                </div>
                <br />
                <div>
                    {userDetails ? (
                        <><div>
                            <p className='showmail'>Email: {userDetails.email}</p>
                            <button className='logout' onClick={handleLogout}>Log-Out</button>
                            <a href={gmailLink} target='_black' className='mailIcon'><BiMailSend /></a></div>
                        </>
                    ) : (<h3>Loading...</h3>)}
                </div>
            </nav>
            <input type='file' accept='image/*' hidden id='inputImg' onChange={(e) => handleImage(e)} />
            {/* image generate and upload image buttom */}
            {!startRes ? <div className="hero">
                <span id='tag'>What can I help with ?</span>
                <div className="cate">
                    <div className="upImg" onClick={() => {
                        document.getElementById("inputImg").click()
                    }}>
                        <GrDocumentUpload />
                        <span>Upload Image</span>
                    </div>
                    <div className="genImg" onClick={() => setFeature("genimg")}>
                        <RiImageAiLine />
                        <span>Generate Image</span>

                    </div>
                    <div><p className='chat' onClick={page}><IoMic /> Voice image<div className='page-width'></div></p></div>
                    {/* <div className="chat" onClick={() => setFeature("chat")}>
                        <IoChatbubblesOutline />
                        <span>Let's Chats</span>
                    </div> */}
                </div>
            </div> : <Chat />}


            <form className="input-box" onSubmit={(e) => {
                e.preventDefault()
                if (input) {
                    if (feature == "genimg") {
                        handleGenerateImg()
                    } else {
                        handleSumbit(e)
                    }
                }
            }}>
                {/* <img src={user.imgUrl} alt="" id='img' /> */}
                {popUp ? <div className="pop-up">
                    <div className="select-up" onClick={() => {
                        setPopUp(false)
                        setFeature("chat")
                        document.getElementById("inputImg").click()
                    }}>
                        <GrDocumentUpload />
                        <span>Upload Image</span>
                    </div>
                    <div className="select-gen" onClick={() => {
                        setPopUp(false)
                        setFeature("genimg")
                    }}>
                        <RiImageAiLine />
                        <span>Generate Image</span>
                    </div>
                </div> : null}

                <div id='add' onClick={() => {
                    setPopUp(prev => !prev)
                }}>
                    {feature == "genimg" ? <RiImageAiLine id='genImg' /> : <AiOutlinePlus />}

                </div>
                <input type="text" name="" id="" placeholder='Ask Something...'
                    onChange={(e) => setInput(e.target.value)} value={input} />
                <img src={user.imgUrl} alt="" id='img' />
                {input ? <button id='submit' onClick={storeUserInput}>
                    <IoMdArrowRoundUp />
                </button> : null}
            </form>
        </div>
    )
}

export default Home
