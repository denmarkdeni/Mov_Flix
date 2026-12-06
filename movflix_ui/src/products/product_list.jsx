import {useState, useEffect} from "react"
import ProductCard from "./product_card"
import "./products.css"

export const productsData = [
  {
    title: "Wireless Noise-Cancelling Headphones",
    desc: "Over-ear Bluetooth headphones with 30-hour battery life and active noise cancellation.",
    link: "/products/wireless-headphones",
    img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyKrz1eWOyL_JRjXjS4WB4Ickk0sQE5G_8MXkLuZvHoQ&s=10"
  },
  {
    title: "Mechanical Gaming Keyboard",
    desc: "Compact 75% mechanical keyboard with tactile switches and customizable RGB backlighting.",
    link: "/products/mechanical-keyboard",
    img_url: "https://placehold.co"
  },
  {
    title: "Ergonomic Wireless Mouse",
    desc: "Precision optical sensor mouse designed for all-day wrist comfort and multi-device pairing.",
    link: "/products/wireless-mouse",
    img_url: "https://placehold.co"
  },
  {
    title: "27-Inch 4K IPS Monitor",
    desc: "Ultra-sharp UHD display with 99% sRGB color accuracy and USB-C power delivery.",
    link: "/products/4k-monitor",
    img_url: "https://placehold.co"
  },
  {
    title: "Aluminum Laptop Stand",
    desc: "Adjustable ventilated laptop riser to improve posture and airflow on any desk.",
    link: "/products/laptop-stand",
    img_url: "https://placehold.co"
  },
  {
    title: "USB-C Multiport Hub",
    desc: "7-in-1 adapter featuring 4K HDMI, 100W PD charging, SD card reader, and USB 3.0 ports.",
    link: "/products/usb-c-hub",
    img_url: "https://placehold.co"
  },
  {
    title: "Smart Fitness Watch",
    desc: "Water-resistant smartwatch with heart-rate tracking, GPS, and 7-day battery life.",
    link: "/products/smart-watch",
    img_url: "https://placehold.co"
  },
  {
    title: "Portable Bluetooth Speaker",
    desc: "360-degree stereo sound speaker with IP67 dust and water resistance for outdoor use.",
    link: "/products/bluetooth-speaker",
    img_url: "https://placehold.co"
  },
  {
    title: "1080p HD Webcam",
    desc: "Full HD streaming camera with auto low-light correction and dual noise-reducing mics.",
    link: "/products/hd-webcam",
    img_url: "https://placehold.co"
  },
  {
    title: "LED Desk Lamp with Wireless Charger",
    desc: "Dimmable eye-care desk lamp with touch controls and a built-in Qi charging pad.",
    link: "/products/led-desk-lamp",
    img_url: "https://placehold.co"
  }
];


function ProductList(){
    const [products , setProducts] = useState([]);

    useEffect(()=>{ setProducts(productsData) } , [])

    return(
        <div className="menu">
            {products.map((cur , idx)=>{
                return <ProductCard key={idx} title={cur.title} desc={cur.desc} img_url={cur.img_url} link={cur.link} />
            })}
        </div>
    )
}

export default ProductList;