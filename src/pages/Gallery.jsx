import React from 'react'
import Image from '../components/Image'
import '../styles/gallery.css'
import { useNavigate } from "react-router-dom";
import Card from './Card'
const Gallery = () => {
    const navigate = useNavigate();
    const images = [
    "/WhatsApp Image 2026-02-12 at 17.29.22.jpeg",
    // 
    "/WhatsApp Image 2026-02-12 at 17.29.23.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.24 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.24.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.26.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.27 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.27.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.28.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.29 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.29.jpeg",
    
    "/WhatsApp Image 2026-02-12 at 17.29.36.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.35.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.34.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.34 (2).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.34 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.33.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.33 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.32.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.32 (2).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.32 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.31.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.31 (1).jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.30.jpeg",
    "/WhatsApp Image 2026-02-12 at 17.29.30 (1).jpeg",
    
   
  ];
  return (
    <div className='galcontainer'>
      {/* <h2>Gallery</h2> */}
       <div className='arrow' onClick={() => navigate("/Card")} >
        <img src="/chi arrow.png" alt=""  />
        
       </div>
      <div className="img">
        <Image images={images} />
      </div>
    </div>
  )
}

export default Gallery
