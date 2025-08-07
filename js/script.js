let btn = document.querySelector('.btn');
let error = document.querySelector(".err");
let emplist = document.querySelector(".empty");

btn.addEventListener('click', () => {
    //getting the element
    let name = document.querySelector('#Sname');
    let roll = document.querySelector("#roll");
    let id = document.querySelector("#id");
    let clss = document.querySelector("#cls");
    let age = document.querySelector("#age");
    if (!name.value || !roll.value || !id.value || !clss.value || !age.value) {
        return error.innerHTML = "Al field must be filled";
    }
    error.innerHTML = '';
   
    //constructing student
    const student = {
        sname: name.value,
        sroll: roll.value,
        sid: id.value,
        sclass: clss.value,
        sage:age.value,

    }
    name.value = '';
    roll.value = '';
    id.value = '';
    clss.value = '';
    age.value = '';
    //construct student array
    let studentlist = [];

    studentlist.push(student);

    //creating function rendering student

    let allstudent = document.querySelector(".allcard");

    function renderStudent() {
      studentlist.forEach((value) => {
            let name = value.sname;
            let roll = value.sroll;
            let id = value.sid;
            let cls = value.sclass;
            let age = value.sage;

            let singlecardstudent = document.createElement("div");
            allstudent.appendChild(singlecardstudent);
            singlecardstudent.classList.add("stucard");
            singlecardstudent.innerHTML += `
            <ul class="stuinfo">
                        <li>Name : ${name}</li>
                        <li>Roll : ${roll}</li>
                        <li>ID : ${id}</li>
                        <li>Class : ${cls}</li>
                        <li>Age : ${age}</li>
                    </ul>`


        })

        emplist.innerHTML = "";

    }

    renderStudent();

    
})