import React, { useEffect, useState } from "react";
import axios from "axios";
import { REVIEW_URL } from "../utils/baseURL";
import { FaStar, FaRegStar, FaQuoteRight } from "react-icons/fa";
import "../styles/CustomerReviews.css";

const CustomerReviews = () => {

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Approved Reviews
    const fetchReviews = async () => {
        try {
           const response = await axios.get( `${REVIEW_URL}approved` );

            if (response.data.success) {
                setReviews(response.data.data);
            }

        } catch (error) {
            console.log("Review Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    if (loading) {
        return <p className="review-loading">Loading reviews...</p>;
    }

    if (reviews.length === 0) {
        return null;
    }

    return (
        <section className="customer-reviews">

            <div className="review-heading">
                <span>LOVE NOTES ♡</span>

                <h2>
                    What Our Customers <span>Say</span>
                </h2>

                <p>
                    Real stories, real smiles. Here's what our lovely
                    customers think about BlushCart.
                </p>
            </div>

            <div className="reviews-grid">

                {reviews.map((item) => (

                    <div className="review-card" key={item._id}>

                        <FaQuoteRight className="review-quote" />

                        <div className="review-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                                star <= item.rating
                                    ? <FaStar key={star} />
                                    : <FaRegStar key={star} />
                            ))}
                        </div>

                        <p className="review-comment">
                            "{item.comment}"
                        </p>

                        <div className="review-customer">

                            <div className="review-avatar">
                                {item.name?.charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <h4>{item.name}</h4>
                                <span>Verified Customer ♡</span>
                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default CustomerReviews;
