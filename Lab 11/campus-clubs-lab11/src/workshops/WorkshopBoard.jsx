
import { useState } from "react";
import workshops from "./workshopData";
import styles from "./WorkshopBoard.module.css";
import ApiDemo from "./ApiDemo";

function PageHeader({ children }) {
  return <h1 className={styles.heading}>{children}</h1>;
}

function WorkshopCard({
  workshop,
  isRegistered,
  onRegister,
  onToggleDetails,
  showDetails
}) {
  return (
    <div className={styles.card}>
      <h3>{workshop.title}</h3>

      <span className={styles.category}>
        {workshop.category}
      </span>

      <p>
        <strong>Instructor:</strong> {workshop.instructor.name}
      </p>

      <p>
        <strong>Department:</strong>{" "}
        {workshop.instructor.department}
      </p>

      <p>
        <strong>Duration:</strong> {workshop.duration}
      </p>

      <button
        className={`${styles.button} ${
          isRegistered ? styles.registered : ""
        }`}
        onClick={() => onRegister(workshop.id)}
      >
        {isRegistered ? "Unregister" : "Register"}
      </button>

      <button
        className={styles.button}
        onClick={() => onToggleDetails(workshop.id)}
      >
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <div className={styles.details}>
          <strong>Description:</strong>
          <p>{workshop.description}</p>
        </div>
      )}
    </div>
  );
}

function WorkshopBoard() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [registeredIds, setRegisteredIds] = useState([]);
  const [expandedIds, setExpandedIds] = useState([]);

  const categories = [
    "All",
    ...new Set(workshops.map((workshop) => workshop.category))
  ];

  const filteredWorkshops = workshops.filter((workshop) => {
    const matchesSearch = workshop.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || workshop.category === category;

    return matchesSearch && matchesCategory;
  });

  function handleRegister(id) {
    setRegisteredIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((item) => item !== id)
        : [...previousIds, id]
    );
  }

  function handleToggleDetails(id) {
    setExpandedIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((item) => item !== id)
        : [...previousIds, id]
    );
  }

  return (
    <main className={styles.container}>
      <PageHeader>Campus Workshop Registration Board</PageHeader>

      <p className={styles.subtitle}>
        Explore workshops, learn new skills and register online.
      </p>

      <div className={styles.controls}>
        <input
          className={styles.search}
          type="text"
          placeholder="Search workshop by title..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          className={styles.filter}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.count}>
        Total Workshops: {workshops.length} |
        Registered: {registeredIds.length}
      </div>

      <div
        style={{
          color: "#243b6b",
          marginBottom: "15px",
          fontWeight: "bold"
        }}
      >
        Showing {filteredWorkshops.length} workshop(s)
      </div>

      {filteredWorkshops.length === 0 ? (
        <p className={styles.noResults}>
          No workshops found. Try another search.
        </p>
      ) : (
        <div className={styles.grid}>
          {filteredWorkshops.map((workshop) => (
            <WorkshopCard
              key={workshop.id}
              workshop={workshop}
              isRegistered={registeredIds.includes(workshop.id)}
              onRegister={handleRegister}
              onToggleDetails={handleToggleDetails}
              showDetails={expandedIds.includes(workshop.id)}
            />
          ))}
        </div>
      )}

      <ApiDemo />
    </main>
  );
}

export default WorkshopBoard;
