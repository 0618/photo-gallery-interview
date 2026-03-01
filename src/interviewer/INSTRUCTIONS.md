# Interviewer Instructions: Photo Gallery Project

## Objectives
Evaluate the candidate's proficiency in React, TypeScript, and front-end performance patterns.

## Questions & Rubrics

### Question 1: Junior (Easy) - Basic UI & State
**Task**: Render the `mockPhotos` in a grid and implement a `FilterDropdown` component. The dropdown should allow selecting "Location", "Date", or "None".
- **Rubric**:
  - Proper use of `map()` to render items.
  - Component decomposition (Gallery vs PhotoCard).
  - Basic state management for the dropdown selection.
  - Correct TS interfaces.

### Question 2: Mid-level (Medium) - Filtering & Sorting Logic
**Task**: When "Location" or "Date" is selected, the gallery should display unique values for that category. Once a specific value is selected, filter the photos. Add a toggle for ascending/descending sort.
- **Rubric**:
  - Logic for deriving unique locations/dates.
  - Efficient filtering logic.
  - Handling of edge cases (no results found).
  - Clear state flow between dropdown and gallery.

### Question 3: Senior (Hard) - Performance & Scalability
**Task**: The gallery now needs to handle 10,000 photos. Implement virtualization or a similar pattern to maintain 60fps. Refactor the logic into a custom hook.
- **Rubric**:
  - Implementation of windowing/virtualization (e.g., `react-window` or manual).
  - Use of `useMemo` and `useCallback` to prevent unnecessary re-renders.
  - Architecture: separation of concerns between UI and logic.
  - Performance profiling awareness.
