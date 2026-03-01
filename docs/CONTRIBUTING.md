# Git Branching Strategy for Development

This project uses a structured branching strategy to facilitate mock interview sessions.

## Branches

- **`main`**: The "Source of Truth" repo. This branch contains the full solution for all levels and the documentation. It corresponds to the "Recruiter/Interviewer" role.
- **`candidate-base`**: The starting point for any candidate. It contains only the basic scaffold and the mock data layer. This branch has the implementation logic removed from `usePhotoGallery.ts` and simplified UI in `App.tsx`.
- **`stage/junior-solution`**: Implements Phase 1: Basic UI rendering and the filter dropdown shell.
- **`stage/mid-solution`**: Implements Phase 2: Core filtering and sorting logic.
- **`stage/senior-solution`**: Implements Phase 3: The full solution including the custom hook logic (and potentially virtualization).

## Workflow for Interviewers

1.  Before the interview, create a new branch from `candidate-base` for the candidate: `candidate/[name]-[date]`.
2.  The candidate works on this branch.
3.  The interviewer can reference the `stage/*` branches or `main` for solutions during the grading phase.

## Development Workflow

1.  Feature development starts on a `feature/*` branch from `main`.
2.  Bug fixes or updates to instructions should be merged back to `main`, and then cherry-picked/rebased into `candidate-base` and `stage/*` branches to keep them in sync.
