import React, { useState, useEffect } from 'react'
import { GiFallingStar } from "react-icons/gi";
// import Logo from '../assets/Logo.svg'
import { BsStars } from "react-icons/bs";
import "../App.css";
import image from '../assets/image.png';
import image1 from '../assets/image1.png'
import { IoEyeSharp } from "react-icons/io5";
import { RxMagicWand } from "react-icons/rx";
import { FaDownload } from "react-icons/fa";
import { RiFacebookLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import image2 from '../assets/image2.jpg'
import Logo from '../assets/Logo.svg'
import anime from '../assets/anime.png'
import anime1 from '../assets/anime1.png'

AOS.init();
AOS.refresh();
function Into() {

    return (
        <div>
            <div>
                <div className='nav'
                    data-aos="fade-right"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="500"
                    data-aos-anchor-placement="top-center">
                    <img src={Logo} className='logo' />
                    <div>
                        <Link to="/login"><button className='loginbtn'>Login</button></Link>
                        <Link to="/register"><button className='loginbtn'>SignUp</button></Link>
                    </div>
                </div>
                <div className='main'
                    data-aos="fade-up"
                    data-aos-mirror="true"
                    data-aos-once="false"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="200"
                    data-aos-anchor-placement="top-center">
                    <p className='show'>Best text to image generator <GiFallingStar /></p>
                    <h1>Turn text to <br /> <span>image</span>, in seconds.</h1>


                    <p className='into'>Unleash your creativity with AI. Turn your imagination into visual art in seconds - <br />just type, and watch the magic happen.</p>
                    <Link to="/register"><button className='Genbtn'>Generate Images<BsStars /></button></Link>

                    <div className='genimg'
                        data-aos="zoom-in-out"
                        data-aos-mirror="true"
                        data-aos-once="false"
                        data-aos-easing="ease-in-out"
                        data-aos-delay="500"
                        data-aos-anchor-placement="top-bottom">
                        {Array(6).fill('').map((item, index) => (
                            <img
                                className='img'
                                width={70}
                                key={index}
                                src={index % 2 === 0 ? image : image1}
                                whileHover={{ scale: 1.05, duration: 0.1 }}
                            />

                        ))}
                    </div>
                    <p>Generated images from Word-Canvas</p>
                    <div className="custom-shape-divider-bottom-1733313692">
                        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120"
                            preserveAspectRatio="none">
                            <path
                                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                                opacity=".25" className="shape-fill"></path>
                            <path
                                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                                opacity=".5" className="shape-fill"></path>
                            <path
                                d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                                className="shape-fill"></path>
                        </svg>
                    </div>
                </div>

                <div className='step'
                    data-aos="zoom-in-up"
                    data-aos-mirror="true"
                    data-aos-once="false"
                    data-aos-easing="ease-in-out-sine"
                    data-aos-delay="500"
                    data-aos-anchor-placement="top-center">
                    <div className='main1'>
                        <h1>
                            How it works
                        </h1>
                        <p>
                            Transform Words Into Stunning Images
                        </p>
                    </div>
                    <div className='steps'>
                        <div>
                            <div>
                                <span> <IoEyeSharp /></span>
                                <h2>Describe Your Vision</h2>
                                <p>Type a phrase, sentence, or paragraph that describes the image you want to create.</p></div>
                            <div><span><RxMagicWand /></span>
                                <h2>Describe Your Vision</h2>
                                <p>Type a phrase, sentence, or paragraph that describes the image you want to create.</p></div>
                            <div><span><FaDownload /></span>
                                <h2>Describe Your Vision</h2>
                                <p>Type a phrase, sentence, or paragraph that describes the image you want to create.</p></div>
                        </div>
                    </div>
                    <div className="custom-shape-divider-bottom-1733313692">
                        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120"
                            preserveAspectRatio="none">
                            <path
                                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                                opacity=".25" className="shape-fill"></path>
                            <path
                                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                                opacity=".5" className="shape-fill"></path>
                            <path
                                d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                                className="shape-fill"></path>
                        </svg>
                    </div>
                </div>
                <div className='discription'
                    data-aos="fade-up-right"
                    data-aos-mirror="true"
                    data-aos-once="false"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="50"
                    data-aos-anchor-placement="top-center">
                    <h1>Create AI Images</h1>
                    <p>Turn your imagination into visuals</p>
                </div>
                <div className='dis'
                    data-aos="flip-right"
                    data-aos-mirror="true"
                    data-aos-once="false"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="500"
                    data-aos-anchor-placement="top-center">
                    <div><img src={image2} alt="" srcSet="" />
                        <img src={anime} alt="" srcSet="" className='image2' />
                        <img src={anime1} alt="" srcSet="" className='image3' /></div>
                    <div>
                        <p>
                            Easily bring your ideas to life with our free AI image generator. Whether you need stunning visuals or unique imagery, our tool transforms your text into eye-catching images with just a few clicks. Imagine it, describe it, and watch it come to life instantly.
                        </p>
                        <p>
                            Simply type in a text prompt, and our cutting-edge AI will generate high-quality images in seconds. From product visuals to character designs and portraits, even concepts that don’t yet exist can be visualized effortlessly. Powered by advanced AI technology, the creative possibilities are limitless!
                        </p>
                    </div>
                </div>
                <div data-aos="flip-right"
                    data-aos-mirror="true"
                    data-aos-once="false"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="2000"
                    data-aos-anchor-placement="top-bottom">
                    <div className='main3'>
                        <div>
                            <h1>See the magic. Try now</h1>
                            <Link to="/register"><button className='Genbtn'>Generate Images<BsStars /></button></Link>
                        </div>

                    </div>
                    <div className='footer' >
                        <img src={Logo} className='logo' />
                        <div>
                            <span><RiFacebookLine /></span>
                            <span><FaInstagram /></span>
                            <span><FaTwitter /></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Into
