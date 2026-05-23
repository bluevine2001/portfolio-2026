interface StepProps {
  letter: string;
  label: string;
}

export default function Step({ letter, label }: StepProps) {
  return (
    <span className="step">
      <b>{letter}</b>
      {label}
    </span>
  );
}
