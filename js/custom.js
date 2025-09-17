$(function () {
  let total = $(".panel li").length; /*토탈 안에 panel li 갯수 넣기 */
  console.log(total);
  $(".navi li:nth-child(2) span:last-child").text(total);
  let i = 0; /* 0을 i 에 집어넣기 */
  let stop; //전역변수는 함수를 호출하기 전에 입력
  start(); /*함수 호출하는 건 이름() 만 하면됨*/

  function fade() {
    $(".panel li").fadeOut();
    $(".panel li").eq(i).fadeIn();
    $(".navi li:nth-child(2) span:first-child").text(i + 1);
    let bar = 25 * (i + 1);
    $(".bar > div").animate({ width: `${bar}%` });
  } /*fade 함수 만들기 {명령문} */
  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }
      fade();
    }, 2000);
  } /* 함수 함수명() {명령문} */
  /*셋인터벌을 stop에 넣었는데 i가 3이면 0으로 돌아가고 아니면 +1씩 */
  $(".next").on("click", function () {
    clearInterval(stop);
    if (i == total - 1) {
      /*i가 마지막 자리까지 가면 0으로 */
      i = 0;
    } else {
      i++;
    }
    fade();
    start(); /* 이거 써야클릭해서 멈춘 이후 자동으로 시작됨 */
  }); /*next 클릭하면 셋인터벌 멈추기 만약에 i가 3이면 0으로 돌아가고아니면 +1씩하기 그 상태로 fade와 start 함수를 진행 */

  $(".prev").on("click", function () {
    clearInterval(stop);
    if (i == 0) {
      /*i가 0이면 다시 마지막거 3으로 */
      i = total - 1;
    } else {
      i--;
    }
    fade();
    start();
  }); /*프렙을 누르면 셋인터벌 멈추기 i가 0이면 i는 3 그게 아니면 -1씩 해라 */

  $(".navi li").on("click", function () {
    clearInterval(stop);
    i = $(this).index();
    fade();
    start();
  });
});
/* 셋인터벌 -> 클리어 인터벌 하고 나서는 함수 다시 만들어서 호출해야됨
셋인터벌 자체를 함수로 만들어서 넣어주기 */

/* 
함수 안에 변수를 선언하면
함수 안에서만 사용이 되는 지역변수임

function start() {
let stop ~

}
이러면 stop은 여기 start 안에서만 사용하는 것임.

전역변수는 어디서든 사용을 할 수 있는 변수임
함수 밖에 변수를 선언시키면 됨

let stop*/

/*전역변수는 전체적으로 다씀, 지역변수는 그 함수 안에서만 사용하는 것인데 let을 함수 안에 선언해서 그안에서만 사용할 수 있음. 
--->함수 안의 let 지우고 바깥에 그대로 let 함수명 적어주기 지역변수를 전역으로 바꿔줌
단, 함수 선언 전에 변수를 먼저 선언해야함 */
