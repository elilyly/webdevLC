'use client';
import Image from "next/image";
import "./globals.css";
import React from "react";
import Link from 'next/link';


import { useState } from 'react';

export default function Home() {




  const [visible, setVisible] = useState(false);

  const handleClick = () => {
    setVisible(!visible);
    console.log("click")
  };


  return (
    <div className="main">


      <div className="blob-container">
        <div className="blob blob"></div>
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="pearl"></div>
      </div>
      <div className="header-content">
        <div className="header-left-content">
          {/* <div className="blob"></div> */}
          <h1 className="header-one">Companies and Apps</h1></div>
        <div className="header-right-content">
          <h1 className="header-one">Lucky Cat Development</h1>
        </div>
      </div>
      <div className="content">
        <div className="left-content">

          <div className="first-company">

            <img className="company-image" src="https://www.guildhall.org/wp-content/uploads/2018/04/Corcoran_Colorbar_Black-1.png" />

            {/* <div className="company-info">
              <ul>
                <li>• Worked on a number of internal applications with technologies such as React, Angular 2,
                  and Webpack using agile practices and test driven development</li>
                <li>• Created, with the Senior Product Designer, prototypes and conducted user
                  research studies</li>
                <li> • Collaborated across a diversity of technical teams to gather information used
                  to build products</li>
              </ul></div> */}
          </div>
          <div className="first-company">

            <div className="app-header">National Park App</div>
            <img className="company-image" src="https://freedomdestinations.co.uk/wp-content/uploads/Yellowstone_NationalParkSign.jpg" />
          </div>
          <div className="first-company">
            <img className="company-image" src="https://le-cdn.hibuwebsites.com/ed92eea875fe41849ff4a84ffeda63e6/dms3rep/multi/opt/logoimage00-270w.png" />
          </div>





        </div>


        <div className="right-content">
          {visible && (
            <div className="slide-out-panel">
              <div>Mari's info</div>
            </div>
          )}
          <img src="https://media.licdn.com/dms/image/v2/C4D0BAQE7FCViFrmSpQ/company-logo_200_200/company-logo_200_200/0/1631363318036/luckycat_development_logo?e=1758153600&v=beta&t=fks0HX_LPY0Xft7GZK8nP40MuHIrqXgpFKhlPZHNxvI" />
          <div className="about-info">
            Provide front end web development services to private clients.<br></br>
            Create and maintain web and mobile applications.<br></br>
            UX/UI consulting.
          </div>

          <div className="header">
            Developers
          </div>
          <div className="developers">
            <div className="mari">
              {/* <img className="profile-photo" src="https://avatars.githubusercontent.com/u/52173595?v=4" /> */}
              <button onClick={handleClick}>dev 1</button>

            </div>
            <div className="liz">
              {/* <img className="profile-photo" src="https://media.licdn.com/dms/image/v2/D4D03AQHoQkQ2cAFv1Q/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1675177377760?e=1758153600&v=beta&t=Kdv_XjUR64muRBmiytZxrMwuW6LhCr0BrM6EICXiGtU" /> */}
              dev 2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
