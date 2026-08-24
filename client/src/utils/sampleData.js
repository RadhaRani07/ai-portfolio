/**
 * Pre-populated realistic sample resumes for instant 1-click testing & demoing.
 */

export const SAMPLE_RESUMES = {
  softwareEngineer: {
    label: "Full Stack Engineer (Alex Morgan)",
    rawText: `Alex Morgan
Senior Full-Stack Engineer
alex.morgan@techdev.io | (415) 890-2341 | San Francisco, CA
https://linkedin.com/in/alexmorgandev
https://github.com/alexmorgan-code
https://alexmorgan.dev

SUMMARY
Versatile Full-Stack Engineer with 5+ years of experience designing and deploying high-performance distributed web applications. Specializes in TypeScript, React, Node.js, and cloud native architectures.

SKILLS
Programming Languages: TypeScript, JavaScript, Python, Go, SQL, HTML5, CSS3
Frameworks & Libraries: React, Next.js, Node.js, Express, Tailwind CSS, Redux Toolkit, GraphQL
Cloud & Tools: Docker, Kubernetes, AWS (S3, Lambda, ECS), PostgreSQL, Redis, Git, CI/CD, Vite

EXPERIENCE
Senior Software Engineer | CloudScale Systems | San Francisco, CA
2022 - Present
• Spearheaded migration of legacy monolith to micro-frontends with Next.js and Tailwind, reducing page load latency by 45%.
• Architected real-time WebSocket telemetry pipeline in Node.js processing over 2M events daily.
• Mentored 6 junior engineers and established automated CI/CD deployment workflows with GitHub Actions.

Full Stack Developer | Nexa Labs | Austin, TX
2020 - 2022
• Developed modular customer portal using React and TypeScript, boosting user retention by 28%.
• Optimized complex PostgreSQL queries and Redis caching, cutting average API response time from 320ms to 65ms.
• Built RESTful microservices integrated with Stripe billing and webhook event handling.

PROJECTS
DevPulse - Realtime Performance Monitor
• Open-source developer dashboard tracking web vitals and backend microservice health in real-time.
• Built with React, TypeScript, Node.js, TimescaleDB, and Tailwind CSS.
• https://github.com/alexmorgan-code/devpulse | https://devpulse-demo.app

CloudSync CLI
• Ultra-fast command line tool for automating S3 asset synchronization and invalidation.
• Written in Go with cross-platform binary distributions.
• https://github.com/alexmorgan-code/cloudsync-cli

EDUCATION
University of California, Berkeley
Bachelor of Science in Computer Science | 2016 - 2020
GPA: 3.85 / 4.0 | Dean's Honors List

CERTIFICATIONS
AWS Certified Solutions Architect - Associate (Amazon Web Services, 2023)
Meta Certified Full-Stack Developer (Coursera, 2022)

ACHIEVEMENTS
1st Place Winner - CalHacks Hackathon 2019 (Built decentralized disaster response app)
Speaker at SF Node.js Meetup 2023 ("Scaling Real-Time WebSockets in Production")
`,
    structuredData: {
      personal: {
        fullName: "Alex Morgan",
        title: "Senior Full-Stack Engineer",
        email: "alex.morgan@techdev.io",
        phone: "(415) 890-2341",
        location: "San Francisco, CA",
        avatarUrl: null,
        tagline: "Passionate about building scalable, high-performance web applications and cloud architectures."
      },
      summary: "Versatile Full-Stack Engineer with 5+ years of experience designing and deploying high-performance distributed web applications. Specializes in TypeScript, React, Node.js, and cloud native architectures.",
      links: {
        linkedin: "https://linkedin.com/in/alexmorgandev",
        github: "https://github.com/alexmorgan-code",
        website: "https://alexmorgan.dev",
        twitter: null,
        other: []
      },
      skills: {
        languages: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "HTML5", "CSS3"],
        frameworks: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Redux Toolkit", "GraphQL"],
        tools: ["Docker", "Kubernetes", "AWS (S3, Lambda, ECS)", "PostgreSQL", "Redis", "Git", "CI/CD", "Vite"],
        technical: ["Distributed Systems", "REST & GraphQL APIs", "Microservices"],
        soft: ["Technical Leadership", "Agile/Scrum", "Mentorship"]
      },
      experience: [
        {
          id: "exp-1",
          company: "CloudScale Systems",
          role: "Senior Software Engineer",
          location: "San Francisco, CA",
          startDate: "2022",
          endDate: "Present",
          current: true,
          description: "Leading frontend and core platform services for high-throughput cloud infrastructure products.",
          highlights: [
            "Spearheaded migration of legacy monolith to micro-frontends with Next.js and Tailwind, reducing page load latency by 45%.",
            "Architected real-time WebSocket telemetry pipeline in Node.js processing over 2M events daily.",
            "Mentored 6 junior engineers and established automated CI/CD deployment workflows with GitHub Actions."
          ],
          technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "AWS"]
        },
        {
          id: "exp-2",
          company: "Nexa Labs",
          role: "Full Stack Developer",
          location: "Austin, TX",
          startDate: "2020",
          endDate: "2022",
          current: false,
          description: "Engineered scalable customer management portals and transactional billing microservices.",
          highlights: [
            "Developed modular customer portal using React and TypeScript, boosting user retention by 28%.",
            "Optimized complex PostgreSQL queries and Redis caching, cutting average API response time from 320ms to 65ms.",
            "Built RESTful microservices integrated with Stripe billing and webhook event handling."
          ],
          technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"]
        }
      ],
      education: [
        {
          id: "edu-1",
          institution: "University of California, Berkeley",
          degree: "Bachelor of Science",
          fieldOfStudy: "Computer Science",
          location: "Berkeley, CA",
          startDate: "2016",
          endDate: "2020",
          gpa: "3.85 / 4.0",
          honors: ["Dean's Honors List"]
        }
      ],
      projects: [
        {
          id: "proj-1",
          title: "DevPulse - Realtime Performance Monitor",
          description: "Open-source developer dashboard tracking web vitals and backend microservice health in real-time.",
          technologies: ["React", "TypeScript", "Node.js", "TimescaleDB", "Tailwind CSS"],
          link: "https://devpulse-demo.app",
          github: "https://github.com/alexmorgan-code/devpulse",
          highlights: ["Over 1,200 GitHub stars", "Sub-50ms query latency on live telemetry streams"],
          role: "Creator & Lead Maintainer",
          featured: true
        },
        {
          id: "proj-2",
          title: "CloudSync CLI",
          description: "Ultra-fast command line tool for automating S3 asset synchronization and invalidation.",
          technologies: ["Go", "AWS SDK", "CLI"],
          link: null,
          github: "https://github.com/alexmorgan-code/cloudsync-cli",
          highlights: ["Parallel multi-threaded chunk uploads", "Cross-platform releases for Mac/Linux/Windows"],
          role: "Author",
          featured: true
        }
      ],
      certifications: [
        {
          id: "cert-1",
          name: "AWS Certified Solutions Architect - Associate",
          issuer: "Amazon Web Services",
          issueDate: "2023",
          expiryDate: "2026",
          credentialId: "AWS-987123",
          url: null
        },
        {
          id: "cert-2",
          name: "Meta Certified Full-Stack Developer",
          issuer: "Coursera / Meta",
          issueDate: "2022",
          expiryDate: null,
          credentialId: "META-44210",
          url: null
        }
      ],
      achievements: [
        {
          id: "ach-1",
          title: "1st Place Winner - CalHacks Hackathon",
          issuer: "CalHacks",
          date: "2019",
          description: "Built decentralized offline disaster response web app with P2P mesh sync."
        },
        {
          id: "ach-2",
          title: "Invited Speaker at SF Node.js Meetup",
          issuer: "SF Tech Community",
          date: "2023",
          description: "Presented 'Scaling Real-Time WebSockets in Production' to 150+ engineers."
        }
      ],
      publications: [],
      interests: ["Open Source Development", "Distributed Systems", "Bouldering", "Espresso Brewing"],
      meta: {
        template: "modern-developer",
        extractedWithAi: true,
        lastUpdated: new Date().toISOString()
      }
    }
  },

  aiEngineer: {
    label: "AI / Machine Learning Engineer (Maya Lin)",
    rawText: `Maya Lin
AI Research Engineer & Data Scientist
maya.lin.ai@gmail.com | +1 (650) 419-7720 | Palo Alto, CA
https://linkedin.com/in/mayalin-ai
https://github.com/mayalin-ml

SUMMARY
AI Engineer specializing in Large Language Models, agentic reasoning, and high-throughput vector search pipelines. Experienced in fine-tuning open-source models and building production inference systems.

SKILLS
Programming Languages: Python, C++, Rust, SQL, JavaScript
Frameworks: PyTorch, Hugging Face Transformers, LangChain, vLLM, FastAPI, React
MLOps & Infrastructure: Ray, Kubernetes, Docker, Triton Inference Server, Pinecone, Weights & Biases

EXPERIENCE
AI Engineer | NeuralScale AI | San Francisco, CA
2023 - Present
• Designed low-latency RAG system indexing 50M+ documents with hybrid dense-sparse vector search.
• Fine-tuned 7B parameter models using LoRA and QLoRA, achieving 94% task accuracy on domain benchmarks.
• Decreased GPU inference costs by 40% utilizing speculative decoding and quantization with vLLM.

Machine Learning Intern | Stanford AI Lab | Stanford, CA
2022 - 2023
• Researched multi-modal vision-language alignment under Prof. guidance.
• Authored research paper on robust few-shot classification under distribution shifts.

PROJECTS
AgentFlow - Multi-Agent Orchestration Framework
• Open-source Python library for asynchronous tool-calling agents with deterministic guardrails.
• https://github.com/mayalin-ml/agentflow

VectorFast
• High-performance embedding similarity search server written in Rust with Python bindings.
• https://github.com/mayalin-ml/vectorfast

EDUCATION
Stanford University
Master of Science in Computer Science (Artificial Intelligence Specialization) | 2021 - 2023
Bachelor of Science in Mathematical & Computational Science | 2017 - 2021
`,
    structuredData: {
      personal: {
        fullName: "Maya Lin",
        title: "AI Research Engineer & Data Scientist",
        email: "maya.lin.ai@gmail.com",
        phone: "+1 (650) 419-7720",
        location: "Palo Alto, CA",
        avatarUrl: null,
        tagline: "Specializing in Large Language Models, agentic architectures, and production neural inference."
      },
      summary: "AI Engineer specializing in Large Language Models, agentic reasoning, and high-throughput vector search pipelines. Experienced in fine-tuning open-source models and building production inference systems.",
      links: {
        linkedin: "https://linkedin.com/in/mayalin-ai",
        github: "https://github.com/mayalin-ml",
        website: null,
        twitter: null,
        other: []
      },
      skills: {
        languages: ["Python", "C++", "Rust", "SQL", "JavaScript"],
        frameworks: ["PyTorch", "Hugging Face Transformers", "LangChain", "vLLM", "FastAPI", "React"],
        tools: ["Ray", "Kubernetes", "Docker", "Triton Inference Server", "Pinecone", "Weights & Biases"],
        technical: ["LLM Fine-Tuning (LoRA)", "Retrieval-Augmented Generation (RAG)", "Vector Databases"],
        soft: ["Research Collaboration", "System Design"]
      },
      experience: [
        {
          id: "exp-ai-1",
          company: "NeuralScale AI",
          role: "AI Engineer",
          location: "San Francisco, CA",
          startDate: "2023",
          endDate: "Present",
          current: true,
          description: "Leading RAG pipelines and custom LLM fine-tuning architectures.",
          highlights: [
            "Designed low-latency RAG system indexing 50M+ documents with hybrid dense-sparse vector search.",
            "Fine-tuned 7B parameter models using LoRA and QLoRA, achieving 94% task accuracy on domain benchmarks.",
            "Decreased GPU inference costs by 40% utilizing speculative decoding and quantization with vLLM."
          ],
          technologies: ["Python", "PyTorch", "vLLM", "Hugging Face", "Pinecone", "FastAPI"]
        },
        {
          id: "exp-ai-2",
          company: "Stanford AI Lab",
          role: "Machine Learning Intern",
          location: "Stanford, CA",
          startDate: "2022",
          endDate: "2023",
          current: false,
          description: "Researched multi-modal vision-language alignment under faculty guidance.",
          highlights: [
            "Researched multi-modal vision-language alignment under Prof. guidance.",
            "Authored research paper on robust few-shot classification under distribution shifts."
          ],
          technologies: ["Python", "PyTorch", "CUDA", "Ray"]
        }
      ],
      education: [
        {
          id: "edu-ai-1",
          institution: "Stanford University",
          degree: "Master of Science",
          fieldOfStudy: "Computer Science (AI Specialization)",
          location: "Stanford, CA",
          startDate: "2021",
          endDate: "2023",
          gpa: "3.92 / 4.0",
          honors: []
        },
        {
          id: "edu-ai-2",
          institution: "Stanford University",
          degree: "Bachelor of Science",
          fieldOfStudy: "Mathematical & Computational Science",
          location: "Stanford, CA",
          startDate: "2017",
          endDate: "2021",
          gpa: "3.90 / 4.0",
          honors: []
        }
      ],
      projects: [
        {
          id: "proj-ai-1",
          title: "AgentFlow - Multi-Agent Orchestration Framework",
          description: "Open-source Python library for asynchronous tool-calling agents with deterministic guardrails.",
          technologies: ["Python", "AsyncIO", "OpenAI / Gemini SDK", "Pydantic"],
          link: null,
          github: "https://github.com/mayalin-ml/agentflow",
          highlights: ["2,400+ GitHub stars", "Adopted by multiple enterprise AI startups"],
          role: "Creator",
          featured: true
        }
      ],
      certifications: [],
      achievements: [
        {
          id: "ach-ai-1",
          title: "NeurIPS Workshop Oral Presentation",
          issuer: "NeurIPS",
          date: "2023",
          description: "Presented research paper on efficiency in generative AI alignment."
        }
      ],
      publications: [
        {
          id: "pub-1",
          title: "Efficient Quantization and Parameter-Efficient Tuning for Edge Inference",
          publisher: "ArXiv / Conference Workshop",
          date: "2023",
          url: "https://arxiv.org",
          description: "Explores post-training quantization techniques for 7B parameter models."
        }
      ],
      interests: ["Deep Learning", "Robotics", "Rock Climbing", "Chess"],
      meta: {
        template: "creative-developer",
        extractedWithAi: true,
        lastUpdated: new Date().toISOString()
      }
    }
  }
};
