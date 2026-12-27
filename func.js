const whiteSpaceToggle = document.querySelector("#ignoreWhitespace");

function countLetters(text){
    let characterCounts = new Map;
    for(let char of text){
        if(whiteSpaceToggle.checked && char.trim() == ""){
            continue;
        }
        if(characterCounts.has(char)){
            characterCounts.set(char, characterCounts.get(char) + 1);
        }
        else{
            characterCounts.set(char, 1);
        }
    }
    return characterCounts;
}

function update(){
    let input = document.getElementById("input").value;
    let characterCounts = countLetters(input);
    xArray = Array.from(characterCounts.keys()).sort((a,b)=>characterCounts.get(b) - characterCounts.get(a));
    yArray = Array.from(characterCounts.values()).sort((a,b)=>b-a);
    data[0] = {
        x:xArray,
        y:yArray,
        type:"bar"};
    Plotly.redraw("diagram", data, layout);
}

var xArray;
var yArray;
var data = [{
x:xArray,
y:yArray,
type:"bar",
}];

const layout = {title:"Characters", yaxis: {rangemode: 'nonnegative', autorange: true, showline: true}, width: `${document.querySelector('.wrapper').scrollWidth * 0.4}`, height: `${document.querySelector('.wrapper').scrollHeight * 0.5}`};

Plotly.newPlot("diagram", data, layout);