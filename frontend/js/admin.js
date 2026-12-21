/* =====================================
   SIDDHI LIFECARE ADMIN PANEL JS
===================================== */



// LOGOUT


const logout =
document.querySelector(".logout");


logout.addEventListener(
"click",
function(){


let confirmLogout =
confirm(
"Are you sure you want to logout?"
);



if(confirmLogout){


localStorage.removeItem(
"currentUser"
);


window.location.href=
"../login.html";


}


});







// SIDEBAR NAVIGATION


const menuItems =
document.querySelectorAll(".sidebar li");



menuItems.forEach(
(item)=>{


item.addEventListener(
"click",
function(){


let page =
item.innerText.trim();




switch(page){



case "Patients":

window.location.href=
"patients.html";

break;




case "Doctors":

window.location.href=
"doctors.html";

break;




case "Appointments":

window.location.href=
"appointments.html";

break;




case "Billing":

window.location.href=
"billing.html";

break;




case "Prescriptions":

window.location.href=
"prescriptions.html";

break;




case "Medical Records":

window.location.href=
"medical-records.html";

break;




case "Reports":

window.location.href=
"reports.html";

break;



default:

break;


}



});



});








// CHECK ADMIN LOGIN


let user =
JSON.parse(
localStorage.getItem("currentUser")
);




if(user){


if(user.role!=="admin"){


alert(
"Access Denied"
);


window.location.href=
"../login.html";


}



}
// =============================
// PATIENT MANAGEMENT
// =============================



function openModal(){

document
.getElementById("patientModal")
.style.display="flex";

}





function closeModal(){

document
.getElementById("patientModal")
.style.display="none";

}





function addPatient(){


let name =
document.getElementById("pname").value;


let email =
document.getElementById("pemail").value;


let phone =
document.getElementById("pphone").value;


let gender =
document.getElementById("pgender").value;



if(
name=="" ||
email=="" ||
phone==""
){

alert("Please fill all details");

return;

}



let table =
document.getElementById("patientTable");



let row =
table.insertRow();



row.innerHTML=`

<td>P${Math.floor(Math.random()*9000)}</td>

<td>${name}</td>

<td>${email}</td>

<td>${phone}</td>

<td>${gender}</td>

<td>

<button class="view">
View
</button>


<button class="delete"
onclick="deletePatient(this)">
Delete
</button>


</td>

`;



closeModal();


alert(
"Patient Added Successfully"
);


}





function deletePatient(btn){


let row =
btn.parentElement.parentElement;


row.remove();


alert(
"Patient Deleted"
);


}
// ================================
// DOCTOR MANAGEMENT
// ================================



function openDoctorModal(){


document
.getElementById("doctorModal")
.style.display="flex";


}




function closeDoctorModal(){


document
.getElementById("doctorModal")
.style.display="none";


}





function addDoctor(){


let name =
document.getElementById("dname").value;


let specialization =
document.getElementById("specialization").value;


let department =
document.getElementById("department").value;


let availability =
document.getElementById("availability").value;


let fee =
document.getElementById("fee").value;




if(
name=="" ||
specialization=="" ||
department=="" ||
fee==""
){

alert("Please fill all details");

return;

}




let table =
document.getElementById("doctorTable");



let row =
table.insertRow();



row.innerHTML=

`

<td>D${Math.floor(Math.random()*9000)}</td>

<td>${name}</td>

<td>${specialization}</td>

<td>${department}</td>

<td>

<span class="doctor-status">

${availability}

</span>

</td>

<td>₹${fee}</td>


<td>

<button class="view">
View
</button>


<button class="delete"
onclick="deleteDoctor(this)">
Delete
</button>

</td>

`;



closeDoctorModal();


alert(
"Doctor Added Successfully"
);



}





function deleteDoctor(btn){


let row =
btn.parentElement.parentElement;


row.remove();


alert(
"Doctor Deleted"
);


}
// =================================
// APPOINTMENT MANAGEMENT
// =================================



function openAppointmentModal(){


document
.getElementById("appointmentModal")
.style.display="flex";


}




function closeAppointmentModal(){


document
.getElementById("appointmentModal")
.style.display="none";


}






function addAppointment(){



let patient =
document.getElementById("patientName").value;



let doctor =
document.getElementById("doctorName").value;



let date =
document.getElementById("appointmentDate").value;



let time =
document.getElementById("appointmentTime").value;





if(
patient=="" ||
doctor=="" ||
date=="" ||
time==""
){


alert("Fill all details");

return;


}





let table =
document.getElementById("appointmentTable");



let row =
table.insertRow();



row.innerHTML=

`

<td>A${Math.floor(Math.random()*9000)}</td>

<td>${patient}</td>

<td>${doctor}</td>

<td>${date}</td>

<td>${time}</td>


<td>

<span class="status-pending">

Pending

</span>

</td>


<td>


<button class="edit"
onclick="updateStatus(this,'Confirmed')">

Confirm

</button>



<button class="delete"
onclick="updateStatus(this,'Cancelled')">

Cancel

</button>


</td>

`;



closeAppointmentModal();



alert(
"Appointment Created Successfully"
);



}








function updateStatus(btn,status){


let row =
btn.parentElement.parentElement;



let statusBox =
row.children[5];



if(status==="Confirmed"){


statusBox.innerHTML=

`
<span class="status-confirmed">
Confirmed
</span>
`;


}



else{


statusBox.innerHTML=

`
<span class="status-cancelled">
Cancelled
</span>
`;



}



}







// SEARCH APPOINTMENT


let searchAppointment =
document.getElementById(
"searchAppointment"
);



if(searchAppointment){


searchAppointment.addEventListener(
"keyup",
function(){


let value =
this.value.toLowerCase();



let rows =
document.querySelectorAll(
"#appointmentTable tr"
);



rows.forEach((row,index)=>{


if(index===0)
return;



row.style.display =

row.innerText
.toLowerCase()
.includes(value)
?
""
:
"none";


});



});


}
// =================================
// BILLING MANAGEMENT
// =================================



function openBillModal(){


document
.getElementById("billModal")
.style.display="flex";


}




function closeBillModal(){


document
.getElementById("billModal")
.style.display="none";


}








function generateBill(){



let patient =
document.getElementById("billPatient").value;



let consultation =
Number(
document.getElementById("consultation").value
);



let tests =
Number(
document.getElementById("tests").value
);



let treatment =
Number(
document.getElementById("treatment").value
);



let medicine =
Number(
document.getElementById("medicine").value
);





if(patient==""){


alert("Enter patient name");

return;

}





let total =
consultation+
tests+
treatment+
medicine;






let table =
document.getElementById("billTable");



let row =
table.insertRow();



row.innerHTML=

`

<td>B${Math.floor(Math.random()*9000)}</td>


<td>${patient}</td>


<td>₹${consultation}</td>


<td>₹${tests}</td>


<td>₹${treatment}</td>


<td>₹${total}</td>


<td>

<span class="status-unpaid">

Unpaid

</span>

</td>



<td>


<button class="invoice-btn">

Invoice

</button>


</td>

`;





closeBillModal();



alert(
"Bill Generated Successfully"
);



}







// =================================
// PRESCRIPTION MANAGEMENT
// =================================


function openPrescriptionModal(){


document
.getElementById("prescriptionModal")
.style.display="flex";


}



function closePrescriptionModal(){


document
.getElementById("prescriptionModal")
.style.display="none";


}







function addPrescription(){


let patient =
document.getElementById("presPatient").value;


let doctor =
document.getElementById("presDoctor").value;


let medicine =
document.getElementById("medicine").value;


let dosage =
document.getElementById("dosage").value;





if(
patient=="" ||
doctor=="" ||
medicine==""
){


alert("Fill all details");

return;

}





let table =
document.getElementById("prescriptionTable");



let row =
table.insertRow();



row.innerHTML=

`

<td>
PR${Math.floor(Math.random()*9000)}
</td>

<td>
${patient}
</td>

<td>
${doctor}
</td>

<td>
${medicine}
</td>

<td>
${dosage}
</td>

<td>
${new Date().toLocaleDateString()}
</td>

<td>

<button class="view">
View
</button>

</td>

`;



closePrescriptionModal();


alert(
"Prescription Added Successfully"
);


}
