import Image from "next/image";
import Link from "next/link";

export default function Education() {
  return (
    <>
      <div className="_home">

        {/* LOGO */}
        <div className="_logo1">LI</div>
        <div className="_logo2">NO</div>

        {/* NAVBAR */}
        <div className="_navbar">
          <Link href="/about">About</Link>
          <Link href="/education" className="active">Education</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/hobbies">Hobbies</Link>
          <Link href="/">Home</Link>
        </div>

        {/* MAIN TITLE */}
        <h1 className="_mainHeader"><span className="ed">EDU</span>CATION</h1>

        {/* EDUCATION CARDS */}
        <div className="_eduCards">

          {/* Senior High School */}
          <div className="_eduCard">
            <Image src="/2.jpeg" width={350} height={250} alt="Senior High" />
            <h3 className="_eduTitle">Camarines Sur National Highschool</h3>
            <p className="_eduDesc">
              Completed my Senior High School with dedication and growth, building
              the foundation that led me toward my tech journey.
            </p>
          </div>

          {/* College */}
          <div className="_eduCard">
            <Image src="/3.jpg" width={350} height={250} alt="College" />
            <h3 className="_eduTitle">Naga College Foundation</h3>
            <p className="_eduDesc">
              Currently pursuing a degree in technology, continuously learning, improving,
              and working on meaningful projects to shape my future career.
            </p>
          </div>

        </div>

      </div>

      <style>{`
      .ed {
        color: white;
      }

      ._home {
        min-height: 100vh;
        background-image: linear-gradient(to top, rgba(0,0,0,.8), rgba(0,0,0,.3)), url('/bg2.jpg');
        background-size: cover;
        background-position: center;
        position: relative;
        color: white;
        font-family: "Inter", sans-serif;
        padding: 3rem;
      }

      /* MAIN TITLE */
      ._mainHeader {
        margin-top: 6rem;
        text-align: center;
        color: #ff4b4b;
        font-size: 3rem;
        font-weight: 700;
        letter-spacing: 3px;
      }

      /* CARDS */
      ._eduCards {
        margin-top: 4rem;
        display: flex;
        justify-content: center;
        gap: 3rem;
        flex-wrap: wrap;
      }

      ._eduCard {
        background: #111;
        width: 350px;
        padding: 1.5rem;
        border-radius: 18px;
        text-align: center;
        box-shadow: 0 0 25px rgba(255,255,255,0.06);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      ._eduCard:hover {
        transform: scale(1.06);
        box-shadow: 0 0 35px rgba(255,255,255,0.15);
      }

      ._eduCard img {
        width: 100%;
        border-radius: 12px;
      }

      ._eduTitle {
        margin-top: 1rem;
        font-size: 1.2rem;
        font-weight: 700;
        color: #e3e3e3;
      }

      ._eduDesc {
        font-size: 0.9rem;
        margin-top: 0.5rem;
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

      /* ACTIVE GLOW */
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
