document.getElementById("Execute").addEventListener("click", function(event) {
    event.preventDefault();
    // getting the user input from the text area
    let sentence = document.getElementById("sentence").value;
    //splitting the sentence into words 
    let words = sentence.split(" ");
    document.getElementById("words").innerHTML;

   /* let underline="";
    for(let i=0; i<sentence.length; i++){
        underline += "<u>" + sentence[i] + "</u>";
    }*/
   

//removing characters from the sentence
    let sentenceWithout=sentence.replace(/[.,;:!?]/g, "");
    

    //counting the number of words in the sentence
    let count = words.length;
    document.getElementById("count").innerHTML = count;
   

    document.getElementById("sent-count").value = count;

    let output = `The sentence is: ${sentence} <br> The sentence without characters is: ${sentenceWithout} <br> The number of words in the sentence is: ${count} <br> This is the splitted sentence: <u>${words}</u>`;
    document.getElementById("count").innerHTML = output;
});