# AI Log

## Entry 1: Dec 7, 2026
- **User story:** US1: Navigate from the Landing Page to the Dashboard and view my profile greeting
- **What I asked:** Asked to fix issues in the welcome and form HTML pages and merge them into one page, then included the profile dashboard and SIS views in a clear flow.
- **What the AI suggested:** Fixed the CSS reset typo (`-` to `*`), adjusted background `z-index` layering, and combined the views into a single HTML file with navigation functions (`goToLanding`, `goToDashboard`, `goToSkillMap`, `goToSIS`).
- **What I changed or rejected, and why:** Kept the single-file view-switching structure because it avoided broken relative links between separate HTML files during testing.
- **How I tested it:** Checked AC1.1, AC1.2, and AC1.3 in the browser—all passed (landing screen loads, clicking "Go to Dashboard" opens the profile view, and "User" shows when no name is saved).
- **What I learned:** Hiding and showing view containers (`display: none` / `flex` / `block`) lets a single page switch screens smoothly while sharing one background.

## Entry 2: Dec 7, 2026
- **User story:** US2: Select a program, view its majors and skills, and save student information
- **What I asked:** Asked why the merged code was not functioning and where to place the JavaScript so everything works together.
- **What the AI suggested:** Pointed out that the form relied on missing/external `script.js` functions and provided a complete `programData` object plus `showSkillsForProgram()`, `saveForm()`, and `resetForm()` inside `<script>`.
- **What I changed or rejected, and why:** Chose to put the JavaScript directly inside `<script>` at the bottom of the HTML file instead of maintaining a separate `script.js` file so I only had one file to save and open.
- **How I tested it:** Checked AC2.1 and AC2.2—selecting a program showed its majors and skill checkboxes, and submitting saved the record and showed the confirmation message.
- **What I learned:** Putting `<script>` right before `</body>` ensures HTML elements exist before JavaScript queries them by ID.

## Entry 3: Dec 7, 2026
- **User story:** US2: Select a program, view its majors and skills, and save student information
- **What I asked:** Asked to include Teacher Education and Business Management programs along with each program's skills and majors.
- **What the AI suggested:** Updated the `Current Program / Course` dropdown, added `BM` (Business Management) and `TE` (Teacher Education) entries to `programData`, and updated `getProgramName()` for SIS display.
- **What I changed or rejected, and why:** Reviewed the suggested majors and skills for ICST, Business Management, and Teacher Education and kept the list concise so checkboxes stayed easy to scan.
- **How I tested it:** Checked AC2.1 for each program option (`ICST`, `BM`, `TE`)—each one loaded its corresponding majors and skill checkboxes without errors.
- **What I learned:** Storing dropdown options and skill lists in a structured object (`programData`) makes it straightforward to update one program without rewriting DOM logic.

## Entry 4: Dec 7, 2026
- **User story:** US2: Select a program, view its majors and skills, and save student information
- **What I asked:** Asked where to change "Enter your full name" and requested changing the input placeholder to "Enter your last name, first name and middle name".
- **What the AI suggested:** Located `<input id="fullName">` in the Student Profile section and updated its `placeholder` attribute to `"Enter your last name, first name and middle name"`.
- **What I changed or rejected, and why:** Changed only the `placeholder` text while keeping `id="fullName"` and `oninput="syncUserName(this.value)"` unchanged so existing form saving and dashboard name syncing would not break.
- **How I tested it:** Checked AC2.2 and AC2.3—the new placeholder appeared when empty, and submitting with a blank name was blocked by form validation.
- **What I learned:** Changing `placeholder` text updates the hint shown to the user without affecting the input's `id`, value, or event handlers.

## Entry 5: Dec 7, 2026
- **User story:** US3: View and delete saved student records in the Student Information System
- **What I asked:** Included the SIS view in the merged code and generated acceptance criteria for viewing and deleting records.
- **What the AI suggested:** Added `loadStudentRecords()`, `deleteRecord()`, and `escapeHtml()` to render saved `localStorage` records as cards, show an empty state when none exist, and remove a record on confirmation.
- **What I changed or rejected, and why:** Kept the confirmation dialog in `deleteRecord()` so a student record is not deleted by a single accidental click.
- **How I tested it:** Checked AC3.1, AC3.2, and AC3.3—saved records rendered as cards with skill tags, an empty state showed when no records existed, and confirming deletion removed the selected card.
- **What I learned:** Escaping user-entered text (`escapeHtml`) before inserting it into `innerHTML` prevents broken markup or HTML injection when displaying saved records.