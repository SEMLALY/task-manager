# Task Manager Progress

## Current learning stage

The basic React app is complete. The final pass added filtering and browser storage. The learning roadmap can resume with refs and a walkthrough of storage.

## Completed features

- Set up the React and Vite project.
- Defined three local tasks with `id`, `title`, and `completed` fields.
- Added the **Task Manager** heading and rendered each task title with `map()`, using `task.id` as the key on each `<li>`.
- Moved the list outside the heading and grouped both elements with a fragment.
- Displayed the total between the heading and the list using `tasks.length`.
- Displayed each task's status using a ternary expression. The screenshot confirms a total of 3, two pending tasks, and one completed task.
- Removed the unused starter variables and imports. ESLint passes.
- Moved the three initial tasks into `useState` and kept the list and total derived from `tasks`.
- Connected the **Add practice task** button to an `onClick` handler that logs a message. The handler reference is correct in the saved JSX.
- Replaced the click log with a functional state updater that appends a pending practice task. The total and rows update from the same state. ESLint passes.
- Generate the ID once per click with `crypto.randomUUID()` before calling the updater. IDs for new tasks are independent of array length. ESLint passes.
- Connected each Delete button to a handler that receives the row's ID and uses `filter()` in a functional state update to remove that task. ESLint passes.
- Connected the Update button to a toggle handler that uses `map()` to copy the matching task and flip its `completed` flag. The other task objects are reused. ESLint passes.

- Connected a controlled input to draft title state and used the draft as the title when adding a task. ESLint passes.
- Connected the form's `onSubmit` to the Add handler and called `event.preventDefault()` to prevent the browser's default submission.
- Trimmed draft titles and rejected empty or whitespace-only submissions in the Add handler. ESLint passes.
- Cleared the controlled input after a successful submission. Direct handler checks passed for empty, whitespace-only, and valid titles.
- Extracted `TaskForm` as a top-level component. `App` passes the draft title, the change callback, and the submit handler. ESLint passes.
- Extracted `TaskList`. It receives the task array and both row callbacks from `App`. ESLint passes.
- Extracted `TaskItem` and keyed each row component by task ID. Direct checks confirmed that Update and Delete reach the correct task. ESLint passes.

- Derived the pending rows with `filter()` and passed them to `TaskList` while counting the full task array. ESLint passes.
- Finished title search, the pending-only checkbox, and browser persistence with `localStorage`.

## Concepts learned

- Components, JSX, props, and stable keys.
- State, rendering, reconciliation, React Fiber, and scheduling.
- State snapshots, batching, and functional state updates.
- Component lifecycle, `useEffect` dependencies, cleanup functions, and stale closures.
- Asynchronous fetching, race conditions, and `AbortController`.

## Mistakes and explanations

- In `tasks.map(res => tasks.id)`, `tasks` is the whole array and `res` is the current task. Reading `tasks.id` produces `undefined` on each iteration, leaving React with no task content to display.
- The callback parameter `res` shadows the outer `res`. Each call receives a task object. A name such as `task` makes that role easier to see.
- Returning `task.id` directly produced the numbers `1`, `2`, and `3`. The current callback returns an `<li>` with the title and uses the ID as the key.
- The list was nested inside `<h1>`, making it part of the heading. The fragment now groups the heading and list as siblings.
- The starter counter was unused because the total comes directly from `tasks.length`. The counter, its hook import, `res`, and the unused image imports were removed.
- The first state attempt used `useState[...]` and omitted the import. Import `useState` from React and call it with parentheses around the array. Square brackets after a name access a property, while parentheses call a function.
- `previousTasks.length + 1` is sufficient in the add-only version. Deleting ID `2` from `[1, 2, 3]` leaves two tasks, so the next ID would duplicate `3`.
- The first Delete callback returned the handler function. Calling `handleDeleteTask(task.id)` inside the arrow function runs the handler on click and supplies its `id` parameter.
- The first input used `event` without a parameter and called `setTitle` during render. Pass an `onChange` callback that receives the event, and put `value` on a self-closing `<input>`.
- The Add handler used `Title` with a capital T and a fixed string. Rows look up `task.title`, so the new object needs a lowercase `title` property that reads the draft state.
- Returning `<p>Error</p>` from the submit handler exits early, but React ignores the handler's return value. Use a bare `return` to reject the submission. A visible error belongs in the JSX returned by `App`.

- The first `TaskForm` extraction declared the component inside `App`. Each `App` render created a new component type, so React could replace the form and lose input focus. The `nSubmit` typo also left the child's `onSubmit` prop undefined.
- After moving the rows into `TaskList`, their buttons still referred to handler names local to `App`. The child receives those functions as `onDelete` and `onToggle` and needs to call those prop names.
- The first `TaskItem` version kept the key on its internal `<li>`. `TaskList` maps over sibling `<TaskItem>` elements, so each of those elements needs the key.

## Concepts requiring further practice

- Passing values and event callbacks from a parent component to a child through props.
- Deriving the displayed list from the task array and a filter setting during render.

## Current assignment

Review how search and the pending-only checkbox combine to derive the visible rows. Trace when the storage effect saves the task list.

## Next learning objective

Practice refs by focusing the task input. The Express API is a later stage.
