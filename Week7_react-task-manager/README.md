# React Task Manager Application

A React task manager with task creation, editing, deletion, completion, filtering, sorting, categories, and Local Storage persistence.

## Project structure

```text
react-task-manager/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskList.js
│   │   ├── TaskInput.js
│   │   └── TaskItem.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

`src/index.js` is the Create React App entry point needed to render the app in the `root` element.

## Requirements implemented

- Create React App setup
- Task CRUD operations
- React `useState` and `useEffect`
- Filtering: All, Active, Completed
- Sorting: Newest first, Oldest first, Alphabetical
- Local Storage persistence
- Reusable TaskInput, TaskList, and TaskItem components
- Task categories: Personal, Work, Study, Other
- CSS styling and responsive layout

## Run the application

1. Install Node.js.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` (or `npm start`).
5. Open the local URL shown in the terminal, usually `http://localhost:3000`.

## Local Storage

Tasks are stored in the browser under the key `react-task-manager-tasks`.
