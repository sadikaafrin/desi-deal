function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

getElement("product-box").addEventListener('click', function(e){
  if(e.target.className.includes("card-btn")){
    const cardBtn = e.target;

    const productImg =
      cardBtn.parentNode.parentNode.children[0].children[0].src;
    const productTitle =
      cardBtn.parentNode.parentNode.children[1].children[0].innerText;
    const productPrice =
      cardBtn.parentNode.parentNode.children[1].children[2].children[0]
        .innerText;
    const totalPrice = getElement("total-price").innerText;
    const currentTotal = Number(productPrice) + Number(totalPrice);
    getElement("total-price").innerText = currentTotal;
    const cardContainer = getElement("card-container");
    const newCard = document.createElement("div");
    newCard.innerHTML = `
      <div class="flex justify-between bg-gray-300 rounded-xl p-4">
                  <img src="${productImg}" alt="" class="w-10" />
                  <div class="">
                    <h2
                      id="card-title-1"
                      class="font-semibold "
                    >
                      ${productTitle}
                    </h2>
                    <p id="card-price-1" class="">
                      <span>${productPrice}</span>Tk.
                    </p>
                  </div>
                </div>
    `;
    cardContainer.appendChild(newCard);

    const quantity = getElement("total-quantity").innerText;
    const currentQuantity = Number(quantity) + 1;
    getElement("total-quantity").innerText = currentQuantity;
  }
})

// const cardBtns = document.getElementsByClassName("card-btn");
// for (let cardBtn of cardBtns) {
//   cardBtn.addEventListener("click", function () {
//     const productImg =
//       cardBtn.parentNode.parentNode.children[0].children[0].src;
//     const productTitle =
//       cardBtn.parentNode.parentNode.children[1].children[0].innerText;
//     const productPrice =
//       cardBtn.parentNode.parentNode.children[1].children[2].children[0]
//         .innerText;
//     const totalPrice = getElement("total-price").innerText;
//     const currentTotal = Number(productPrice) + Number(totalPrice);
//     getElement("total-price").innerText = currentTotal;
//     const cardContainer = getElement("card-container");
//     const newCard = document.createElement("div");
//     newCard.innerHTML = `
//       <div class="flex justify-between bg-gray-300 rounded-xl p-4">
//                   <img src="${productImg}" alt="" class="w-10" />
//                   <div class="">
//                     <h2
//                       id="card-title-1"
//                       class="font-semibold "
//                     >
//                       ${productTitle}
//                     </h2>
//                     <p id="card-price-1" class="">
//                       <span>${productPrice}</span>Tk.
//                     </p>
//                   </div>
//                 </div>
//     `;
//     cardContainer.appendChild(newCard);

//     const quantity = getElement("total-quantity").innerText;
//     const currentQuantity = Number(quantity) + 1;
//     getElement("total-quantity").innerText = currentQuantity;
//   });
// }

document.getElementById("btn-clear").addEventListener("click", function () {
  const cardContainer = getElement("card-container");
  cardContainer.innerHTML = "";
  getElement("total-price").innerText = 0;
  getElement("total-quantity").innerText = 0;
});

// document.getElementById("card-btn-1").addEventListener("click", function () {
//   const title = getElement("card-title-1").innerText;
//   const price = getElement("card-price-1").innerText;
//   const totalPrice = getElement("total-price").innerText;
//    currentTotal = Number(price) + Number(totalPrice);
//   getElement("total-price").innerText = currentTotal.toFixed(2);
//   console.log(currentTotal);
// const cardContainer = getElement("card-container");
// const newCard = document.createElement("div");
// newCard.innerHTML = `
//     <div class="flex justify-between bg-gray-300 rounded-xl p-4">
//                 <img src="./assets//kitchen-1.png" alt="" class="w-10" />
//                 <div class="">
//                   <h2
//                     id="card-title-1"
//                     class="font-semibold "
//                   >
//                     ${title}
//                   </h2>
//                   <p id="card-price-1" class="">
//                     <span>${price}</span>Tk.
//                   </p>
//                 </div>
//               </div>
//   `;
//   cardContainer.appendChild(newCard);
// });
