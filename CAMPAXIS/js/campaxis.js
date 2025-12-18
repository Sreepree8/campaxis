/* ========= STORAGE KEYS ========= */
const ATT_KEY = "CAMPAXIS_ATT";
const ACT_KEY = "CAMPAXIS_ACT";
const USER_KEY = "CAMPAXIS_USERS";

/* ========= STUDENT AUTH ========= */

function studentRegister() {
  const student = {
    // Academic
    regNo: document.getElementById("regNo").value.trim(),
    name: document.getElementById("stuName").value.trim(),
    dept: document.getElementById("stuDept").value.trim(),
    sem: document.getElementById("stuSem").value.trim(),
    group: document.getElementById("stuGroup").value.trim(),

    // Personal
    father: document.getElementById("fatherName")?.value.trim(),
    mother: document.getElementById("motherName")?.value.trim(),
    parent: document.getElementById("parentName")?.value.trim(),
    personalNotes: document.getElementById("personalNotes")?.value.trim(),

    // Address
    address: document.getElementById("addressLine")?.value.trim(),
    district: document.getElementById("district")?.value.trim(),
    state: document.getElementById("state")?.value.trim(),
    pin: document.getElementById("pinCode")?.value.trim(),

    // Emergency & Medical
    emergencyContact: document.getElementById("parentContact").value.trim(),
    bloodGroup: document.getElementById("bloodGroup").value.trim(),
    medicalNotes: document.getElementById("medicalNotes")?.value.trim(),
    bodyMarks: document.getElementById("bodyMarks")?.value.trim(),

    // Auth
    password: document.getElementById("password").value
  };

  // Required field validation
  if (
    !student.regNo ||
    !student.name ||
    !student.dept ||
    !student.sem ||
    !student.group ||
    !student.emergencyContact ||
    !student.bloodGroup ||
    !student.password
  ) {
    alert("Please fill all required fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};

  if (users[student.regNo]) {
    alert("Student already registered");
    return;
  }

  users[student.regNo] = student;
  localStorage.setItem("CAMPAXIS_USERS", JSON.stringify(users));

  alert("Student registered successfully. Please login.");
}


function studentLogin() {
  const regNo = document.getElementById("loginRegNo").value.trim();
  const pass = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};

  if (!users[regNo] || users[regNo].password !== pass) {
    document.getElementById("loginMsg").innerText = "Invalid login";
    return;
  }

  sessionStorage.setItem("LOGGED_IN", regNo);

  document.getElementById("loginMsg").innerText =
    `Welcome ${users[regNo].name}`;
     document.getElementById("studentUtilities").style.display = "block";

  unlockStudentUI();
  showStudentHeader();
}
function toggleStudentSection(type) {
  const sections = {
    personal: "studentPersonalBox",
    address: "studentAddressBox",
    emergency: "studentEmergencyBox"
  };

  Object.values(sections).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });

  const target = document.getElementById(sections[type]);
  if (target) target.style.display = "block";
}
function showStudentHeader() {
  const regNo = sessionStorage.getItem("LOGGED_IN");
  if (!regNo) return;

  const users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};
  const s = users[regNo];
  if (!s) return;

  // Always-visible academic header
  document.getElementById("basicStudentInfo").innerHTML =
    `<strong>${s.name}</strong><br>
     Reg No: ${s.regNo}<br>
     Department: ${s.dept}<br>
     Semester: ${s.sem}<br>
     Group: ${s.group}`;

  // Personal
  document.getElementById("studentPersonalInfo").innerHTML =
    `Father: ${s.father || "N/A"}<br>
     Mother: ${s.mother || "N/A"}<br>
     Parent/Guardian: ${s.parent || "N/A"}<br>
     Notes: ${s.personalNotes || "N/A"}`;

  // Address
  document.getElementById("studentAddressInfo").innerHTML =
    `Address: ${s.address || "N/A"}<br>
     District: ${s.district || "N/A"}<br>
     State: ${s.state || "N/A"}<br>
     PIN: ${s.pin || "N/A"}`;

  // Emergency & Medical
  document.getElementById("studentEmergencyInfo").innerHTML =
    `Emergency Contact: ${s.emergencyContact}<br>
     Blood Group: ${s.bloodGroup}<br>
     Medical Notes: ${s.medicalNotes || "None"}<br>
     Body Marks: ${s.bodyMarks || "Not specified"}`;

  document.getElementById("studentHeader").style.display = "block";
}




/* ========= ATTENDANCE ========= */

function addAttendance() {
  let data = JSON.parse(localStorage.getItem(ATT_KEY)) || [];

  data.push({
    regNo: tRegNo.value,
    name: tName.value,
    subject: tSubject.value,
    date: tDate.value,
    status: tStatus.value
  });

  localStorage.setItem(ATT_KEY, JSON.stringify(data));
}

function viewAllAttendance() {
  let data = JSON.parse(localStorage.getItem(ATT_KEY)) || [];
  teacherAttendanceView.innerHTML = data.map((a,i)=>`
    <div class="record">
      ${a.regNo} - ${a.name}<br>
      ${a.subject} | ${a.date} | ${a.status}
      <button onclick="deleteAttendance(${i})">Delete</button>
    </div>
  `).join("");
}

function deleteAttendance(i){
  let d = JSON.parse(localStorage.getItem(ATT_KEY));
  d.splice(i,1);
  localStorage.setItem(ATT_KEY,JSON.stringify(d));
  viewAllAttendance();
}

function viewAttendance() {
  let regNo = sessionStorage.getItem("LOGGED_IN");
  if (!regNo) { alert("Login first"); return; }

  let data = JSON.parse(localStorage.getItem(ATT_KEY)) || [];
  let my = data.filter(a=>a.regNo===regNo);

  let total = my.length;
  let present = my.filter(a=>a.status==="Present").length;
  let percent = total ? ((present/total)*100).toFixed(2) : 0;

  attendanceView.innerText =
    `Attendance: ${percent}%\n\n` +
    my.map(a=>`${a.date} | ${a.subject} | ${a.status}`).join("\n");
}

/* ========= ACTIVITY ========= */

function addActivity(){
  let d = JSON.parse(localStorage.getItem(ACT_KEY))||[];
  d.push({
    regNo:aRegNo.value,
    name:aName.value,
    category:aCategory.value,
    points:aPoints.value
  });
  localStorage.setItem(ACT_KEY,JSON.stringify(d));
}

function viewAllActivity(){
  let d=JSON.parse(localStorage.getItem(ACT_KEY))||[];
  teacherActivityView.innerHTML=d.map((a,i)=>`
    <div class="record">
      ${a.regNo} - ${a.name}<br>
      ${a.category} : ${a.points}
      <button onclick="deleteActivity(${i})">Delete</button>
    </div>
  `).join("");
}

function deleteActivity(i){
  let d=JSON.parse(localStorage.getItem(ACT_KEY));
  d.splice(i,1);
  localStorage.setItem(ACT_KEY,JSON.stringify(d));
  viewAllActivity();
}

function viewActivity(){
  let regNo=sessionStorage.getItem("LOGGED_IN");
  if(!regNo){alert("Login first");return;}
  let d=JSON.parse(localStorage.getItem(ACT_KEY))||[];
  activityView.innerText=d.filter(a=>a.regNo===regNo)
    .map(a=>`${a.category} : ${a.points}`).join("\n");
}
/* ========= STUDENT UI LOCK ========= */

// Called on page load
function lockStudentUI() {
  // Always logout on refresh
  sessionStorage.removeItem("LOGGED_IN");

  // Lock ONLY academic sections
  const attendance = document.getElementById("attendanceSection");
  const activity = document.getElementById("activitySection");
  const utilities = document.getElementById("studentUtilities");

  if (attendance) attendance.style.display = "none";
  if (activity) activity.style.display = "none";
  if (utilities) utilities.style.display = "none";

  // Explicitly ensure stress game is visible
  const game = document.getElementById("stressGame");
  if (game) game.style.display = "block";
}


// Unlock after login
function unlockStudentUI() {
  document.getElementById("attendanceSection").style.display = "block";
  document.getElementById("activitySection").style.display = "block";
  document.getElementById("studentUtilities").style.display = "block";
}

function addAssignment() {
  let data = JSON.parse(localStorage.getItem("ASSIGNMENTS")) || [];
  data.push({
    title: asgTitle.value,
    subject: asgSubject.value,
    deadline: asgDeadline.value
  });
  localStorage.setItem("ASSIGNMENTS", JSON.stringify(data));
  alert("Assignment added");
}

function viewAssignments() {
  let data = JSON.parse(localStorage.getItem("ASSIGNMENTS")) || [];
  assignmentView.innerText = data.map(a =>
    `${a.title} | ${a.subject} | Due: ${a.deadline}`
  ).join("\n");
}
function addTask() {
  let data = JSON.parse(localStorage.getItem("TASKS")) || [];
  data.push({
    title: taskTitle.value,
    date: taskDate.value,
    time: taskTime.value
  });
  localStorage.setItem("TASKS", JSON.stringify(data));
  alert("Task scheduled");
}

function viewTasks() {
  let data = JSON.parse(localStorage.getItem("TASKS")) || [];
  taskView.innerText = data.map(t =>
    `${t.title} on ${t.date} at ${t.time}`
  ).join("\n");
}
function saveDiary() {
  let data = JSON.parse(localStorage.getItem("DIARY")) || [];
  data.push({
    mood: diaryMood.value,
    text: diaryText.value,
    date: new Date().toLocaleDateString()
  });
  localStorage.setItem("DIARY", JSON.stringify(data));
  alert("Diary saved");
}

function viewDiary() {
  let data = JSON.parse(localStorage.getItem("DIARY")) || [];
  diaryView.innerText = data.map(d =>
    `[${d.date}] (${d.mood})\n${d.text}\n`
  ).join("\n");
}
function addSkill() {
  let data = JSON.parse(localStorage.getItem("SKILLS")) || [];
  data.push(skillInput.value);
  localStorage.setItem("SKILLS", JSON.stringify(data));
  alert("Skill added");
}

function viewSkills() {
  let data = JSON.parse(localStorage.getItem("SKILLS")) || [];
  skillView.innerHTML = data.map(s =>
    `<p>${s} 
     <a href="https://www.google.com/search?q=learn+${s}" target="_blank">
       Learn
     </a></p>`
  ).join("");
}
function addSkill() {
  let data = JSON.parse(localStorage.getItem("SKILLS")) || [];
  const skill = skillInput.value.trim();

  if (!skill) {
    alert("Enter a skill");
    return;
  }

  data.push(skill);
  localStorage.setItem("SKILLS", JSON.stringify(data));
  skillInput.value = "";
  viewSkills();
}

function viewSkills() {
  let data = JSON.parse(localStorage.getItem("SKILLS")) || [];

  if (data.length === 0) {
    skillView.innerHTML = "<p>No skills added</p>";
    return;
  }

  skillView.innerHTML = data.map((s, i) =>
    `<div class="record">
      ${s}
      <button onclick="deleteSkill(${i})">Delete</button>
     </div>`
  ).join("");
}

function deleteSkill(index) {
  let data = JSON.parse(localStorage.getItem("SKILLS")) || [];
  data.splice(index, 1);
  localStorage.setItem("SKILLS", JSON.stringify(data));
  viewSkills();
}
function searchInstant() {
  const q = researchQuery.value.trim();

  if (!q) {
    alert("Enter a question or topic");
    return;
  }

  const url = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
  window.open(url, "_blank");
}

/* ========= STRESS BUSTER GAME : CALM FOCUS CHALLENGE ========= */

let focusScore = 0;
let focusTime = 0;
let focusTarget = "";
let focusInterval = null;
let focusGoal = 0;
let gameActive = false;

const focusChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function startCalmFocusGame() {
  const mode = document.getElementById("focusMode").value;

  // Mode configuration (FINAL & CORRECT)
  if (mode === "easy") {
    focusGoal = 10;
    focusTime = 10;
  } else if (mode === "medium") {
    focusGoal = 15;
    focusTime = 20;
  } else {
    focusGoal = 20;
    focusTime = 25;
  }

  focusScore = 0;
  gameActive = true;

  updateFocusStatus();
  generateFocusButtons();
  nextFocusTarget();

  if (focusInterval) clearInterval(focusInterval);

  focusInterval = setInterval(() => {
    if (!gameActive) return;

    focusTime--;
    updateFocusStatus();

    if (focusTime <= 0) {
      endFocusGame(false);
    }
  }, 1000);
}

function updateFocusStatus() {
  document.getElementById("focusStatus").innerText =
    `Score: ${focusScore} / ${focusGoal} | Time: ${focusTime}`;
}

function nextFocusTarget() {
  focusTarget =
    focusChars[Math.floor(Math.random() * focusChars.length)];
  document.getElementById("focusTarget").innerText = focusTarget;
}

function generateFocusButtons() {
  const container = document.getElementById("focusButtons");
  container.innerHTML = "";

  for (let c of focusChars) {
    const btn = document.createElement("button");
    btn.innerText = c;
    btn.onclick = () => handleFocusInput(c);
    container.appendChild(btn);
  }
}

function handleFocusInput(input) {
  if (!gameActive) return;

  if (input === focusTarget) {
    focusScore++;

    // UPDATE UI FIRST
    updateFocusStatus();

    // THEN CHECK END CONDITION
    if (focusScore === focusGoal) {
      endFocusGame(true);
      return;
    }

    nextFocusTarget();
  }
}

function endFocusGame(success) {
  if (!gameActive) return;

  gameActive = false;
  clearInterval(focusInterval);

  document.getElementById("focusTarget").innerText = "✓";

  alert(
    success
      ? `Great job! You calmly completed ${focusGoal} targets 😊`
      : "Time over. Take a breath and try again."
  );
}

/* ===== KEYBOARD SUPPORT ===== */
document.addEventListener("keydown", (e) => {
  handleFocusInput(e.key.toUpperCase());
});




