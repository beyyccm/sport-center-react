export default function BmiResult({ bmi, arrowLeft }) {
  return (
    <div className="card bmiResult">
      <div className="bmiTop">
        <div>
          <div className="badge">RESULT</div>
          <div className="bmiValue">{bmi ? bmi.toFixed(1) : "--"}</div>
          <div style={{ color: "var(--muted)" }}>
            {bmi ? "Your BMI value" : "Fill the form to see BMI"}
          </div>
        </div>
      </div>

      <div className="bmiBarWrap">
        <div className="bmiBar">
          <span>Under</span>
          <span>Normal</span>
          <span>Over</span>
          <span>Obese</span>
        </div>
        <div className="bmiArrow" style={{ left: arrowLeft }} aria-hidden="true" />
      </div>
    </div>
  );
}
