export default function SortSelect({ value, onChange }) {
    return (
      <select
        className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Default</option>
        <option value="price">Sort by Price</option>
        <option value="name">Sort by Name</option>
      </select>
    );
  }
  