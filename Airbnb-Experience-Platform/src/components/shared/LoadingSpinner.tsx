type LoadingSpinnerProps = {
  text?: string;
};

export default function LoadingSpinner({ text = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className="card">
      <div className="spinner" />
      <p className="muted">{text}</p>
    </div>
  );
}
