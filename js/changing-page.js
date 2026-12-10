'use strict';

const pageChangingParent = document.getElementById('product-box__indicating');

function changePageEvent(con, checkShopPage, filterParent, numberOfPage) {

  if (numberOfPage == undefined) {
    numberOfPage = 4;
  };

  let changingPage = document.querySelectorAll('.product-box__indicating > button');

  function click(but) {
    function removeActive() {
      changingPage.forEach(function (numBut) {
        numBut.removeAttribute('class');
        numBut.disabled = false;
      });
    };

    let index = '';
    function getActiveButtonIndex() {
      changingPage.forEach(function (numBut, i) {
        if (numBut.classList.contains('product-box__indicating--active')) {
          index = i;
        };
      });
    };


    function loading() {
      const diviceSize = window.innerWidth;
      const loadFiles = document.getElementById('fileLoading');
      con.style.display = 'none';
      if (!checkShopPage) {
        const loadingParent = document.getElementById('loadingParent');
        loadingParent.style.display = 'flex';
      };
      loadFiles.style.display = 'block';

      setTimeout(() => {
        if (!checkShopPage) {
          const loadingParent = document.getElementById('loadingParent');
          loadingParent.style.display = 'none';
          if (diviceSize <= 1100) {
            con.style.display = 'flex';
          } else {
            con.style.display = 'block';
          };
        } else {
          con.style.display = 'block';
        };
        loadFiles.style.display = 'none';
      }, 2000);
    };



    function showNextAndPreviousButton(activeBut) {
      if (activeBut.textContent > 1 && activeBut.textContent < numberOfPage) {
        const previousButton = document.querySelector('.product-box__indicating > button:first-child');
        const nextButton = document.querySelector('.product-box__indicating > button:last-child');
        previousButton.style.display = 'flex';
        nextButton.style.display = 'flex';
      };
    };


    function showlastOrFirstPage(notNumberButtClass, butTXT, removingBut, insertBeforeDiv, lastOrFirst, buttonType, activeBut) {
      const notNumberButt = document.querySelector(notNumberButtClass);

      function creatingNewButton() {
        const createNewButton = document.createElement('button');
        createNewButton.textContent = butTXT;
        pageChangingParent.appendChild(createNewButton);
        pageChangingParent.insertBefore(createNewButton, insertBeforeDiv);
        removingBut.remove();
        changingPage = document.querySelectorAll('.product-box__indicating > button');
        clickEvent();
      };

      if (buttonType == "Next") {
        if (butTXT > numberOfPage) {
          lastOrFirst.style.display = 'none';
          notNumberButt.style.display = 'flex';
        } else {
          creatingNewButton();
        };
      } else {
        if (butTXT == 0 && activeBut.textContent == 1) {
          lastOrFirst.style.display = 'none';
          notNumberButt.style.display = 'flex';
        } else if (butTXT > 0 && activeBut.textContent < numberOfPage - 1) {
          creatingNewButton();
        };
      };

    };

    function visiableNotNumberButton(activeBut, condition, notNumberButtClass, butTXT, removingBut, insertBeforeDiv, buttonType) {
      activeBut.classList.add('product-box__indicating--active');
      activeBut.disabled = true;

      if (condition == undefined) {
        showlastOrFirstPage(notNumberButtClass, butTXT, removingBut, insertBeforeDiv, but, buttonType, activeBut);
        changePageEvent(con, checkShopPage);
      };

      showNextAndPreviousButton(activeBut);

    };
    switch (but.textContent) {
      case ' Next ':
        getActiveButtonIndex();
        removeActive();
        visiableNotNumberButton(changingPage[index + 1], changingPage[index + 3], '.product-box__indicating > button:first-child', Number(changingPage[changingPage.length - 2].textContent) + 1, changingPage[(changingPage.length - changingPage.length) + 1], but, 'Next');
        loading();
        break;

      case ' Previous ':
        getActiveButtonIndex();
        removeActive();
        visiableNotNumberButton(changingPage[index - 1], changingPage[index - 4], '.product-box__indicating > button:last-child', Number(changingPage[(changingPage.length - changingPage.length) + 2].textContent) - 2, changingPage[changingPage.length - 2], document.querySelector('.product-box__indicating > button:nth-child(2)'), 'Previous');
        loading();
        break;

      default:
        removeActive();
        but.classList.add('product-box__indicating--active');
        getActiveButtonIndex();
        if (changingPage[index + 2] == undefined) {
          showlastOrFirstPage('.product-box__indicating > button:first-child', Number(changingPage[changingPage.length - 2].textContent) + 1, changingPage[(changingPage.length - changingPage.length) + 1], document.querySelector('.product-box__indicating > button:last-child'), document.querySelector('.product-box__indicating > button:last-child'), 'Next');
        } else if (changingPage[index - 2] == undefined) {
          showlastOrFirstPage('.product-box__indicating > button:last-child', Number(changingPage[(changingPage.length - changingPage.length) + 2].textContent) - 2, changingPage[changingPage.length - 2], document.querySelector('.product-box__indicating > button:nth-child(2)'), document.querySelector('.product-box__indicating > button:first-child'), 'Previous', changingPage[index]);
        };
        but.disabled = true;
        getActiveButtonIndex();
        showNextAndPreviousButton(changingPage[index]);
        loading();
        break;
    };
    if (checkShopPage) {
      localStorage.setItem('applyFilterOnProduct', con.innerHTML);
      localStorage.setItem('whatFilterUse', filterParent.innerHTML);
    } else {
      localStorage.setItem('indicating', pageChangingParent.innerHTML);
    };
    const productParentPositionToScroll = con.getBoundingClientRect();
    window.scrollTo(productParentPositionToScroll.top, 0);
  };

  function clickEvent() {
    changingPage.forEach(function (button) {
      button.onclick = function () {
        click(button);
      };
    });
  };
  clickEvent();

};
export { changePageEvent, pageChangingParent };