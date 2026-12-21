// ======================================
// APPOINTMENT MANAGEMENT FINAL CRUD
// DATABASE VERSION
// ======================================

let appointments = [];
let editId = null;

window.onload = function () {

    loadAppointments();

    let search = document.getElementById("searchAppointment");

    if(search){

        search.addEventListener("keyup",function(){

            let value=this.value.toLowerCase();

            let rows=document.querySelectorAll("#appointmentBody tr");

            rows.forEach(row=>{

                row.style.display =
                row.innerText.toLowerCase().includes(value)
                ?
                ""
                :
                "none";

            });

        });

    }

};

// ======================================
// LOAD APPOINTMENTS
// ======================================

async function loadAppointments(){

try{

let response=await fetch(
"http://localhost:5000/api/appointments/admin/appointments"
);

appointments=await response.json();

let body=document.getElementById("appointmentBody");

body.innerHTML="";

appointments.forEach(app=>{

body.innerHTML+=`

<tr>

<td>${app.appointment_id}</td>

<td>${app.patient_name}</td>

<td>${app.doctor_name}</td>

<td>${new Date(app.appointment_date).toLocaleDateString()}</td>

<td>${app.appointment_time}</td>

<td>

<span class="${app.status.toLowerCase()}">

${app.status}

</span>

</td>

<td>

<button class="view"
onclick="viewAppointment(${app.appointment_id})">

View

</button>

<button class="edit"
onclick="editAppointment(${app.appointment_id})">

Edit

</button>

<button class="delete"
onclick="deleteAppointment(${app.appointment_id})">

Delete

</button>
<button class="confirm"
onclick="confirmAppointment(${app.appointment_id})">
Confirm
</button>

<button class="complete"
onclick="completeAppointment(${app.appointment_id})">
Complete
</button>

<button class="cancel"
onclick="cancelAppointment(${app.appointment_id})">
Cancel
</button>
</td>

</tr>

`;

});

}

catch(error){

console.log(error);

alert("Unable to load appointments");

}

}

// ======================================
// OPEN MODAL
// ======================================

function openAppointmentModal(){

document.getElementById("appointmentModal").style.display="flex";

}

// ======================================
// CLOSE MODAL
// ======================================

function closeAppointmentModal(){

document.getElementById("appointmentModal").style.display="none";

clearAppointmentForm();

}

// ======================================
// CLEAR FORM
// ======================================

function clearAppointmentForm(){

document.getElementById("patientName").value="";

document.getElementById("doctorName").value="";

document.getElementById("appointmentDate").value="";

document.getElementById("appointmentTime").value="";

document.getElementById("appointmentStatus").value="Pending";

editId=null;

}

// ======================================
// VIEW
// ======================================

function viewAppointment(id){

let app=appointments.find(a=>a.appointment_id==id);

if(!app){

alert("Appointment not found");

return;

}

alert(

"Appointment ID : "+app.appointment_id+

"\n\nPatient : "+app.patient_name+

"\nDoctor : "+app.doctor_name+

"\nDate : "+new Date(app.appointment_date).toLocaleDateString()+

"\nTime : "+app.appointment_time+

"\nStatus : "+app.status

);

}
// ======================================
// SAVE APPOINTMENT
// ======================================

async function saveAppointment(){

    let patient=document.getElementById("patientName").value.trim();

    let doctor=document.getElementById("doctorName").value.trim();

    let date=document.getElementById("appointmentDate").value;

    let time=document.getElementById("appointmentTime").value;

    let status=document.getElementById("appointmentStatus").value;

    if(patient==""||doctor==""||date==""||time==""){

        alert("Please fill all details");

        return;

    }

    try{

        if(editId==null){

            let response=await fetch(

                "http://localhost:5000/api/appointments/admin",

                {

                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        patient_name:patient,

                        doctor_name:doctor,

                        appointment_date:date,

                        appointment_time:time,

                        status:status

                    })

                }

            );

            let result=await response.json();

            alert(result.message);

        }

        else{

            let response=await fetch(

                "http://localhost:5000/api/appointments/admin/"+editId,

                {

                    method:"PUT",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        patient_name:patient,

                        doctor_name:doctor,

                        appointment_date:date,

                        appointment_time:time,

                        status:status

                    })

                }

            );

            let result=await response.json();

            alert(result.message);

        }

        closeAppointmentModal();

        loadAppointments();

    }

    catch(error){

        console.log(error);

        alert("Save Failed");

    }

}

// ======================================
// EDIT
// ======================================

function editAppointment(id){

    let app=appointments.find(a=>a.appointment_id==id);

    if(!app){

        alert("Appointment not found");

        return;

    }

    editId=id;

    document.getElementById("patientName").value=app.patient_name;

    document.getElementById("doctorName").value=app.doctor_name;

    document.getElementById("appointmentDate").value=
    new Date(app.appointment_date).toISOString().split("T")[0];

    document.getElementById("appointmentTime").value=
    app.appointment_time;

    document.getElementById("appointmentStatus").value=
    app.status;

    openAppointmentModal();

}

// ======================================
// CONFIRM
// ======================================

async function confirmAppointment(id){

    await fetch(

        "http://localhost:5000/api/appointments/confirm",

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

    loadAppointments();

}

// ======================================
// COMPLETE
// ======================================

async function completeAppointment(id){

    await fetch(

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

    loadAppointments();

}

// ======================================
// CANCEL
// ======================================

async function cancelAppointment(id){

    if(!confirm("Cancel Appointment ?"))

    return;

    await fetch(

        "http://localhost:5000/api/appointments/cancel",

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

    loadAppointments();

}
// ======================================
// DELETE APPOINTMENT
// ======================================

async function deleteAppointment(id){

    if(!confirm("Delete this appointment?"))
    return;

    try{

        let response = await fetch(

            "http://localhost:5000/api/appointments/admin/"+id,

            {

                method:"DELETE"

            }

        );

        let result = await response.json();

        alert(result.message);

        loadAppointments();

    }

    catch(error){

        console.log(error);

        alert("Delete Failed");

    }

}

// ======================================
// SEARCH
// ======================================

let searchBox=document.getElementById("searchAppointment");

if(searchBox){

searchBox.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let rows=document.querySelectorAll("#appointmentBody tr");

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

// ======================================
// REFRESH TABLE
// ======================================

async function refreshAppointments(){

await loadAppointments();

}

// ======================================
// EXPORT
// ======================================

window.openAppointmentModal=openAppointmentModal;

window.closeAppointmentModal=closeAppointmentModal;

window.saveAppointment=saveAppointment;

window.viewAppointment=viewAppointment;

window.editAppointment=editAppointment;

window.deleteAppointment=deleteAppointment;

window.confirmAppointment=confirmAppointment;

window.completeAppointment=completeAppointment;

window.cancelAppointment=cancelAppointment;