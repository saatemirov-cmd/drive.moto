let obb = document.querySelector('.thirth')

function div1(pro) {
    return `
    <div class="block" onclick="openPage('${pro.link}')">
        <img class="img1" src="${pro.image}" alt="">
        <p class="name">${pro.name}</p>
        <p class="text">${pro.text}</p>
    </div>
    `
}

function div2(bot) {
    let items = []
    bot.map((pro) => {
        items.push(div1(pro))
    })
    obb.innerHTML = items.join('')
}

div2(allobb)

function openPage(url) {
    window.location.href = url
}

let data = document.querySelector('.first');

function div3(el) {
    return `
        <div class="bot100">
            <img class="heart2" src="${el.image0}" alt="">
            <img class="heart" src="${el.image1}" alt="">
            <img class="block-img" src="${el.image2}" alt="">
            <div class="ok">
                <p class="over">${el.name0}</p>
            </div>
            <p class="paragraph">${el.name1}</p>
            <p class="txt11">${el.name2}</p>
            <div class="blast">
                <img src="${el.image3}" alt="">
            </div>
        </div>
    `;
}

function div4(bot1){
    let items = [];
    bot1.map((el) => {
        items.push(div3(el));
    });
    data.innerHTML = items.join('');
}


div4(dataobb);


let hello = document.querySelector('.fourth');

function div5(el) {
    return `
        <div class="bot100">
            <img class="heart2" src="${el.image0}" alt="">
            <img class="heart" src="${el.image1}" alt="">
            <img class="block-img" src="${el.image2}" alt="">
            <div class="ok">
                <p class="over">${el.name0}</p>
            </div>
            <p class="paragraph">${el.name1}</p>
            <p class="txt11">${el.name2}</p>
            <div class="blast">
                <img src="${el.image3}" alt="">
            </div>
        </div>
    `;
}

function div6(bot1){
    let items = [];
    bot1.map((el) => {
        items.push(div5(el));
    });
    hello.innerHTML = items.join('');
}

div6(datahello);











// Запуск рендеров
div4(dataobb);
div6(datahello);



let favorites = [];
let cart = [];

// modalnoe okno tovara
const modal = document.getElementById("productModal");
const closeModal = document.querySelector(".close");
const modalImg = document.querySelector(".modal-img");
const modalTitle = document.querySelector(".modal-title");
const modalDesc = document.querySelector(".modal-desc");
const modalYear = document.querySelector(".modal-year");


const modal2 = document.getElementById("cartFavModal");
const closeModal2 = document.querySelector(".close2");
const modalTitle2 = document.querySelector(".modal-title2");
const modalItems = document.querySelector(".modal-items");


function handleBlockClick(container, dataArr) {
    container.addEventListener("click", (e) => {
        let block = e.target.closest(".bot100");
        if (!block) return;

        let index = [...container.querySelectorAll(".bot100")].indexOf(block);
        let item = dataArr[index];

    
        if (e.target.closest(".blast")) {
            cart.push(item);
            alert("Добавлено в корзину");
            return;
        }

        
        if (e.target.classList.contains("heart") || e.target.classList.contains("heart2")) {
            favorites.push(item);
            alert(" Добавлено в избранное");
            return;
        }

        
        modalImg.src = item.image2;
        modalTitle.textContent = item.name2;
        modalDesc.textContent = item.desc;
        modalYear.textContent = "Год выпуска: " + item.year;
        modal.style.display = "flex";
    });
}


handleBlockClick(document.querySelector(".first"), dataobb);
handleBlockClick(document.querySelector(".fourth"), datahello);


closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
    if (e.target === modal2) modal2.style.display = "none";
};


document.querySelector(".div3").addEventListener("click", (e) => {
    if (e.target.classList.contains("cartBtn")) {
        modalTitle2.textContent = " Корзина"; 
        showItems(cart, "cart");
    }
    if (e.target.classList.contains("favBtn")) {
        modalTitle2.textContent = "Иезбранно";
        showItems(favorites, "fav");
    }
});
// --- Показываем товары в модалке
function showItems(list, type) {
    if (list.length === 0) {
        modalItems.innerHTML = "<p>Пусто </p>";
    } else {
        modalItems.innerHTML = list.map((el, i) => `
            <div class="item-card">
                <img src="${el.image2}" alt="">
                <p>${el.name2}</p>
                <p>${el.name1}</p>
                <button class="delete-btn" onclick="removeItem(${i}, '${type}')">Удалить</button>
            </div>
        `).join('');
    }
    modal2.style.display = "flex";
}




document.addEventListener("click", () => updateNotify());





// --- Уведомления на иконках корзины и избранного
const cartBtnTop = document.querySelector(".cartBtn");
const favBtnTop = document.querySelector(".favBtn");

// создаём элементы уведомлений
const cartNotify = document.createElement("span");
cartNotify.className = "notify cart-notify";
cartNotify.style.display = "none";

const favNotify = document.createElement("span");
favNotify.className = "notify fav-notify";
favNotify.style.display = "none";

// добавляем их к иконкам
cartBtnTop.parentElement.style.position = "relative";
favBtnTop.parentElement.style.position = "relative";
cartBtnTop.parentElement.appendChild(cartNotify);
favBtnTop.parentElement.appendChild(favNotify);

// обновляем уведомления
function updateNotify() {
    // корзина
    if (cart.length > 0) {
        cartNotify.style.display = "flex";
        cartNotify.textContent = cart.length;
    } else {
        cartNotify.style.display = "none";
    }

    // избранное
    if (favorites.length > 0) {
        favNotify.style.display = "flex";
        favNotify.textContent = favorites.length;
    } else {
        favNotify.style.display = "none";
    }
}

// следим за кликами
document.addEventListener("click", updateNotify);



// let section = document.querySelector('section');

// let leftBtn = document.querySelector('.one');
// let rightBtn = document.querySelector('.two');

// let index1 = 0;

// // функция для отображения данных
// function renderItems() {
//   first.innerHTML = `
//     <div class="bot100">
//       <img class="heart2" src="${dataobb[index].image0}" alt="">
//       <img class="block-img" src="${dataobb[index].image2}" alt="">
//       <h3>${dataobb[index].name2}</h3>
//       <p>${dataobb[index].desc}</p>
//       <h4>${dataobb[index].name1}</h4>
//     </div>
//   `;
// }

// // начальное отображение
// renderItems();

// // стрелка влево
// leftBtn.addEventListener('click', () => {
//   index--;
//   if (index < 0) index = dataobb.length - 1;
//   renderItems();
// });

// // стрелка вправо
// rightBtn.addEventListener('click', () => {
//   index++;
//   if (index >= dataobb.length) index = 0;
//   renderItems();
// });








