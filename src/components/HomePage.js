import React, { useEffect } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
import devimg from '../assets/pic (2).jpg';

const HomePage = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000
    });
  }, []);

  return (
    <>
      <div className="parent-container">
        <div className="row h-100 align-items-center gx-0">
          <div className="col-md-6">
            <img
              src={devimg}
              alt="loading..."
              height={500}
              data-aos="slide-right"
              
            />
          </div>
          <div className="col-md-6">
            <div className="brand-container">
              <h1 data-aos="slide-left">TECHINFO YT</h1>
              <p data-aos="slide-right">
                Fullstack <b>Developer</b> and Youtuber
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
