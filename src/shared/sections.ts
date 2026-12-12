import { Section } from './section';

export const sections: Section[] = [
  {
    id: 'Journey',
    title: 'My Journey',
    content: [
      {
        heading: 'A curiosity-driven path into software development.',
        paragraphs: [
          "Looking back, I've been trying to understand what drew me to computer science and why I feel so connected to it.",
          "If I look at my life as a whole, I can see a recurring pattern: I've always felt the need to explore, discover and learn something new. Sometimes it means developing a physical ability; other times, diving into a completely unfamiliar subject. Each new experience adds another branch to my tree of life, helping it grow and mature.",
          ' A few years ago, that feeling became particularly strong. Something inside me was asking for change and new challenges. There was nothing fundamentally wrong with my life. I had my family, children, work and a place to call home. Yet I felt that something was missing. I needed to challenge myself and discover what else I was capable of.',
          "Over the following years, this took some rather unexpected forms. I got four mountain bikes, one of which I built with my own hands. I learned to wheelie a bicycle and started riding at pump tracks — all well into my forties. Apparently, I wasn't quite ready to settle down!",
        ],
      },
      {
        heading: 'Finding my way into programming.',
        paragraphs: [
          'Computers and electronics had always been among my interests. I was probably a little more than an average computer user: installing Windows for friends, troubleshooting their machines and doing small repairs became quite familiar activities.',
          'I had some basic exposure to programming in high school, although it was only a glimpse of what was possible. Later, I explored things like flashing Wi-Fi adapters, installing custom ROMs on mobile devices and experimenting with router firmware.',
          'At some point, I even taught myself a simplified version of BASIC to program a scientific calculator. I needed it for calculations related to astronomy and marine navigation. Looking back, that might have been one of the first moments when programming became more than just an interesting subject. I had a problem to solve, and I could make a computer help me solve it.',
          'Perhaps that was when the idea of changing my profession first started taking shape.',
        ],
      },
      {
        heading: 'From curiosity to a new direction',
        paragraphs: [
          'Then came the Rubik\'s Cube. I remember looking at it and thinking: "Why can\'t I solve this yet?" It turned out that learning a few algorithms and understanding the sequence of steps was enough to make something that initially seemed complicated surprisingly manageable.',
          "Around that same period, I also decided to teach myself to play the guitar. Well, that particular adventure didn't quite go as planned. Once programming entered my life, the guitar was postponed for a better day. Perhaps its time will come!",
          'And then, almost as if it was just a matter of time, I came across an advertisement for kood/Jõhvi on YouTube.',
          'My reaction was quite spontaneous: "- What the heck? Yes, I\'m in!"',
          'That decision opened the door to a completely new chapter. I joined kood/Jõhvi, specializing in Java Full Stack DevOps, and started turning a long-standing interest into practical knowledge and skills.',
          'What began as a desire for new challenges has gradually become a clear professional direction. And the more I learn, the more I realize how much there is still to explore.',
          "That's probably exactly what keeps me going.",
        ],
      },
    ],
    expanded: false,
  },
  {
    id: 'Learning & education',
    title: 'Tech stack & Foundation',
    content: [
      {
        heading: 'From learning to building',
        paragraphs: [
          'The learning curriculum at kood/Jõhvi was divided into three main parts: Go, JavaScript and Java Full Stack. Each started with an introductory month, during which we worked through projects of gradually increasing complexity. Go and JavaScript were common to everyone, while Java Full Stack was a specialization I chose.',
          'There were plenty of smaller individual assignments, but some of the most interesting and comprehensive experiences came from group projects.',
        ],
      },
      {
        heading: 'Go — discovering the world of programming',
        paragraphs: [
          "Go was my introduction to the world of modern programming. I immediately liked its concise syntax, fast compilation and performance. There was something particularly appealing about the language's simplicity and the way it encourages straightforward solutions.",
          'I just fell in love with Go!',
          'Technologies: Go, HTML, CSS, SQL, Docker.',
        ],
      },
      {
        heading: 'JavaScript — learning to see things differently.',
        paragraphs: [
          'JavaScript was my second programming language, and it changed the way I approached problems. I started seeing things from a broader perspective, discovering more complex relationships between different parts of an application.',
          'As my understanding grew, my solutions became more structured, efficient and professional. I also explored TypeScript, Next.js and GraphQL, and even built a small framework of my own.',
          'Technologies: JavaScript, TypeScript, Next.js, GraphQL.',
        ],
      },
      {
        heading: 'Java Full Stack — putting the pieces together',
        paragraphs: [
          "By the time I completed the JavaScript part, Java had been introduced into the curriculum. Choosing it as my specialization didn't take much deliberation. I had heard from several schoolmates that Java was challenging and difficult to master. Somehow, that made it even more appealing to me.",
          'Java turned out to be a completely different world, with its own concepts and way of thinking. Getting comfortable with it was challenging, but the Full Stack specialization opened up an entirely new perspective: how different technologies and application layers come together to build real-world software.',
          'Beyond Java itself, I gained experience with Spring Boot, Angular, databases, automated testing and DevOps tools. I began to understand not just how to write an application, but also how to build, test, analyze, package and deploy it.',
          'Technologies and tools:',
          '- Backend: Java, Spring Boot, Maven',
          '- Frontend: Angular, TypeScript',
          '- CI/CD and DevOps: Jenkins, Ansible, SonarQube, Nexus, HashiCorp Vault',
          '- Search: Elasticsearch',
          '- Databases: PostgreSQL, MongoDB, Neo4j, H2',
          '- Testing: JUnit, Karma, Vitest',
        ],
      },
      {
        heading: 'Beyond graduation',
        paragraphs: [
          "Finishing school made me realize something important: knowledge needs to be used, otherwise it gradually fades away. I didn't want everything I'd learned to become just another chapter of my past.",
          "Since graduation, I've continued working on my portfolio projects, revisiting earlier assignments and analyzing how they were built. I look back at previous solutions, identify mistakes, consider alternative approaches and try to apply the lessons learned to new projects.",
          "I also continuously practise data structures and algorithms, mainly using Java and Go. For me, it's not just about finding a working solution, but understanding the problem, exploring different approaches and getting to the underlying principles.",
          "I like to dig deep into the tasks I take on. Sometimes perhaps deeper than strictly necessary, but that's also how I learn best.",
        ],
      },
      {
        heading: 'Looking ahead',
        paragraphs: [
          'My ambition is to become part of a professional development team, contribute to meaningful projects and continue growing as a software developer.',
          "I'm particularly interested in the technology behind financial institutions and the systems that support their everyday operations. It's an area where reliability, security and well-engineered solutions really matter.",
          "The current job market is challenging, and I'm open to opportunities where I can put my knowledge into practice, learn from experienced colleagues and prove what I can contribute.",
          "I'm ready for the next chapter.",
        ],
      },
    ],
    expanded: false,
  },
  {
    id: 'Projects',
    title: 'Projects',
    content: [
      {
        heading: 'Personal Profile Website',
        paragraphs: [
          'Angular, TypeScript, Vitest, hCaptcha, web3forms',
          'A personal project built to present my professional background, technical skills and development journey.',
        ],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/liogedz/profile',
          },
        ],
      },
      {
        heading: 'Developed a comprehensive REST API',
        paragraphs: [
          'Angular frontend, implementing authentication and authorization, Google and GitHub OAuth2 integration, two-factor authentication and H2 database persistence. User seeding with "JavaFaker". Pagination and sorting for Users administration and API rate limit for security purpose. Dark / light / System automated theme management.',
        ],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/liogedz/spring-rest-api',
          },
        ],
      },
      {
        heading: "Let's Travel – Full-stack and DevOps specialization project",
        paragraphs: [
          'Java, Spring Boot, Maven, Angular, Jenkins, SonarQube, Ansible, HashiCorp Vault, Elasticsearch, Neo4j, Postgres. Final specialization project originally designed for a team of 4–6 developers. Collaborated in a two-person team, taking primary responsibility for implementation and technical development. Worked with full-stack application development and an automated CI/CD pipeline,including infrastructure automation, code quality analysis and secrets management.',
        ],
        links: [
          {
            label: 'GoogleDrive video link',
            url: 'https://drive.google.com/file/d/1V8d-a7TKA96RK1zt8nFAnSX-Cs4go_zy/view?usp=sharing',
          },
        ],
      },
      {
        heading: 'Benefit Calculator – kood/Jõhvi technical challenge',

        paragraphs: [
          "Java, Spring Boot, Angular, H2 Developed a full-stack future parent's benefit calculation application as a technical challenge at kood/Jõhvi JobFair, including backend and frontend functionality and automated tests.",
        ],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/liogedz/benefit_calculator',
          },
        ],
      },
      {
        heading: 'AssemblyAI Client – API integration',
        paragraphs: [
          'Java, REST API',
          'Developed a lightweight Java client integrating with an external speech-to-text API.',
        ],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/liogedz/voice_to_text',
          },
        ],
      },
      {
        heading: 'Academic Project Portfolio',
        paragraphs: [
          'Some academic projects are maintained in private repositories in accordance with kood/Jõhvi school policy. Access can be provided to recruiters upon request for evaluation.',
        ],
      },
    ],
    expanded: false,
  },
];
