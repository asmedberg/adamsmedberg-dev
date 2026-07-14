import styles from "./StackList.module.css";

type StackListProps = {
  stack: string[] | null | undefined;
};

export default function StackList(props: StackListProps) {
  const { stack } = props;

  if (!stack) return null;

  return (
    <ul className={styles.stack}>
      {stack.map(s => (
        <li key={s} className={styles.stackItem}>
          {s}
        </li>
      ))}
    </ul>
  );
}
