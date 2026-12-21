// =====================================
// DOCTOR PREMIUM PRESCRIPTION SYSTEM
// =====================================


document.addEventListener(
"DOMContentLoaded",
function(){



let form=document.getElementById(
"prescriptionForm"
);



if(form){



form.addEventListener(
"submit",
function(e){


e.preventDefault();



let doctor = JSON.parse(

localStorage.getItem("currentUser")

);





let prescription = {



id:

"PR"+Date.now(),




doctor:

doctor ? doctor.name : "Doctor",




patient:

document.getElementById(
"prescriptionPatient"
).value,





age:

document.getElementById(
"patientAge"
).value,





bloodGroup:

document.getElementById(
"bloodGroup"
).value,






diagnosis:

document.getElementById(
"diagnosis"
).value,






symptoms:

document.getElementById(
"symptoms"
).value,







medicines:[

{

name:

document.getElementById(
"medicine"
).value,


dose:

document.getElementById(
"dosage"
).value,


frequency:

document.getElementById(
"frequency"
).value,


duration:

document.getElementById(
"duration"
).value


}

],






instructions:

document.getElementById(
"instructions"
).value,






followUp:

document.getElementById(
"followUp"
).value,







advice:

document.getElementById(
"advice"
).value,






date:

new Date()
.toLocaleDateString()



};






if(
prescription.patient==="" ||
prescription.diagnosis==="" ||
prescription.medicines[0].name===""

){


alert(
"Please fill required details"
);


return;

}







let prescriptions = JSON.parse(

localStorage.getItem("prescriptions")

)

|| [];







prescriptions.push(
prescription
);







localStorage.setItem(

"prescriptions",

JSON.stringify(prescriptions)

);







alert(
"Premium Prescription Saved Successfully"
);






form.reset();




loadDoctorPrescription();



});



}




loadDoctorPrescription();



});









// =====================================
// LOAD DOCTOR HISTORY
// =====================================


function loadDoctorPrescription(){



let list=document.getElementById(
"prescriptionList"
);



if(!list)
return;





let doctor=JSON.parse(

localStorage.getItem("currentUser")

);



if(!doctor)
return;







let prescriptions=JSON.parse(

localStorage.getItem("prescriptions")

)

|| [];







let data=prescriptions.filter(

p=>

p.doctor===doctor.name

);







list.innerHTML="";







if(data.length===0){


list.innerHTML=`

<div class="empty-state">

<i class="fa-solid fa-file-prescription"></i>

<h3>
No Prescriptions
</h3>

</div>

`;

return;

}








data.reverse().forEach(p=>{


let med="";



p.medicines.forEach(m=>{


med+=`

<p>
💊 ${m.name}
</p>

<p>
Dosage: ${m.dose}
</p>

<p>
Frequency: ${m.frequency}
</p>

<p>
Duration: ${m.duration}
</p>


`;

});






list.innerHTML += `


<div class="doctor-appointment-card">


<h3>
Patient: ${p.patient}
</h3>


<p>
Age: ${p.age}
</p>


<p>
Blood Group: ${p.bloodGroup}
</p>


<p>
Diagnosis:
${p.diagnosis}
</p>


<p>
Symptoms:
${p.symptoms}
</p>


${med}



<p>
Instructions:
${p.instructions}
</p>


<p>
Follow Up:
${p.followUp}
</p>


<p>
Advice:
${p.advice}
</p>



<p>
Date:
${p.date}
</p>


<span class="confirmed">
Saved
</span>


</div>


`;



});



}