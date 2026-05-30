async function calculate(){

    const expression =
    document.getElementById("expression").value;

    const response =
    await fetch(
        "http://localhost:5000/calculate",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                expression
            })
        }
    );

    const data =
    await response.json();

    document.getElementById("result")
.innerText = data.result;

    loadHistory();
}
async function loadHistory(){

    const response =
    await fetch(
        "http://localhost:5000/history"
    );

    const data =
    await response.json();

    const history =
    document.getElementById("history");

    history.innerHTML = "";

    data.forEach(item=>{

        history.innerHTML +=
        `<li>
            ${item.expression}
            = ${item.result}
        </li>`;
    });
}

loadHistory();
function appendValue(value){

    document.getElementById("expression").value += value;

}

function clearInput(){

    document.getElementById("expression").value = "";

    document.getElementById("result").innerText = "0";

}