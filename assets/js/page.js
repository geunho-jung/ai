/* 모든 주제 공통 : 스마트폰처럼 좁은 화면에서 사진을 고르면 결과가 보이는 곳으로 화면을 옮김 */
(function () {
  const narrow = matchMedia("(max-width: 960px)"), stage = document.getElementById("stage");
  stage.style.scrollMarginTop = "76px";
  AI.toStage = () => { if (narrow.matches) stage.scrollIntoView({ behavior: "smooth", block: "start" }); };
})();
