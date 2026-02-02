export default function BmiForm({ height, weight, setHeight, setWeight }) {
  return (
    <div className="bmiForm card">
      <label>
        Height (cm)
        <input
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          inputMode="numeric"
          placeholder="170"
        />
      </label>
      <label>
        Weight (kg)
        <input
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          inputMode="numeric"
          placeholder="65"
        />
      </label>
      <p style={{ color: "var(--muted)", margin: 0 }}>
        Tip: Use numbers only. BMI = kg / (m²).
      </p>
    </div>
  );
}
