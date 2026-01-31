/* =========================
   SISTEM EMR - SCRIPT JS
   ========================= */

// Inisialisasi data dummy jika belum ada
if (!localStorage.getItem("patients")) {
    localStorage.setItem("patients", JSON.stringify([]));
}

if (!localStorage.getItem("medicalRecords")) {
    localStorage.setItem("medicalRecords", JSON.stringify([]));
}

/* =========================
   DASHBOARD
   ========================= */

function loadDashboard() {
    const patients = JSON.parse(localStorage.getItem("patients"));
    const records = JSON.parse(localStorage.getItem("medicalRecords"));

    document.getElementById("totalPatients").innerText = patients.length;
    document.getElementById("totalRecords").innerText = records.length;
}

/* =========================
   DATA PASIEN
   ========================= */

function addPatient() {
    const name = document.getElementById("patientName").value;
    const gender = document.getElementById("gender").value;
    const birthDate = document.getElementById("birthDate").value;
    const address = document.getElementById("address").value;

    if (name === "" || gender === "" || birthDate === "") {
        alert("Data pasien harus lengkap!");
        return;
    }

    const patients = JSON.parse(localStorage.getItem("patients"));

    const newPatient = {
        id: Date.now(),
        name: name,
        gender: gender,
        birthDate: birthDate,
        address: address
    };

    patients.push(newPatient);
    localStorage.setItem("patients", JSON.stringify(patients));

    alert("Data pasien berhasil disimpan!");
    clearPatientForm();
}

function clearPatientForm() {
    document.getElementById("patientName").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("birthDate").value = "";
    document.getElementById("address").value = "";
}

/* =========================
   REKAM MEDIS
   ========================= */

function addMedicalRecord() {
    const patientId = document.getElementById("patientId").value;
    const complaint = document.getElementById("complaint").value;
    const diagnosis = document.getElementById("diagnosis").value;
    const action = document.getElementById("action").value;

    if (patientId === "" || complaint === "" || diagnosis === "") {
        alert("Data rekam medis harus lengkap!");
        return;
    }

    const records = JSON.parse(localStorage.getItem("medicalRecords"));

    const newRecord = {
        id: Date.now(),
        patientId: patientId,
        complaint: complaint,
        diagnosis: diagnosis,
        action: action,
        date: new Date().toLocaleDateString()
    };

    records.push(newRecord);
    localStorage.setItem("medicalRecords", JSON.stringify(records));

    alert("Rekam medis berhasil disimpan!");
    clearMedicalForm();
}

function clearMedicalForm() {
    document.getElementById("patientId").value = "";
    document.getElementById("complaint").value = "";
    document.getElementById("diagnosis").value = "";
    document.getElementById("action").value = "";
}

/* =========================
   LAPORAN
   ========================= */

function loadReports() {
    const records = JSON.parse(localStorage.getItem("medicalRecords"));
    const reportTable = document.getElementById("reportTable");

    reportTable.innerHTML = "";

    records.forEach((record, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${record.patientId}</td>
                <td>${record.diagnosis}</td>
                <td>${record.date}</td>
            </tr>
        `;
        reportTable.innerHTML += row;
    });
}
