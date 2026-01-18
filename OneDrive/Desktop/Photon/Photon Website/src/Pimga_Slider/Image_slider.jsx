import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Image_slider.module.css';
import Eaton from '../assets/Eaton.png';
import Rosi from '../assets/Rosi.png';

const images = [
    {
        src: Eaton,
        alt: 'Eaton'
    },
    {
        src: Rosi,
        alt: 'Rosi'
    }
];

function ImageSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    const currentImage = images[currentIndex];
    const linkPath = currentIndex === 0 ? '/eaton' : '/rosi';

    return (
        <div className={styles['slider-wrapper']}>
            <div className={styles['image-slider']}>
                <img
                    src={currentImage.src}
                    alt={currentImage.alt}
                    className={styles['slider-image']}
                />

                <div className={styles['read-more']}>
                    <div className={styles['read-more-content']}>
                        <span className={styles['brand-name']}>{currentImage.alt}</span>
                        <Link to={linkPath}>
                            <button className={styles['read-more-button']}>
                                Read more
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className={styles['nav-buttons']}>
                <button
                    type="button"
                    onClick={prevSlide}
                    className={styles['nav-button']}
                    aria-label="Previous"
                >
                    ←
                </button>
                <button
                    type="button"
                    onClick={nextSlide}
                    className={styles['nav-button']}
                    aria-label="Next"
                >
                    →
                </button>
            </div>
        </div>
    );
}

export default ImageSlider;
