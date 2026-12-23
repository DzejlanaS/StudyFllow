
## Lab 11 – Local Data Persistence

### Implemented Features

- Integrated AsyncStorage for local device storage.
- Implemented Zustand persist middleware.
- Saved tasks automatically on the device.
- Restored saved tasks when the application starts.
- Added hydration handling to prevent displaying tasks before storage is loaded.
- Removed the fake server API and loading logic.
- Implemented a Reset Tasks option to restore the original sample tasks.
- Added confirmation before resetting saved tasks.

### Data Saved on the Device

StudyFlow stores user-created tasks locally using AsyncStorage. Task data remains available after closing and reopening the application.

### Reset Tasks

Users can reset their tasks from the Profile screen. After confirmation, the application clears the previous saved data and restores the original sample tasks.
