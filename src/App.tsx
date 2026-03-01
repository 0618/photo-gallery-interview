import './App.css';
import { mockPhotos } from './data/mockPhotos';
import Gallery from './components/Gallery';
import FilterDropdown from './components/FilterDropdown';
import { usePhotoGallery } from './hooks/usePhotoGallery';

function App() {
  const {
    filteredPhotos,
    // filterType,
    setFilterType,
    setSelectedFilterValue,
    // selectedFilterValue,
    // sortOrder,
    // toggleSortOrder,
    // filterOptions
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
        </div>
      </header>

      <main>
        <Gallery photos={filteredPhotos} />
      </main>
    </div>
  );
}

export default App;
