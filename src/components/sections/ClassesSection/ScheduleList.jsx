export default function ScheduleList({ schedule }) {
  return (
    <ul className="schedule">
      {schedule.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}
