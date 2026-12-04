// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "A growing collection of your cool projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-students",
          title: "students",
          description: "members of the group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/students/";
          },
        },{id: "news-two-of-our-works-are-accepted-by-acl-main-2025",
          title: 'Two of our works are accepted by ACL main 2025.',
          description: "",
          section: "News",},{id: "news-beatgan-is-selected-as-one-of-the-most-influential-ijcai-papers-2026-03-version",
          title: 'BeatGAN is selected as one of the Most Influential IJCAI Papers (2026-03 Version)....',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-by-icml-2026-one-spotlight",
          title: 'Two papers are accepted by ICML 2026 (one Spotlight).',
          description: "",
          section: "News",},{id: "news-skillforge-co-evolving-skills-and-agents-via-dynamic-skill-lifecycles-is-accepted-by-neurips-2026",
          title: 'SkillForge: Co-Evolving Skills and Agents via Dynamic Skill Lifecycles is accepted by NeurIPS...',
          description: "",
          section: "News",},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-context-faithfulness",
          title: 'Context Faithfulness',
          description: "LLMs follow the context knowledge",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "projects-context-faithfulness",
          title: 'Context Faithfulness',
          description: "LLMs follow the context knowledge",
          section: "Projects",handler: () => {
              window.location.href = "/projects/context_faith/";
            },},{id: "projects-heatmap",
          title: 'Heatmap',
          description: "Heatmap for point list",
          section: "Projects",handler: () => {
              window.location.href = "/projects/heatmap/";
            },},{id: "projects-refinex",
          title: 'RefineX',
          description: "Refining pre-training data at scale with expert-guided programs",
          section: "Projects",handler: () => {
              window.location.href = "/projects/refinex/";
            },},{id: "projects-rubric",
          title: 'Rubric',
          description: "Reward and guidance through rubrics for multi-domain reasoning",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rubric/";
            },},{id: "projects-skillforge",
          title: 'SkillForge',
          description: "Co-evolving skills and agents via dynamic skill lifecycles",
          section: "Projects",handler: () => {
              window.location.href = "/projects/skillforge/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%69%75%73%68%65%6E%67%68%75%61 %61%74 %69%63%74.%61%63.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/shenghua-liu", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-2120-3598", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=W8I9dyEAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.ict.ac.cn/sourcedb/cn/jssrck/201411/t20141115_4253438.html", "_blank");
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
