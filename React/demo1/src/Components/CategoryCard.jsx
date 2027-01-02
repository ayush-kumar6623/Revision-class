
import React from 'react';
import './CSS/CategoryCard.css';
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

const CategoryCard = ({ title, image, slug }) => {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate(slug);
    };

    return (
        <div className="category-card-outer">

            <div className="category-card-image">
                <img src={image} alt={title} />
            </div>

            <div className="category-card-text">
                <h3>{title}</h3>

                <div
                    className="category-card-btn"
                    onClick={handleClick}
                >
                    <FaArrowRight />
                </div>
            </div>

        </div>
    );
};

export default CategoryCard;
