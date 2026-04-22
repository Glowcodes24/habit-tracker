import HabitCard from "./components/HabitCard";

const habits = [
  { id: 1, name: "Exercise", streak: 7, isComplete: true },
  { id: 2, name: "Reading", streak: 3, isComplete: false },
  { id: 3, name: "Meditation", streak: 12, isComplete: true },
];

function App() {
  return (
    <div className="app">
      <h1>Habit Tracker</h1>
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          name={habit.name}
          streak={habit.streak}
          isComplete={habit.isComplete}
        />
      ))}
    </div>
  );
}

export default App;
