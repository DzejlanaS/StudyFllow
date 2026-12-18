## Laboratory Progress – Labs 1–9

### Lab 1 – Setup and Your First App

- Installed and configured Node.js, npm, Git, Visual Studio Code and Expo Go.
- Created and configured GitHub and Expo accounts.
- Created the first Expo application.
- Tested the application on a mobile device using Expo Go.
- Practised running the application in LAN and tunnel modes.
- Learned JavaScript fundamentals, including arrow functions, destructuring, array methods, spread syntax and async/await.
- Practised Git commits and pushing changes to GitHub.

### Lab 2 – Components and State

- Practised creating reusable React Native function components.
- Used View, Text and Pressable components.
- Learned how to pass data through props and children.
- Implemented state management using useState.
- Practised updating arrays and objects immutably using spread, map and filter.
- Implemented conditional rendering and list rendering with stable keys.
- Practised passing callbacks between parent and child components.
- Organized components into separate files using imports and exports.

### Lab 3 – StudyFlow Project Planning

- Developed the StudyFlow – Student Planner App concept.
- Defined the main purpose and target users of the application.
- Prepared the project description and feature list.
- Planned the main application screens and navigation structure.
- Identified the main application data and planned functionality.

### Lab 4 – Project Repository and First Screens

- Created the StudyFlow Expo project using the course SDK.
- Reset the default Expo template and configured the application name.
- Created a public GitHub repository.
- Organized the project into screens, components, data and types.
- Defined the Task TypeScript interface.
- Created typed mock task data.
- Developed reusable task components using View, Text, Image and Pressable.
- Implemented the first application screens.
- Used React Native DevTools to inspect components and their properties.

### Lab 5 – Theme and Layout

- Created a shared theme configuration in `theme.ts`.
- Implemented light and dark theme support.
- Created and used a custom `useTheme` hook.
- Applied consistent colors, spacing, typography and component styles.
- Used Flexbox to organize screen layouts and cards.
- Implemented safe-area handling.
- Used `useWindowDimensions` to create responsive layouts.
- Adapted the application to mobile and wider screen sizes.
- Tested the interface in light and dark modes.

### Lab 6 – Main List Screen

- Implemented FlatList for displaying academic tasks.
- Added ListHeaderComponent and ListEmptyComponent.
- Implemented responsive list columns using numColumns.
- Added loading and error states.
- Implemented a Retry option for failed task loading.
- Added pull-to-refresh functionality.
- Implemented priority filter chips: All, High, Medium and Low.
- Added specific empty-state messages for filters.
- Implemented sorting by Newest and Longest study duration.
- Added long-press task deletion with a confirmation dialog.
- Added accessibility labels and hints.
- Stress-tested the list using 200 mock tasks.

### Lab 7 – List-to-Detail Navigation

- Implemented navigation between the task list and task details.
- Used Expo Router for screen navigation.
- Created dynamic routes for individual tasks.
- Used `useLocalSearchParams` to read route parameters.
- Implemented navigation to task details using `router.push`.
- Displayed individual task information on the details screen.
- Configured screen headers and navigation options.
- Handled invalid task IDs and unavailable routes.

### Lab 8 – Tabs and a Modal

- Organized application screens using Expo Router route groups.
- Implemented tab-based navigation.
- Configured screen layouts and navigation stacks.
- Added icons and labels to tab navigation.
- Implemented modal navigation for creating new tasks.
- Added modal closing and navigation behavior.
- Organized screens according to their navigation purpose.

### Lab 9 – Create and Edit Forms

This laboratory focuses on creating and editing academic tasks using controlled forms, validation and keyboard handling.

#### Form Fields

| Field | Input Type | Keyboard | Validation Rule |
|---|---|---|---|
| Title | Text | Default | Required, cannot be empty |
| Description | Text | Default | Optional |
| Subject | Text | Default | Required, cannot be empty |
| Due Date | Date (text) | Numbers and punctuation | Must be a valid YYYY-MM-DD date |
| Priority | Choice | Not applicable | Low, Medium or High |
| Study Duration | Number | Numeric | Must be a positive number |

#### Implemented Features

- Created new academic tasks using forms.
- Edited existing academic tasks.
- Implemented controlled form inputs.
- Added validation for required fields.
- Validated date format and actual calendar dates.
- Displayed validation error messages.
- Prevented saving tasks with invalid information.
- Implemented keyboard handling using KeyboardAvoidingView.
- Updated task information through shared task state.

## Development

StudyFlow is developed as an individual semester project for the Cross-Platform Development course at International Burch University.

The project is developed incrementally through laboratory milestones, with regular implementation, testing and GitHub commits.

## Lab 10 – Global State Management

### Task 1 – State Mapping

The following table identifies the state used in StudyFlow, the screens that need it, and whether it should be local or global.

| State | Description | Screens that use it | Scope |
|---|---|---|---|
| Tasks | Main array of academic tasks | Home, Tasks, Today, Task Details, Edit Task | Global |
| Loading status | Indicates whether tasks are loading, ready or failed | Home, Tasks, Today, Task Details, Edit Task | Global |
| Error status | Stores task loading errors | Home, Tasks | Global |
| Theme | Current light or dark theme | All screens and shared components | Global |
| Task filter | Selected priority filter (All, High, Medium, Low) | Tasks | Local |
| Task sorting | Selected sorting option (Newest, Longest) | Tasks | Local |
| Current month | Month displayed in the calendar | Today | Local |
| Current year | Year displayed in the calendar | Today | Local |
| Selected date | Date selected by the user | Today | Local |
| Form values | Title, description, subject, due date, priority, notes and study duration | New Task, Edit Task | Local |
| Notes enabled | Controls whether optional notes are enabled | New Task, Edit Task | Local |
| Form submitted | Determines when validation errors should appear | New Task, Edit Task | Local |
| Saving status | Indicates whether a form is being saved | New Task, Edit Task | Local |
| Refreshing status | Indicates whether the task list is being refreshed | Tasks | Local |

**State management decision:**

Shared application data, especially the tasks array and its loading status, will be managed through a centralized Zustand store. Theme preferences remain in ThemeContext. UI-specific state, including filters, sorting, calendar selections and form values, stays local to the relevant screen or component.
### Zustand Selectors

A selector that returns a new object can cause unnecessary re-renders because it creates a new reference; useShallow prevents this by comparing the selected values shallowly.