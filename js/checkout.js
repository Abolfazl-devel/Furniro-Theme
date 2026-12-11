'use strict';

//import subtotal calculator
import { subtotalCalculator, calcutionSubtotal, calcutionSubtotalStep2 } from "./subtotal-calculator.js";
//import subtotal calculator

// import set local host item and calculator total
import { calculatortotal, totalPrice, totalPriceDecimal } from "./header.js";
// import set local host item and calculator total


//import show the empty cart function
import { displayEmptyCard } from "./empty-cart.js";
//import show the empty cart function

// Import checkname
import { checkEmailFn, invaildError, checkEmail, checkName, checkFirstName } from "./check-email-name.js";
// Import checkname

// Import selection file
import { workingKey, closeSelections } from "./selection.js";
// Import selection file

//Getting data of local storage 
if (localStorage.getItem('productsName') !== null && localStorage.getItem('productsName') !== '[]') {
  const productName = JSON.parse(localStorage.getItem('productsName'));
  const productPrice = JSON.parse(localStorage.getItem('productPrice'));
  const productNumber = JSON.parse(localStorage.getItem('productNumber'));

  let checkProductBeforeAdd = document.querySelectorAll('.total__price--product');
  checkProductBeforeAdd.forEach(function (div) {
    div.remove();
  });
  for (let i = 0; i < productName.length; i++) {
    const totalCart = document.getElementById('total__price');
    const productDetail = document.createElement('div');
    totalCart.appendChild(productDetail);
    checkProductBeforeAdd = document.querySelectorAll('.total__price--product');
    if (checkProductBeforeAdd.length !== 0) {
      checkProductBeforeAdd[checkProductBeforeAdd.length - 1].parentNode.insertBefore(productDetail, checkProductBeforeAdd[checkProductBeforeAdd.length - 1].nextSibling);
    } else {
      const subtotalParent = document.getElementById('total__price--subtotal');
      subtotalParent.parentNode.insertBefore(productDetail, subtotalParent);
    };
    productDetail.classList.add('total__price--product');

    const productNumberAndPriceParent = document.createElement('div');
    productDetail.appendChild(productNumberAndPriceParent);

    const productNameElement = document.createElement('span');
    productNameElement.textContent = productName[i];
    productNumberAndPriceParent.appendChild(productNameElement);

    const productNumberElement = document.createElement('span');
    productNumberElement.innerHTML = `&nbsp; x${productNumber[i]}`;
    productNumberAndPriceParent.appendChild(productNumberElement);

    const productPriceParent = document.createElement('div');
    productDetail.appendChild(productPriceParent);

    const newProductPriceElement = document.createElement('span');
    subtotalCalculator(productNumber[i], productPrice[i])
    newProductPriceElement.textContent = `Rs.${calcutionSubtotal}.${calcutionSubtotalStep2}`;
    productPriceParent.appendChild(newProductPriceElement);
  };
  const productPriceElement = document.querySelectorAll('.total__price--product>div:last-child span');
  calculatortotal(productPriceElement);
  const subtotal = document.getElementById('price--subtotal__txt');
  const totalProduct = document.getElementById('total__price--total');
  subtotal.textContent = `Rs.${totalPrice}.${totalPriceDecimal}`;
  totalProduct.textContent = `Rs.${totalPrice}.${totalPriceDecimal}`;
} else if (localStorage.getItem('productsName') == '[]') {
  displayEmptyCard('billing-total', 'header__shop-menu--empty--checkout');
};

// checking data

const billingForm = document.getElementById('billing');
const paymentStatus = document.getElementById('bill-parent');
async function submitForm(event) {
  const page = document.getElementsByTagName('html');
  page[0].style.overflow = 'hidden';
  const billingLoading = document.getElementById('loading');
  billingLoading.style.display = 'flex';
  event.preventDefault();
  invaildError.forEach(function (inError) {
    inError.style.display = 'none';
  });
  checkName();

  const lastName = document.getElementById('lastName');
  let checkLastName = true;
  if (!/^[A-Za-z]{3,}$/.test(lastName.value)) {
    invaildError[1].style.display = 'block';
    checkLastName = false;
  };

  const streetAddress = document.getElementById('streetAddress');
  let checkStreetAddress = true;
  const accessToken = 'pk.1f5c1326519fc0f8051e5f272d925692';
  const countriescode = {
    'The United States': 'us',
    'The United kingdom': 'gb',
    'Canada': 'ca',
    'France': 'fr'
  };
  const countryNameToCode = countriescode[selectedItem[0].textContent.toString().trim()];
  if (checkSelectCountry) {
    const fetchStreetAddress = await fetch(`https://us1.locationiq.com/v1/search.php?key=${accessToken}&q=${encodeURIComponent(streetAddress.value)}&countrycodes=${countryNameToCode}&format=json`);
    const gettingStreetAddress = await fetchStreetAddress.json();
    if (!gettingStreetAddress || gettingStreetAddress.length < 0) {
      invaildError[3].style.display = 'block';
      checkStreetAddress = false;
    };
  } else {
    invaildError[3].style.display = 'block';
    checkStreetAddress = false;
  };

  let checkCity = false;
  if (checkSelectCountry) {
    const fetchCity = await fetch(`https://us1.locationiq.com/v1/search.php?key=${accessToken}&q=${encodeURIComponent(cityName.value)}&countrycodes=${countryNameToCode}&format=json`);
    const getCity = await fetchCity.json();
    if (getCity && getCity.length > 0) {
      const getDisplay_name = getCity[0].display_name.split(',');
      const whichPlace = getDisplay_name[0].trim();
      if (whichPlace?.toLowerCase() == cityName.value.trim().toLowerCase()) {
        checkCity = true;
      } else {
        invaildError[4].style.display = 'block';
      }
    } else {
      invaildError[4].style.display = 'block';
    };
  } else {
    invaildError[4].style.display = 'block';
  };

  function delay() {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  await delay();
  let checkZipCode = true;
  if (checkStreetAddress) {
    const zipCode = document.getElementById('ZIP');
    const fullAddress = `${streetAddress.value}, ${zipCode.value}, ${selectedItem[0]}`
    const fetchZipCode = await fetch(`https://us1.locationiq.com/v1/search.php?key=${accessToken}&q=${encodeURIComponent(fullAddress)}&format=json`);
    const gettingZipCodeJson = await fetchZipCode.json();
    if (gettingZipCodeJson.length > 0) {
      const getDisplay_name = gettingZipCodeJson[0].display_name.split(',');
      const getZipCode = getDisplay_name[7].trim();
      if (getZipCode !== zipCode.value.trim()) {
        checkZipCode = false;
        invaildError[6].style.display = 'block';
      };
    } else {
      invaildError[6].style.display = 'block';
      checkZipCode = false;
    };
  } else {
    invaildError[6].style.display = 'block';
    checkZipCode = false;
  };

  const phoneNumber = document.getElementById('phoneNumber');
  let checkPhoneNumber = true;
  if (!/^\+?[\d\s\-()]{7,20}$/.test(phoneNumber.value)) {
    invaildError[7].style.display = 'block';
    checkPhoneNumber = false;
  };
  checkEmailFn('billingEmail', 8);
  if (!checkSelectCountry) {
    invaildError[2].style.display = 'block';
  };

  if (!checkSelectProvince) {
    invaildError[5].style.display = 'block';
  };

  if (checkFirstName && checkLastName && checkStreetAddress && checkCity && checkZipCode && checkPhoneNumber && checkEmail && checkSelectCountry && checkSelectProvince) {
    const allProductsPrice = document.getElementById('bill__product-price');
    const allProductsPriceOnPage = document.getElementById('total__price--total');
    allProductsPrice.textContent = allProductsPriceOnPage.textContent;
    const billingLoadingImg = document.querySelector('#loading > img');
    billingLoadingImg.src = 'img/check.gif';
    setTimeout(() => {
      billingLoading.style.display = 'none';
      paymentStatus.style.display = 'flex';
    }, 3300);
    const billDate = document.getElementById('bill__info--date');
    const allDate = new Date();
    const date = [allDate.getDay(), allDate.getMonth(), allDate.getFullYear()].join('-');
    const time = [allDate.getHours(), allDate.getMinutes(), allDate.getSeconds()].join(':');
    billDate.textContent = date + ',' + time;

    const paymentMethodName = document.getElementById('bill__info--payment-methode');
    paymentMethodName.textContent = selectedMethodes.textContent;

    const total = document.getElementById('bill__total--total');
    total.textContent = allProductsPriceOnPage.textContent;

  } else {
    billingLoading.style.display = 'none';
    page[0].removeAttribute('style');
  }
};
billingForm.addEventListener('submit', submitForm);

const selectInput = document.querySelectorAll('.selectInput');
const selectBox = document.querySelectorAll('.selectBox');
function selectionEvent(event, index) {
  if (selectBox[index].style.display == 'none') {
    event.stopPropagation();
    closeSelections('.billing > div > div div div', selectBox);
    selectBox[index].style.display = 'block';
  };
};
let saveFunctions = [];

function addSelectEvent(index) {
  return function (event) {
    selectionEvent(event, index);
  };
};

function addingSelectionEvent() {
  selectInput.forEach(function (selection, index) {
    const e = addSelectEvent(index);
    saveFunctions[index] = e;
    selection.addEventListener('click', e);
  });
};
addingSelectionEvent();

window.addEventListener('click', function () {
  closeSelections('.billing > div > div div div', selectBox);
});

const selectedItem = document.querySelectorAll('.selectedItem');

let provinceItem = document.querySelectorAll('.provinceItem');
let checkSelectProvince = false;
function clickEventForProvinceItem() {
  provinceItem.forEach(function (item) {
    item.onclick = function () {
      selectedItem[1].textContent = item.textContent;
      checkSelectProvince = true;
    };
  });
};
clickEventForProvinceItem();

const countriesItem = document.querySelectorAll('.countryItem');
let checkSelectCountry = false;
countriesItem.forEach(function (item) {
  item.onclick = function () {
    selectedItem[0].textContent = item.textContent;
    localStorage.setItem('countryName', item.textContent)
    checkSelectCountry = true;
  };
});

document.addEventListener('keydown', function (press) {
  const key = press.key.toLowerCase();
  selectBox.forEach(function (box, index) {
    if (box.style.display == 'block') {
      if (index == 0) {
        workingKey(countriesItem, 0, press.key, key, press, '2px solid rgb(184, 141, 46)', selectedItem, '.billing > div > div div div', selectBox);
      } else {
        workingKey(provinceItem, 1, press.key, key, press, '2px solid rgb(184, 141, 46)', selectedItem, '.billing > div > div div div', selectBox);
      };
    };
  });
});

const cityName = document.getElementById('city-town');

function requestTimeouting() {
  let saveTimeout;
  return function (...args) {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      getProvince.apply(this, args);
    }, 1000);
  };
};

function getProvince() {
  invaildError[4].style.display = 'none';
  let correction = cityName.value.trim().toLowerCase().split(' ');
  for (let t = 0; t < correction.length; t++) {
    correction[t] = correction[t].charAt(0).toUpperCase() + correction[t].substring(1);
  };
  correction = correction.join(' ');
  correction = correction.toString();

  const overpassQuery = `
[out:json][timeout:25];
area["name"="${correction}"]["admin_level"="4"]->.searchArea;
relation["admin_level"="6"](area.searchArea);
out body;
`;
  const provinceLoading = document.getElementById('provinceLoading');
  selectBox[1].style.display = 'none';
  provinceLoading.src = 'img/loading.gif';
  provinceLoading.style.width = '30px';
  provinceLoading.style.height = '30px';
  selectInput[1].removeEventListener('click', saveFunctions[1]);

  fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    body: overpassQuery,
  })
    .then(res => res.json())
    .then(data => {
      if (data && data.elements.length > 0) {
        const places = data.elements
          .filter(el => el.tags && el.tags.name)
          .map(el => el.tags.name);
        selectBox[1].innerHTML = '';
        for (let i = 0; i < places.length - 1; i++) {
          const optionParent = document.createElement('div');
          optionParent.classList.add('provinceItem');
          selectBox[1].appendChild(optionParent);
          const option = document.createElement('p');
          option.textContent = places[i];
          optionParent.appendChild(option);
        };
        provinceItem = document.querySelectorAll('.provinceItem');
        clickEventForProvinceItem();
      } else if (data.elements.length <= 0) {
        selectBox[1].innerHTML = '';
        const optionParent = document.createElement('div');
        selectBox[1].appendChild(optionParent);
        const option = document.createElement('p');
        option.textContent = 'Select a city or town first';
        optionParent.appendChild(option);
      } else {
        invaildError[4].style.display = 'block';
      };
      provinceLoading.src = 'img/down-arrow1.svg';
      provinceLoading.removeAttribute('style');
      addingSelectionEvent();
    })
    .catch(err => {
      invaildError[4].style.display = 'block';
    });

};

const fetchCityOrTownName = requestTimeouting();
cityName.addEventListener('input', fetchCityOrTownName);

window.addEventListener('load', function () {
  if (cityName.value !== '') {
    fetchCityOrTownName()
  };
});
// checking data

//Changing payment method
const paymentMethods = document.querySelectorAll('.total__payment--n-active button');
const selectedMethodes = document.getElementById('payment--active');
paymentMethods.forEach(function (but, index) {
  but.onclick = function () {
    const buttonsTxt = document.querySelectorAll('.total__payment--n-active button>span:last-child');
    selectedMethodes.textContent = buttonsTxt[index].textContent;
    const methodDescription = document.getElementById('payment--active__description');
    if (index == 0) {
      methodDescription.textContent = 'Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped the funds have cleared in our account.'
    } else {
      methodDescription.textContent = 'Give cash to the postman when your products arrive.';
    }
  };
});


//Closing bill
const closeBill = document.getElementById('bill__close'); 
closeBill.onclick = function () {
  billingForm.reset();
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0
  location.reload();
}