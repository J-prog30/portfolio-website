export type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
};

export type Certification = {
  name: string;
  filePath: string;
  previewPath: string;
  issuer?: string;
  year?: string;
};

export const portfolio = {
  name: "Jonathan Celis",
  initials: "JC",
  resumePath: "/resume-template.txt",
  email: "john.celis18@gmail.com",
  linkedinUrl: "",
  githubUrl: "https://github.com/J-prog30",
  skills: {
    current: ["HTML & CSS", "JavaScript", "React"],
    learning: ["Python", "MySQL"],
  },
  projects: [] as Project[],
  experience: {
    title: "U.S. Army Veteran",
    organization: "Military service",
    period: "Add service dates",
    description:
      "Add your role and verified highlights here. No unit, rank, dates, or responsibilities have been assumed.",
  },
  certifications: [
    {
      name: "React JS",
      filePath: "/react-js-certification.pdf",
      previewPath: "/react-js-certification-preview.png",
    },
    {
      name: "HTML & CSS Web Designer",
      filePath: "/html-css-web-designer-certification.pdf",
      previewPath: "/html-css-web-designer-certification-preview.png",
    },
    {
      name: "JavaScript",
      filePath: "/javascript-certification.pdf",
      previewPath: "/javascript-certification-preview.png",
    },
  ] as Certification[],
};
