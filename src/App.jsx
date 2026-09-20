import { useState, useEffect } from "react";

function App() {
  // Current page
  const [page, setPage] = useState(() => {
  return localStorage.getItem("emotionPage") || "home";
});
useEffect(() => {
  localStorage.setItem("emotionPage", page);
}, [page]);

  // Student's concern
  const [concern, setConcern] = useState(() => {
  return localStorage.getItem("emotionConcern") || "";
});
useEffect(() => {
  localStorage.setItem("emotionConcern", concern);
}, [concern]);

  // Whether AI analysis is running
  const [analyzing, setAnalyzing] = useState(false);

  // Action plan tasks
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("emotionTasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
useEffect(() => {
  localStorage.setItem("emotionTasks", JSON.stringify(tasks));
}, [tasks]);
const [history, setHistory] = useState(() => {
  const savedHistory = localStorage.getItem("emotionHistory");
  return savedHistory ? JSON.parse(savedHistory) : [];
});
useEffect(() => {
  localStorage.setItem("emotionHistory", JSON.stringify(history));
}, [history]);
  // --------------------------------
  // GENERATE ACTION PLAN
  // --------------------------------

const analyzeConcern = async () => {
  if (concern.trim() === "") {
    alert("Please tell us what is bothering you.");
    return;
  }

  setAnalyzing(true);

  try {
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        concern: concern,
      }),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();

    const newTasks = data.tasks || [];

    setTasks(newTasks);

    const historyEntry = {
      id: Date.now(),
      concern: concern,
      category: data.category || "Emotional Wellbeing",
      summary: data.summary || "",
      tasks: newTasks,
      date: new Date().toLocaleDateString(),
    };

    setHistory((currentHistory) => [
      historyEntry,
      ...currentHistory,
    ]);

    setAnalyzing(false);
    setPage("result");

  } catch (error) {
    console.error("Backend error:", error);

    setAnalyzing(false);

    alert(
      "Could not connect to the AI server. Make sure the backend is running."
    );
  }
};
  // --------------------------------
  // CHECK / UNCHECK TASK
  // --------------------------------

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  // --------------------------------
  // NEW CONCERN
  // --------------------------------

 const startNewConcern = () => {
  localStorage.removeItem("emotionConcern");
  localStorage.removeItem("emotionTasks");

  setConcern("");
  setTasks([]);
  setPage("concern");
};

  // --------------------------------
  // COMPLETED TASK COUNT
  // --------------------------------

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length > 0
      ? (completedTasks / tasks.length) * 100
      : 0;

  return (
    <div className="app">

      {/* =====================================
          NAVIGATION BAR
      ====================================== */}

      <header className="navbar">

        {/* LOGO */}

        <div
          className="logo"
          onClick={() => setPage("home")}
        >
          ❤️
        </div>

        {/* NAVIGATION */}

       <nav>
  <button onClick={() => setPage("home")}>Home</button>

  <button onClick={() => setPage("concern")}>
    New Concern
  </button>

  <button onClick={() => setPage("dashboard")}>
    Dashboard
  </button>

  <button onClick={() => setPage("history")}>
    📚 History
  </button>
</nav>
        {/* GET STARTED */}

        <button
          className="get-started"
          onClick={() => setPage("concern")}
        >
          Get Started
        </button>

      </header>


      {/* =====================================
          HOME PAGE
      ====================================== */}

      {page === "home" && (

        <main className="hero">

          <div className="hero-icon">
            ❤️
          </div>

          <h1>
            Turn your feelings
            <br />
            into your next step.
          </h1>

          <p>
            A simple AI-powered wellness planner that
            helps you understand what's bothering you
            and decide what to do next.
          </p>

          <button
            className="primary-button"
            onClick={() => setPage("concern")}
          >
            ✏️ Tell Us What's Bothering You
          </button>

        </main>

      )}


      {/* =====================================
          CONCERN PAGE
      ====================================== */}

      {page === "concern" && !analyzing && (

        <main className="concern-page">

          <div className="hero-icon">
            ✏️
          </div>

          <h1>
            What's bothering you?
          </h1>

          <p>
            Take your time. Write in your own words —
            there's no right or wrong way to say it.
          </p>

          <div className="concern-card">

            <label>
              Your concern
            </label>

            <textarea
              value={concern}
              onChange={(event) =>
                setConcern(event.target.value)
              }
              placeholder="Tell us what you're experiencing..."
            />

            <div className="character-count">
              {concern.length} characters
            </div>

            {/* EXAMPLE CONCERNS */}

            <p className="inspiration">
              NEED INSPIRATION? TRY ONE OF THESE
            </p>

            <div className="examples">

              <button
                onClick={() =>
                  setConcern(
                    "I am stressed about my exams and I am not able to concentrate."
                  )
                }
              >
                I am stressed about my exams...
              </button>

              <button
                onClick={() =>
                  setConcern(
                    "I feel lonely and I don't know who I can talk to."
                  )
                }
              >
                I feel lonely...
              </button>

              <button
                onClick={() =>
                  setConcern(
                    "I am worried about my career and future."
                  )
                }
              >
                I am worried about my career...
              </button>

            </div>

            {/* ANALYZE */}

            <button
              className="primary-button analyze-button"
              onClick={analyzeConcern}
            >
              🤖 Analyze My Concern
            </button>

          </div>

        </main>

      )}


      {/* =====================================
          ANALYZING PAGE
      ====================================== */}

      {analyzing && (

        <main className="analyzing-page">

          <div className="loading-icon">
            ✨
          </div>

          <h1>
            Analyzing your concern...
          </h1>

          <p>
            We're understanding what you're
            experiencing and preparing a
            personalized action plan.
          </p>

          <div className="loader"></div>

        </main>

      )}


      {/* =====================================
          ACTION PLAN / RESULT PAGE
      ====================================== */}

      {page === "result" && !analyzing && (

        <main className="result-page">

          <div className="result-header">

            <div className="success-icon">
              ✓
            </div>

            <h1>
              Your Personalized Action Plan
            </h1>

            <p>
              Based on what you shared, here are
              some practical next steps.
            </p>

            <div className="category">
              Emotional Wellbeing
            </div>

          </div>


          {/* ACTION PLAN */}

          <section className="tasks-container">

            <h2>
              Your Action Plan
            </h2>

            <p className="task-description">
              Complete each step at your own pace.
              Click a task to mark it as completed.
            </p>


            {/* TASKS */}

            {tasks.map((task) => (

              <div
                key={task.id}
                className={
                  task.completed
                    ? "task-card task-completed"
                    : "task-card"
                }
                onClick={() =>
                  toggleTask(task.id)
                }
              >

                {/* CHECK CIRCLE */}

                <div
                  className={
                    task.completed
                      ? "task-circle checked"
                      : "task-circle"
                  }
                >

                  {task.completed && "✓"}

                </div>


                {/* TASK CONTENT */}

                <div className="task-content">

                  <div className="step-number">
                    Step {task.id}
                  </div>

                  <div className="task-text">
                    {task.text}
                  </div>

                  {task.completed && (

                    <div className="completed-text">
                      Completed ✓
                    </div>

                  )}

                </div>

              </div>

            ))}

          </section>


          {/* RESULT BUTTONS */}

          <div className="result-buttons">

            <button
              className="primary-button"
              onClick={() => setPage("dashboard")}
            >
              📊 View My Dashboard
            </button>

            <button
              className="support-button"
              onClick={() =>
                alert(
                  "If you need additional support, consider reaching out to a trusted person, college counselor, or appropriate professional support."
                )
              }
            >
              🆘 Additional Support
            </button>

            <button
              className="new-concern-button"
              onClick={startNewConcern}
            >
              🔄 Start New Concern
            </button>

          </div>

        </main>

      )}


      {/* =====================================
          DASHBOARD PAGE
      ====================================== */}

      {page === "dashboard" && (

        <main className="dashboard-page">

          <div className="hero-icon">
            📊
          </div>

          <h1>
            My Dashboard
          </h1>

          <p>
            Track your action plan progress.
          </p>


          {/* DASHBOARD CARD */}

          <div className="dashboard-card">

            <h2>
              Your Progress
            </h2>


            {/* PROGRESS */}

            <div className="progress-box">

              <div className="progress-text">

                <span>
                  Completed
                </span>

                <strong>
                  {completedTasks} / {tasks.length}
                </strong>

              </div>


              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{
                    width: `${progress}%`,
                  }}
                ></div>

              </div>


              <p>
                {completedTasks} of{" "}
                {tasks.length} tasks completed
              </p>

            </div>


            {/* DASHBOARD TASK LIST */}

            {tasks.length > 0 && (

              <div className="dashboard-tasks">

                {tasks.map((task) => (

                  <div
                    key={task.id}
                    className={
                      task.completed
                        ? "dashboard-task completed"
                        : "dashboard-task"
                    }
                  >

                    <div className="small-circle">

                      {task.completed && "✓"}

                    </div>

                    <span>
                      Step {task.id}
                    </span>

                    {task.completed && (

                      <span className="dashboard-completed">
                        Completed
                      </span>

                    )}

                  </div>

                ))}

              </div>

            )}


            {tasks.length === 0 && (

              <p className="empty">
                You don't have an action plan yet.
              </p>

            )}

          </div>


          {/* START NEW CONCERN */}

          <button
            className="primary-button"
            onClick={startNewConcern}
          >
            ✏️ Start New Concern
          </button>


          {/* BACK TO ACTION PLAN */}

          {tasks.length > 0 && (

            <button
              className="new-concern-button"
              onClick={() => setPage("result")}
            >
              ← Back to Action Plan
            </button>

          )}

        </main>

      )}
      {page === "history" && (
  <main className="dashboard-page">
    <div className="hero-icon">📚</div>

    <h1>My History</h1>

    <p>
      View your previous concerns and action plans.
    </p>

    <div className="dashboard-card">
      {history.length === 0 ? (
        <div className="empty">
          <div style={{ fontSize: "40px", marginBottom: "15px" }}>
            📭
          </div>

          <h2>No History Yet</h2>

          <p>
            Your previous concerns will appear here
            after you create an action plan.
          </p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((entry) => (
            <div className="dashboard-task" key={entry.id}>
              <div className="small-circle">
                🧠
              </div>

              <div style={{ flex: 1 }}>
                <strong>{entry.concern}</strong>

                <div style={{ marginTop: "6px" }}>
                  {entry.category}
                </div>

                <div style={{ marginTop: "6px" }}>
                  {entry.date}
                </div>
              </div>

              <span>
                {entry.tasks.filter(
                  (task) => task.completed
                ).length}{" "}
                / {entry.tasks.length} ✓
              </span>
            </div>
          ))}
        </div>
      )}
    </div>

    <button
      className="primary-button"
      onClick={() => setPage("concern")}
    >
      ✏️ Start New Concern
    </button>
  </main>
)}

    </div>
  );
}

export default App;