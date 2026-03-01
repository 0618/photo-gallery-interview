# Candidate Instructions: Photo Gallery Project

Welcome! Your task is to build a photo gallery application with filtering and sorting capabilities.

## Overview
You are provided with a `mockPhotos` dataset in `src/data/mockPhotos.ts`.

## Tasks

### Phase 1: Junior Level
1.  Display the photos in a responsive grid.
2.  Each photo should show its title, location, and date.
3.  Implement a dropdown menu that allows a user to "Filter By":
    - Location
    - Date
    - None (Clear)

### Phase 2: Mid-level
1.  Implement the filtering logic:
    - If "Location" is selected as the filter type, show a second dropdown with all unique locations.
    - If "Date" is selected, show unique dates.
    - Filtering the photos should update the UI in real-time.
2.  Add a sort button (Toggle: Ascending / Descending) that sorts the currently visible photos.

### Phase 3: Senior Level
1.  The gallery needs to scale. Assume there are 10,000 photos. How can you ensure the app remains performant?
2.  Refactor your data-fetching and filtering logic into a custom hook `usePhotoGallery`.
3.  Implement a virtualization strategy to handle the large dataset.

## Setup
1.  `npm install`
2.  `npm run dev`
