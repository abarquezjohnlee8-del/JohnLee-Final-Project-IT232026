// ========== SKILLS DATABASE — OJT STUDENT SKILLS BY PROGRAM ==========

// Program Names
const programNames = {
    ICST: 'Institute of Computer Studies & Technology',
    BUS: 'College of Business & Accountancy',
    EDU: 'College of Teacher Education'
};

// MAJORS for each program
const majors = {
    ICST: [
        { value: 'BSIT', name: 'Bachelor of Science in Information Technology' },
        { value: 'BSCS', name: 'Bachelor of Science in Computer Science' },
        { value: 'BSIS', name: 'Bachelor of Science in Information Systems' }
    ],
    BUS: [
        { value: 'ACCT', name: 'Accounting' },
        { value: 'OM', name: 'Operations Management' },
        { value: 'FM', name: 'Financial Management' },
        { value: 'MKT', name: 'Marketing Management' },
        { value: 'HR', name: 'Human Resource Management' }
    ],
    EDU: [
        { value: 'BECEd', name: 'Bachelor of Early Childhood Education' },
        { value: 'BEEd', name: 'Bachelor of Elementary Education' },
        { value: 'BSEd-ENG', name: 'Secondary Education — English' },
        { value: 'BSEd-MATH', name: 'Secondary Education — Mathematics' },
        { value: 'BSEd-SCI', name: 'Secondary Education — Science' },
        { value: 'BSEd-SS', name: 'Secondary Education — Social Studies' }
    ]
};

// === INSTITUTE OF COMPUTER STUDIES & TECHNOLOGY — YOUR PROVIDED SKILLS ===
const skillsICST = [
    'Programming',
    'Web Development',
    'Database Management',
    'Networking',
    'Graphic Design',
    'Technical Writing',
    'Data Analysis',
    'Project Management'
];

// === COLLEGE OF BUSINESS & ACCOUNTANCY ===
const skillsBUS = [
    'Business Communication',
    'Financial Analysis',
    'Accounting & Bookkeeping',
    'Marketing & Sales',
    'Human Resource Management',
    'Operations Management',
    'Customer Service',
    'Business Writing & Reports',
    'Data Entry & Office Productivity',
    'Time Management & Organization',
    'Teamwork & Collaboration',
    'Problem Solving & Decision Making'
];

// === COLLEGE OF TEACHER EDUCATION ===
const skillsEDU = [
    'Lesson Planning',
    'Classroom Management',
    'Communication & Public Speaking',
    'Teaching Strategies',
    'Student Assessment & Evaluation',
    'Instructional Materials Development',
    'Patience & Empathy',
    'Creativity & Innovation',
    'Time Management',
    'Adaptability & Flexibility',
    'Conflict Resolution',
    'Technology Integration in Teaching'
];

// ========== MAIN FUNCTION — SHOWS SKILLS WHEN PROGRAM IS SELECTED ==========
function showSkillsForProgram() {
    const selectedProgram = document.getElementById('course').value;
    const skillsContainer = document.getElementById('skillsContainer');
    const skillsHint = document.getElementById('skillsHint');
    const majorDropdown = document.getElementById('major');
    const majorLabel = document.getElementById('majorLabel');

    // Reset major dropdown first
    majorDropdown.innerHTML = '<option value="">— Select your major —</option>';

    // If no program selected yet
    if (!selectedProgram) {
        skillsContainer.innerHTML = '';
        skillsHint.textContent = '👆 Select your program above to see your skills list here';
        majorLabel.style.display = 'none';
        majorDropdown.style.display = 'none';
        return;
    }

    // Update hint text
    skillsHint.textContent = `✅ ${programNames[selectedProgram]} — check all skills that apply to you:`;

    // Show majors for selected program
    if (majors[selectedProgram]) {
        majorLabel.style.display = 'block';
        majorDropdown.style.display = 'block';
        majors[selectedProgram].forEach(m => {
            const opt = document.createElement('option');
            opt.value = m.value;
            opt.textContent = m.name;
            majorDropdown.appendChild(opt);
        });
    }

    // Get the correct skill list
    let skillList = [];
    if (selectedProgram === 'ICST') skillList = skillsICST;
    else if (selectedProgram === 'BUS') skillList = skillsBUS;
    else if (selectedProgram === 'EDU') skillList = skillsEDU;

    // Generate checkboxes HTML
    let html = '<div class="checkbox-group">';
    skillList.forEach(skill => {
        html += `
            <label class="checkbox-item">
                <input type="checkbox" class="skill-checkbox" value="${skill}">
                ${skill}
            </label>
        `;
    });
    html += '</div>';

    // Display skills
    skillsContainer.innerHTML = html;
}

// ========== SAVE FORM FUNCTION ==========
function saveForm() {
    const fullName = document.getElementById('fullName').value.trim();
    const age = document.getElementById('age').value;
    const occupation = document.getElementById('occupation').value.trim() || 'Not specified';
    const address = document.getElementById('address').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const courseCode = document.getElementById('course').value;
    const courseName = programNames[courseCode] || 'Not specified';
    const majorSelect = document.getElementById('major');
    const majorText = majorSelect.options[majorSelect.selectedIndex]?.textContent || 'Not specified';
    const school = document.getElementById('school').value.trim();
    const ojtHours = document.getElementById('ojtHours').value.trim() || 'Not specified';

    // Get selected skills
    const skills = [];
    document.querySelectorAll('.skill-checkbox:checked').forEach(cb => {
        skills.push(cb.value);
    });

    // Validate required fields
    if (!fullName || !age || !address || !contact || !courseCode || !school) {
        alert('⚠️ Please fill in all required fields marked with *');
        return;
    }

    // Create student record
    const studentData = {
        fullName,
        age,
        occupation,
        address,
        contact,
        course: courseName,
        major: majorText,
        school,
        ojtHours,
        skills
    };

    // Save to localStorage
    const students = JSON.parse(localStorage.getItem('studentRecords') || '[]');
    students.push(studentData);
    localStorage.setItem('studentRecords', JSON.stringify(students));

    // Show success message and redirect
    document.getElementById('successMsg').style.display = 'block';
    setTimeout(() => {
        document.getElementById('successMsg').style.display = 'none';
        window.location.href = 'SIS.html';
    }, 1500);
}

// ========== CLEAR/RESET FORM ==========
function resetForm() {
    document.getElementById('fullName').value = '';
    document.getElementById('age').value = '';
    document.getElementById('occupation').value = '';
    document.getElementById('address').value = '';
    document.getElementById('contact').value = '';
    document.getElementById('course').value = '';
    document.getElementById('major').value = '';
    document.getElementById('majorLabel').style.display = 'none';
    document.getElementById('major').style.display = 'none';
    document.getElementById('school').value = '';
    document.getElementById('ojtHours').value = '';
    document.getElementById('skillsContainer').innerHTML = '';
    document.getElementById('skillsHint').textContent = '👆 Select your program above to see your skills list here';
}