import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import port_img1 from "../assets/img/Rectangle 1.png"
import port_img2 from "../assets/img/Rectangle 2.png"
import port_img3 from "../assets/img/Rectangle 3.png"
import port_img4 from "../assets/img/Rectangle 4.png"
import port_img5 from "../assets/img/Rectangle 5.png"
import port_img6 from "../assets/img/Rectangle 6.png"
import port_img7 from "../assets/img/Rectangle 7.png"
import port_img8 from "../assets/img/Rectangle 8.png"
import port_img9 from "../assets/img/Rectangle 9.png"


const PortText = [
  {
    img: port_img1,
    alt: "1팀 프로젝트",
    title: "제목 : 1팀 프로젝트",
    desc: "1 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img2,
    alt: "2팀 프로젝트",
    title: "제목 : 2팀 프로젝트",
    desc: "2 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img3,
    alt: "3팀 프로젝트",
    title: "제목 : 3팀 프로젝트",
    desc: "3 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img4,
    alt: "4팀 프로젝트",
    title: "제목 : 4팀 프로젝트",
    desc: "4 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img5,
    alt: "5팀 프로젝트",
    title: "제목 : 5팀 프로젝트",
    desc: "5 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img6,
    alt: "6팀 프로젝트",
    title: "제목 : 6팀 프로젝트",
    desc: "6 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img7,
    alt: "7팀 프로젝트",
    title: "제목 : 7팀 프로젝트",
    desc: "7 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img8,
    alt: "8팀 프로젝트",
    title: "제목 : 8팀 프로젝트",
    desc: "8 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
  {
    img: port_img9,
    alt: "9팀 프로젝트",
    title: "제목 : 9팀 프로젝트",
    desc: "9 Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatem voluptatibus quia asperiores, eaque id exercitationem delectus! Odio deleniti sapiente labore quam consequuntur modi unde. Fugit animi corrupti reiciendis voluptatum!",
    url: "/",
  },
]

const Port = () => {
  // 가로 스크롤을 적용할 section 태그를 잡기 위한 ref입니다.
  const horizontalRef = useRef(null);

  useEffect(() => {
    // ScrollTrigger를 GSAP 플러그인으로 등록해야 scrollTrigger 옵션을 사용할 수 있습니다.
    gsap.registerPlugin(ScrollTrigger);

    // section 전체와, 실제로 가로로 움직일 port_wrap 요소를 가져옵니다.
    const horizontal = horizontalRef.current;
    const wrap = horizontal.querySelector(".port_wrap");

    // port_wrap의 전체 가로 길이에서 현재 화면 너비를 뺀 만큼 왼쪽으로 이동합니다.
    const scrollAmount = () => wrap.scrollWidth - window.innerWidth;

    // gsap.context는 이 컴포넌트 안에서 만든 GSAP 애니메이션을 한 번에 정리하기 위해 사용합니다.
    const ctx = gsap.context(() => {
      gsap.to(wrap, {
        // 세로 스크롤이 진행될수록 port_wrap을 왼쪽으로 이동시킵니다.
        x: () => -scrollAmount(),
        ease: "none",
        scrollTrigger: {
          // horizontal section에 도착했을 때 가로 스크롤 애니메이션을 시작합니다.
          trigger: horizontal,
          start: "top 65px",
          // 가로로 이동해야 하는 거리만큼 스크롤 구간을 만들어줍니다.
          end: () => `+=${scrollAmount()}`,
          // 애니메이션이 끝날 때까지 section을 화면에 고정합니다.
          pin: true,
          // 스크롤 위치와 애니메이션 진행도를 자연스럽게 연결합니다.
          scrub: 1,
          // 화면 크기가 바뀌면 이동 거리와 종료 지점을 다시 계산합니다.
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, horizontal);

    // 컴포넌트가 사라질 때 GSAP 애니메이션과 ScrollTrigger를 정리합니다.
    return () => ctx.revert();
  }, []);

  return (
    <section id='port' ref={horizontalRef}>
      <div className="port_inner">
        <h2 className='port_title'>
          portfolio <em>포폴작업물</em>
        </h2>

        <section className='port_wrap'>
          {PortText.map((port, key) => (
            <article className={`port_item p${key + 1}`} key={key}>
              <article className='num'>0{key + 1}.</article>
              <a href={port.url} className='img' target='_blank' rel='noreferrer noopener'>
                <img src={port.img} alt={port.alt} />
              </a>
              <h3 className='title'>{port.title}</h3>
              <p className='desc'>{port.desc}</p>
              <a href={port.url} target='_blank' className='site' rel='noreferrer noopener'>사이트보기</a>
            </article>
          ))}
        </section>
      </div>
    </section>
  )
}

export default Port
