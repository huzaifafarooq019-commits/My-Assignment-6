let signal = prompt("Trafic light ka color enter karen (Red,Yellow,Green):");
let action = (signal === "Red") ? "Stop" :
             (signal === "Yellow") ? "Get Ready" :
             (signal === "Green") ? "Go" : "Invailed Signal";
             alert(action);