"use strict";

const selectedDropDown = document.getElementById("options");
const selectedColour = document.getElementById("colour-picker");
const getBtn = document.getElementById("btn");
const colourContainer = document.getElementById("color-container");
const footerContainer = document.getElementById("footer-container");

getBtn.addEventListener("click", getColours);

function getColours() {
  fetch(
    `https://www.thecolorapi.com/scheme?hex=${selectedColour.value.slice(
      1
    )}&mode=${selectedDropDown.value}&count=5`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    }
  )
    .then((res) => res.json())
    .then((data) => {
      console.log(data);

      let html = "";
      let footerHtml = "";

      data.colors.map(function (colour) {
        html += `
            <div class="test" style="background-color: ${colour.hex.value}"></div>
      `;
        footerHtml += `<div class="footer-name" style="color: ${colour.hex.value}"><p>${colour.hex.value}</p></div>`;
      });
      colourContainer.innerHTML = html;
      footerContainer.innerHTML = footerHtml;
    });
}
