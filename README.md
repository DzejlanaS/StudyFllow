
# StudyFlow – Student Planner App

## Project Overview

StudyFlow is a student planner mobile application developed using React Native and Expo. It helps university students organize their academic responsibilities, manage assignments, track exams, and monitor important deadlines.

The application provides a simple way to manage academic tasks, organize them by subjects, set priorities, and track completed and pending activities.

## Main Features

- Display academic tasks and assignments.
- View task descriptions and details.
- Organize tasks by subjects.
- Display task deadlines.
- Set task priorities (Low, Medium, High).
- Track completed and pending tasks.
- Display task statistics.
- Support optional notes for individual tasks.
- Create new academic tasks.
- Edit existing tasks.
- Validate task information before saving.
- Support light and dark themes.
- Navigate between application screens using Expo Router.

## Technologies Used

- React Native
- Expo SDK 58
- TypeScript
- JavaScript
- Expo Router
- React Context API
- Git and GitHub

## Project Structure

```text
studyflow/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   ├── edit-task/
│   │   │   └── [id].tsx
│   │   ├── task/
│   │   │   └── [id].tsx
│   │   ├── new-task.tsx
│   │   ├── today.tsx
│   │   └── _layout.tsx
│   ├── components/
│   │   ├── TaskCard.tsx
│   │   └── TaskDetails.tsx
│   ├── constants/
│   │   └── theme.ts
│   ├── context/
│   │   └── TaskContext.tsx
│   ├── data/
│   │   └── tasks.ts
│   ├── hooks/
│   │   └── useTheme.ts
│   └── types/
│       └── Task.ts
├── assets/
├── app.json
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/DzejlanaS/StudyFllow.git
```

### 2. Navigate to the project folder

```bash
cd StudyFllow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npx expo start
```

Scan the QR code using Expo Go to open the application on a mobile device.

To run the web version, press `w` in the Expo terminal.

## Mock Data

The application currently uses five sample academic tasks with different subjects, deadlines, priorities, and completion statuses.

## Week 9 – Create and Edit Forms

This week focuses on creating and editing academic tasks using forms with input validation and keyboard handling.

### Form Fields

| Field | Input Type | Keyboard | Validation Rule |
|---|---|---|---|
| Title | Text | Default | Required, cannot be empty |
| Description | Text | Default | Optional |
| Subject | Text | Default | Required, cannot be empty |
| Due Date | Date (text) | Numbers and punctuation | Must be a valid YYYY-MM-DD date |
| Priority | Choice | Not applicable | Low, Medium or High |
| Study Duration | Number | Numeric | Must be a positive number |

### Implemented Features

- Create new academic tasks.
- Edit existing academic tasks.
- Validate required fields.
- Validate date format and actual calendar dates.
- Display clear validation error messages.
- Prevent saving tasks with invalid information.
- Handle the keyboard on iOS using KeyboardAvoidingView.
- Update task information through shared task state.

## Planned Features

- [ ] Reusable FormField component.
- [ ] Keyboard Next navigation between form fields.
- [ ] Priority selection using choice chips.
- [ ] Optional notes controlled by a switch.
- [ ] Study duration input and validation.
- [ ] Shared form component for creating and editing tasks.
- [ ] Local data persistence.
- [ ] Supabase authentication and backend integration.
- [ ] Android APK build using EAS.

## Development

This project is being developed as part of the Cross-Platform Development course at International Burch University.

The application is developed incrementally through weekly milestones, with regular testing and GitHub commits.

