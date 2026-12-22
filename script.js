
let subjects = [];


const subjectName =
    document.getElementById("subjectName");

const coefficient =
    document.getElementById("coefficient");

const hasDW =
    document.getElementById("hasDW");

const hasPW =
    document.getElementById("hasPW");

const addSubjectButton =
    document.getElementById("addSubjectButton");

const subjectsTable =
    document.getElementById("subjectsTable");

const gradesTable =
    document.getElementById("gradesTable");

const calculateButton =
    document.getElementById("calculateButton");

const generalAverage =
    document.getElementById("generalAverage");



let editingIndex = -1;


function addSubject() {

    const name = subjectName.value;

    const coef = Number(coefficient.value);

    const dw = hasDW.checked;

    const pw = hasPW.checked;


    // Create subject

    const subject = {

        name: name,

        coefficient: coef,

        hasDW: dw,

        hasPW: pw,

        td: null,

        tp: null,

        exam: null,

        average: null
    };


    

    if (editingIndex === -1) {

        subjects.push(subject);

    }


    

    else {

        // Keep old grades

        subject.td =
            subjects[editingIndex].td;

        subject.tp =
            subjects[editingIndex].tp;

        subject.exam =
            subjects[editingIndex].exam;

        subject.average =
            subjects[editingIndex].average;


        // Replace old subject

        subjects[editingIndex] = subject;


        // Exit editing mode

        editingIndex = -1;

        addSubjectButton.textContent =
            "Add Subject";
    }


    // Update tables

    displaySubjects();

    createGradesTable();


    // Clear form

    subjectName.value = "";

    coefficient.value = "";

    hasDW.checked = false;

    hasPW.checked = false;
}




addSubjectButton.addEventListener(
    "click",
    addSubject
);


function displaySubjects() {

    subjectsTable.innerHTML = "";


    for (let i = 0; i < subjects.length; i++) {

        const subject = subjects[i];


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${subject.name}
            </td>

            <td>
                ${subject.coefficient}
            </td>

            <td>
                ${subject.hasDW ? "Yes" : "No"}
            </td>

            <td>
                ${subject.hasPW ? "Yes" : "No"}
            </td>

            <td>

                <button
                    onclick="editSubject(${i})"
                >
                    Edit
                </button>

                <button
                    onclick="deleteSubject(${i})"
                >
                    Delete
                </button>

            </td>
        `;


        subjectsTable.appendChild(row);
    }
}




function createGradesTable() {

    gradesTable.innerHTML = "";


    for (let i = 0; i < subjects.length; i++) {

        const subject = subjects[i];


        const row =
            document.createElement("tr");


        

        const dwValue =
            subject.td !== null
                ? subject.td
                : "";


        

        const pwValue =
            subject.tp !== null
                ? subject.tp
                : "";


        

        const examValue =
            subject.exam !== null
                ? subject.exam
                : "";


        
        const averageValue =
            subject.average !== null
                ? subject.average.toFixed(2)
                : "-";


        row.innerHTML = `

            <td>
                ${subject.name}
            </td>

            <td>
                ${subject.coefficient}
            </td>


            <!-- DW -->

            <td>

                ${
                    subject.hasDW

                    ?

                    `
                    <input
                        type="number"
                        class="dw-mark"
                        min="0"
                        max="20"
                        step="0.01"
                        value="${dwValue}"
                    >
                    `

                    :

                    "-"
                }

            </td>


            <!-- PW -->

            <td>

                ${
                    subject.hasPW

                    ?

                    `
                    <input
                        type="number"
                        class="pw-mark"
                        min="0"
                        max="20"
                        step="0.01"
                        value="${pwValue}"
                    >
                    `

                    :

                    "-"
                }

            </td>


            <!-- EXAM -->

            <td>

                <input
                    type="number"
                    class="exam-mark"
                    min="0"
                    max="20"
                    step="0.01"
                    value="${examValue}"
                >

            </td>


            <!-- AVERAGE -->

            <td class="average">

                ${averageValue}

            </td>

        `;


        gradesTable.appendChild(row);
    }
}




function calculateSubjectAverage(
    dw,
    pw,
    exam,
    hasDW,
    hasPW
) {


    if (hasDW && hasPW) {

        return (
            ((dw + pw) / 2) * 0.4
            +
            exam * 0.6
        );
    }


    
    else if (hasDW && !hasPW) {

        return (
            dw * 0.4
            +
            exam * 0.6
        );
    }


    else if (!hasDW && hasPW) {

        return (
            pw * 0.4
            +
            exam * 0.6
        );
    }


    else {

        return exam;
    }
}



function calculateAllAverages() {

    const rows =
        gradesTable.querySelectorAll("tr");


    for (let i = 0; i < rows.length; i++) {

        const row = rows[i];


    

        let dw = 0;


        if (subjects[i].hasDW) {

            dw =
                Number(
                    row.querySelector(".dw-mark").value
                );
        }


    

        let pw = 0;


        if (subjects[i].hasPW) {

            pw =
                Number(
                    row.querySelector(".pw-mark").value
                );
        }


    

        const exam =
            Number(
                row.querySelector(".exam-mark").value
            );


        

        const average =
            calculateSubjectAverage(
                dw,
                pw,
                exam,
                subjects[i].hasDW,
                subjects[i].hasPW
            );



        subjects[i].td = dw;

        subjects[i].tp = pw;

        subjects[i].exam = exam;

        subjects[i].average = average;


    

        row.querySelector(".average").textContent =
            average.toFixed(2);
    }
}



function calculateGeneralAverage() {

    let total = 0;

    let totalCoefficients = 0;


    for (let i = 0; i < subjects.length; i++) {

        const subject = subjects[i];


        const average = subject.average;


        total =
            total
            +
            average * subject.coefficient;


        totalCoefficients =
            totalCoefficients
            +
            subject.coefficient;
    }


    if (totalCoefficients === 0) {

        generalAverage.textContent = "-";

        return;
    }


    const result =
        total / totalCoefficients;


    generalAverage.textContent =
        result.toFixed(2);
}



calculateButton.addEventListener(
    "click",
    function() {

        calculateAllAverages();

        calculateGeneralAverage();

    }
);



function editSubject(index) {

    const subject = subjects[index];


    // Put information into form

    subjectName.value =
        subject.name;

    coefficient.value =
        subject.coefficient;

    hasDW.checked =
        subject.hasDW;

    hasPW.checked =
        subject.hasPW;


    // Remember subject being edited

    editingIndex = index;


    // Change button

    addSubjectButton.textContent =
        "Save Changes";
}



function deleteSubject(index) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this subject?"
        );


    if (!confirmed) {

        return;
    }


    // Delete subject

    subjects.splice(index, 1);


    // Exit editing mode

    editingIndex = -1;

    addSubjectButton.textContent =
        "Add Subject";


    // Update tables

    displaySubjects();

    createGradesTable();


    // Update general average

    if (subjects.length === 0) {

        generalAverage.textContent = "-";

    }

    else {

        calculateAllAverages();

        calculateGeneralAverage();
    }
}

function sortSubjects(order) {
    if (order === "az") {
        subjects.sort((a, b) => a.name.localeCompare(b.name));
    } 
    else if (order === "za") {
        subjects.sort((a, b) => b.name.localeCompare(a.name));
    }

    displaySubjects();
}