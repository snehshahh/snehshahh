import React from 'react';
import heroBackdrop from '../images/sneh-backdrop.jpg';
import heroCutout from '../images/sneh-cutout.png';
import './Profile.css';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="social-svg" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="social-svg" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="social-svg" aria-hidden="true">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

const ProfileCard = () => {
  return (
    <div className="profile-container">
      {/* Two planes of the same photograph: a soft one far back, and a cutout
          of the subject sharp in front of the name, which gives the section
          depth instead of flattening him into the background. */}
      <div className="hero-back" aria-hidden="true">
        <img src={heroBackdrop} alt="" />
      </div>
      <div className="hero-tint" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <h1 className="hero-name">
        <span className="hero-line"><span>Sneh</span></span>
        <span className="hero-line"><span>Shah</span></span>
      </h1>

      <img
        className="hero-cutout"
        src={heroCutout}
        alt="Sneh Shah outdoors on a tree-lined trail."
      />

      <p className="hero-kicker">Full Stack Developer &middot; Ahmedabad</p>

      <div className="hero-base">
        <p className="hero-role">Realtime products &amp; platform APIs</p>
        <div className="social-links">
          <a href="https://github.com/snehshahh" className="social-icon-profile" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href="https://www.linkedin.com/in/snehshahh" className="social-icon-profile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="https://twitter.com/snehshahh" className="social-icon-profile" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <TwitterIcon />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
