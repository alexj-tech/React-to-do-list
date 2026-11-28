// Filter tabs (All / Active / Done), counts and "clear completed"
const TABS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
]

const TodoToolbar = ({ status, onStatusChange, counts, onClearCompleted }) => (
  <div className="flex flex-wrap items-center justify-between gap-2">
    <div role="tablist" className="tabs tabs-boxed">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={status === tab.key}
          className={`tab ${status === tab.key ? 'tab-active' : ''}`}
          onClick={() => onStatusChange(tab.key)}
        >
          {tab.label} ({tab.key === 'all' ? counts.total : counts[tab.key]})
        </button>
      ))}
    </div>
    <button className="btn btn-sm btn-outline" onClick={onClearCompleted} disabled={counts.done === 0}>
      Clear completed
    </button>
  </div>
)

export default TodoToolbar
