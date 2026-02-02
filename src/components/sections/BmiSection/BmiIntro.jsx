export default function BmiIntro() {
  return (
    <div>
      <span className="badge">CALCULATOR</span>
      <h2 style={{ margin: "12px 0 10px" }}>BMI Calculator</h2>
      <p style={{ color: "var(--muted)", marginTop: 0 }}>
        Enter your height and weight to calculate your BMI. The arrow moves based on the result.
      </p>
    </div>
  );
}
