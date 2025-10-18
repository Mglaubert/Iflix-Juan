let senhah = document.getElementById("senhah");
let nomeh = document.getElementById("nomeh");
let matriculah = document.getElementById("matriculah");


//consumindo a api

const tbody = document.querySelector("#usuarios tbody");
tbody.innerHTML = "";

fetch('http://localhost:3000')
  .then(res => res.json())
  .then(data => {
    data.forEach(usuario => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${usuario.matricula}</td>
        <td>${usuario.nome}</td>
        <td>${usuario.senha}</td>
      `;
      tbody.appendChild(tr);
    });
  })
  .catch(err => console.log(err));
