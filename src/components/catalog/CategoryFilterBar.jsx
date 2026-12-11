export default function CategoryFilterBar({ category, count, onCategory }) {
  const items = [
    ['all', `Shop All (${count.all})`],
    ['Airbus', `Airbus (${count.airbus})`],
    ['Boeing', `Boeing (${count.boeing})`],
  ]
  return (
    <div className="fleet-pills">
      {items.map(([id, label]) => (
        <button type="button" key={id} className={category === id ? 'active' : ''} onClick={() => onCategory(id)}>
          {label}
        </button>
      ))}
    </div>
  )
}
