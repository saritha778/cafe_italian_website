import Table from "./assets/Images/Table.png";
import Title from "./Title";
import "./Title.css";
import "./Booking.css";
import ViewButton from "./ViewButton";
import "./ViewButton";
const Booking = () => (
  <section className="hero">
    <div className="hero-image">
      <img src={Table} alt="dining area" />
    </div>
    <div className="hero-copy">
      <div className="eyebrow">BOOKING</div>
      <Title title="Private & " title2="Group Dining" />
      <p>
        We specialize in creating memorable dining experiences — intimate
        gatherings or grand celebrations. Our private dining options include
        personalized service and exceptional food in a welcoming atmosphere.
      </p>
      <ViewButton name="Book Now" />
    </div>
  </section>
);
export default Booking;
