/* =====================================
   SIDDHI LIFECARE
   DOCTOR NOTIFICATION SYSTEM
===================================== */



// LOAD NOTIFICATIONS

function loadDoctorNotifications(){



let notifications =

JSON.parse(
localStorage.getItem("doctorNotifications")
)

|| [];





let count =

document.getElementById(
"notificationCount"
);





if(count){

count.innerHTML =
notifications.length;


if(notifications.length > 0){

count.style.display="flex";

}

else{

count.style.display="none";

}


}






let list =

document.getElementById(
"doctorNotificationList"
);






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
No new updates available.
</p>

</div>

`;

return;


}






notifications.reverse().forEach(item=>{



list.innerHTML +=`


<div class="doctor-appointment-card">


<div>


<h3>
${item.title}
</h3>


<p>
${item.message}
</p>


<small>
${item.time}
</small>


</div>


</div>


`;



});




}





}









// ADD NEW NOTIFICATION


function addDoctorNotification(title,message){



let notifications =

JSON.parse(
localStorage.getItem("doctorNotifications")
)

|| [];






notifications.push({


title:title,


message:message,


time:
new Date().toLocaleString()


});







localStorage.setItem(

"doctorNotifications",

JSON.stringify(notifications)

);







loadDoctorNotifications();



}









// OPEN NOTIFICATION PANEL


function openNotifications(){



let panel =

document.getElementById(
"notificationPanel"
);




if(panel){

panel.style.display="block";

}



loadDoctorNotifications();


}








// CLOSE PANEL


function closeNotifications(){



let panel =

document.getElementById(
"notificationPanel"
);




if(panel){

panel.style.display="none";

}


}









// PAGE LOAD


document.addEventListener(
"DOMContentLoaded",
function(){


loadDoctorNotifications();


});