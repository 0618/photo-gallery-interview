import './App.css';
import { mockPhotos } from './data/mockPhotos';
import Gallery from './components/Gallery';
import FilterDropdown from './components/FilterDropdown';
import { usePhotoGallery } from './hooks/usePhotoGallery';

function App() {
  const {
    filteredPhotos,
    filterType,
    setFilterType,
    selectedFilterValue,
    setSelectedFilterValue,
    sortOrder,
    toggleSortOrder,
    filterOptions
  } = usePhotoGallery(mockPhotos);

  return (
    <div className="app-container">
      <header style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
        <h1>Photo Gallery</h1>

        <div className="controls" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <FilterDropdown onFilterChange={(type) => {
            setFilterType(type);
            setSelectedFilterValue('all');
          }} />

          {filterType !== 'none' && (
            <div className="sub-filter">
              <label>Select {filterType}: </label>
              <select
                value={selectedFilterValue}
                onChange={(e) => setSelectedFilterValue(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              >
                <option value="all">All {filterType}s</option>
                {filterOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={toggleSortOrder}
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              borderRadius: '4px',
              background: '#007bff',
              color: 'white',
              border: 'none'
            }}
          >
            Sort: {sortOrder === 'asc' ? 'Newest First' : 'Oldest First'}
          </button>
        </div>
      </header>

      <main>
        <Gallery photos={filteredPhotos} />
      </main>
    </div>
  );
}

export default App;
