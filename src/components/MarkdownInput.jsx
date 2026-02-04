export default function MarkdownInput({
  title,
  content,
  onChangeTitle,
  onChangeContent,
  onSave,
  onDelete,
}) {
  function handleTitleChange(e) {
    onChangeTitle(e.target.value);
  }

  function handleContentChange(e) {
    onChangeContent(e.target.value);
  }

  function handleSaveClick() {
    onSave();
  }

  function handleDeleteClick() {
    onDelete();
  }

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Titre</label>
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Contenu (Markdown)</label>
        <textarea
          value={content}
          onChange={handleContentChange}
          rows={8}
          className="form-textarea"
        />
      </div>

      <button onClick={handleSaveClick} className="save-button">
        Sauvegarder
      </button>
      <button onClick={handleDeleteClick} className="delete-button">
        Supprimer
      </button>
    </div>
  );
}
