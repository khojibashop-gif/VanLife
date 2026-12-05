import React from "react";
import Img from "../assets/img.png";

export default function about() {
  return (
    <section className="about">
      <img src={Img} alt="hero_section_Img" />
      <div className="about_section_content">
        <h1>Don’t squeeze in a sedan when you could relax in a van.</h1>
        <p>
          Our mission is to enliven your road trip with the perfect travel van
          rental. Our vans are recertified before each trip to ensure your
          travel plans can go off without a hitch. (Hitch costs extra 😉) Our
          team is full of vanlife enthusiasts who know firsthand the magic of
          touring the world on 4 wheels.
        </p>
      </div>

      <div className="about_section_box">
        <h1>You got the travel plans, we got the travel vans.</h1>
        <button>Find your van </button>
      </div>
    </section>
  );
}
