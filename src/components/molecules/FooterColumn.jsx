export default function FooterColumn({ title, lines }) {
  return (
    <div>
      <p className="font-semibold text-white">{title}</p>
      {lines.map((line, index) => (
        <p key={line} className={index === 0 ? 'mt-2' : undefined}>
          {line}
        </p>
      ))}
    </div>
  );
}
