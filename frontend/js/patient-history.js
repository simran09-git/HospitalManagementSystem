/* =====================================
   SIDDHI LIFECARE
   PATIENT MEDICAL HISTORY SYSTEM
===================================== */


function loadPatientHistory(){



let box = document.getElementById(
"historyTimeline"
);



let reportBox = document.getElementById(
"patientReports"
);



if(!box)
return;





let user = JSON.parse(

localStorage.getItem("currentUser")

)

||

JSON.parse(

localStorage.getItem("patient")

);





if(!user)
return;







let prescriptions = JSON.parse(

localStorage.getItem("prescriptions")

)||[];




let reports = JSON.parse(

localStorage.getItem("reports")

)||[];






// PATIENT FILTER


let myPrescriptions = prescriptions.filter(

p =>

p.patientEmail === user.email

||

p.patient?.toLowerCase()

===

user.name?.toLowerCase()

);






let myReports = reports.filter(

r =>

r.patientEmail === user.email

||

r.patient?.toLowerCase()

===

user.name?.toLowerCase()

);








// SUMMARY


let consult = document.getElementById(
"totalConsultations"
);


let records = document.getElementById(
"totalRecords"
);


let medicine = document.getElementById(
"currentMedicines"
);




if(consult)

consult.innerHTML=myPrescriptions.length;



if(records)

records.innerHTML=

myReports.length;



let medicineCount=0;



myPrescriptions.forEach(p=>{


if(p.medicines){

medicineCount += p.medicines.length;

}

else if(p.medicine){

medicineCount++;

}


});




if(medicine)

medicine.innerHTML=medicineCount;









// HISTORY TIMELINE


box.innerHTML="";




if(myPrescriptions.length===0){


box.innerHTML=`

<div class="empty-state">

<h3>
No Medical History Available
</h3>

</div>

`;

}






myPrescriptions.forEach(p=>{



let medicines="";



if(p.medicines){


p.medicines.forEach(m=>{


medicines += m.name+" ";

});


}

else{


medicines=p.medicine || "N/A";


}






box.innerHTML += `


<div class="history-item">


<div class="history-date">

${p.date || "N/A"}

</div>





<div class="history-content">


<div class="doctor-history-header">


<i class="fa-solid fa-user-doctor"></i>


<h3>
${p.doctor}
</h3>


</div>





<p>

<strong>
Diagnosis:
</strong>

${p.diagnosis || "N/A"}

</p>




<p>

<strong>
Prescription:
</strong>

${medicines}

</p>




<p>

<strong>
Instructions:
</strong>

${p.instructions || "N/A"}

</p>




</div>


</div>


`;



});









// REPORTS


if(reportBox){


reportBox.innerHTML="";



if(myReports.length===0){


reportBox.innerHTML=

"No Reports Available";


}

else{


myReports.forEach(r=>{


reportBox.innerHTML += `


<div class="report-card">


<i class="fa-solid fa-file-medical"></i>


<div>


<h3>
${r.type}
</h3>


<p>
${r.description}
</p>


<p>
Uploaded:
${r.date}
</p>


</div>



<span class="record-status">

Available

</span>



</div>


`;



});



}



}



}