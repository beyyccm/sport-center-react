import Button from "../../common/Button.jsx";

export default function HeroButtons() {
  return (
    <div className="heroBtns">
      <Button variant="primary" onClick={() => (location.hash = "#classes")}>
        Sign Up
      </Button>
      <Button onClick={() => (location.hash = "#contact")}>Details</Button>
    </div>
  );
}
