// Project descriptions for popups
const projectDescriptions = {
  // Internships
  "Faire - Software Engineering Intern": `
Faire is a late stage YC startup and a Forbes 2025 Top Startup Employer. They're an online wholesale marketplace that connects brands to retailers, with a mission
of "empowering entrepreneurs to chase their dreams". I worked on the Discovery team, which helps retailers find new brands and products quickly.

More about my work:

• Analyzed user behavior with SQL and Python (Pandas, Matplotlib), then enabled early rendering with TypeScript and Kotlin by prefetching APIs on user actions, cutting load times to under 1s for 77% of users (up from 50%)

• Frontend DRE for a product recommendation system that led to a 1.5% increase in order volume

• Migrated 30+ components from MobX/class-based architecture with Vanilla Extract to React hooks or RSCs with Tailwind CSS to support a server-driven UI

• Implemented impression context providers in TypeScript that track over 500k clicks and views daily across all product carousels<br/>
`,
  
  "Johnson & Johnson - Data + Backend": `
    • Main developer for an app created with Python, SQL, and HTML/CSS, hosted on AWS, enabling agencies to
update internal Snowflake tables, saving over 1000 hours/year by eliminating the need for company staff to handle
these updates.

• Developed a Python framework to detect improper data ingestions across both Snowflake and Delta tables on
Azure, identifying 472 faulty ingestions from the summer

• Prepared over 3000 datasets from survey collections for ML training using Pandas.
  `,
  
  // Projects
  "AWS Cloud Club Founder": `
    Founded the first AWS Cloud Club in Canada! Hosted a 100+ studnet conference at the AWS office, featuring GenAI + Infrastructure labs, and industry panels. Led a Machine Learning API Camp for 50+ students on integrating Amazon Rekognition and Textract into a Vue3 app. Ran workshops on S3 hosting, SageMaker, and more.
  `,
  
  "CFR Poker Optimization": `
    Implemented the Counterfactual Regret Minimization (CFR) algorithm to compute near-optimal strategies in a simplified poker environment. Built a recursive solver that traverses the game tree, updates regret values over multiple iterations, and converges toward a Nash equilibrium (a state where no player can unilaterally improve their outcome by changing their strategy).
  `,
  
  "RayTracer": `
    Work in progress! Check back soon.
  `,
  
  "Compiler": `
    Built a full compiler for a custom language in Scala, converting source code into MIPS assembly. It includes a maximal munch tokenizer, parser, symbol table for type checking, IR generation, and MIPS code output with basic garbage collection.
  `,
  
  "Octoproject": `
    Built a Bluetooth-based anti-theft system using accelerometers to detect when personal items are touched. Sends real-time alerts via a React Native app using push notifications and WebSockets. Backend built in Go and Python, with firmware in C on Raspberry Pi. Secured with JWT, deployed via Docker and GitLab CI/CD
  `,
  
  // Hackathons
  "Technova (WINNER)": `
    Flock $tocks is a stock recommendation app with live debates. After logging in, users are shown stock suggestions based on their preferences and income. A joystick lets them switch between 3D creatures with very different viewpoints, who debate whether to invest. At the end, users receive personalized portfolios and performance dashboards for their chosen stocks. Built with React, Python, Flask, Streamlit, ElevenLabs, OpenAI, Whisper, PropelAuth, and Spline.
    
  `,
  
  "HackMIT": `
    VR Tea with Iroh is a therapeutic VR experience where users sit down for tea with a realistic 3D Uncle Iroh. The avatar remembers past conversations, responds to emotions, and dynamically changes the scene and music based on user mood. Songs are generated on the spot using the Suno API. Built with Unity, C#, Python, Whisper, ElevenLabs, Vapi, Suno, and Convex.
  `,
  
  "SheHacks (WINNER)": `
    SqWiTS Game is a Squid Game-inspired study punishment app that uses computer vision and behavioral prediction to keep users off their phones. A Random Forest model predicts survival chances at the start.
    Users lose lives when they check their phone and face escalating punishments—like like having to gather people into their camera frame, generating AI roast songs or sending embarrassing emails. The app includes a talking guard avatar for “motivational” insults. Created with React, YOLOv5, Flask, Websockets, OpenAI, Databricks, and Procreate hand-drawn characters.
  `,
  
  "Hack the North": `
    SocialEye is a smart home surveillance system that connects to Discord. Using multithreading and a Raspberry Pi, it detects movement and sends footage and alerts to a Discord user in real-time. Built with Python, Flask, Google Cloud, Replit, and Discord bot integration.
  `,
  
  "Web3Apps (WINNER)": `
    Terra Taskers gamifies sustainability. Users complete weekly eco-tasks and post proof to a global feed. Verified tasks earn them FLOW crypto rewards via smart contracts. Built with Flask, Python, Circle API, HTML/CSS/JS, and deta.space.
  `,
  
  "HawkHacks": `
    HydroPal uses computer vision to track water intake and grows a virtual plant as users drink water. Meeting daily goals earns Metis tokens for customizing the app or gifting points to friends. Built with React, Flask, YOLO, MongoDB, Solidity (Sepolia testnet), and deployed with smart contracts.
  `,
  

  "Susquehanna Discovery": `
    Intro to quant trading, learned about SIGs culutre, and practiced probability techniques.
  `,
  
  "Citadel Boundless": `
    At the Philadelphia Museum of Art, I met Judit Polgár, the top female chess player in history. She shared how she prepared for tournaments, her strategy to beat Kasparov using his own techniques, and her advice for succeeding as a woman in a male-dominated field. We watched her beat four of us at once in a live match, then ended the evening networking with Citadel traders and engineers.
  `,
  
  "Jane Street WISE": `
    Travelled to NYC with some of the coolest students I've ever met. We learned OCAML programming and probabilities, played strategic thinking games, learned about
    market making + liquidity provision, and more about the firm in general.

    We also went to a WiSE Reunion program one year later at the NYC office as well.
  `,
  
  "Grace Hopper": `
    Largest gathering of women in tech.
  `,
  
  "Harvard WeCode": `
    Netowrking conference that I received the WiCS Innovation fund to attend. I met Tracy from AWS here, who inspired me to start the AWS Club at Waterloo.
  `,
  
  "OpenAI Leadership Exchange": `
    Discussing the future of AI.
  `,
  
  "More Coming Soon...": `
    Feel free to reach out if you'd like to collaborate on something interesting!
  `
};

export default projectDescriptions; 