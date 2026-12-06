export default function Section({ id, eyebrow, title, lead, className = '', headClass = '', aside, children }) {
  return (
    <section id={id} className={'section ' + className}>
      <div className="wrap">
        {title && (
          <div className={'section-head reveal ' + headClass}>
            <div>
              {eyebrow && <span className="eyebrow">{eyebrow}</span>}
              <h2>{title}</h2>
              {lead && <p className="muted">{lead}</p>}
            </div>
            {aside}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
