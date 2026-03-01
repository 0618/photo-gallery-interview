import './App.css';
import { mockPhotos } from './data/mockPhotos';
import Gallery from './components/Gallery';
// import FilterDropdown from './components/FilterDropdown';
import { usePhotoGallery } from './hooks/usePhotoGallery';

function App() {
  const {
    filteredPhotos,
    // filterType,
    // setFilterType,
    // selectedFilterValue,
    // setSelectedFilterValue,
    // sortOrder,
    // toggleSortOrder,
    // filterOptions
  } = usePhotoGallery(mockPhotos);

  return (
    <div className="app-container">
      <header style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
        <h1>Photo Gallery</h1>
        {/* TODO: Add filtering and sorting controls here */}
      </header>

      <main>
        <Gallery photos={filteredPhotos} />
      </main>
    </div>
  );
}

export default App;
