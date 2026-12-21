/* =====================================
   SIDDHI LIFECARE
   DEPARTMENT MANAGEMENT
===================================== */


let departments = [];

let editDepartmentIndex = -1;


// ===============================
// PAGE LOAD
// ===============================

document.addEventListener(
"DOMContentLoaded",
function(){

loadDepartments();

}
);



// ===============================
// LOAD DEPARTMENTS FROM DATABASE
// ===============================

async function loadDepartments(){

try{


let response = await fetch(
"http://localhost:5000/api/departments"
);


departments = await response.json();



displayDepartments();



}

catch(error){

console.log("Department Load Error:",error);

}



}



// ===============================
// OPEN MODAL
// ===============================

function openDepartmentModal(){

document.getElementById("departmentModal")
.style.display="flex";

}




// ===============================
// CLOSE MODAL
// ===============================

function closeDepartmentModal(){

document.getElementById("departmentModal")
.style.display="none";


clearDepartmentForm();

}




// ===============================
// SAVE DEPARTMENT
// ===============================

async function saveDepartment(){


let name =
document.getElementById("departmentName").value.trim();


let description =
document.getElementById("departmentDescription").value.trim();



if(name===""){

alert("Enter Department Name");

return;

}



try{


let response = await fetch(

"http://localhost:5000/api/departments/add",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

department_name:name,

description:description

})

}

);



let data = await response.json();



alert(data.message);



closeDepartmentModal();



loadDepartments();



}


catch(error){


console.log(error);


alert("Department Add Failed");


}


}




// ===============================
// DISPLAY DEPARTMENTS
// ===============================


function displayDepartments(){


let body =
document.getElementById("departmentBody");


if(!body)
return;



body.innerHTML="";



departments.forEach((dep,index)=>{


body.innerHTML += `


<tr>


<td>
${dep.id}
</td>


<td>
${dep.name}
</td>


<td>
${dep.description || ""}
</td>


<td>


<button 
class="delete"
onclick="deleteDepartment(${dep.id})">

Delete

</button>


</td>


</tr>


`;


});


}




// ===============================
// DELETE
// ===============================


async function deleteDepartment(id){


if(confirm("Delete Department?")){


await fetch(

`http://localhost:5000/api/departments/${id}`,

{

method:"DELETE"

}

);



alert("Department Deleted");


loadDepartments();


}


}




// ===============================
// CLEAR FORM
// ===============================

function clearDepartmentForm(){


document.getElementById("departmentName").value="";


document.getElementById("departmentDescription").value="";


}