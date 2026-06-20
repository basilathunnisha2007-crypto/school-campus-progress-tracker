function login(event){
 event.preventDefault();

 let role=document.getElementById("role").value;
 let username=document.getElementById("username").value;
 let password=document.getElementById("password").value;

 if(role==="admin"){
     window.location.href="admin.html?username="+encodeURIComponent(username);
 }

 else if(role==="faculty"){
     window.location.href="faculty.html?username="+encodeURIComponent(username);
 }

 else if(role==="student"){
     window.location.href="student.html?username="+encodeURIComponent(username);
 }

 else if(role==="parent"){
     window.location.href="parent.html?username="+encodeURIComponent(username);
 }

 else{
     alert("Select role");
 }
}
const ctx =
document.getElementById('marksChart');

if(ctx){

new Chart(ctx, {

type: 'bar',

data: {

labels: [
'Maths',
'Science',
'English',
'Computer'
],

datasets: [{

label: 'Marks',

data: [90,85,88,95]

}]
}

});

}