// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Research, coursework, and experiments across machine learning and intelligent systems.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-autonomous-mobile-robot",
          title: 'Autonomous Mobile Robot',
          description: "Built and programmed a microcontroller-based robot to autonomously navigate an obstacle course",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2021_mobile_robots/";
            },},{id: "projects-viscon-hackathon-zurich-2022",
          title: 'VIScon Hackathon Zurich 2022',
          description: "Anti-foodwaste app for VSETH events",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2022_viscon_hackathon_zurich/";
            },},{id: "projects-visible-light-communication-chat",
          title: 'Visible Light Communication Chat',
          description: "Arduino and Python chat system that transmits messages through visible light",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2023_eth_zurich_vlc_chat/";
            },},{id: "projects-early-dementia-detection-from-speech",
          title: 'Early Dementia Detection from Speech',
          description: "NLP pipeline with Whisper transcription, GPT-3 embeddings, and machine learning",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2023_gpt3_dementia_prediction/";
            },},{id: "projects-real-and-simulated-aloha-robots",
          title: 'Real and Simulated ALOHA Robots',
          description: "Imitation learning with teleoperation, simulation, and Movement Primitive Diffusion",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2024_alr_research_project/";
            },},{id: "projects-robust-human-activity-recognition-with-missing-sensors",
          title: 'Robust Human Activity Recognition with Missing Sensors',
          description: "Adapting shared-specific feature modeling to maintain activity recognition performance when sensor modalities are missing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2024_bachelor_thesis_shaspec/";
            },},{id: "projects-hack-nation-global-ai-hackathon-2025",
          title: 'Hack-Nation Global AI Hackathon 2025',
          description: "AI for Financial Document Analysis and Investment Strategy",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2025_hack_nation/";
            },},{id: "projects-explainable-ai-for-robot-action-predictions",
          title: 'Explainable AI for Robot Action Predictions',
          description: "Research project on graph-based explanations for imitation learning in robotics",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2025_irl_research_project/";
            },},{id: "projects-nasa-space-apps-challenge-2025",
          title: 'NASA Space Apps Challenge 2025',
          description: "Space Biology Knowledge Engine",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2025_nasa_space_apps_challenge/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%69%6E%66%6F@%6C%75%6B%61%73%70%72%6F%62%73%74.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/lukas-probst", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/probstlukas", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
