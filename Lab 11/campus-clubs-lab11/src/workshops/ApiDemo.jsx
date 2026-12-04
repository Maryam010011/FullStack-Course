
import { useEffect, useState } from "react";
import styles from "./WorkshopBoard.module.css";

function ApiDemo() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section className={styles.apiSection}>
      <h2>External API Demonstration</h2>

      {loading && <p>Loading users...</p>}

      {error && (
        <p className={styles.error}>Error: {error}</p>
      )}

      {!loading && !error && (
        <>
          <p>Successfully fetched users from API.</p>

          {users.map((user) => (
            <div key={user.id} className={styles.apiItem}>
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </div>
          ))}
        </>
      )}
    </section>
  );
}

export default ApiDemo;
