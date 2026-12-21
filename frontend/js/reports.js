/* =====================================
   SIDDHI LIFECARE
   REPORTS JS FINAL
===================================== */


function setValue(id,value){

let element=document.getElementById(id);

if(element){

element.innerHTML=value;

}

}




// ======================================
// LOAD REPORT DATA FROM DATABASE
// ======================================

async function loadReports(){


try{


let response = await fetch(

"http://localhost:5000/api/reports/summary"

);



let data = await response.json();




// TOP CARDS


setValue(
"reportPatients",
data.total_patients
);



setValue(
"reportDoctors",
data.total_doctors
);



setValue(
"reportAppointments",
data.total_appointments
);



setValue(
"reportRevenue",
"₹"+data.revenue
);




// SUMMARY


setValue(
"newPatients",
data.total_patients
);



setValue(
"completedConsultations",
data.total_appointments
);



setValue(
"pendingAppointments",
0
);



setValue(
"pendingRevenue",
"₹0"
);





// CHARTS

createRevenueChart(
data.revenue
);



createPatientChart(
data.total_patients
);

// TABLE REPORTS

loadDepartmentReport();

loadDoctorPerformance();

loadAppointmentStatus();

}



catch(error){


console.log(error);


alert("Report Loading Failed");


}



}
// ======================================
// REVENUE CHART
// ======================================


function createRevenueChart(revenue){


let canvas=document.getElementById(
"revenueChart"
);


if(!canvas)
return;



new Chart(canvas,{

type:"bar",


data:{


labels:[

"Jan",
"Feb",
"Mar",
"Apr",
"May"

],


datasets:[{


label:"Revenue",


data:[

0,
0,
0,
0,
revenue

]


}]


},



options:{


responsive:true


}


});


}
// ======================================
// PATIENT CHART
// ======================================


function createPatientChart(totalPatients){


let canvas=document.getElementById(
"patientChart"
);


if(!canvas)
return;



new Chart(canvas,{

type:"line",


data:{


labels:[

"Jan",
"Feb",
"Mar",
"Apr",
"May"

],


datasets:[{


label:"Patients",


data:[

0,
0,
0,
1,
totalPatients

]


}]


},



options:{


responsive:true


}


});


}
// ======================================
// GENERATE REPORT
// ======================================


function generateReport(){


alert(

"Hospital Analytics Report Generated Successfully 📄"

);


}







// PAGE LOAD


document.addEventListener(

"DOMContentLoaded",

function(){


loadReports();


});
// ======================================
// LOAD DEPARTMENT REPORT
// ======================================

async function loadDepartmentReport(){

let response = await fetch(
"http://localhost:5000/api/reports/departments"
);

let data = await response.json();


let table =
document.getElementById("departmentReport");

if(!table)
return;
table.innerHTML="";


data.forEach(d=>{

table.innerHTML += `

<tr>

<td>${d.department}</td>

<td>${d.patients}</td>

<td>${d.appointments}</td>

<td>₹${d.revenue}</td>

<td>Good</td>

</tr>

`;

});


}



// ======================================
// LOAD DOCTOR PERFORMANCE
// ======================================

async function loadDoctorPerformance(){


let response = await fetch(
"http://localhost:5000/api/reports/doctors"
);


let data = await response.json();


let table =
document.getElementById("doctorPerformance");

if(!table)
return;
table.innerHTML="";


data.forEach(d=>{


table.innerHTML += `

<tr>

<td>${d.doctor}</td>

<td>General</td>

<td>${d.total}</td>

<td>${d.completed}</td>

<td>⭐⭐⭐⭐⭐</td>

</tr>

`;

});


}



// ======================================
// LOAD APPOINTMENT STATUS
// ======================================

async function loadAppointmentStatus(){


let response = await fetch(
"http://localhost:5000/api/reports/appointments"
);


let data = await response.json();



let table =
document.getElementById("appointmentReport");

if(!table)
return;
table.innerHTML="";


data.forEach(a=>{


table.innerHTML += `

<tr>

<td>${a.status}</td>

<td>${a.count}</td>

</tr>

`;

});


}