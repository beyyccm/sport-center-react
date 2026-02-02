import ScheduleList from "./ScheduleList.jsx";

export default function ClassContent({ item }) {
  return (
    <div className="classContent">
      <div className="card">
        <h3 style={{ marginTop: 0 }}>{item.heading}</h3>
        <p style={{ color: "var(--muted)" }}>{item.desc}</p>
        <h4>When comes {item.title} your time.</h4>
        <ScheduleList schedule={item.schedule} />
      </div>
      <div className="card">
        <img src={item.img} alt={item.title} style={{ borderRadius: 14 }} />
      </div>
    </div>
  );
}
