/* =====================================
   SIDDHI LIFECARE
   ADMIN PATIENT MANAGEMENT
===================================== */

let patients=[];

let editId=null;


// PAGE LOAD

window.onload=function(){

loadPatients();

};


// ===============================
// LOAD PATIENTS
// ===============================

async function loadPatients(){

try{

let response=await fetch(

"http://localhost:5000/api/patients"

);

patients=await response.json();

displayPatients();

}

catch(error){

console.log(error);

alert("Unable to load patients");

}

}


// ===============================
// OPEN MODAL
// ===============================

function openPatientModal(){

document.getElementById("patientModal").style.display="flex";

}


// ===============================
// CLOSE MODAL
// ===============================

function closePatientModal(){

document.getElementById("patientModal").style.display="none";

clearPatientForm();

}
// ===============================
// SAVE PATIENT
// ===============================

async function savePatient(){

let name=document.getElementById("patientName").value.trim();

let email=document.getElementById("patientEmail").value.trim();

let password=document.getElementById("patientPassword").value.trim();

let phone=document.getElementById("patientPhone").value.trim();

let age=document.getElementById("patientAge").value;

let gender=document.getElementById("patientGender").value;

let blood=document.getElementById("bloodGroup").value;

let history=document.getElementById("medicalHistory").value;


if(

name==""||

email==""||

password==""||

phone==""||

age==""

){

alert("Please fill all details");

return;

}

try{

if(editId==null){

let response=await fetch(

"http://localhost:5000/api/patients",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

name,

email,

password,

phone,

age,

gender,

address:history

})

}

);

let result=await response.json();

alert(result.message);

}

else{

let response=await fetch(

"http://localhost:5000/api/patients/"+editId,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

name,

phone,

gender,

address:history

})

}

);

let result=await response.json();

alert(result.message);

}

closePatientModal();

loadPatients();

}

catch(error){

console.log(error);

alert("Save Failed");

}

}
// ===============================
// DISPLAY PATIENTS
// ===============================

function displayPatients(){

let body=document.getElementById("patientBody");

if(!body) return;

body.innerHTML="";

patients.forEach((patient)=>{

body.innerHTML+=`

<tr>

<td>${patient.patient_id}</td>

<td>${patient.name}</td>

<td>${patient.email}</td>

<td>${patient.phone}</td>

<td>${patient.age}</td>

<td>${patient.gender}</td>

<td>${patient.blood_group || "-"}</td>

<td>

<button class="view"
onclick="viewPatient(${patient.patient_id})">

View

</button>

<button class="edit"
onclick="editPatient(${patient.patient_id})">

Edit

</button>

<button class="delete"
onclick="deletePatient(${patient.patient_id})">

Delete

</button>

</td>

</tr>

`;

});

}


// ===============================
// VIEW PATIENT
// ===============================

function viewPatient(id){

let patient=patients.find(

p=>p.patient_id==id

);

if(!patient){

alert("Patient Not Found");

return;

}

alert(

"Patient Details\n\n"+

"ID : "+patient.patient_id+

"\nName : "+patient.name+

"\nEmail : "+patient.email+

"\nPhone : "+patient.phone+

"\nAge : "+patient.age+

"\nGender : "+patient.gender

);

}


// ===============================
// EDIT PATIENT
// ===============================

function editPatient(id){

let patient=patients.find(

p=>p.patient_id==id

);

if(!patient){

alert("Patient Not Found");

return;

}

editId=id;

document.getElementById("patientName").value=patient.name;

document.getElementById("patientEmail").value=patient.email;

document.getElementById("patientPassword").value="";

document.getElementById("patientPhone").value=patient.phone;

document.getElementById("patientAge").value=patient.age;

document.getElementById("patientGender").value=patient.gender;

document.getElementById("bloodGroup").value=

patient.blood_group || "";

document.getElementById("medicalHistory").value=

patient.address || "";

openPatientModal();

}
// ===============================
// DELETE PATIENT
// ===============================

async function deletePatient(id){

let confirmDelete=confirm("Delete this patient?");

if(!confirmDelete)
return;

try{

let response=await fetch(

"http://localhost:5000/api/patients/"+id,

{

method:"DELETE"

}

);

let result=await response.json();

alert(result.message);

loadPatients();

}

catch(error){

console.log(error);

alert("Delete Failed");

}

}


// ===============================
// SEARCH
// ===============================

let search=document.getElementById("searchPatient");

if(search){

search.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let rows=document.querySelectorAll("#patientBody tr");

rows.forEach(row=>{

row.style.display=

row.innerText.toLowerCase().includes(value)

?

""

:

"none";

});

});

}


// ===============================
// CLEAR FORM
// ===============================

function clearPatientForm(){

document.getElementById("patientName").value="";

document.getElementById("patientEmail").value="";

document.getElementById("patientPassword").value="";

document.getElementById("patientPhone").value="";

document.getElementById("patientAge").value="";

document.getElementById("patientGender").value="";

document.getElementById("bloodGroup").value="";

document.getElementById("medicalHistory").value="";

editId=null;

}


// ===============================
// EXPORT FUNCTIONS
// ===============================

window.openPatientModal=openPatientModal;

window.closePatientModal=closePatientModal;

window.savePatient=savePatient;

window.viewPatient=viewPatient;

window.editPatient=editPatient;

window.deletePatient=deletePatient;