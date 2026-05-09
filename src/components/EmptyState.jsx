export function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        +
      </div>
      <p>No notes yet.</p>
      <span>Add your first note and it will stay here for your next visit.</span>
    </div>
  );
}
