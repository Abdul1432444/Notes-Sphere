import { useSelector } from "react-redux";

function ExportNotes() {
  const notes = useSelector((state) => state.notes.notes);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(notes, null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "notes.json";
    link.click();
  };

  return (
    <button
      onClick={handleExport}
      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition cursor-pointer"
    >
      Export Notes
    </button>
  );
}

export default ExportNotes;
