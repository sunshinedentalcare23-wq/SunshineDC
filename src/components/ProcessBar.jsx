const STEPS = ['Smile Assessment', 'Care Planning', 'Treatment Process', 'Dental Maintenance']

export default function ProcessBar() {
  return (
    <div className="process-strip">
      <ol className="process-list">
        {STEPS.map((step, i) => (
          <li key={step} className={i === 0 ? 'active' : undefined}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
