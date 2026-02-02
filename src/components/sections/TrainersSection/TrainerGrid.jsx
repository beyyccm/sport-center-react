import TrainerCard from "./TrainerCard.jsx";

export default function TrainerGrid({ trainers }) {
  return (
    <div className="grid trainerGrid">
      {trainers.map((t) => (
        <TrainerCard key={t.name} trainer={t} />
      ))}
    </div>
  );
}
