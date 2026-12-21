/* =====================================
   SIDDHI LIFECARE
   ADVANCED DOCTOR MANAGEMENT
   FILE : doctor-management.js
===================================== */


let doctors= [];



let editDoctorIndex = -1;









// PAGE LOAD


document.addEventListener(

"DOMContentLoaded",

function(){


loadDepartments();
loadDoctors();

}

);









// LOAD DEPARTMENTS FROM ADMIN
async function loadDepartments(){

let box = document.getElementById("department");

if(!box) return;


try{


let response = await fetch(
"http://localhost:5000/api/departments"
);


let departments = await response.json();



box.innerHTML = `

<option value="">
Select Department
</option>

`;



departments.forEach(dep=>{


box.innerHTML += `

<option value="${dep.name}">
${dep.name}
</option>

`;


});


}

catch(error){

console.log(
"Department Load Error:",
error
);

}


}
// LOAD DOCTORS FROM DATABASE

async function loadDoctors(){

try{


let response = await
 fetch(
"http://localhost:5000/api/doctors"
);


doctors = await response.json();


displayDoctors();


}

catch(error){

console.log(
"Doctor Load Error:",
error
);

}

}
// OPEN MODAL


function openDoctorModal(){



document
.getElementById("doctorModal")
.style.display="flex";



loadDoctors();


}









// CLOSE MODAL


function closeDoctorModal(){



document
.getElementById("doctorModal")
.style.display="none";



clearDoctorForm();



}









// SAVE DOCTOR


function saveDoctor(){



let doctor={



id:

"D"+Date.now(),



name:

document.getElementById("doctorName").value,


email:
document.getElementById("doctorEmail").value.trim(),
password:

document.getElementById("doctorPassword").value,


role:

"doctor",

phone:

document.getElementById("doctorPhone").value,
photo:

document.getElementById("doctorPhoto").files[0]?.name || "doctor1.png",
specialization:

document.getElementById("specialization").value,



department:

document.getElementById("department").options[
document.getElementById("department").selectedIndex
].text,


days:

[...document.querySelectorAll(".days input:checked")]

.map(d=>d.value),





timing:

document.getElementById("startTime").value
+
" - "
+
document.getElementById("endTime").value,






fee:

document.getElementById("fee").value,






status:

document.getElementById("status").value



};








if(doctor.name===""){


alert(
"Enter Doctor Name"
);


return;


}if(editDoctorIndex!==-1){


let doctorId = doctors[editDoctorIndex].id;


fetch(
`http://localhost:5000/api/doctors/${doctorId}`,
{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name:doctor.name,
email:doctor.email,
phone:doctor.phone,
specialization:doctor.specialization,
department:doctor.department,
fee:doctor.fee,
status:doctor.status,
available_days: doctor.days.join(", "),
timing: doctor.timing,
photo: doctor.photo
})

}
)
.then(res=>res.json())
.then(data=>{

alert(data.message);

editDoctorIndex=-1;

loadDoctors();

closeDoctorModal();

});


return;


}
fetch(
"http://localhost:5000/api/doctors/add",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name:doctor.name,
email:doctor.email,
password:doctor.password,
phone:doctor.phone,
specialization:doctor.specialization,
department:doctor.department,
fee:doctor.fee,
status:doctor.status,
available_days:doctor.days.join(", "),
timing:doctor.timing,
photo:doctor.photo

})

}
)
.then(res=>res.json())
.then(data=>{

alert(data.message);

loadDoctors();

closeDoctorModal();

})
.catch(error=>{

console.log(error);

alert("Doctor Add Failed");

});
displayDoctors();


closeDoctorModal();



}
// EDIT DOCTOR


function editDoctor(index){



let d =

doctors[index];



editDoctorIndex=index;




document.getElementById("doctorName").value=d.name;


document.getElementById("doctorEmail").value=d.email;
document.getElementById("doctorPhone").value=d.phone;


document.getElementById("doctorPhoto").value="";


document.getElementById("specialization").value=d.specialization;


document.getElementById("department").value=d.department;


document.getElementById("fee").value=d.fee;


document.getElementById("status").value=d.status;






openDoctorModal();



}









// DELETE
async function deleteDoctor(index){

if(confirm("Delete Doctor?")){


let doctorId = doctors[index].id;


await fetch(

`http://localhost:5000/api/doctors/${doctorId}`,

{
method:"DELETE"
}

);



alert("Doctor Deleted Successfully");


loadDoctors();


}

}
// SEARCH


let search =

document.getElementById(
"searchDoctor"
);





if(search){



search.addEventListener(

"keyup",

function(){



let value=this.value.toLowerCase();





document

.querySelectorAll("#doctorBody tr")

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



}

);



}









// CLEAR FORM


function clearDoctorForm(){



document

.querySelectorAll("#doctorModal input")

.forEach(input=>{



if(input.type==="checkbox")

input.checked=false;


else

input.value="";


});





editDoctorIndex=-1;



}
// DISPLAY DOCTORS

function displayDoctors(){

let body=document.getElementById("doctorBody");

if(!body)
return;


body.innerHTML="";


doctors.forEach((doc,index)=>{


body.innerHTML += `

<tr>

<td>
${doc.id}
</td>

<td>
${doc.name}
</td>


<td>
${doc.specialization}
</td>


<td>
${doc.department}
</td>
<td>
₹${doc.fee}
</td>


<td>
${doc.status}
</td>

<td>
${doc.available_days || "-"}
</td>


<td>
${doc.timing || "-"}
</td>
<td>

<img src="../assets/${doc.photo || 'doctor1.png'}"

width="50"

height="50"

style="border-radius:50%;object-fit:cover">

</td>

<button class="edit"
onclick="editDoctor(${index})">

Edit

</button>


<button class="delete"
onclick="deleteDoctor(${index})">

Delete

</button>

</td>


</tr>

`;

});


}