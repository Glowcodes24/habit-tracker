function HabitCard({ name, streak, isComplete }) {
  return (
    <div className="habit-card">
      <h2>{name}</h2>
      <p>{streak} day streak</p>
      <p>{isComplete ? "✓ Complete" : "Not done yet"}</p>
    </div>
  );
}

export default HabitCard;
