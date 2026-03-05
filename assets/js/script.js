window.addEventListener('DOMContentLoaded' , ()=>{

 function addClass(elm , cls){
    elm.classList.add(cls);
 }
 function removeClass(elm , cls){
    elm.classList.remove(cls);
 }
  let btnShowFilter = document.querySelector('.btn-show_filters');
  let overlay = document.querySelector('.overlay');
  let filters = document.querySelector('.filters');
  btnShowFilter.onclick = function(){
      removeClass(overlay , 'hide-mob');
      removeClass(filters , 'hide-mob');
  }
  overlay.onclick = function(){
      addClass(overlay , 'hide-mob');
      addClass(filters , 'hide-mob');
  }
});