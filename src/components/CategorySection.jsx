import React from 'react';
import { useNavigate } from "react-router-dom";
import "../styles/CategorySection.css";

const CategorySection = () => {
  const navigate = useNavigate();
  return (
    <section className="category-section">
      <div className="category-heading">
        <h2>Shop by Category</h2>
        <p>Find your favorites in every category</p>
      </div>

      <div className="category-container">
        <div className="category-card"
          onClick={() => navigate("/clothing")}
        >
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMX13OZS_7BxJ3K-r_9bUXourSArTU1DrE38lNLnsBxwMxKG5oVVvBJG97&s=10" alt="Clothing" />
          <h3>Clothing</h3>
        </div>

        <div className="category-card"
          onClick={() => navigate("/beauty")}
        >
          <img src="https://kyliecosmetics.com/cdn/shop/files/v1_Mood-Stones_Kylie_s-Look_1x1_4309ea6c-af9a-407e-a8e8-7b4a5c410968.jpg?crop=center&height=1480&v=1785446866&width=1480" alt="Beauty" />
          <h3>Beauty</h3>
        </div>

        <div className="category-card"
          onClick={() => navigate("/Accessories")}
        >
          <img src="https://i.pinimg.com/736x/8f/f7/5d/8ff75d65d91238bca52389b26c6dcba5.jpg" alt="Accessories" />
          <h3>Accessories</h3>
        </div>

        <div className="category-card"
          onClick={() => navigate("/Heels")}
        >
          <img src="https://i.pinimg.com/736x/72/ac/dd/72acddab9de7e40b7bf5b96d3c087814.jpg" alt="Heels" />
          <h3>Heels</h3>
        </div>


        <div className="category-card"
          onClick={() => navigate("/indian-wear")}
        >
          <img src="https://i.pinimg.com/1200x/1f/80/9a/1f809ac6a2dc71cd2e452b3021e8a9cd.jpg" alt="Indian Wear" />
          <h3>Indian Wear</h3>
        </div>


        <div className="category-card"
          onClick={() => navigate("/Western-wear")}
        >
          <img src="https://i.pinimg.com/736x/2e/0e/c4/2e0ec432239d207a3aedf62c73c1b326.jpg" alt="Western Dress" />
          <h3>Western Dress</h3>
        </div>

        <div className="category-card"
          onClick={() => navigate("/bags")}
        >
          <img src="https://i.pinimg.com/736x/df/ab/d3/dfabd3c5c25cdcbb53203a297238aebb.jpg" alt="Bag" />
          <h3>Bags</h3>
        </div>

        <div className="category-card"
          onClick={() => navigate("/footwear")}
        >
          <img src="https://i.pinimg.com/1200x/16/87/ad/1687adb9a8b1fe5e619fcbc6b14f8e1f.jpg" alt="Footwear" />
          <h3>Footwear</h3>
        </div>

      </div>
    </section>
  );
};

export default CategorySection;
