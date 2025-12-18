function lockTeacherUI() {
  document.getElementById("teacherHeader").style.display = "none";
  document.getElementById("studentManagement").style.display = "none";
  document.getElementById("teacherAttendanceSection").style.display = "none";
  document.getElementById("teacherActivitySection").style.display = "none";
}

function unlockTeacherUI() {
  document.getElementById("teacherHeader").style.display = "block";
  document.getElementById("studentManagement").style.display = "block";
  document.getElementById("teacherAttendanceSection").style.display = "block";
  document.getElementById("teacherActivitySection").style.display = "block";
}
function teacherRegister() {
  const teacher = {
    id: teacherId.value.trim(),
    name: teacherName.value.trim(),
    dept: teacherDept.value.trim(),
    role: teacherRole.value.trim(),
    emergency: teacherEmergency.value.trim(),
    blood: teacherBlood.value.trim(),
    medical: teacherMedical.value.trim(),
    password: teacherPassword.value
  };

  if (!teacher.id || !teacher.name || !teacher.emergency || !teacher.blood || !teacher.password) {
    alert("Fill all required fields");
    return;
  }

  let teachers = JSON.parse(localStorage.getItem("CAMPAXIS_TEACHERS")) || {};
  teachers[teacher.id] = teacher;
  localStorage.setItem("CAMPAXIS_TEACHERS", JSON.stringify(teachers));

  alert("Teacher registered successfully");
}
function teacherLogin() {
  const id = teacherLoginId.value.trim();
  const pass = teacherLoginPassword.value;

  let teachers = JSON.parse(localStorage.getItem("CAMPAXIS_TEACHERS")) || {};

  if (!teachers[id] || teachers[id].password !== pass) {
    teacherLoginMsg.innerText = "Invalid login";
    return;
  }

  sessionStorage.setItem("TEACHER_LOGGED_IN", id);
  teacherLoginMsg.innerText = `Welcome ${teachers[id].name}`;

  unlockTeacherUI();
  showTeacherHeader();
}
function showTeacherHeader() {
  const id = sessionStorage.getItem("TEACHER_LOGGED_IN");
  let teachers = JSON.parse(localStorage.getItem("CAMPAXIS_TEACHERS"));
  const t = teachers[id];

  basicTeacherInfo.innerHTML =
    `<strong>${t.name}</strong><br>
     ID: ${t.id}<br>
     Dept: ${t.dept}<br>
     Role: ${t.role}`;

  teacherEmergencyInfo.innerHTML =
    `Emergency Contact: ${t.emergency}<br>
     Blood Group: ${t.blood}<br>
     Medical Notes: ${t.medical || "None"}`;
}
function loadAllStudents() {
  let users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};
  let html = "";

  const keys = Object.keys(users);

  if (keys.length === 0) {
    studentList.innerHTML = "No students registered.";
    return;
  }

  keys.forEach((key, index) => {
    const s = users[key];

    html += `
      <div style="border-bottom:1px solid #ccc; padding:8px;">
        <strong>${s.name || "No Name"}</strong><br>
        Reg No: ${s.regNo || "N/A"}<br>
        Dept: ${s.dept || "N/A"} | Sem: ${s.sem || "N/A"}
        <br>
        <button onclick="deleteStudent(${index})"
                style="margin-top:5px; background:#c62828; color:white;">
          Delete Student
        </button>
      </div>
    `;
  });

  studentList.innerHTML = html;
}


function addAttendance() {
  let data = JSON.parse(localStorage.getItem("ATTENDANCE")) || [];

  data.push({
    regNo: attRegNo.value,
    date: attDate.value,
    status: attStatus.value
  });

  localStorage.setItem("ATTENDANCE", JSON.stringify(data));
  alert("Attendance added");
}

function viewAttendanceTeacher() {
  let data = JSON.parse(localStorage.getItem("ATTENDANCE")) || [];
  attendanceViewTeacher.innerText =
    JSON.stringify(data, null, 2);
}
function addActivity() {
  let data = JSON.parse(localStorage.getItem("ACTIVITY")) || [];

  data.push({
    regNo: actRegNo.value,
    name: actName.value,
    points: actPoints.value
  });

  localStorage.setItem("ACTIVITY", JSON.stringify(data));
  alert("Activity added");
}

function viewActivityTeacher() {
  let data = JSON.parse(localStorage.getItem("ACTIVITY")) || [];
  activityViewTeacher.innerText =
    JSON.stringify(data, null, 2);
}
function deleteStudent(regNo) {
  if (!confirm(`Are you sure you want to delete student ${regNo}?`)) return;

  let users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};
  delete users[regNo];
  localStorage.setItem("CAMPAXIS_USERS", JSON.stringify(users));

  // Optional cleanup (recommended)
  let attendance = JSON.parse(localStorage.getItem("ATTENDANCE")) || [];
  attendance = attendance.filter(a => a.regNo !== regNo);
  localStorage.setItem("ATTENDANCE", JSON.stringify(attendance));

  let activity = JSON.parse(localStorage.getItem("ACTIVITY")) || [];
  activity = activity.filter(a => a.regNo !== regNo);
  localStorage.setItem("ACTIVITY", JSON.stringify(activity));

  alert("Student deleted successfully");
  loadAllStudents();
}
function generateAttendanceForm() {
  let attendance = JSON.parse(localStorage.getItem("ATTENDANCE")) || [];
  let users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};

  if (attendance.length === 0) {
    alert("No attendance data available");
    return;
  }

  let report = "ATTENDANCE REPORT\n\n";

  attendance.forEach(a => {
    let student = users[a.regNo];
    if (student) {
      report +=
        `Name: ${student.name}\n` +
        `Reg No: ${a.regNo}\n` +
        `Date: ${a.date}\n` +
        `Status: ${a.status}\n` +
        "-----------------------\n";
    }
  });

  alert(report);
}
function deleteStudent(index) {
  let users = JSON.parse(localStorage.getItem("CAMPAXIS_USERS")) || {};
  let keys = Object.keys(users);

  if (index < 0 || index >= keys.length) {
    alert("Invalid student selection");
    return;
  }

  const keyToDelete = keys[index];
  const student = users[keyToDelete];

  const confirmDelete = confirm(
    `Are you sure you want to delete:\n\n${student.name || "Unnamed Student"}`
  );

  if (!confirmDelete) return;

  delete users[keyToDelete];
  localStorage.setItem("CAMPAXIS_USERS", JSON.stringify(users));

  alert("Student deleted successfully");

  loadAllStudents(); // refresh list
}


