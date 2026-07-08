import React from 'react'

const socialLinks = [
  {
    url: 'https://www.youtube.com/',
    title: 'YOUTUBE',
  },
  {
    url: 'https://github.com/',
    title: 'GITHUB',
  },
  {
    url: 'https://www.tistory.com/',
    title: 'TISTORY',
  },
  {
    url: 'https://gsap.com/',
    title: 'GSAP',
  },
  {
    url: 'https://vite.dev/',
    title: 'VITE',
  },
  {
    url: 'https://react.dev/',
    title: 'REACT',
  },
  {
    url: 'https://vuejs.org/',
    title: 'VUE',
  },
  {
    url: 'https://nextjs.org/',
    title: 'NEXT',
  },
]

const Footer = () => {
  return (
    <footer id="footer">
      <div className="footer_inner">
        <div className="footer_top">
          <span>DAIFU</span>
          <span>&copy; DAIFU</span>
        </div>

        <div className="footer_content">
          <article className="footer_signup">
            <a href="/" className="signup_link">
              <strong>SIGN UP</strong>
              <span aria-hidden="true">-&gt;</span>
            </a>
            <p>회원가입을 하시면 댓글과 게시판 기능을 이용할 수 있습니다.</p>
          </article>

          <article className="footer_social">
            <p className="social_label">social</p>
            <ul>
              {socialLinks.map((link, key) => (
                <li key={key}>
                  <a href={link.url} rel="noopener noreferrer" target="_blank">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <article className="footer_copy">
          <p>&copy; 2024 DAIFU</p>
          <p>비상업용이며 포트폴리오로 제작하였습니다.</p>
        </article>
      </div>
    </footer>
  )
}

export default Footer
