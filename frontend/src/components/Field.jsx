// A label, an input (children) and its error message.
export default function Field({ label, error, children }) {
  return (
    <label>
      {label}
      {children}
      {error && <span role="alert">{error}</span>}
    </label>
  )
}
