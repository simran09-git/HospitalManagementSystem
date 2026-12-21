/* =====================================
   SIDDHI LIFECARE
   FINAL ADVANCED DOCTOR PANEL JS
===================================== */



// =====================================
// GET CURRENT DOCTOR
// =====================================


function getCurrentDoctor(){


return JSON.parse(
localStorage.getItem("currentUser")
);


}







// =====================================
// LOAD DOCTOR PROFILE
// =====================================


function loadDoctorProfile(){


let doctor = getCurrentDoctor();
console.log(doctor);


if(!doctor)
return;



let name =
document.getElementById(
"doctorName"
);



let department =
document.getElementById(
"doctorDepartment"
);
let img = document.getElementById("doctorPhoto");

if(img){

    img.src = doctor.photo
    ? "../assets/" + doctor.photo
    : "../assets/logo.png";

}
if(name){

name.innerHTML =
doctor.name || "Doctor";

}




if(department){

department.innerHTML =
doctor.department || "General Medicine";

}



}









// =====================================
// DASHBOARD STATISTICS
// =====================================


async function loadDoctorDashboard(){



let doctor = getCurrentDoctor();



if(!doctor)
return;
let response=await fetch(

`http://localhost:5000/api/appointments/doctor/${doctor.doctor_id}`

);

let appointments=await response.json();
let myAppointments =appointments;







let uniquePatients=[];



myAppointments.forEach(app=>{


if(!uniquePatients.includes(app.patient)){


uniquePatients.push(app.patient);


}


});







let totalPatients =

document.getElementById(
"totalPatients"
);



if(totalPatients){

totalPatients.innerHTML =
uniquePatients.length;

}






let todayAppointments =

document.getElementById(
"todayAppointments"
);





if(todayAppointments){


todayAppointments.innerHTML =

myAppointments.filter(app=>

app.status==="CONFIRMED"

).length;


}







let pending =

document.getElementById(
"pendingRequests"
);




if(pending){


pending.innerHTML =

myAppointments.filter(app=>

app.status==="PENDING"

).length;


}







let prescriptions =

JSON.parse(

localStorage.getItem("prescriptions")

)

|| [];






let prescriptionCount =

document.getElementById(
"totalPrescription"
);






if(prescriptionCount){


prescriptionCount.innerHTML =

prescriptions.filter(p=>

p.doctor===doctor.name

).length;


}



}
// =====================================
// LOAD DOCTOR APPOINTMENTS
// =====================================


async function loadDoctorAppointments(){


let doctor = getCurrentDoctor();



if(!doctor)
return;
console.log(doctor);
let response = await fetch(
`http://localhost:5000/api/appointments/doctor/${doctor.doctor_id}`
);
let appointments = await response.json();
let myAppointments = appointments;





let requestBox =

document.getElementById(
"appointmentRequests"
);




let todayBox =

document.getElementById(
"todayAppointmentList"
);








// ===============================
// PENDING REQUESTS
// ===============================


if(requestBox){



requestBox.innerHTML="";



let pending =

myAppointments.filter(app=>

app.status==="PENDING"

);







if(pending.length===0){



requestBox.innerHTML=`

<div class="empty-state">


<i class="fa-solid fa-calendar-xmark"></i>


<h3>
No Appointment Requests
</h3>


<p>
New patient bookings will appear here.
</p>


</div>

`;



}

else{



pending.forEach(app=>{



requestBox.innerHTML += `



<div class="doctor-appointment-card">



<div>


<h3>

${app.patient}

</h3>



<p>
🩺 ${app.department}
</p>


<p>
📅 ${app.date}
</p>



<p>
⏰ ${app.time}
</p>



<p>
📝 ${app.reason}
</p>



</div>





<div>

<button onclick="updateAppointment('${app.appointment_id}','CONFIRMED')">
Accept

</button>


<button onclick="updateAppointment('${app.appointment_id}','CANCELLED')">
Reject

</button>



</div>



</div>


`;



});



}



}









// ===============================
// CONFIRMED APPOINTMENTS
// ===============================


if(todayBox){



todayBox.innerHTML="";




let confirmed =

myAppointments.filter(app=>

app.status==="CONFIRMED"

);






if(confirmed.length===0){



todayBox.innerHTML=`

<div class="empty-state">

<h3>
No Confirmed Appointments
</h3>

</div>

`;



}

else{



confirmed.forEach(app=>{

console.log("DOCTOR APPOINTMENT:",app);

todayBox.innerHTML += `



<div class="doctor-appointment-card">



<div>


<h3>

${app.patient}

</h3>



<p>
📅 ${app.date}
</p>


<p>
⏰ ${app.time}
</p>



</div>



<span class="confirmed">
CONFIRMED
</span>

<button 
onclick="completeConsultation('${app.appointment_id}')"
class="complete-btn">

Complete Consultation

</button>




</div>



`;



});



}



}



}

// =====================================
// UPDATE APPOINTMENT STATUS
// =====================================

async function updateAppointment(id, status){

    try{

        let url = "";

        if(status === "CONFIRMED"){

            url = "http://localhost:5000/api/appointments/confirm";

        }
        else{

            url = "http://localhost:5000/api/appointments/cancel";

        }

        let response = await fetch(url,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                appointment_id:id

            })

        });

        let result = await response.json();

        if(!response.ok){

            alert(result.message || "Appointment Update Failed");
            return;

        }

        addDoctorNotification(

            "Appointment Update",

            "Appointment " + status

        );

        alert(result.message);

        await loadDoctorAppointments();

        await loadDoctorDashboard();

    }

    catch(error){

        console.log("UPDATE ERROR:", error);

        alert("Appointment Update Failed");

    }

}
// =====================================
// NOTIFICATION SYSTEM
// =====================================


function addDoctorNotification(title,message){



let notifications =

JSON.parse(

localStorage.getItem("doctorNotifications")

)

|| [];





let notification = {


id:

"N"+Date.now(),


title:title,


message:message,


time:

new Date()
.toLocaleString()



};






notifications.push(notification);







localStorage.setItem(

"doctorNotifications",

JSON.stringify(notifications)

);





loadNotifications();



}









// =====================================
// LOAD NOTIFICATIONS
// =====================================


function loadNotifications(){



let notifications =

JSON.parse(

localStorage.getItem("doctorNotifications")

)

|| [];






let count =

document.getElementById(
"notificationCount"
);





let list =

document.getElementById(
"doctorNotificationList"
);






if(count){



count.innerHTML =

notifications.length;



}







if(list){



list.innerHTML="";






if(notifications.length===0){



list.innerHTML=`

<div class="empty-state">

<i class="fa-solid fa-bell-slash"></i>


<h3>
No Notifications
</h3>


<p>
No new updates
</p>


</div>

`;

return;

}








notifications
.slice()
.reverse()
.forEach(n=>{





list.innerHTML += `


<div class="notification-item">


<i class="fa-solid fa-bell"></i>



<div>


<h4>

${n.title}

</h4>



<p>

${n.message}

</p>



<small>

${n.time}

</small>



</div>



</div>



`;





});



}



}









// =====================================
// PATIENT LIST FOR DOCTOR
// =====================================


function loadDoctorPatients(){



let doctor = getCurrentDoctor();



if(!doctor)
return;






let appointments =

JSON.parse(

localStorage.getItem("appointments")

)

|| [];








let patients=[];





appointments.forEach(app=>{



if(
app.doctor===doctor.name
){



if(
!patients.includes(app.patient)
){


patients.push(app.patient);


}



}



});







let box =

document.getElementById(
"patientList"
);






if(!box)
return;






box.innerHTML="";








if(patients.length===0){


box.innerHTML=`

<div class="empty-state">


<h3>
No Patients
</h3>


<p>
Patient records will appear here.
</p>


</div>

`;

return;


}







patients.forEach(patient=>{



box.innerHTML += `


<div class="doctor-appointment-card">


<div>


<h3>
${patient}
</h3>


<p>
Patient History Available
</p>


</div>



<button onclick="viewPatientHistory('${patient}')">

View

</button>



</div>


`;



});




}









// =====================================
// VIEW PATIENT HISTORY
// =====================================


function viewPatientHistory(name){



let appointments =

JSON.parse(

localStorage.getItem("appointments")

)

|| [];






let history =

appointments.filter(app=>

app.patient===name

);






let data="Patient : "+name+"\n\n";






history.forEach(app=>{


data +=

"Doctor : "+app.doctor+

"\nDate : "+app.date+

"\nStatus : "+app.status+

"\n\n";



});






alert(data);



}


// =====================================
// OPEN NOTIFICATION
// =====================================


function openNotifications(){



let panel =

document.getElementById(
"notificationPanel"
);




if(panel){


panel.style.display="block";


}




loadNotifications();



}









// =====================================
// CLOSE NOTIFICATION
// =====================================


function closeNotifications(){



let panel =

document.getElementById(
"notificationPanel"
);





if(panel){


panel.style.display="none";


}



}









// =====================================
// DOCTOR LOGOUT
// =====================================


function doctorLogout(){



localStorage.removeItem(
"currentUser"
);



localStorage.removeItem(
"role"
);






window.location.href="../login.html";



}









// =====================================
// UPDATE AVAILABILITY
// =====================================


async function updateAvailability(value){



let doctor = getCurrentDoctor();



if(!doctor)
return;







doctor.availability=value;







localStorage.setItem(

"currentUser",

JSON.stringify(doctor)

);







let status =

document.getElementById(
"doctorAvailabilityStatus"
);






if(status){


status.innerHTML=

`
<i class="fa-solid fa-circle"></i>

${value}

`;



}



}









// =====================================
// FINAL PAGE LOAD
// =====================================


document.addEventListener(

"DOMContentLoaded",

function(){



loadDoctorProfile();



loadDoctorDashboard();



loadDoctorAppointments();



loadDoctorPatients();



loadNotifications();



}

);
async function completeConsultation(id){

let response = await fetch(

"http://localhost:5000/api/appointments/complete",

{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

appointment_id:id

})

}

);

let result = await response.json();

alert(result.message);

loadDoctorAppointments();

loadDoctorDashboard();
}