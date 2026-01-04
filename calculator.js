      let calculation = "";
      calculation = localStorage.getItem("calculation") || "";
      displayResult(calculation);

      function updateCalculation(value) {
        calculation += value;
        displayResult(calculation);
        // console.log(calculation);
        localStorage.setItem("calculation", calculation);
      }

      function displayResult(calculation) {
        document.querySelector(".js-displayCalculation").innerHTML =
          calculation;
      }