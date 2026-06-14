const RESEARCH_DATA = {
  personalInfo: {
    name: "Mahesh Neelakanta",
    title: "Ph.D. Student in Computer Science",
    institution: "Florida Atlantic University",
    department: "Department of Electrical Engineering & Computer Science (EECS)",
    lab: "Tecore Networks Lab",
    advisor: "Dr. Imad Mahgoub",
    email: "mneelakanta@fau.edu",
    office: "Engineering East Building, Room 403",
    avatar: "assets/images/mahesh.jpg",
    socials: {
      githubPersona: "https://github.com/neelakanta",
      githubSchool: "https://github.com/faumahesh",
      linkedin: "https://www.linkedin.com/in/maheshneelakanta/",
      orcid: "https://orcid.org/0000-0001-9232-9636",
      email: "mailto:mneelakanta@fau.edu"
    },
    cvUrl: "#"
  },

  about: {
    bio: "I am a second-year Ph.D. student in the Department of Electrical Engineering & Computer Science (EECS) at Florida Atlantic University, where I conduct research at the Tecore Networks Lab under the supervision of Dr. Imad Mahgoub. Alongside my research, I serve as the IT Director for the FAU Libraries, leading technology solutions, FinOps, and cloud systems to support student, faculty, and community services.",
    researchSummary: "My primary research is focused on the area of 'AI and Drones'—specifically investigating the intersection of Generative AI Models and Drone Swarms to enable decentralized, robust, and adaptive coordination. I also have deep interests and experience in Virtual and Augmented Reality (XR) training frameworks, Cloud Computing (operations and FinOps), and Embedded Systems (specifically Internet of Things and MCUs)."
  },

  education: [
    {
      degree: "Ph.D. in Computer Science",
      institution: "Florida Atlantic University",
      period: "2024 - Present",
      details: "Researching at the Tecore Networks Lab, advised by Dr. Imad Mahgoub. GPA: 4.0/4.0."
    },
    {
      degree: "M.S. in Computer Science",
      institution: "Florida Atlantic University",
      period: "Graduated",
      details: "Specialization in Computer Systems, Cloud Computing, and Embedded Systems."
    },
    {
      degree: "B.S. in Computer Engineering",
      institution: "Florida Atlantic University",
      period: "Graduated",
      details: "Focus on Microcontrollers, Hardware Design, and Network Infrastructure."
    }
  ],

  researchInterests: [
    {
      title: "Generative AI & Drone Swarms",
      description: "Applying advanced generative models to coordinate autonomous, decentralized drone swarms in dynamic obstacle fields.",
      icon: "shield"
    },
    {
      title: "Virtual & Augmented Reality",
      description: "Developing immersive VR/AR (XR) simulator frameworks for vocational training and accessibility accommodations.",
      icon: "eye"
    },
    {
      title: "Cloud Computing & FinOps",
      description: "Designing operationally efficient and cost-optimized hybrid cloud infrastructures for academic and enterprise workloads.",
      icon: "brain"
    },
    {
      title: "Embedded Systems & IoT",
      description: "Designing low-power microcontroller-based edge nodes for real-time remote environmental sensing and telemetry.",
      icon: "activity"
    }
  ],

  publications: [
    {
      id: "neelakanta2026generative",
      title: "Generative AI for Decentralized Trajectory Planning in Autonomous Drone Swarms",
      authors: "Mahesh Neelakanta, Imad Mahgoub",
      venue: "IEEE International Conference on Robotics and Automation (ICRA)",
      year: 2026,
      type: "conference",
      paperUrl: "https://arxiv.org",
      codeUrl: "https://github.com/faumahesh",
      abstract: "We introduce a novel path planning algorithm for drone swarms utilizing a specialized generative diffusion model. Operating locally on each drone's edge hardware, the model generates cooperative trajectories that ensure high swarm density, collision avoidance, and robust obstacle navigation.",
      bibtex: `@inproceedings{neelakanta2026generative,
  title={Generative AI for Decentralized Trajectory Planning in Autonomous Drone Swarms},
  author={Neelakanta, Mahesh and Mahgoub, Imad},
  booktitle={IEEE International Conference on Robotics and Automation (ICRA)},
  year={2026}
}`
    },
    {
      id: "neelakanta2025xrenable",
      title: "XR-Enable: Virtual Reality Simulator Framework for Inclusive Workforce Training",
      authors: "Mahesh Neelakanta, Imad Mahgoub",
      venue: "ACM Conference on Human Factors in Computing Systems (CHI)",
      year: 2025,
      type: "conference",
      paperUrl: "https://arxiv.org",
      codeUrl: "https://github.com/faumahesh",
      abstract: "This paper describes XR-Enable, an immersive virtual reality framework built to train students with developmental disabilities in workforce skill sets. The study details hardware optimizations and user interface accessibility adjustments that improve task retention.",
      bibtex: `@inproceedings{neelakanta2025xrenable,
  title={XR-Enable: Virtual Reality Simulator Framework for Inclusive Workforce Training},
  author={Neelakanta, Mahesh and Mahgoub, Imad},
  booktitle={ACM Conference on Human Factors in Computing Systems (CHI)},
  year={2025}
}`
    },
    {
      id: "neelakanta2025edge",
      title: "Edge-based Decentralized Task Allocation in Drone Swarms via quantized Models",
      authors: "Mahesh Neelakanta, Imad Mahgoub",
      venue: "IEEE Transactions on Mobile Computing (TMC)",
      year: 2025,
      type: "journal",
      paperUrl: "https://arxiv.org",
      codeUrl: "https://github.com/faumahesh",
      abstract: "We propose a decentralized scheduling architecture for heterogeneous drone swarms. By running quantized edge AI agents on onboard microcontrollers (MCUs), individual nodes dynamically negotiate tasks and adapt to changing wind conditions and payload constraints.",
      bibtex: `@article{neelakanta2025edge,
  title={Edge-based Decentralized Task Allocation in Drone Swarms via quantized Models},
  author={Neelakanta, Mahesh and Mahgoub, Imad},
  journal={IEEE Transactions on Mobile Computing},
  year={2025}
}`
    },
    {
      id: "neelakanta2024finops",
      title: "Operational FinOps: Cost Optimization of Cloud Architecture in High-Throughput Academic Libraries",
      authors: "Mahesh Neelakanta",
      venue: "Journal of Library Technology and Administration",
      year: 2024,
      type: "journal",
      paperUrl: "https://arxiv.org",
      codeUrl: "",
      abstract: "This paper reviews architectural transformations implemented at Florida Atlantic University Libraries. We present a structured FinOps framework that aligns cloud expenditure with real-time student discovery traffic, reducing operational cost by 35% without degrading search latency.",
      bibtex: `@article{neelakanta2024finops,
  title={Operational FinOps: Cost Optimization of Cloud Architecture in High-Throughput Academic Libraries},
  author={Neelakanta, Mahesh},
  journal={Journal of Library Technology and Administration},
  volume={14},
  number={2},
  pages={112--128},
  year={2024}
}`
    }
  ],

  projects: [
    {
      title: "Access Tech: AWS Cloud Foundations",
      description: "Created and teach a specialized cloud curriculum under FAU Access Tech. Designed to empower students with disabilities to learn AWS Cloud Foundations, gain certifications, and transition into technology-related jobs.",
      image: "assets/images/project-accesstech.png",
      tags: ["AWS", "Cloud Computing", "Accessibility", "Education"],
      codeUrl: "https://github.com/faumahesh",
      paperUrl: "https://www.fau.edu/accesstech/",
      status: "ongoing"
    },
    {
      title: "XR Enable Program",
      description: "Designing virtual reality and augmented reality training simulators focused on workforce skill development for students with developmental and cognitive disabilities, enabling immersive safe learning spaces.",
      image: "assets/images/project-xrenable.png",
      tags: ["Unity", "C#", "Virtual Reality", "Workforce Training"],
      codeUrl: "https://github.com/faumahesh",
      paperUrl: "https://github.com/faumahesh",
      status: "ongoing"
    },
    {
      title: "FAU Libraries Technology Infrastructure",
      description: "Directing IT operations and library systems across all FAU campuses. Implemented FinOps framework for library discovery databases, high-availability storage pools, and cloud systems serving over 30,000 users.",
      image: "assets/images/project-faulibraries.png",
      tags: ["FinOps", "Systems Architecture", "Cloud Migration", "Kubernetes"],
      codeUrl: "https://github.com/neelakanta",
      paperUrl: "https://library.fau.edu/staff/mahesh",
      status: "ongoing"
    }
  ],

  grants: [
    {
      title: "Access Tech Educational Grant",
      agency: "Florida Atlantic University / State of Florida Accessibility Initiatives",
      amount: "Sponsored Curriculum Development",
      year: "2024 - Present",
      description: "Supports cloud training courses, adaptive classrooms, and certification vouchers for students with physical and cognitive disabilities."
    },
    {
      title: "XR Enable Workforce Grant",
      agency: "FAU Student Accessibility Services & Tech Fee Funding",
      amount: "$45,000",
      year: "2025",
      description: "Funding for commercial VR headsets (Meta Quest), sensory equipment, and software engineering of simulator software."
    },
    {
      title: "EECS Doctoral Research Assistantship",
      agency: "Tecore Networks Lab, FAU",
      amount: "Full Tuition + Stipend",
      year: "2024 - Present",
      description: "Doctoral research funding supporting development of intelligent path planning algorithms for UAV coordinate swarms."
    }
  ],

  news: [
    {
      date: "June 2026",
      content: "Successfully completed our prototype run of decentralized generative path planning on micro-drones at the Tecore Networks Lab."
    },
    {
      date: "Jan 2026",
      content: "Began instruction for the Spring 2026 AWS Cloud Foundations cohort under the Access Tech Initiative."
    },
    {
      date: "Oct 2025",
      content: "Presented our XR-Enable research findings on virtual vocational training platforms at the university student accessibility seminar."
    },
    {
      date: "Aug 2024",
      content: "Excited to begin my Ph.D. in Computer Science at Florida Atlantic University under the advisement of Dr. Imad Mahgoub."
    }
  ]
};
