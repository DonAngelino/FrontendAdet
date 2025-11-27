import Link from "next/link";

export default function Contact() {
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
          <Link href="/contact" className="active">Contact</Link>
          <Link href="/hobbies">Hobbies</Link>
          <Link href="/">Home</Link>
        </div>

        {/* TITLE */}
        <h1 className="_mainHeader">Get in <span className="HL">Touch</span></h1>

        {/* CONTACT CARDS */}
        <div className="_contactCards">

          {/* EMAIL */}
          <div className="_contactCard">
            <div className="icon email">✉️</div>
            <h3>Email</h3>
            <p>afbarra@gbox.ncf.edu.ph</p>
          </div>

          {/* PHONE */}
          <div className="_contactCard">
            <div className="icon phone">📞</div>
            <h3>Phone</h3>
            <p>0992-320-5287</p>
          </div>

          {/* FACEBOOK */}
          <div className="_contactCard">
            <div className="icon facebook">📘</div>
            <h3>Facebook</h3>
            <p>Angelino Barra</p>
          </div>

          {/* INSTAGRAM */}
          <div className="_contactCard">
            <div className="icon instagram">👾</div>
            <h3>Github</h3>
            <p>DonAngelino</p>
          </div>

        </div>

      </div>

      <style>{`
        .HL {
          color: #ff4b4b;
        }

        ._home {
          min-height: 100vh;
          background-image:
            linear-gradient(to top, rgba(0,0,0,.85), rgba(0,0,0,.3)),
            url('/bg2.jpg');
          background-size: cover;
          background-position: center;
          color: white;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
            Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
          padding: 3rem;
          position: relative;
          overflow-x: hidden;
        }

        ._mainHeader {
          margin-top: 6rem;
          text-align: center;
          font-size: 3rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        /* CONTACT CARDS WRAPPER */
        ._contactCards {
          margin-top: 3rem;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2.5rem;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
        }

        /* SINGLE CARD */
        ._contactCard {
          position: relative;
          width: 240px;
          padding: 2rem 1.5rem 1.5rem 1.5rem;
          background: #1a1a1a;
          border-radius: 20px;
          box-shadow: 0 0 12px rgba(0,0,0,0.3);
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        ._contactCard:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 18px rgba(0,0,0,0.45);
        }

        /* ICONS */
        .icon {
          font-size: 2.8rem;
          margin-bottom: 1rem;
          color: #ff4b4b;
        }

        ._contactCard h3 {
          font-size: 1.3rem;
          color: #ff4b4b;
          margin-bottom: 0.6rem;
          font-weight: 700;
        }

        ._contactCard p {
          font-size: 1rem;
          opacity: 0.85;
          letter-spacing: 0.02em;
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
        }

        /* Responsive */
        @media (max-width: 700px) {
          ._contactCards {
            flex-direction: column;
            align-items: center;
          }
          ._contactCard {
            width: 80%;
            max-width: 350px;
          }
        }
      `}</style>
    </>
  );
}
