# Acceptance Criteria

### Feature: Navigation & Profile Dashboard
US1: Navigate from the Landing Page to the Dashboard and view my profile greeting
- AC1.1: Given I open the OJT Skill Map app, when the landing page loads, then I see the welcome heading, feature items, and a "Go to Dashboard" button.
- AC1.2: Given I am on the landing page, when I click "Go to Dashboard", then I see the dashboard screen displaying a welcome greeting and profile card.
- AC1.3: Given no name has been entered yet, when I view the dashboard, then I see "User" displayed as the default name.

### Feature: Skill Map Form & Program Selection
US2: Select a program, view its majors and skills, and save student information
- AC2.1: Given I am on the Skill Map form, when I select a program from "Current Program / Course", then I see the "Major / Specialization" dropdown and skill checkboxes for that program.
- AC2.2: Given I fill out the required student fields and click "Save My Information", when the form submits, then I see the confirmation message "Information saved successfully! Opening Student Information System..." before being taken to the records list.
- AC2.3: Given I am on the Skill Map form, when I click "Save My Information" with the Full Name field left blank, then the record is not saved and I see a prompt or validation message asking for my name.

### Feature: Student Information System (SIS) Records
US3: View and delete saved student records in the Student Information System
- AC3.1: Given at least one student record has been saved, when I open the Student Information System view, then I see a card showing the student's name, initials avatar, program, major, profile details, and selected skill tags.
- AC3.2: Given no student records exist yet, when I open the Student Information System view, then I see "No Student Records Yet" and a "Go to Form" button.
- AC3.3: Given a student record is displayed in SIS, when I click "Delete This Record" and confirm the prompt, then that record is removed from the list.