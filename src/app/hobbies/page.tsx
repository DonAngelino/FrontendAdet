import Image from "next/image";
import Link from "next/link";

export default function Hobbies() {
  return (
    <>
      <div className="_home">

        {/* LOGO */}
        <div className="_logo1">LI</div>
        <div className="_logo2">NO</div>

        {/* NAVBAR */}
        <div className="_navbar">
          <Link href="/about">About</Link>
          <Link href="/education">Education</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/hobbies" className="active">Hobbies</Link>
          <Link href="/">Home</Link>
        </div>

        {/* TITLE */}
        <h1 className="_mainHeader">My <span className="HL">Hobbies</span></h1>

        {/* HOBBY CARDS */}
        <div className="_cards">

          {/* LEFT - Gaming */}
          <div className="_card smallCard">
            <Image src="/5.png" width={300} height={300} alt="Gaming" />
            <h3 className="_cardTitle">Gaming</h3>
            <p className="_cardDesc">Enjoying immersive worlds, strategy games, and online multiplayer.</p>
          </div>

          {/* MIDDLE - Drawing (Bigger Card) */}
          <div className="_card bigCard">
            <Image src="/4.png" width={400} height={400} alt="Drawing" />
            <h3 className="_cardTitle">Drawing</h3>
            <p className="_cardDesc">Exploring creativity with sketches and digital art.</p>
          </div>

          {/* RIGHT - Sports */}
          <div className="_card smallCard">
            <Image src="/6.jpeg" width={300} height={300} alt="Sports" />
            <h3 className="_cardTitle">Sports</h3>
            <p className="_cardDesc">Staying active through basketball, football, and other sports.</p>
          </div>

        </div>
      </div>

      <style>{`
      .HL{
        color: red;
      }

      ._home {
        min-height: 100vh;
        background-image: linear-gradient(to top, rgba(0,0,0,.8), rgba(0,0,0,.3)), url('/bg2.jpg');
        background-size: cover;
        background-position: center;
        color: white;
        font-family: "Inter", sans-serif;
        padding: 3rem;
        position: relative;
      }

      ._mainHeader {
        margin-top: 6rem;
        text-align: center;
        font-size: 3rem;
        letter-spacing: 3px;
        font-weight: 700;
      }

      ._cards {
        margin-top: 3.5rem;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        gap: 3rem;
      }

      ._card {
        background: #111;
        padding: 1.2rem;
        border-radius: 18px;
        overflow: hidden;
        box-shadow: 0 0 25px rgba(255,255,255,0.06);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        text-align: center;
      }

      ._card img {
        width: 100%;
        height: auto;
        border-radius: 15px;
      }

      .smallCard {
        width: 300px;
      }

      .bigCard {
        width: 380px;
        transform: scale(1.05);
      }

      .bigCard:hover {
        transform: scale(1.12);
      }

      ._card:hover {
        box-shadow: 0 0 35px rgba(255,255,255,0.12);
      }

      ._cardTitle {
        font-size: 1.1rem;
        margin-top: 1rem;
        font-weight: 700;
        color: #e3e3e3;
      }

      ._cardDesc {
        font-size: 0.9rem;
        margin-top: 0.4rem;
        opacity: 0.75;
      }

      ._logo1, ._logo2 {
        position: absolute;
        left: 2rem;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.2em;
        opacity: 0.7;
      }
      ._logo1 { top: 2rem; }
      ._logo2 { top: 3rem; }

      ._navbar {
        position: absolute;
        top: 2rem;
        right: 2rem;
        display: flex;
        gap: 2rem;
        font-size: 0.85rem;
        letter-spacing: 0.1em;
      }
      ._navbar a {
        text-decoration: none;
        color: white;
        opacity: 0.65;
        transition: opacity 0.25s ease;
      }
      ._navbar a:hover {
        opacity: 1;
      }
      ._navbar .active {
        color: #ff4b4b;
        opacity: 1 !important;
        font-weight: 700;
        text-shadow: 0 0 8px #ff4b4b, 0 0 16px #ff0000;
      }
      `}</style>
    </>
  );
}
