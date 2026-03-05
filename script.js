const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const addBtn = document.getElementById("btn");
const message = document.getElementById("message");
const error = document.getElementById("error");
const success = document.getElementById("success");
const container2 = document.getElementById("container2")

let employees = [];
let id = 1;

addBtn.addEventListener('click',function(){
    const name = nameInput.value;
    const profession = professionInput.value;
    const ageValue = ageInput.value;

    if(name === "" || profession === "" || ageValue === "" ){
       error.innerText = "Error: Please Make sure All the fields are filled before adding in an employee!";
       success.innerText="";
       return;
    }
    const age = Number(ageValue);
    
    const employee = {
        id: id++,
        name: name,
        profession:profession,
        age: age
    };
    employees.push(employee);
    success.innerText = "Success : Employee added";
    error.innerText = "";

    nameInput.value = "";
    professionInput.value = "";
    ageInput.value = "";

    showEmployees();
  

})

function showEmployees(){
    container2.innerHTML = "<p>Added Employees</p>";

    if(employees.length === 0){
        container2.innerHTML += "<p>You have 0 Employees.</p>";
         return;
    }

    employees.forEach(function(emp){
        const row = document.createElement("div");
        row.classList.add("row");
        
        row.innerHTML=`
         <div class="info">
        <span>${emp.id}.</span>
        <span>Name: ${emp.name}</span>
        <span>Profession: ${emp.profession}</span>
        <span>Age: ${emp.age}</span>
    </div>
         <button class="deleteBtn" onclick="deleteEmployee(${emp.id})">
         Delete User</button>`;
        
        container2.appendChild(row);
   
    });

}

function deleteEmployee(id){
    employees = employees.filter(function(emp){
        return emp.id !== id;
    });

    showEmployees();

}
