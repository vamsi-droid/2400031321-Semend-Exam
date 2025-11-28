import { useEffect } from "react";

const students = [
  { name: "Rahul", dob: "2005-11-28" },
  { name: "Priya", dob: "2006-01-15" },
  { name: "Vamsi", dob: "2005-07-10" },
  { name: "Sneha", dob: "2004-11-28" },
];

function isBirthdayToday(dobString) {
  const today = new Date();

  const todayDay = today.getDate();
  const todayMonth = today.getMonth() + 1;

  const [year, month, day] = dobString.split("-").map(Number);

  return day === todayDay && month === todayMonth;
}

function App() {
  useEffect(() => {
    const todaysBirthdays = students.filter((stu) =>
      isBirthdayToday(stu.dob)
    );

    if (todaysBirthdays.length > 0) {
      const names = todaysBirthdays.map((s) => s.name).join(", ");
      alert(`🎂 Today is the birthday of: ${names}`);
    }
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎉 Student Birthday Reminder</h1>
      <p>We will remind you if any student has birthday today.</p>

      <h2>Student List</h2>
      <ul>
        {students.map((stu) => {
          const isToday = isBirthdayToday(stu.dob);
          return (
            <li
              key={stu.name}
              style={{
                marginBottom: "8px",
                fontWeight: isToday ? "bold" : "normal",
                color: isToday ? "green" : "black",
              }}
            >
              {stu.name} – {stu.dob} {isToday && " 🎂 (Today!)"}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;