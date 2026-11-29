import { findHpcCues } from "@/lib/reports/hpc-cues";
import styles from "./HpcSuggestion.module.css";

export function HpcSuggestion({
  studentId,
  notes,
}: {
  studentId: string;
  notes: readonly { id: string; text: string }[];
}) {
  const cues = findHpcCues(notes);
  if (cues.length === 0) {
    return (
      <p className={styles.empty}>
        No saved note uses a listed word for good, developing, or more support, so nothing is suggested.
      </p>
    );
  }
  return (
    <ul className={styles.list}>
      {cues.map((cue) => (
        <li key={cue.id}>
          <a className={styles.card} href={`/report/student/${studentId}#note-${cue.noteId}`}>
            <mark>{cue.label}</mark>
            <span>{cue.bandLabel}. The saved note shows this.</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
