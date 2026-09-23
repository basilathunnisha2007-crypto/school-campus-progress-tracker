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

Chart.defaults.color = '#e0e0e0';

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

data: [90,85,88,95],

backgroundColor: 'rgba(102, 126, 234, 0.7)',

borderColor: '#8c9eff',

borderWidth: 1

}]
},

options: {

scales: {

x: { grid: { color: '#3a3a52' } },

y: { grid: { color: '#3a3a52' } }

}

}

});

}