
 let result=document.createElement("p1");
 let count=0;
 let result2=document.createElement("p2");

document.getElementById("add").addEventListener("click", function(event) {

    // getting the user input from the text area  
    let list = document.getElementById("item").value.toLowerCase();

    if(list === "") {
        alert("Please enter an item to add to the list");
        return;
    }

    // creating a new list item
    let li = document.createElement("li");
    li.textContent = list;

    document.getElementById("list").appendChild(li);

    // clear input
    document.getElementById("item").value = "";

    // showing what the user is buying
      /*result.textContent = `${list}`;
    result.style.color = "red";
    document.getElementById("result").appendChild(result);*/
    
  updateColors();

});

 document.getElementById("remove").addEventListener("click", function() {
// getting the user input from the text area
    let list = document.getElementById("item").value.toLowerCase();
    if(list === "") {
        alert("Please enter an item to remove from the list");
        return;
    }
// selecting all list items and removing the one that matches the user input
    let items = document.querySelectorAll("#list li");
    for(let i = 0; i < items.length; i++) {

        if(items[i].textContent.toLowerCase() === list) {
            items[i].remove();
            break; 
        }

    }

/*let count = document.querySelectorAll("#list ol").length;
document.getElementById("count").textContent = `Total items in the list: ${count}`;*/

   
    result2.innerHTML= ` ${list} <br>`;
    result2.style.color = "red";
    result2.style.fontWeight = "bold";
    document.getElementById("result").appendChild(result2);

    count++;


    result.textContent= `${count} item removed`;
    result.style.color = "green";
    result.style.fontWeight = "bold";
   
    document.getElementById("result").appendChild(result);



});

function updateColors() {
// selecting all list items and updating their background color
    let items = document.querySelectorAll("#list li");

    for (let i = 0; i < items.length; i++) {
// setting the background color of even indexed items to white and odd indexed items to yellow
        if (i % 2 === 0) {
            items[i].style.backgroundColor = "white";
        } else {
            items[i].style.backgroundColor = "yellow";
        }

    }
};