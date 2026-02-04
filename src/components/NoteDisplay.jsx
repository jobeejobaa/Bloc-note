import Showdown from "showdown";

const converter = new Showdown.Converter();

export default function NoteDisplay({ markdown }) {
  const html = converter.makeHtml(markdown);

  return (
    <div
      className="note-display"
      // React : “insère ce HTML dans le DOM”
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
