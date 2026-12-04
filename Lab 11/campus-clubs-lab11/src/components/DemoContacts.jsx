import { useEffect, useState } from "react";

export default function DemoContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getContacts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();
        setContacts(data.slice(0, 4));
      } catch (err) {
        setError("Could not load contacts");
      } finally {
        setLoading(false);
      }
    }

    getContacts();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <ul>
      {contacts.map((person) => (
        <li key={person.id}>
          {person.name} - {person.email}
          <p>{person.company.name}</p>
        </li>
      ))}
    </ul>
  );
}