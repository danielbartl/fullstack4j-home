# fullstack4j home

The website [fullstack4j.dev](https://fullstack4j.dev). Two static pages, no build step:

- `index.html` is about the open-source stack: the approach, the workflow with the skill, the code and
  the tools. Spring Boot, Apache Wicket and Spring Modulith, on MongoDB or JPA.
- `work-with-us.html` is the commercial offering of [allwerker eG](https://allwerker.com/en/), a Munich
  cooperative of senior engineers, which sets up, staffs and coaches small teams that build this way.
- `assets/` has the styles (`site.css`) and the script (`site.js`: theme toggle, tabs, copy buttons) both
  pages share, the logos, the touch icon, the portrait, and a social card for each page (`og-home.png`,
  `og.png`).

Keep the two subjects apart: a section about teams, hiring or coaching goes on the second page. The home
page sends old links such as `#team` there.

The code in the tabs comes from the
[skill's example app](https://github.com/danielbartl/fullstack4j-skill/tree/main/example); keep the two in step.

Preview locally:

    python3 -m http.server 8000

Published with GitHub Pages from `main`; `CNAME` points it at `fullstack4j.dev`.

Related projects: [fullstack4j start](https://github.com/danielbartl/fullstack4j-start),
[Wicket Spring Boot Starter](https://github.com/danielbartl/wicket-spring-boot-starter),
[Wicket Oat](https://github.com/danielbartl/wicket-oat),
[Shadwick](https://github.com/danielbartl/shadwick),
[fullstack4j Spring Boot Starter](https://github.com/danielbartl/fullstack4j-spring-boot-starter),
[fullstack4j skill](https://github.com/danielbartl/fullstack4j-skill).
