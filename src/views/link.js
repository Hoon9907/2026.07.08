const link = () => {
  document.querySelectorAll('a[href^="#"]').forEach((el)=>{
    el.addEventListener("click",function(e){
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if(targetElement){
        targetElement.scrollIntoView({behavior:"smooth"});
      }
      //targetElement : null값일때만 거짓
      //targetElement.scrollIntoView(); : 특정요소(여기서는 targetElement)가 화면에 보이도록 브라우저를 스크롤로 이동해주는 메서드
    })
  })
}

export default link


//a[href^="#"] : "#으로 시작되는" 라는 것을 의미
//a[href^="#intro"] : "#intro" 값 찾기
//img[href^=".png"] : ".png" 로 끝나는 값 찾기
//a[href*="mbc"] : mbc를 포함한 값 찾기