const inpEl = document.getElementById("inp");
const tableGene = document.getElementById("tableGene");
const outputEl = document.getElementById("output");
const Xtable = document.getElementById("Xtable")

tableGene.addEventListener("click", function () {
    let n = inpEl.value;
    let result = "";
    Xtable.innerText = " Table of" + n;
    for (let i = 1; i < 11; i++) {

        result += `
         <tr>
            <td>${n}</td>
            <td>x</td>
            <td>${i}</td>
            <td>=</td>
            <td>${i * n}</td>
        </tr>`;
    }

    outputEl.innerHTML = result;
});
