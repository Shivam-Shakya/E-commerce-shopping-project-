import React from 'react'
import './Footer.css';
import visa from './pymentMethod/visa.png';
import discover from './pymentMethod/discover.png';
import paypal from './pymentMethod/paypal.png';
import googlePay from './pymentMethod/google-pay.png';
import card from './pymentMethod/card.png';
import applePay from './pymentMethod/apple-pay.png';
import amex from './pymentMethod/amex.png';
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";

const Footer = () => {
  return (
    <>
      <div className='footer_section'>
        <div className='footer_container'>
          <div className='newsletter-signUp'>
            <h2>Newsletter Sign Up</h2>
            <p>Sign up for new arrivals, offers, and more!</p>
            <input type="text" placeholder='Email Address'/>
            <button>Subscribe</button>
            <div className='footer-socialIcon'>
              <FaXTwitter />
              <FaInstagram />
              <FaYoutube />
              <FaPinterest />
              <FaFacebookF />
            </div>
          </div>
          <hr className='footer-first-hr'/>
          <div className='footer-contact'>
            <h2>Contact Us</h2>
            <div>
              <span><FaPhoneAlt /></span>
              <p><u>+919999999999</u></p>
            </div>
            <div>
              <span><IoMdMail /></span>
              <p><u>contact@gmail.com</u></p>
            </div>
            <div className='footer-address'>
              <span><FaLocationDot /></span>
              <p>41, Second Floor, Navjivan Industrial, Society, Near Unique Hospital, Khatodara, Laxmi Nagar, Udhna, Surat, Gujarat 395002</p>
            </div>
          </div>
          <hr className='footer-second-hr'/>
          <div className='footer-shop'>
            <h2>Shop</h2>
            <p>Sarees</p>
            <p>Lehenga Choli</p>
            <p>Salwar Kameez</p>
            <p>Gowns</p>
            <p>Dresses</p>
            <p>Kurtis</p>
            <p>Co-Ords Set</p>
          </div>

          <div className='footer-information'>
            <h2>Infomation</h2>
            <p>About Us</p>
            <p>Return & Exchange Policy</p>
            <p>Shipping & Delivery</p>
            <p>Terms and Conditions</p>
            <p>Privacy Policy</p>
          </div>

          <div className='footer-link'>
            <h2>Useful Links</h2>
            <p>Blog</p>
            <p>Contact Us</p>
            <p>My Account</p>
            <p>Size Guide</p>
            <p>FAQ</p>
          </div>
        </div>
        <div className='AllRightReserved'>
          <p>© 2025 FABPIXEL. All Rights Reserved.</p>
          <div className='pyment_method'>
            <img src={visa} alt="Loading...." />
            <img src={googlePay} alt="Loading...." />
            <img src={card} alt="Loading...." />
            <img src={applePay} alt="Loading...." />
            <img src={discover} alt="Loading...." />
            <img src={paypal} alt="Loading...." />
            <img src={amex} alt="Loading...." />
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer