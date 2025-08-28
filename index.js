// const tbody=document.querySelector("#tbody");


// let row= ``

// const userData=[
//     {
//         id:1,
//         age:25,
//         name:"Roy",
//         city:"Dhaka",
//         phone:"+880179897"
//     },
//     {
//         id:2,
//         age:30,
//         name:"Joy",
//         city:"Rangpur",
//         phone:"+880179897"
//     },
//     {
//         id:3,
//         age:10,
//         name:"Dip",
//         city:"Rajshahi",
//         phone:"+880179897"
//     }
// ]

// userData.forEach((item,index)=>{
//     const{id,name,age,city,phone}=item

// let newRow=`
//  <tr>
//             <td>${id}</td>
//             <td>${age}</td>
//             <td>${name}</td>
//             <td>${city}</td>
//             <td>${phone}</td>
//         </tr>

// `
// age >=18 ? row+=newRow :null

// })
// tbody.innerHTML=row


//

//=====MAP========

// const table = document.querySelector("table");
// const tbody = document.createElement("tbody");


// let row = ``


// const userData = [
//     {
//         id: 1,
//         age: 25,
//         name: "Roy",
//         city: "Dhaka",
//         phone: "+880179897"
//     },
//     {
//         id: 2,
//         age: 30,
//         name: "Joy",
//         city: "Rangpur",
//         phone: "+880179897"
//     },
//     {
//         id: 3,
//         age: 10,
//         name: "Dip",
//         city: "Rajshahi",
//         phone: "+880179897"
//     },
//     {
//         id: 4,
//         age: 20,
//         name: "Bip",
//         city: "Rajshahi",
//         phone: "+880179897"
//     },
// ]

// function createTable() {
//     userData.map((item, index) => {
//         const tr = document.createElement("tr");
//         const values=Object.values(item);
//         console.log(values);
        
//        for (let i = 0; i <values.length ; i++) {
//         const td = document.createElement("td")
//         td.innerText = values[i]

//         tr.appendChild(td)
//         tbody.appendChild(tr)
        
//        }
//     })
// }
// createTable()
// table.appendChild(tbody)



//Form============

// const table = document.querySelector("table");
// const tbody = document.createElement("tbody");
// const addData = document.querySelector("#addData");


// let row = ``



// const userData = [
//     {
//         id: 1,
//         age: 25,
//         name: "Roy",
//         city: "Dhaka",
//         phone: "+880179897"
//     },
   
// ];


// function createTable(e) {
//     console.log(e);
    
//     e.preventDefault();  //page reload off kore daoa ae kaj
//     userData.map((item, index) => {
//         const tr = document.createElement("tr");
//         const values=Object.values(item);
//         console.log(values);
        
//        for (let i = 0; i <values.length ; i++) {
//         const td = document.createElement("td")
//         td.innerText = values[i]

//         tr.appendChild(td)
//         tbody.appendChild(tr)
        
//        }
//     });
//     table.appendChild(tbody)
// }
// addData.addEventListener("click",createTable)


//================table project js forEach==========


// const table = document.querySelector("table");
// const addData = document.querySelector("#addData");
// const form = document.querySelector("form");

// const tbody = document.createElement("tbody");
// table.appendChild(tbody);

// let userData = [];
// let idCounter = 1;

// function createTable(e) {
//   e.preventDefault(); // stop page reload

//   // get form values
//   const age = form.age.value.trim();
//   const name = form.name.value.trim();
//   const city = form.city.value.trim();
//   const email = form.email.value.trim();
  

//   if (!age || !name || !city || !email ) {
//     alert("Please fill all fields!");
//     return;
//   }

//   // push new object into userData
//   userData.push({
//     id: idCounter++,
//     age,
//     name,
//     city,
//     email,
    
//   });

//   // clear tbody (avoid duplicates)
//   tbody.innerHTML = "";

//   // render all rows again
//   userData.forEach(item => {
//     const tr = document.createElement("tr");

//     Object.values(item).forEach(val => {
//       const td = document.createElement("td");
//       td.textContent = val;
//       tr.appendChild(td);
//     });

//     tbody.appendChild(tr);
//   });

//   // reset form
//   form.reset();
// }

// addData.addEventListener("click", createTable);


//===================table Project Map==========


// const table = document.querySelector("table");
// const addData = document.querySelector("#addData");
// const form = document.querySelector("form");

// const tbody = document.createElement("tbody");
// table.appendChild(tbody);

// let userData = [];
// let idCounter = 1;

// function createTable(e) {
//   e.preventDefault(); // prevent reload

//   // get form values
//   const age = form.age.value.trim();
//   const name = form.name.value.trim();
//   const city = form.city.value.trim();
//   const email = form.email.value.trim();

//   if (!age || !name || !city || !email) {
//     alert("Please fill all fields!");
//     return;
//   }

//   // push new entry into array
//   userData.push({
//     id: idCounter++,
//     age,
//     name,
//     city,
//     email
//   });

//   // clear old table body
//   tbody.innerHTML = "";

//   // render table rows using map()
//   userData.map(item => {
//     const tr = document.createElement("tr");

//     Object.values(item).map(val => {
//       const td = document.createElement("td");
//       td.textContent = val;
//       tr.appendChild(td);
//     });

//     tbody.appendChild(tr);
//   });

//   // reset form
//   form.reset();
// }

// addData.addEventListener("click", createTable);


//=============Table Project While============

const table = document.querySelector("table");
const addData = document.querySelector("#addData");
const form = document.querySelector("form");

const tbody = document.createElement("tbody");
table.appendChild(tbody);

let userData = [];
let idCounter = 1;

function createTable(e) {
  e.preventDefault(); // stop reload

  // get form values
  const age = form.age.value.trim();
  const name = form.name.value.trim();
  const city = form.city.value.trim();
  const email = form.email.value.trim();

  if (!age || !name || !city || !email) {
    alert("Please fill all fields!");
    return;
  }

  // push new entry into array
  userData.push({
    id: idCounter++,
    age,
    name,
    city,
    email
  });

  // clear tbody before re-render
  tbody.innerHTML = "";

  // render rows with while loop
  let i = 0;
  while (i < userData.length) {
    const tr = document.createElement("tr");
    const values = Object.values(userData[i]);

    let j = 0;
    while (j < values.length) {
      const td = document.createElement("td");
      td.textContent = values[j];
      tr.appendChild(td);
      j++;
    }

    tbody.appendChild(tr);
    i++;
  }

  // reset form
  form.reset();
}

addData.addEventListener("click", createTable);





