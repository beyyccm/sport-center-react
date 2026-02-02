export default function Button({ children, variant = "ghost", ...props }) {
  const cls = variant === "primary" ? "btn primary" : "btn";
  return (
    <button className={cls} type="button" {...props}>
      {children}
    </button>
  );
}
