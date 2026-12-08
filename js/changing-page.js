'use strict';

function changePageEvent(con, checkShopPage, filterParent) {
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
        if (diviceSize <= 1100) {
          loadingParent.parentElement.style.width = '100%';
        } else {
          loadingParent.parentElement.style.width = '75%';
        };
      };
      loadFiles.style.display = 'block';

      setTimeout(() => {
        if (!checkShopPage) {
          const loadingParent = document.getElementById('loadingParent');
          loadingParent.style.display = 'none';
          if (diviceSize <= 1100) {
            con.style.display = 'flex';
            loadingParent.parentElement.style.width = '100%';
          } else {
            con.style.display = 'block';
            loadingParent.parentElement.style.width = '75%';
          };
        } else {
          con.style.display = 'block';
        };
        loadFiles.style.display = 'none';
      }, 2000);
    };

    const pageChangingParent = document.getElementById('product-box__indicating');

    function showlastOrFirstPage(notNumberButtClass, butTXT, removingBut, insertBeforeDiv, lastOrFirst) {
      const notNumberButt = document.querySelector(notNumberButtClass);
      notNumberButt.style.display = 'flex';
      lastOrFirst.style.display = 'none';
      const createNewButton = document.createElement('button');
      createNewButton.textContent = butTXT;
      pageChangingParent.appendChild(createNewButton);
      pageChangingParent.insertBefore(createNewButton, insertBeforeDiv);
      removingBut.remove();
      changingPage = document.querySelectorAll('.product-box__indicating > button');
      clickEvent();
    };

    function visiableNotNumberButton(activeBut, condition, notNumberButtClass, butTXT, removingBut, insertBeforeDiv) {
      activeBut.classList.add('product-box__indicating--active');
      activeBut.disabled = true;
      if (condition == undefined) {
        showlastOrFirstPage(notNumberButtClass, butTXT, removingBut, insertBeforeDiv, but);
        changePageEvent(con, checkShopPage);
      };
    };
    switch (but.textContent) {
      case ' Next ':
        getActiveButtonIndex();
        removeActive();
        visiableNotNumberButton(changingPage[index + 1], changingPage[index + 3], '.product-box__indicating > button:first-child', Number(changingPage[changingPage.length - 2].textContent) + 1, changingPage[(changingPage.length - changingPage.length) + 1], but);
        loading();
        break;

      case ' Previous ':
        getActiveButtonIndex();
        removeActive();
        visiableNotNumberButton(changingPage[index - 1], changingPage[index - 4], '.product-box__indicating > button:last-child', Number(changingPage[(changingPage.length - changingPage.length) + 2].textContent) - 2, changingPage[changingPage.length - 2], document.querySelector('.product-box__indicating > button:nth-child(2)'));
        loading();
        break;

      default:
        removeActive();
        but.classList.add('product-box__indicating--active');
        getActiveButtonIndex();
        if (changingPage[index + 2] == undefined) {
          showlastOrFirstPage('.product-box__indicating > button:first-child', Number(changingPage[changingPage.length - 2].textContent) + 1, changingPage[(changingPage.length - changingPage.length) + 1], document.querySelector('.product-box__indicating > button:last-child'), document.querySelector('.product-box__indicating > button:last-child'));
        } else if (changingPage[index - 2] == undefined && Number(changingPage[(changingPage.length - changingPage.length) + 2].textContent) - 2 !== 0) {
          showlastOrFirstPage('.product-box__indicating > button:last-child', Number(changingPage[(changingPage.length - changingPage.length) + 2].textContent) - 2, changingPage[changingPage.length - 2], document.querySelector('.product-box__indicating > button:nth-child(2)'), document.querySelector('.product-box__indicating > button:first-child'));
        };
        but.disabled = true;
        loading();
        break;
    };
    if (checkShopPage) {
      localStorage.setItem('applyFilterOnProduct', con.innerHTML);
      localStorage.setItem('whatFilterUse', filterParent.innerHTML);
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
export { changePageEvent };