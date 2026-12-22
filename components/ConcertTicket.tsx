import { AudioLines, Sparkle } from "lucide-react";
import styles from "./FirstNoteQuiz.module.css";

export default function ConcertTicket() {
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.record} />
      <div className={styles.ticket}>
        <div className={styles.face}>
          <div className={styles.admit}><AudioLines /> Live in concert</div>
          <div className={styles.name}>First Note<Sparkle fill="currentColor" /></div>
          <div className={styles.seat}><span>Floor A</span><span>Seat 12</span><span>8:00 PM</span></div>
        </div>
        <div className={styles.stub}><span>Admit one</span></div>
      </div>
    </div>
  );
}
