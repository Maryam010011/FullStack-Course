import styles from "./ClubCard.module.css";

export default function ClubCard({ club }) {
  return (
    <article
      className={styles.card}
      style={{ borderLeft: "5px solid blue" }}
    >
      <h3>{club.name}</h3>
      <p>{club.leader.name}</p>
      <p>{club.meetingDay}</p>
      <p>
  Leader Email: {club.leader?.email ?? "Not provided"}
</p>
    </article>
  );
}