/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const testEl = document.getElementById("test-el")
const groupTwo = document.getElementById("group-two")
const groupThree = document.getElementById("group-three")





convertBtn.addEventListener("click", function() {

    render()

})

function render () {
    
    let  myUnit = inputEl.value
    const meterstoFeet =  3.281
    const literstoGallon = 0.264
    const kilogramstoPounds =  2.204
    

    testEl.innerHTML = `
                        <label id="test-el">Length (Meter/Feet)</label>
                        <p> ${myUnit} meters = ${(myUnit * meterstoFeet).toFixed(2)} feet | ${myUnit} feet = ${(myUnit / meterstoFeet).toFixed(2)} meters </p>
                        `
    
    groupTwo.innerHTML = `
                            <label id="group-two">Volume (Liters/Gallons)</label>
                            <p> ${myUnit} liters = ${(myUnit * literstoGallon).toFixed(2)} gallon | ${myUnit} gallons = ${(myUnit / literstoGallon).toFixed(2)} liter </p>
                          `
      
    groupThree.innerHTML = `
                            <label id="group-three">Mass (Kilograms/Pounds)</label>
                            <p> ${myUnit} kilograms = ${(myUnit * kilogramstoPounds).toFixed(2)} pounds| ${myUnit} pounds = ${(myUnit / kilogramstoPounds).toFixed(2)} kilogram </p>
                            `
}



