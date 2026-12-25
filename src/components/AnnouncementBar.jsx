import React from "react";
import "../styles/AnnouncementBar.css";
import "../styles/variables.css";
import "../styles/global.css";
import { FaRegHeart } from "react-icons/fa6";


const AnnouncementBar = () => {

    return (
        <div className="announcement-bar">
            <p> <FaRegHeart />
                FREE SHIPPING ON ORDER ABOVE Rs999
                <FaRegHeart />
            </p>
        </div>
    );
};
export default AnnouncementBar;