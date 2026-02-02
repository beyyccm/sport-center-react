export default function TrainerCard({ trainer }) {
  return (
    <div className="card trainerCard">
      <img src={trainer.img} alt={trainer.name} className="trainerImg" />
      <div className="trainerInfo">
        <div className="trainerName">{trainer.name}</div>
        <div className="trainerRole">{trainer.role}</div>
      </div>
    </div>
  );
}
