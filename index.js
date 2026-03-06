const content=document.querySelector("#content");
const submit=document.querySelector("#add");

//POST API
submit.addEventListener("click", () => {
  const product = {
    itemName: document.querySelector("#itemName").value,
    unitPrice: document.querySelector("#category").value,
    quantity: document.querySelector("#quantity").value,
    supplier: document.querySelector("#location").value,
  };
  fetch("https://products-janrey.onrender.com/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  }).catch((error) => {
    console.log(error);
  });
  alert("Product added successfully");
  location.reload();
});


window.addEventListener('load', ()=>{
    getUsers();
})

function getUsers(){
    let html=""
    //FETCH API
    fetch('http://localhost:7000/api/users',{mode:'cors'})
    .then(response=>{
        console.log(response);
        return response.json();
    })
    .then(data=>{
        console.log(data);
        data.forEach(element=>{
            html+=`<li> ${element.first_name} ${element.last_name}</li>`
        })

        content.innerHTML=html;
    })
    .catch(error=>{
        console.log(error);
    })
}