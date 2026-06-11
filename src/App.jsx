import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <>
      <section style={{ textAlign: "center" }}>
        <header style={{ display: "flex", justifyContent: "space-evenly" }}>
          <img
            height={70}
            width={150}
            src="https://zerodha.com/static/images/logo.svg"
            className="hero"
            alt="Hero Image"
          />
          <nav
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <a href="">Sign Up</a>
            <a href="">About</a>
            <a href="">Products</a>
            <a href="">Pricing</a>
            <a href="">Support</a>
          </nav>
        </header>
        <img
          src="https://zerodha.com/static/images/landing.svg"
          alt="Landing Image"
        />
        <h2>Invest in everything</h2>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <button id="buttons"> Sign Up for free</button>
      </section>
    </>
  );
}

export default App;
