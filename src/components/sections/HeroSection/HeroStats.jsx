const stats = [
  { label: "Course", value: 325 },
  { label: "Work Out", value: 405 },
  { label: "Working Hour", value: 305 },
  { label: "Happy Client", value: 705 },
];

export default function HeroStats() {
  return (
    <div className="heroStats">
      {stats.map((s) => (
        <div key={s.label} className="card statCard">
          <div className="statValue">{s.value}+</div>
          <div className="statLabel">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
