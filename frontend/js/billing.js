// ======================================
// ADMIN BILLING DYNAMIC SYSTEM
// ======================================


// OPEN MODAL

function openBillModal(){

document.getElementById("billModal").style.display="flex";

}



// CLOSE MODAL

function closeBillModal(){

document.getElementById("billModal").style.display="none";

clearBillForm();

}




// SAVE BILL

async function saveBill(){


let patient_id =
Number(document.getElementById("patientId").value);


let doctor_id =
Number(document.getElementById("doctorId").value);



let consultation_fee =
Number(document.getElementById("consultation").value) || 0;


let test_charge =
Number(document.getElementById("testCharge").value) || 0;


let medicine_charge =
Number(document.getElementById("medicineCharge").value) || 0;


let treatment_charge =
Number(document.getElementById("treatmentCharge").value) || 0;



if(!patient_id || !doctor_id){

alert("Enter Patient ID and Doctor ID");

return;

}



try{


let response = await fetch(

"http://localhost:5000/api/billing/generate",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

patient_id,

doctor_id,

consultation_fee,

test_charge,

medicine_charge,

treatment_charge

})

}

);



let result = await response.json();



alert(result.message);



closeBillModal();


loadBills();



}


catch(error){


console.log(error);


alert("Bill Generation Failed");


}


}






// CLEAR FORM

function clearBillForm(){


document
.querySelectorAll(
"#billModal input"
)

.forEach(input=>{


input.value="";


});


}
// ======================================
// LOAD ALL BILLS FOR ADMIN
// ======================================


async function loadBills(){


try{


let response = await fetch(

"http://localhost:5000/api/billing"

);



let bills = await response.json();



let body =
document.getElementById("billBody");



if(!body)
return;



body.innerHTML="";



bills.forEach(bill=>{


body.innerHTML += `

<tr>


<td>
${bill.bill_id}
</td>


<td>
${bill.patient_name}
</td>


<td>
${bill.doctor_name}
</td>


<td>
₹${bill.consultation_fee}
</td>


<td>
₹${bill.test_charge}
</td>


<td>
₹${bill.medicine_charge}
</td>


<td>
₹${bill.treatment_charge}
</td>


<td>
₹${bill.total_amount}
</td>


<td>
${bill.payment_status}
</td>
<td>

<button class="view"

onclick='viewBill(${JSON.stringify(bill)})'>

View

</button>


<button class="delete"

onclick="deleteBill(${bill.bill_id})">

Delete

</button>


</td>

</tr>

`;



});



}

catch(error){


console.log(error);


alert("Failed to load bills");


}


}






// PAGE LOAD

window.onload=function(){

loadBills();

};






// ======================================
// VIEW BILL
// ======================================


function viewBill(bill){


let modal =
document.getElementById("viewBillModal");


let details =
document.getElementById("viewBillDetails");



details.innerHTML = `


<h3>
Invoice #${bill.bill_id}
</h3>



<p>
Patient Name :
${bill.patient_name}
</p>



<p>
Doctor Name :
${bill.doctor_name}
</p>



<hr>



<p>
Consultation Fee :
₹${bill.consultation_fee}
</p>



<p>
Test Charge :
₹${bill.test_charge}
</p>



<p>
Medicine Charge :
₹${bill.medicine_charge}
</p>



<p>
Treatment Charge :
₹${bill.treatment_charge}
</p>



<h2>
Total Amount :
₹${bill.total_amount}
</h2>



<p>
Payment Status :
${bill.payment_status}
</p>



<p>
Date :
${new Date(bill.bill_date).toLocaleDateString()}
</p>


`;



modal.style.display="flex";


}




// CLOSE VIEW

function closeViewBill(){


document.getElementById(
"viewBillModal"
).style.display="none";


}
// ======================================
// DELETE BILL
// ======================================

async function deleteBill(id){


let confirmDelete =
confirm("Delete this bill?");


if(!confirmDelete)
return;



try{


let response = await fetch(

"http://localhost:5000/api/billing/"+id,

{

method:"DELETE"

}

);



let result = await response.json();



alert(result.message);



loadBills();



}


catch(error){


console.log(error);


alert("Delete Failed");


}


}