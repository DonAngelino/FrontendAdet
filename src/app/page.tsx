import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="bg">
        <div className="_home">

          {/* Header Text */}
          <div className="_NCF">Naga College Foundation Inc.</div>
          <div className="_logo1">LI</div>
          <div className="_logo2">NO</div>

          {/* Title Section */}
          <div className="_title">
            <h1>ANGE<span className="_lino">LINO</span></h1>
            <p>My Personal Portfolio</p>
          </div>

          {/* RIGHT CARD GRID */}
          <div className="card-grid">

            <Link href="/about" className="topic">
              <h4 className="topicText">ABOUT</h4>
            </Link>

            <Link href="/education" className="topic">
              <h4 className="topicText small">EDUCATION</h4>
            </Link>

            <Link href="/hobbies" className="topic">
              <h4 className="topicText">HOBBIES</h4>
            </Link>

            <Link href="/contact" className="topic">
              <h4 className="topicText">CONTACT</h4>
            </Link>

          </div>

        </div>
      </div>

      <style>{`
/* ---- TOPIC TEXT (INSIDE CARDS) ---- */
.topicText {
  position: absolute;
  inset: 0;                                 /* fills card */
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.45;

  font-family: 'Poppins', sans-serif;
  text-transform: uppercase;
  font-weight: 800;

  /* Smaller + responsive */
  font-size: clamp(1.2rem, 2vw, 1.4rem);

  letter-spacing: 6px;

  /* Your original outline style */
  color: transparent;
  -webkit-text-stroke: 3px rgba(255, 255, 255, 0.9);

  pointer-events: none;   /* prevents blocking clicks */
  text-align: center;
}


/* ---- CARD GRID (RESPONSIVE) ---- */
.card-grid {
  position: absolute;
  top: 20%;
  right: 5%;
  display: grid;
  grid-template-columns: repeat(2, minmax(260px, 1fr));
  gap: 1.8rem;
}

.topic {
  position: relative;
  width: 100%;
  height: 220px;
  border-radius: 16px;
  background-size: cover;
  background-position: center;
  transition: 
    transform 0.3s ease, 
    opacity 0.3s ease,
    box-shadow 0.3s ease,
    border 0.3s ease;
  cursor: pointer;

  /* default border (none) */
  border: 3px solid transparent;
}

.topic:hover {
  transform: scale(1.05);
  opacity: 0.9;

  /* Red border + glow */
  border: 3px solid rgba(255, 0, 0, 0.9);
  box-shadow: 0 0 18px rgba(255, 0, 0, 0.6),
              0 0 35px rgba(255, 0, 0, 0.35);
}

/* ---- BACKGROUND IMAGES (YOU CAN CHANGE LATER) ---- */
.card-grid a:nth-child(1) { background-image: linear-gradient(#1119, #1116), url('/a.jpg'); }
.card-grid a:nth-child(2) { background-image: linear-gradient(#1119, #1116), url('/bbq.jpg'); }
.card-grid a:nth-child(3) { background-image: linear-gradient(#1119, #1116), url('/d.jpg'); }
.card-grid a:nth-child(4) { background-image: linear-gradient(#1119, #1116), url('/c.jpg'); }

/* ---- HOME BG ---- */
._home {
  min-height: 100vh;
  background-image: linear-gradient(to top, rgba(0,0,0,.8), rgba(0,0,0,.3)),
                    url('/bg2.jpg');
  background-size: cover;
  background-position: center;
  position: relative;
  font-family: "Inter", sans-serif;
}

/* ---- HEADER SMALL TEXT ---- */
._logo1, ._logo2, ._NCF {
  font-size: 0.85rem;
  opacity: 0.7;
  color: white;
  letter-spacing: 0.2em;
  font-weight: 700;
  position: absolute;
}
._logo1 { top: 2rem; left: 2rem; }
._logo2 { top: 3rem; left: 2rem; }
._NCF  { top: 2rem; right: 4rem; }

/* ---- MAIN TITLE ---- */
._title {
  position: absolute;
  top: 38%;
  color: white;
  left: 12%;
}
._title h1 {
  font-size: clamp(4rem, 6vw, 5rem);
  font-weight: 800;
}
._lino {
  color: rgba(175, 11, 11, 1);
}
._title p {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  opacity: 0.5;
  letter-spacing: 0.35em;
}

/* ---- RESPONSIVE FIXES ---- */
@media (max-width: 1100px) {
  .card-grid {
    top: 55%;
    left: 50%;
    transform: translateX(-50%);
  }
}
@media (max-width: 800px) {
  .card-grid {
    grid-template-columns: 1fr;
    width: 85%;
    position: static;
    margin: 0 auto;
    padding-top: 65vh;
  }
  ._title {
    left: 10%;
    top: 18%;
  }
}
      `}</style>
    </>
  );
}
