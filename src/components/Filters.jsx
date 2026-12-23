import { SORT_OPTIONS } from '../utils/catalog';
import { formatCategory } from '../utils/format';

export default function Filters({ search, onSearch, category, onCategory, sort, onSort, categories }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search products or brands"
        aria-label="Search products"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select aria-label="Category" value={category} onChange={(e) => onCategory(e.target.value)}>
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{formatCategory(c)}</option>
        ))}
      </select>
      <select aria-label="Sort by" value={sort} onChange={(e) => onSort(e.target.value)}>
        {Object.entries(SORT_OPTIONS).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
    </div>
  );
}
