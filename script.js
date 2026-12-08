const searchArea = document.getElementById("search-area");

const saarchInput = document.createElement("input");

saarchInput.type = "text";
saarchInput.placeholder = "旧車の名前やメーカーを入力";

searchArea.appendChild(saarchInput);

saarchInput.addEventListener("input",function(){
    const keyword = saarchInput.value.toLowerCase();

    const cars = document.querySelectorAll("#car-list li");

    cars.forEach(function(car){
        const carName = car.textContent.toLowerCase();

    if(carName.includes(keyword)){
        car.style.display = "";
    }else{
        car.style.display = "nome";
    }
    });
});