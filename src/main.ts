import "./fonts.css";
import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<div class="container">
<article>
  <header><h1>FAQs</h1></header>
  <details>
    <summary>What is Frontend Mentor, and how will it help me?</summary>
    Frontend Mentor offers realistic coding challenges to help developers
    improve their frontend coding skills with projects in HTML, CSS, and
    JavaScript. It's suitable for all levels and ideal for portfolio
    building.
  </details>
  <details>
    <summary>Is Frontend Mentor free?</summary>
    Yes, Frontend Mentor offers both free and premium coding challenges,
    with the free option providing access to a range of projects suitable
    for all skill levels.
  </details>
  <details>
    <summary>Can I use Frontend Mentor projects in my portfolio?</summary>
    Yes, you can use projects completed on Frontend Mentor in your
    portfolio. It's an excellent way to showcase your skills to potential
    employers!
  </details>
  <details>
    <summary>
      How can I get help if I'm stuck on a Frontend Mentor challenge?
    </summary>
    The best place to get help is inside Frontend Mentor's Discord
    community. There's a help channel where you can ask questions and seek
    support from other community members.
  </details>
</article>
</div>
`;
