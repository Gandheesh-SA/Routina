import React, { useState, useEffect } from "react";
import "../styles/routine.css";

const chimeSound = "https://www.soundjay.com/button/sounds/button-4.mp3";

const initialTasks = [
  { id: 1, name: "Brush Teeth", img: "https://img.icons8.com/?size=100&id=kcZJGxXGakGC&format=png&color=000000", slot: "Morning" },
  { id: 2, name: "Eat Breakfast", img: "https://img.icons8.com/?size=100&id=BoPYcIYJwsz1&format=png&color=000000", slot: "Morning" },
  { id: 3, name: "Do Homework", img: "https://img.icons8.com/?size=100&id=tLXKNyJxayjg&format=png&color=000000", slot: "Afternoon" },
  { id: 4, name: "Play Outside", img: "https://img.icons8.com/?size=100&id=qk9YTz0L9PR1&format=png&color=000000", slot: "Evening" },
  { id: 5, name: "Read Book", img: "https://img.icons8.com/?size=100&id=aQjVT83Sfe6P&format=png&color=000000", slot: "Evening" },
  { id: 6, name: "Take Medicine", img: "https://img.icons8.com/?size=100&id=108787&format=png&color=000000", slot: "Evening" },
  { id: 7, name: "Dinner", img: "https://img.icons8.com/?size=100&id=85rTvHYQ0oh8&format=png&color=000000", slot: "Night" },
  { id: 8, name: "Shower", img: "https://img.icons8.com/?size=100&id=8hIEIzvNqz9b&format=png&color=000000", slot: "Morning" },
  { id: 9, name: "Sleep", img: "https://img.icons8.com/?size=100&id=120352&format=png&color=000000", slot: "Night" },
  { id: 10, name: "Exercise", img: "https://img.icons8.com/?size=100&id=114893&format=png&color=000000", slot: "Evening" },
  { id: 11, name: "Meditate", img: "https://img.icons8.com/?size=100&id=1PR9etrMQgBo&format=png&color=000000", slot: "Morning" },
  { id: 12, name: "Snack", img: "https://img.icons8.com/?size=100&id=65laSYcIZM8m&format=png&color=000000", slot: "Evening" },
  { id: 13, name: "Watch TV", img: "https://img.icons8.com/?size=100&id=115370&format=png&color=000000", slot: "Afternoon" },
];

const timeSlots = ["Morning", "Afternoon", "Evening", "Night"];

const RoutineMonitor = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [slots, setSlots] = useState({
    Morning: [],
    Afternoon: [],
    Evening: [],
    Night: [],
  });
  const [coins, setCoins] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    
    if (tasks.length === 0) {
      setShowPopup(true);
    }
  }, [tasks]);

  const handleDragStart = (e, task) => {
    e.dataTransfer.setData("taskId", task.id);
  };

  const handleDrop = (e, slot) => {
    const taskId = e.dataTransfer.getData("taskId");
    const task = tasks.find((t) => t.id === parseInt(taskId));
    if (!task) return;

    if (task.slot === slot) {
      const audio = new Audio(chimeSound);
      audio.play();
      setCoins((prev) => prev + 5);

      setSlots((prev) => ({
        ...prev,
        [slot]: [...prev[slot], task],
      }));

      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } else {
      setCoins((prev) => Math.max(prev - 1, 0));
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  const closePopup = () => setShowPopup(false);

  return (
    <div className="routine-container">
      <div className="coins-display">💰 Gold Coins: {coins}</div>
      <h1>Routine Monitor</h1>

      <div className="slots-container">
        {timeSlots.map((slot) => (
          <div
            key={slot}
            className="slot"
            onDrop={(e) => handleDrop(e, slot)}
            onDragOver={handleDragOver}
          >
            <h2>{slot}</h2>
            {slots[slot].map((task) => (
              <div key={task.id} className="task">
                <img src={task.img} alt={task.name} />
                <span>{task.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      { }
      <div className="tasks-section">
        <h2>Available Tasks</h2>
        <div className="tasks-container">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="task"
              draggable
              onDragStart={(e) => handleDragStart(e, task)}
            >
              <img src={task.img} alt={task.name} />
              <span>{task.name}</span>
            </div>
          ))}
        </div>
      </div>

      {}
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-card">
            <img
              src="https://img.icons8.com/color/96/000000/coins.png"
              alt="Gold Coins"
            />
            <h2>Congratulations!</h2>
            <p>You earned <strong>{coins} gold coins</strong> today!</p>
            <p>See you tomorrow! 🌞</p>
            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoutineMonitor;
