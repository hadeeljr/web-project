import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">
      <Navbar />ٍ

      <video id="myVideo" className="about-video" autoPlay loop muted playsInline>
        <source src="/images/login-back.mp4" type="video/mp4" />
      </video>

      <div className="about-overlay" />

      <main className="about-content">
        <h1 className="about-title">About Pixel Realm</h1>

        <section className="about-box">
          <h2>What is Pixel Realm?</h2>
          <p>
            Pixel Realm is a game library website dedicated to 2D games incuding pixel art games . Browse the
            collection, search for your favorite games , and filter games by
            category.
          </p>
        </section>

        <section className="about-box">
          <h2>What you can do</h2>
          <ul>
            <li>Explore a realm filled with 2D games.</li>
            <li>Create an account in the realm and sign in.</li>
            <li>After creating an account or logging in to an existing one, you can add any game you want. </li>
            <li>After adding a game, you can edit or delete it as long as you're logged in to the same account that added it.</li>
            <li>Search games by name and add them to your favorites.</li>
            <li>Sort games pased on relese dates or names and ratings.</li>
            <li>Filter games by genre (Adventure , Roguelike , RPG ,...).</li>
          </ul>
        </section>

        <section className="about-box">
          <h2>Our Team</h2>
          <p>Built by Software Engineering students as part of the Web App Project course.</p>
          <ul>
            <li>Hadeel</li>
            <li>Shahrazad</li>
          </ul>
        </section>

        <Link to="/" className="about-back">
          Back to main menu
        </Link>
      </main>
    </div>
  );
}

export default About;
