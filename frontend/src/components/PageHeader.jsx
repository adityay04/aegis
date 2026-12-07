export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div className="page-heading__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-heading__description">{description}</p>}
      </div>
      {action && <div className="page-heading__action">{action}</div>}
    </div>
  );
}
