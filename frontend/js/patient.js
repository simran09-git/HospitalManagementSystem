

/* tumhara purana code */
/* =====================================
   SIDDHI LIFECARE
   FINAL ADVANCED PATIENT JS
===================================== */


let databaseReports = [];
let patientReportsData = [];
// =====================================
// GET ADMIN DOCTORS
// =====================================
async function getDoctors(){

try{

let response = await fetch(
"http://localhost:5000/api/doctors"
);

let doctors = await response.json();

return doctors;

}
catch(error){

console.log(error);

return [];

}

}
// =====================================
// LOAD DEPARTMENTS FROM ADMIN DOCTORS
// =====================================


async function loadPatientDepartments(){


let departmentBox =

document.getElementById("department");



if(!departmentBox)
return;





let doctors = await getDoctors();



let departments = [];






doctors.forEach(function(doc){


if(

doc.department &&

!departments.includes(doc.department)

){


departments.push(doc.department);


}


});








departmentBox.innerHTML = `

<option value="">

Select Department

</option>

`;







departments.forEach(function(dep){


departmentBox.innerHTML += `

<option value="${dep}">

${dep}

</option>

`;



});



}









// =====================================
// LOAD DOCTORS BY DEPARTMENT
// =====================================


async function loadDoctorsByDepartment(){



let department =

document.getElementById("department").value;




let doctorBox =

document.getElementById("doctorList");



if(!doctorBox)
return;







let doctors =await getDoctors();






let filteredDoctors = doctors.filter(function(doc){


return doc.department &&

doc.department.toLowerCase()

===

department.toLowerCase();



});






doctorBox.innerHTML = "";







if(filteredDoctors.length===0){


doctorBox.innerHTML = `

<div class="empty-state">

<i class="fa-solid fa-user-doctor"></i>

<p>
No Doctor Available
</p>

</div>

`;

return;


}







filteredDoctors.forEach(function(doc){


doctorBox.innerHTML += `

<label class="doctor-option">

<input
 type="radio"
 name="doctor"
 value="${doc.id}"
 data-doctor-id="${doc.id}"
>

<img src="../assets/${doc.photo || "doctor1.png"}" alt="${doc.name}">

<div>
<h3>${doc.name}</h3>
<p>${doc.specialization}</p>
<p>Consultation Fee : ₹${doc.fee}</p>
<p class="doctor-timing">${doc.timing ? `Available: ${doc.timing}` : "Timing not set by admin"}</p>
</div>

</label>
`;
});

// Use the real doctor ID in the radio value so the selected doctor is always exact.
document.querySelectorAll('input[name="doctor"]').forEach(function(input){
    input.addEventListener("change", function(){
        selectedSlot = "";
        const dateBox = document.getElementById("date");
        if(dateBox && dateBox.value){
            loadDoctorTimeSlots(Number(this.value), dateBox.value);
        }else{
            clearDoctorTimeSlots("Select appointment date to see available slots");
        }
    });
});





}
// =====================================
// GET PATIENT
// =====================================


function getPatient(){


return JSON.parse(

localStorage.getItem("patient")

)

||

JSON.parse(

localStorage.getItem("currentUser")

);


}









// =====================================
// PASSWORD TOGGLE
// =====================================


function togglePassword(){


let password =

document.getElementById("password");



let icon =

document.getElementById("showPassword");



if(!password)
return;





if(password.type==="password"){


password.type="text";


if(icon)

icon.innerHTML="🙈";


}

else{


password.type="password";


if(icon)

icon.innerHTML="👁";


}



}
// =====================================
// PATIENT REGISTRATION
// =====================================

let registerForm = document.getElementById("registerForm");


if(registerForm){


registerForm.addEventListener(
"submit",
async function(e){


e.preventDefault();
let patient = {


name:
document.getElementById("name").value.trim(),


email:
document.getElementById("email").value.trim(),


phone:
document.getElementById("phone").value.trim(),


age:
document.getElementById("age").value.trim(),


password:
document.getElementById("password").value.trim(),


gender:
document.getElementById("gender").value,


address:
document.getElementById("address").value.trim()


};
try{


let response = await fetch(

"http://localhost:5000/api/patients/register",

{


method:"POST",


headers:{

"Content-Type":"application/json"

},


body:JSON.stringify(patient)


}

);




let result = await response.json();




document.getElementById("registerMessage").innerHTML =
result.message;


if(response.ok){

let savedPatient = {
    patient_id: result.patient_id,
    name: patient.name,
    email: patient.email,
    phone: patient.phone,
    age: patient.age,
    password: patient.password
};

localStorage.setItem(
"patient",
JSON.stringify(savedPatient)
);

alert("Registration Successful");


window.location.href="../login.html";


}



}
catch(error){

console.log("REGISTER ERROR:", error);

alert("Registration Failed");

}

});


}
// =====================================
// LOAD PATIENT NAME
// =====================================


function loadPatientData(){



let patient=getPatient();





let welcome =

document.querySelector(

".patient-welcome h1"

);






if(patient && welcome){



welcome.innerHTML=

"Good Morning, "+patient.name+" 👋";



}



}
// =====================================
// APPOINTMENT BOOKING SYSTEM
// =====================================


let selectedSlot="";

// Generate patient slots from the timing configured by Admin for the selected doctor.
function parseTimeToMinutes(value){
    if(!value) return null;
    const raw = String(value).trim().toUpperCase();
    const match = raw.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
    if(!match) return null;
    let h = Number(match[1]);
    const m = Number(match[2]);
    const ampm = match[3];
    if(m > 59) return null;
    if(ampm){
        if(h === 12) h = 0;
        if(ampm === "PM") h += 12;
    }
    if(h > 23) return null;
    return h * 60 + m;
}

function formatSlot(minutes){
    let h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const suffix = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if(h === 0) h = 12;
    return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")} ${suffix}`;
}

function getTimingRange(timing){
    if(!timing) return null;
    const parts = String(timing).split(/\s*-\s*/);
    if(parts.length < 2) return null;
    const start = parseTimeToMinutes(parts[0]);
    const end = parseTimeToMinutes(parts[1]);
    if(start === null || end === null || end <= start) return null;
    return { start, end };
}

function clearDoctorTimeSlots(message="Select a doctor to see available time slots"){
    const box = document.getElementById("timeSlots") || document.querySelector(".slots");
    if(!box) return;
    box.innerHTML = `<div class="empty-state"><p>${message}</p></div>`;
    selectedSlot = "";
}

function renderDoctorTimeSlots(timing, bookedSlots=[]){
    const box = document.getElementById("timeSlots") || document.querySelector(".slots");
    if(!box) return;
    const range = getTimingRange(timing);
    const booked = new Set(bookedSlots.map(v => String(v).trim().toUpperCase()));
    selectedSlot = "";

    if(!range){
        clearDoctorTimeSlots("Admin has not set a valid timing for this doctor.");
        return;
    }

    let html = "";
    for(let t = range.start; t < range.end; t += 30){
        const label = formatSlot(t);
        const isBooked = booked.has(label.toUpperCase());
        html += `<button type="button" class="slot${isBooked ? " booked" : ""}" ${isBooked ? "disabled title=\"Already booked\"" : ""}>${label}${isBooked ? " (Booked)" : ""}</button>`;
    }

    if(!html){
        clearDoctorTimeSlots("No time slots available.");
        return;
    }

    box.innerHTML = html;
    box.querySelectorAll("button.slot:not(:disabled)").forEach(function(button){
        button.addEventListener("click", function(){
            box.querySelectorAll("button.slot").forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");
            selectedSlot = this.innerText.trim();
        });
    });
}

async function loadDoctorTimeSlots(doctorId, date){
    if(!doctorId || !date){
        clearDoctorTimeSlots();
        return;
    }
    try{
        const response = await fetch(`http://localhost:5000/api/appointments/availability/${doctorId}/${date}`);
        const data = await response.json();
        if(!response.ok){
            clearDoctorTimeSlots(data.message || "Unable to load time slots");
            return;
        }

        const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        const selectedDay = dayNames[new Date(`${date}T00:00:00`).getDay()];
        const configuredDays = String(data.available_days || "")
            .split(",")
            .map(v => v.trim().toLowerCase())
            .filter(Boolean);
        if(configuredDays.length && !configuredDays.includes(selectedDay.toLowerCase())){
            clearDoctorTimeSlots(`Doctor is not available on ${selectedDay}. Please choose another date.`);
            return;
        }
        renderDoctorTimeSlots(data.timing, data.booked_slots || []);
    }catch(error){
        console.error("Time slot load error:", error);
        clearDoctorTimeSlots("Unable to load time slots. Please try again.");
    }
}

const appointmentDateBox = document.getElementById("date");
if(appointmentDateBox){
    appointmentDateBox.addEventListener("change", function(){
        const doctorInput = document.querySelector('input[name="doctor"]:checked');
        if(doctorInput){
            loadDoctorTimeSlots(Number(doctorInput.value), this.value);
        }else{
            clearDoctorTimeSlots("Select a doctor to see available time slots");
        }
    });
}

let appointmentForm =

document.getElementById(

"appointmentForm"

);







if(appointmentForm){



appointmentForm.addEventListener(

"submit",

async function(e){



e.preventDefault();






let doctorInput =

document.querySelector(

'input[name="doctor"]:checked'

);







let date =

document.getElementById("date").value;







let reason =

document.getElementById("reason").value;








if(!doctorInput){



alert(

"Please select doctor"

);


return;


}







if(!date || !selectedSlot){



alert(

"Select date and time slot"

);


return;


}








let patient=getPatient();







let doctors=await getDoctors();







let doctor =

doctors.find(

d=>

Number(d.id)===Number(doctorInput.value)

);








if(!doctor){


alert(

"Doctor not available"

);


return;


}
let appointment={



id:

"A"+Date.now(),

patient_id: patient.patient_id,

doctor_id:doctor.id,


patient:

patient.name,




doctor:

doctor.name,




doctorImage:

"../assets/"+

(doctor.photo || "doctor1.png"),




department:

doctor.department,




specialization:

doctor.specialization,




date:

date,




time:

selectedSlot,




reason:

reason,




status:

"PENDING",





timeline:[


{

title:"Request Submitted",

status:"completed",

date:new Date()

.toLocaleDateString()

},


{

title:"Doctor Review",

status:"pending",

date:"Waiting"

},


{

title:"Appointment Confirmed",

status:"pending",

date:"Waiting"

},


{

title:"Consultation Completed",

status:"pending",

date:"Waiting"

}



]



};
// ================================
// SAVE APPOINTMENT TO DATABASE
// ================================
console.log("BOOK PATIENT:", patient);
let response = await fetch(
"http://localhost:5000/api/appointments/book",
{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

patient_id: patient.patient_id,

doctor_id:doctor.id,

appointment_date: date,

appointment_time: selectedSlot,

reason: reason

})

}

);


let result = await response.json();


console.log(
"Appointment API Response:",
result
);



if(!response.ok){

alert(
result.message || "Appointment Database Save Failed"
);

return;

}

alert(

"Appointment Request Sent Successfully"

);







window.location.href=

"my-appointments.html";



});



}









// =====================================
// PAGE LOAD FOR APPOINTMENT
// =====================================


document.addEventListener(

"DOMContentLoaded",

function(){

let dep =

document.getElementById("department");





if(dep){



loadPatientDepartments();



dep.addEventListener(

"change",

loadDoctorsByDepartment

);


}



})

// =====================================
// LOAD MY APPOINTMENT
// =====================================

// =====================================
// LOAD MY APPOINTMENT
// =====================================

async function loadMyAppointment(){

    let box = document.getElementById("currentAppointment");

    if(!box) return;

    let patient = getPatient();

    if(!patient){
        alert("Please Login First");
        return;
    }

    try{

        let response = await fetch(
            `http://localhost:5000/api/appointments/patient/${patient.patient_id}`
        );

        let appointments = await response.json();

        if(appointments.length === 0){

            box.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-calendar-xmark"></i>
                <h3>No Appointment Found</h3>
                <p>Book your appointment with doctor</p>
            </div>
            `;

            return;
        }

        // Latest Appointment
        let app = appointments[0];

        box.innerHTML = `

        <div class="appointment-status-card">

            <div class="doctor-info">

                <div>

                    <h2>${app.doctor_name}</h2>

                    <p>📅 ${new Date(app.appointment_date).toLocaleDateString()}</p>

                    <p>⏰ ${app.appointment_time}</p>

                </div>

            </div>

            <div class="status-box">

                <span class="${app.status.toLowerCase()}">

                    ${app.status}

                </span>

                <p>

                ${
                    app.status==="CONFIRMED" ||
                    app.status==="COMPLETED"

                    ?

                    "Doctor confirmed your appointment"

                    :

                    "Waiting for doctor approval"
                }

                </p>

                ${
                    app.status==="PENDING"

                    ?

                    `<button onclick="cancelAppointment('${app.appointment_id}')">
                        Cancel Appointment
                    </button>`

                    :

                    ""
                }

            </div>

        </div>

        `;

    }

    catch(error){

        console.log(error);

        box.innerHTML = `
        <div class="empty-state">
            <h3>Unable to load appointment</h3>
        </div>
        `;

    }

}

// =====================================
// APPOINTMENT TIMELINE
// =====================================


function loadAppointmentTimeline(app){



let timeline =

document.getElementById(
"timeline"
);





if(!timeline)
return;





timeline.innerHTML="";







app.timeline.forEach((item,index)=>{



timeline.innerHTML += `



<div class="${item.status}">



<span>

${index+1}

</span>



<div>


<h3>

${item.title}

</h3>



<p>

${item.date}

</p>



</div>



</div>



`;



});



}









// =====================================
// APPOINTMENT HISTORY
// =====================================


async function loadAppointmentHistory(){



let table =

document.getElementById(
"appointmentHistory"
);





if(!table)
return;







let patient=getPatient();

let response = await fetch(
`http://localhost:5000/api/appointments/patient/${patient.patient_id}`
);

let history = await response.json();

table.innerHTML="";








history.forEach(app=>{



table.innerHTML += `



<tr>



<td>
<img src="../assets/${app.photo || 'doctor1.png'}" width="45">

<br>
${app.doctor_name}

</td>





<td>

${app.department}

</td>




<td>
${new Date(app.appointment_date).toLocaleDateString()}
</td>





<td>
${app.appointment_time}
</td>





<td>


<span class="${app.status.toLowerCase()}">

${app.status}

</span>


</td>



</tr>



`;



});



}









// =====================================
// CANCEL APPOINTMENT
// =====================================


function cancelAppointment(id){



let appointments =

JSON.parse(

localStorage.getItem("appointments")

)

|| [];







appointments =

appointments.map(app=>{



if(app.id===id){



app.status="CANCELLED";



}



return app;



});







localStorage.setItem(

"appointments",

JSON.stringify(appointments)

);







alert(
"Appointment Cancelled"
);







loadMyAppointment();



}

// =====================================
// PATIENT NOTIFICATION SYSTEM
// =====================================


function openPatientNotification(){


let box =

document.getElementById(
"patientNotificationBox"
);




if(!box)
return;




if(box.style.display==="block"){


box.style.display="none";


}

else{


box.style.display="block";


loadPatientNotifications();


}



}
async function loadPatientNotifications(){
let list =

document.getElementById(
"patientNotificationList"
);



let count =

document.getElementById(
"patientNotificationCount"
);






if(!list)
return;







let patient=getPatient();
let notifications=[];
let appointmentResponse = await fetch(

`http://localhost:5000/api/appointments/patient/${patient.patient_id}`

);

// ================================
// BILL NOTIFICATION
// ================================

let myAppointments = await appointmentResponse.json();
console.log("MY APPOINTMENTS:", myAppointments);
console.log("NOTIFICATIONS BEFORE DISPLAY:", notifications);
console.log("MY APPOINTMENTS:", myAppointments);
fetch(
`http://localhost:5000/api/billing/patient/${patient.patient_id}`
)

.then(res=>res.json())

.then(data=>{


if(data.bill){


notifications.push({

icon:"fa-file-invoice-dollar",

title:"New Bill Generated",

message:
"Bill of ₹"+
data.bill.total_amount+
" generated."

});


}


});
// ================================
// PRESCRIPTION NOTIFICATION
// ================================

fetch(
`http://localhost:5000/api/prescriptions/patient/${patient.patient_id}`
)

.then(res=>res.json())

.then(prescriptions=>{


prescriptions.forEach(p=>{


notifications.push({

icon:"fa-prescription",

title:"New Prescription Added",

message:
"Prescription added by Dr. "+
p.doctor_name

});


});


});
myAppointments.slice(0,1).forEach(app=>{
  console.log("CURRENT STATUS:", app.status);
  if(app.status==="CONFIRMED"){


notifications.push({

icon:"fa-circle-check",

title:"Appointment Confirmed",

message:

app.doctor+
" confirmed your appointment."

});


}



if(app.status==="CANCELLED"){


notifications.push({

icon:"fa-circle-xmark",

title:"Appointment Cancelled",

message:

app.doctor+
" cancelled your appointment."

});


}



if(app.status==="PENDING"){


notifications.push({

icon:"fa-clock",

title:"Appointment Pending",

message:

"Waiting for "+app.doctor+" approval."

});


}
if(app.status==="COMPLETED"){

notifications.push({

icon:"fa-circle-check",

title:"Appointment Completed",

message:
"Your appointment with "+app.doctor_name+" has been completed."

});

}

});
// ================================
// MEDICAL REPORT NOTIFICATIONS FROM DATABASE
// ================================

fetch(

`http://localhost:5000/api/reports/patient/${patient.patient_id}`

)

.then(res=>res.json())

.then(reports=>{


reports.forEach(report=>{


notifications.push({

icon:"fa-file-medical",

title:"New Medical Report Uploaded",

message:

report.report_type+
" uploaded by "+
report.doctor_name

});


});


if(count){

count.innerHTML = notifications.length;

}


list.innerHTML="";


if(notifications.length===0){


list.innerHTML=`

<div class="empty-state">

<i class="fa-solid fa-bell-slash"></i>

<p>
No new notifications
</p>

</div>

`;

return;

}



notifications.reverse().forEach(n=>{


list.innerHTML += `


<div class="patient-notification-item">


<i class="fa-solid ${n.icon}"></i>


<div>


<h4>
${n.title}
</h4>


<p>
${n.message}
</p>


</div>


</div>


`;

});


})

.catch(error=>{

console.log("Report Notification Error",error);

});
if(count){

count.innerHTML=

notifications.length;


}







list.innerHTML="";







if(notifications.length===0){



list.innerHTML=`

<div class="empty-state">

<i class="fa-solid fa-bell-slash"></i>

<p>
No new notifications
</p>

</div>

`;

return;


}






notifications.reverse().forEach(n=>{



list.innerHTML += `



<div class="patient-notification-item">


<i class="fa-solid ${n.icon}"></i>



<div>


<h4>
${n.title}
</h4>


<p>
${n.message}
</p>



</div>


</div>



`;



});



}




// =====================================
// DYNAMIC PAYMENT SYSTEM
// =====================================

async function processPayment(){

   let patient = getPatient();


if(!patient){

alert("Patient login required");

return;

}
let billResponse = await fetch(

`http://localhost:5000/api/billing/patient/${patient.patient_id}`

);


let billData = await billResponse.json();


if(!billData.bill){
if(data.message){
    document.getElementById("billSection").innerHTML =
    "<p>No Bill Available</p>";
    return;
}
return;

}


let bill = billData.bill;
let payments =

JSON.parse(
localStorage.getItem("payments")
)

|| [];


// ALREADY PAID CHECK

let alreadyPaid = payments.find(

p =>
p.billId === bill.bill_id
&&
p.status==="PAID"

);


if(alreadyPaid){


alert(
"Payment Already Completed ✅"
);


showReceipt(alreadyPaid);


let status=document.getElementById(
"billStatus"
);


if(status){

status.innerHTML="PAID ✅";

}


return;


}






let method =

document.getElementById(
"paymentMethod"
).value;





if(method===""){


alert(
"Please select payment method"
);


return;


}







let appointment =

JSON.parse(

localStorage.getItem("appointment")

);






let payment={


transactionId:

"TXN"+Date.now(),



patient:

patient.name,



patientEmail:

patient.email,

billId:
bill.bill_id,

patientId:

patient.patient_id,

appointmentId:

appointment?.id || "N/A",



doctor:

appointment?.doctor || "Not Assigned",


amount:

bill.total_amount,


method:

method,



status:

"PAID",



date:

new Date()

.toLocaleDateString()



};

// UPDATE BILL PAYMENT STATUS IN DATABASE

await fetch(

`http://localhost:5000/api/billing/payment/${bill.bill_id}`,

{

method:"PUT"

}

);

payments.push(payment);

localStorage.setItem(

"payments",

JSON.stringify(payments)

);






showReceipt(payment);



let status=document.getElementById(
"billStatus"
);



if(status){

status.innerHTML="PAID ✅";

}



alert(
"Payment Successful ✅"
);



loadPaymentHistory();



}









// =====================================
// SHOW RECEIPT
// =====================================


function showReceipt(payment){



let receipt=document.getElementById(
"receipt"
);



if(!receipt)
return;






receipt.style.display="block";






document.getElementById(
"transactionId"
).innerHTML=

payment.transactionId;






document.getElementById(
"mode"
).innerHTML=

payment.method;



}


let printBtn = document.querySelector("#receipt button");

if(printBtn){

printBtn.onclick = function(){

let receiptContent = document.getElementById("receipt").innerHTML;


let win = window.open("", "", "width=800,height=600");


win.document.write(`

<html>

<head>

<title>Payment Receipt</title>


<style>

body{
font-family:Arial;
padding:30px;
}

.receipt{
border:2px solid #0b75b8;
padding:30px;
border-radius:15px;
}

h2{
color:#0b75b8;
}

</style>


</head>


<body>


<div class="receipt">

<h2>
Siddhi LifeCare Hospital
</h2>


<h3>
Payment Receipt 🧾
</h3>


<p>
Transaction ID:
${payment.transactionId}
</p>


<p>
Payment Mode:
${payment.method}
</p>


<p>
Amount Paid:
₹${payment.amount}
</p>


<p>
Status:
PAID ✅
</p>


<p>
Date:
${payment.date}
</p>


</div>


</body>

</html>

`);


win.document.close();

win.print();


}


}

function loadPaymentStatus(){


let patient = JSON.parse(
localStorage.getItem("patient")
);



if(!patient){

alert("Patient Login Required");

return;

}



fetch(
`http://localhost:5000/api/billing/patient/${patient.patient_id}`
)


.then(res=>res.json())


.then(data=>{


if(data.bill){


let bill = data.bill;


let billBox = document.getElementById("billDetails");

if(billBox){

billBox.innerHTML = `<div class="patient-bill-info">


<h3>
Bill Details
</h3>


<p>
Bill ID : ${bill.bill_id}
</p>


<p>
Consultation Fee : ₹${bill.consultation_fee}
</p>


<p>
Test Charge : ₹${bill.test_charge}
</p>


<p>
Medicine Charge : ₹${bill.medicine_charge}
</p>


<p>
Treatment Charge : ₹${bill.treatment_charge}
</p>



<h2>
Total Amount : ₹${bill.total_amount}
</h2>


<p>
Payment Status : ${bill.payment_status}
</p>


</div>

`;

}
let payBtn = document.querySelector(".pay-btn");

if(payBtn){

payBtn.innerHTML =
`
<i class="fa-solid fa-lock"></i>
Pay ₹${bill.total_amount}
`;

}



let billDate = document.getElementById("billDate");

if(billDate){

billDate.innerHTML =
bill.bill_date;

}


}
else{

let billBox = document.getElementById("billDetails");

if(billBox){

billBox.innerHTML = `
<div class="empty-state">
<i class="fa-solid fa-file-invoice"></i>
<p>No Bill Available</p>
</div>
`;

}

}



})

.catch(error=>{

console.log(error);

});

}
// =====================================
// PAYMENT HISTORY
// =====================================


function loadPaymentHistory(){



let box=document.getElementById(
"paymentHistory"
);



if(!box)
return;





let patient=getPatient();






let payments=

JSON.parse(

localStorage.getItem("payments")

)

|| [];







let history=

payments.filter(

p=>

p.patient===patient.name

);







box.innerHTML="";







if(history.length===0){


box.innerHTML=`

<div class="empty-state">

<i class="fa-solid fa-wallet"></i>

<p>
No payment history available
</p>

</div>

`;

return;

}






history.forEach(p=>{


box.innerHTML += `


<div class="payment-card">


<h3>
Payment ${p.status} ✅
</h3>


<p>
Transaction ID:
${p.transactionId}
</p>


<p>
Doctor:
${p.doctor}
</p>


<p>
Amount:
₹${p.amount}
</p>


<p>
Method:
${p.method}
</p>


<p>
Date:
${p.date}
</p>


</div>


`;



});



}








// =====================================
// LOGOUT
// =====================================


function logout(){



localStorage.removeItem(
"patient"
);



localStorage.removeItem(
"currentUser"
);





window.location.href="../login.html";



}











// =====================================
// FINAL PAGE LOAD
// =====================================


document.addEventListener(

"DOMContentLoaded",

function(){



loadPatientData();

loadPatientProfile();

loadPatientDepartments();

loadPatientBill();

loadMyAppointment();



loadAppointmentHistory();



loadPatientNotifications();



loadPaymentStatus();



loadPaymentHistory();

loadPatientReports();
loadPatientDashboardSummary();


let dep =

document.getElementById(
"department"
);





if(dep){



dep.addEventListener(

"change",

loadDoctorsByDepartment

);



}



});

// =====================================
// PREMIUM MEDICAL REPORT PDF
// =====================================

function downloadReport(report){
const { jsPDF } = window.jspdf;
let r = report;
let pdf = new jsPDF();



// BACKGROUND

pdf.setFillColor(248,250,252);

pdf.rect(
0,
0,
210,
297,
"F"
);



// LOGO

let logo = new Image();

logo.src="../assets/logo.png";


logo.onload=function(){



pdf.addImage(
logo,
"PNG",
15,
12,
25,
25
);




// HEADER

pdf.setFontSize(20);

pdf.setTextColor(0,70,140);

pdf.text(
"Siddhi LifeCare Hospital",
50,
22
);



pdf.setFontSize(10);

pdf.setTextColor(80,80,80);

pdf.text(
"Advanced Healthcare & Medical Services",
50,
32
);


pdf.text(
"24/7 Digital Healthcare Portal",
50,
38
);




// LINE

pdf.setDrawColor(0,120,200);

pdf.line(
15,
45,
195,
45
);




// TITLE

pdf.setFontSize(18);

pdf.setTextColor(0,0,0);

pdf.text(
r.type.toUpperCase()+" REPORT",
15,
60
);





// PATIENT DETAILS

pdf.setFontSize(13);

pdf.text(
"Patient Information",
15,
75
);



pdf.autoTable({

startY:80,


head:[

[
"Field",
"Details"
]

],


body:[


[
"Patient Name",
patient.name
],


[
"Patient Email",
patient.email
],


[
"Phone",
patient.phone || "N/A"
],


[
"Age",
patient.age || "N/A"
],


[
"Report Date",
r.date
]


],


theme:"grid"


});







let y =
pdf.lastAutoTable.finalY + 15;





// DOCTOR DETAILS


pdf.setFontSize(13);


pdf.text(
"Doctor Information",
15,
y
);



pdf.autoTable({

startY:y+5,


head:[

[
"Doctor",
"Report Type"
]

],


body:[


[
r.doctor,
r.type
]


],


theme:"grid"

});








y =
pdf.lastAutoTable.finalY + 15;






// REPORT DETAILS


pdf.setFontSize(13);


pdf.text(
"Medical Findings",
15,
y
);



pdf.autoTable({

startY:y+5,


head:[

[
"Description"
]

],


body:[


[
r.description
]


],


theme:"grid"

});








y =
pdf.lastAutoTable.finalY + 25;





// REMARK


pdf.setFontSize(12);


pdf.text(
"Doctor Remarks:",
15,
y
);



pdf.setFontSize(10);


pdf.text(
"Patient report reviewed by authorized medical staff.",
15,
y+10
);






// SIGNATURE


pdf.text(
"Authorized Signature",
135,
240
);



pdf.line(
135,
245,
190,
245
);



pdf.text(
r.doctor,
135,
255
);






// FOOTER


pdf.setFontSize(9);


pdf.text(
"Confidential Medical Document - Siddhi LifeCare Hospital",
15,
285
);



pdf.text(
"This report is verified by the doctors.",
15,
292
);






pdf.save(

r.type+"_Medical_Report.pdf"

);



};


}

async function loadPatientReports(){


let patient = JSON.parse(
localStorage.getItem("patient")
);
console.log(patient);

if(!patient)
return;



let response = await fetch(

`http://localhost:5000/api/reports/patient/${patient.patient_id}`

);

patientReportsData = await response.json();

let reports = patientReportsData;
// TOTAL REPORTS COUNT

let total = document.getElementById("totalReports");

if(total){

total.innerHTML = reports.length;

}


// TOTAL DOCTORS CONSULTED

let doctorNames = [];


reports.forEach(report=>{


if(!doctorNames.includes(report.doctor_name)){


doctorNames.push(report.doctor_name);


}


});


let doctorCount = document.getElementById("totalDoctors");


if(doctorCount){

doctorCount.innerHTML = doctorNames.length;

}
let box = document.getElementById(
"patientReports"
);


if(!box)
return;



box.innerHTML="";


reports.forEach((report,index)=>{
    box.innerHTML += `
<div class="report-card"
onclick="showReport(${index})">
<h3>
${report.report_type}
</h3>


<p>
Doctor:
${report.doctor_name}
</p>


<p>
Date:
${new Date(report.report_date).toLocaleDateString()}
</p>
<button onclick="event.stopPropagation();downloadDatabaseReport(${index})">

Download PDF

</button></div>

`;
});


}
function showReport(index){


let report = patientReportsData[index];


document.getElementById("reportDetails").innerHTML = `


<div class="detail-box">


<h2>
Report Details
</h2>


<p>
<b>Report Type:</b>
${report.report_type}
</p>


<p>
<b>Doctor:</b>
${report.doctor_name}
</p>


<p>
<b>Date:</b>
${new Date(report.report_date).toLocaleDateString()}
</p>


<p>
<b>File:</b>
${report.report_file}
</p>


<button onclick="downloadDatabaseReport(${index})">

Download PDF

</button>


</div>

`;

}function downloadDatabaseReport(index){

let report = patientReportsData[index];

window.open(
"http://localhost:5000/uploads/" + report.report_file,
"_blank"
);

}
// =================================
// SEARCH REPORTS
// =================================

function searchReport(){

let value = document
.getElementById("reportSearch")
.value
.toLowerCase();


let cards = document.querySelectorAll(".report-card");


cards.forEach(card=>{


let text = card.innerText.toLowerCase();


if(text.includes(value)){

card.style.display="block";

}
else{

card.style.display="none";

}


});


}
// =====================================
// LOAD PATIENT PROFILE
// =====================================

async function loadPatientProfile(){


let patient = JSON.parse(
localStorage.getItem("patient")
);


if(!patient)
return;



try{


let response = await fetch(

`http://localhost:5000/api/patients/${patient.patient_id}`

);



let data = await response.json();

let nameBox=document.getElementById("profileName");

if(nameBox){
nameBox.innerHTML=data.name;
}
let idBox=document.getElementById("profileId");

if(idBox){
idBox.innerHTML="Patient ID : "+data.patient_id;
}
let fullName=document.getElementById("profileFullName");

if(fullName){

fullName.value=data.name || "";

}
let phoneBox = document.getElementById("profilePhone");

if(phoneBox){

phoneBox.value = data.phone || "";

}


let emailBox = document.getElementById("profileEmail");

if(emailBox){

emailBox.value = data.email || "";

}
let ageBox = document.getElementById("profileAge");

if(ageBox){

ageBox.value = data.age || "";

}

let genderBox = document.getElementById("profileGender");

if(genderBox){

genderBox.value = data.gender || "";

}


let addressBox = document.getElementById("profileAddress");

if(addressBox){

addressBox.value = data.address || "";

}
}


catch(error){

console.log(
"PROFILE LOAD ERROR:",
error
);

}


}
// =====================================
// UPDATE PATIENT PROFILE
// =====================================

async function updateProfile(){


let patient = JSON.parse(
localStorage.getItem("patient")
);


if(!patient)
return;



let data = {


name:
document.getElementById("profileFullName").value,


phone:
document.getElementById("profilePhone").value,


gender:
document.getElementById("profileGender").value,


address:
document.getElementById("profileAddress").value


};




try{


let response = await fetch(

`http://localhost:5000/api/patients/${patient.patient_id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(data)

}

);




let result = await response.json();


alert(result.message);



loadPatientProfile();



}


catch(error){


console.log(error);

alert("Profile Update Failed");


}


}
// =================================
// LOAD PATIENT BILL STATUS
// =================================

async function loadPatientBill(){


let patient = JSON.parse(
localStorage.getItem("patient")
);


if(!patient)
return;



try{


let response = await fetch(

`http://localhost:5000/api/billing/patient/${patient.patient_id}`

);



let data = await response.json();



let pending = 0;



if(data.bill){


if(data.bill.payment_status !== "PAID"){


pending = Number(data.bill.total_amount);


}


}




let box = document.getElementById(
"pendingBillAmount"
);



if(box){

box.innerHTML = "₹" + pending;

}



}

catch(error){


console.log(
"Bill Load Error",
error
);


}


}
// =================================
// PATIENT DASHBOARD SUMMARY
// =================================

async function loadPatientDashboardSummary(){

    let patient = JSON.parse(localStorage.getItem("patient"));

    if(!patient) return;

    // ================= APPOINTMENT =================

    let appointmentResponse = await fetch(
        `http://localhost:5000/api/appointments/patient/${patient.patient_id}`
    );

    let appointments = await appointmentResponse.json();

    let timeline = document.getElementById("appointmentTimeline");

    if(timeline){

        timeline.innerHTML = "";

        if(appointments.length===0){

            timeline.innerHTML = `

            <div class="timeline-item">

                <span></span>

                <div>

                    <h3>No Appointment</h3>

                    <p>Book appointment with doctor</p>

                </div>

            </div>

            `;

        }
        else{

            appointments.slice(0,3).forEach(app=>{

                timeline.innerHTML += `

                <div class="timeline-item">

                    <span></span>

                    <div>

                        <h3>${app.status}</h3>

                        <p>

                            ${app.doctor_name || "Doctor"}

                            <br>

                            ${new Date(app.appointment_date).toLocaleDateString()}

                        </p>

                    </div>

                </div>

                `;

            });

        }

    }

    // ================= REPORT =================

    let reportResponse = await fetch(
        `http://localhost:5000/api/reports/patient/${patient.patient_id}`
    );

    let reports = await reportResponse.json();

    let latestReport = document.getElementById("latestReport");

    if(latestReport){

        latestReport.innerHTML =
        reports.length>0
        ? reports[0].report_type + " Available"
        : "No Report Available";

    }

    // ================= BILL =================

    let billResponse = await fetch(
        `http://localhost:5000/api/billing/patient/${patient.patient_id}`
    );

    let billData = await billResponse.json();

    let amount = 0;

    if(billData.bill && billData.bill.payment_status!="PAID"){

        amount = billData.bill.total_amount;

    }

    let billAmount = document.getElementById("BillAmount");

    if(billAmount){

        billAmount.innerHTML = "₹" + amount;

    }

    // ================= PRESCRIPTION =================

    let prescriptionResponse = await fetch(
        `http://localhost:5000/api/prescriptions/patient/${patient.patient_id}`
    );

    let prescriptions = await prescriptionResponse.json();

    let prescriptionStatus = document.getElementById("prescriptionStatus");

    if(prescriptionStatus){

        prescriptionStatus.innerHTML =

        prescriptions.length>0

        ? "Prescription Available"

        : "No Prescription";

    }

}