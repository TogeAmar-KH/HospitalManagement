
document.addEventListener("DOMContentLoaded",()=>{

    const tableBody=document.getElementById("doctor-table");

    tableBody.innerHTML = '<tr rowspan="8"><td colspan="9">Loading doctors...</td></tr>';
    
    fetch('http://localhost:5700/getDoctors/')
    .then(Response=>{
        if(!Response.ok){
            tableBody.innerHTML='<tr><td colspan="9">Some Error Happened...</td></tr>';
        }
        else{
            return Response.json();
        }
    }).then(doctor=>{
        tableBody.innerHTML='';

        if(doctor.length===0){
            tableBody.innerHTML='its empty';
        }

        doctor.forEach(element => {
           const dob = new Date(element.dob).toISOString().split('T')[0];
                console.log(element);
                const row = document.createElement('tr');
                // Use template literal to build the HTML for the row
                // This is much easier than creating each <td> one by one
                row.innerHTML = `
                    <td>${element.first_name}</td>
                    <td>${element.last_name}</td>
                    <td>${element.gender}</td>
                    <td>${dob}</td>
                    <td>${element.phone}</td>
                    <td>${element.email}</td>
                    <td>${element.clinic_id}</td>
                    <td>${element.experience_years}</td>
                    <td>${element.consultation_fee}</td>
                `;

                // Add the new row to the table body
                tableBody.appendChild(row);
        });
    })
    .catch(error => {
            console.error('Error fetching doctors:', error);
            // Show an error message in the table
            tableBody.innerHTML = '<tr><td colspan="9">Error loading data. Is the server running?</td></tr>';
        });
});