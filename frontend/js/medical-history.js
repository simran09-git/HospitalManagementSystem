/* =====================================
   SIDDHI LIFECARE
   ADMIN MEDICAL HISTORY SYSTEM
===================================== */


document.addEventListener(
"DOMContentLoaded",
function(){

loadMedicalHistory();


});





function loadMedicalHistory(){



let table = document.getElementById(
"historyBody"
);



if(!table)
return;





let prescriptions = JSON.parse(

localStorage.getItem("prescriptions")

)|| [];





let reports = JSON.parse(

localStorage.getItem("reports")

)|| [];





table.innerHTML="";







let history=[];






prescriptions.forEach(p=>{


let report = reports.find(

r=>

r.patient===p.patient

);




history.push({

patient:p.patient,

doctor:p.doctor,

diagnosis:p.diagnosis || "N/A",


medicine:

p.medicines ?

p.medicines.map(

m=>m.name

).join(", ")

:

p.medicine || "N/A",



reports:

report ?

report.type

:

"No Report",



date:p.date || "-"


});


});








if(history.length===0){



table.innerHTML=`

<tr>

<td colspan="7">

No Medical History Available

</td>

</tr>

`;

return;

}







history.forEach((h,index)=>{



table.innerHTML += `


<tr>


<td>

${h.patient}

</td>


<td>

${h.diagnosis}

</td>



<td>

${h.medicine}

</td>



<td>

${h.reports}

</td>



<td>

${h.doctor}

</td>



<td>

${h.date}

</td>



<td>


<button class="view"

onclick="viewHistory(${index})">

View

</button>


</td>


</tr>


`;



});





window.medicalHistoryData = history;



}









function viewHistory(index){



let h = window.medicalHistoryData[index];



alert(

"🏥 Siddhi LifeCare Hospital\n\n"+

"Patient : "+h.patient+

"\nDoctor : "+h.doctor+

"\nDiagnosis : "+h.diagnosis+

"\nMedicine : "+h.medicine+

"\nReports : "+h.reports+

"\nDate : "+h.date

);


}









// SEARCH


let search = document.getElementById(
"searchHistory"
);



if(search){



search.addEventListener(

"keyup",

function(){


let value=this.value.toLowerCase();



document

.querySelectorAll("#historyBody tr")

.forEach(row=>{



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