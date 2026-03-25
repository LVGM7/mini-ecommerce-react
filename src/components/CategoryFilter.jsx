function CategoryFilter({ categories, setSelectedCategory }) {
  return (
    <select
      onChange={e => setSelectedCategory(e.target.value)}
      className="input"
    >
      <option value="all">All categories</option>

      {categories.map(cat => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;