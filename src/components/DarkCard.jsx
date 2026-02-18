import "./DarkCard.css";
import dots from "../assets/images/dots.png";

export default function DarkCard() {
  return (
    <section className="dark-card">
      <span className="tag">YOU SHOULD</span>

      <h2>
        Let your ideas <span>fly</span> <br />
        Your Creativity, Our Technology.
      </h2>

      <img src={dots} className="dots" />
    </section>
  );
}
