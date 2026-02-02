import Button from "../../common/Button.jsx";

export default function ClassTabs({ items, activeKey, onChange }) {
  return (
    <div className="tabs">
      {items.map((c) => (
        <Button
          key={c.key}
          variant={activeKey === c.key ? "primary" : "ghost"}
          onClick={() => onChange(c.key)}
        >
          {c.title}
        </Button>
      ))}
    </div>
  );
}
