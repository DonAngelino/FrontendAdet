import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
      <div className="_home">

        {/* LOGO */}
        <div className="_logo1">LI</div>
        <div className="_logo2">NO</div>

        {/* NAVBAR */}
        <div className="_navbar">
          <Link href="/about" className="active">About</Link>
          <Link href="/education">Education</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/hobbies">Hobbies</Link>
          <Link href="/">Home</Link>
        </div>

        {/* ⭐ HEADER TITLE ⭐ */}
        <h1 className="_mainHeader"><span className="ab">ABOUT</span> ME</h1>

        {/* ⭐ 3-CARD SECTION ⭐ */}
        <div className="_cards">

          {/* Card 1 */}
          <div className="_card smallCard">
            <Image src="/1.jpeg" width={300} height={300} alt="Card 1" />
            <h3 className="_cardTitle">Creative Vision</h3>
            <p className="_cardDesc">Exploring digital art and abstract concepts that inspire my creativity.</p>
          </div>

          {/* Card 2 */}
          <div className="_card bigCard">
            <Image src="/7.jpeg" width={400} height={400} alt="Card 2" />
            <h3 className="_cardTitle">Tech & Innovation</h3>
            <p className="_cardDesc">My passion for technology drives me to build and experiment with new ideas.</p>
          </div>

          {/* Card 3 */}
          <div className="_card smallCard">
            <Image src="/8.jpeg" width={300} height={300} alt="Card 3" />
            <h3 className="_cardTitle">Future Aspirations</h3>
            <p className="_cardDesc">Always improving, always learning and also aiming for a meaningful tech career.</p>
          </div>

        </div>

      </div>

      <style>{`
      .ab{
        color: white;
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

      /* ⭐ ABOUT ME TITLE ⭐ */
      ._mainHeader {
        margin-top: 6rem;
        text-align: center;
        color: #c22;
        font-size: 3rem;
        letter-spacing: 3px;
        font-weight: 700;
      }

      /* ⭐ CARD SECTION ⭐ */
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
        width: 420px;
        transform: scale(1.03);
      }

      ._card:hover {
        transform: scale(1.07);
        box-shadow: 0 0 35px rgba(255,255,255,0.12);
      }

      /* ⭐ TEXT UNDER CARDS ⭐ */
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

      /* LOGO */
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

      /* NAVBAR */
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

      /* ⭐ ACTIVE LINK GLOW ⭐ */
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
