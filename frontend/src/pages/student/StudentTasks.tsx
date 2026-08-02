import React, { useState } from 'react';
import { CheckCircle2, Lock, PlayCircle, ExternalLink, Code, FileText, Send, Loader2, Cloud, Server, Database, Box, Globe, ChevronDown, ChevronUp, BookOpen, Target, Award, ListChecks, Info, Wrench, Book } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/axios';
import { useAuthStore } from '../../store/authStore';

const DOMAIN_TASKS: Record<string, any[]> = {
  'Cloud Computing': [
    { title: 'Cloud Fundamentals & Service Models', tech: 'AWS, Azure, GCP Basics', desc: 'Learn the core concepts of cloud computing, IaaS, PaaS, SaaS, and explore different cloud provider consoles.', duration: '2 Days', difficulty: 'BEGINNER' },
    { title: 'Virtual Machine Deployment', tech: 'EC2 / Compute Engine, Linux, SSH', desc: 'Provision, configure, and connect to a virtual machine in the cloud securely.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'Cloud Storage & Networking', tech: 'S3, VPC, IAM, DNS', desc: 'Configure secure cloud storage buckets, set up a basic Virtual Private Cloud, and manage access policies.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Docker Container Deployment', tech: 'Docker, Cloud Run / ECS', desc: 'Containerize a basic web application using Docker and deploy it to a managed container service.', duration: '3 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Web Application Deployment on Cloud', tech: 'Load Balancers, Auto Scaling, CI/CD', desc: 'Deploy a highly available web application utilizing load balancing and auto-scaling groups.', duration: '5 Days', difficulty: 'ADVANCED' }
  ],
  'Java Full Stack Developer': [
    { title: 'Personal Portfolio Website using HTML, CSS & JavaScript', tech: 'HTML, CSS, JavaScript', desc: 'Build a responsive personal portfolio to showcase your skills and projects.', duration: '2 Days', difficulty: 'BEGINNER' },
    { title: 'Student Management System using Core Java', tech: 'Core Java, OOP, Collections', desc: 'Develop a console-based application to manage student records efficiently.', duration: '4 Days', difficulty: 'BEGINNER' },
    { title: 'REST API Development using Spring Boot', tech: 'Spring Boot, REST, JPA', desc: 'Create RESTful endpoints for managing resources with proper standard HTTP methods.', duration: '5 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Full Stack CRUD Application using React & Spring Boot', tech: 'React, Spring Boot, Axios', desc: 'Integrate the frontend with backend APIs to perform create, read, update, and delete operations.', duration: '6 Days', difficulty: 'ADVANCED' },
    { title: 'Authentication System using JWT & MySQL', tech: 'Spring Security, JWT, MySQL', desc: 'Implement secure user authentication and authorization using JSON Web Tokens.', duration: '5 Days', difficulty: 'ADVANCED' }
  ],
  'UI/UX': [
    { title: 'User Research & Persona Creation', tech: 'Figma, Miro, Research Tools', desc: 'Conduct basic user research and create user personas for a target application.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'Wireframe Design', tech: 'Figma, Balsamiq', desc: 'Design low-fidelity wireframes mapping out the user journey and page structures.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'High-Fidelity Mobile App Design', tech: 'Figma, UI Patterns', desc: 'Transform wireframes into high-fidelity screens with proper typography and colors.', duration: '5 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Interactive Prototype using Figma', tech: 'Figma Prototyping', desc: 'Link screens together to create a clickable, interactive prototype of your application.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Complete Case Study Documentation', tech: 'Behance, Notion, Presentation', desc: 'Document the entire design process, challenges faced, and final outcomes in a case study.', duration: '4 Days', difficulty: 'ADVANCED' }
  ],
  'Data Science': [
    { title: 'Data Cleaning & Preprocessing', tech: 'Python, Pandas, NumPy', desc: 'Clean missing values and prepare raw datasets for analysis and modeling.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'Exploratory Data Analysis (EDA)', tech: 'Pandas, Matplotlib, Seaborn', desc: 'Analyze datasets to summarize their main characteristics with visual methods.', duration: '4 Days', difficulty: 'BEGINNER' },
    { title: 'Data Visualization Dashboard', tech: 'Tableau / PowerBI, Plotly', desc: 'Build an interactive dashboard to visually communicate key data insights.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Machine Learning Model Development', tech: 'Scikit-Learn, Regression/Classification', desc: 'Train, test, and evaluate a basic machine learning model on a cleaned dataset.', duration: '5 Days', difficulty: 'ADVANCED' },
    { title: 'Sales Prediction Project', tech: 'Python, Scikit-Learn, XGBoost', desc: 'Develop an end-to-end predictive model to forecast future sales based on historical data.', duration: '6 Days', difficulty: 'ADVANCED' }
  ],
  'Artificial Intelligence & Machine Learning': [
    { title: 'Python for AI Fundamentals', tech: 'Python, NumPy, Pandas', desc: 'Master the basic Python libraries essential for artificial intelligence and machine learning.', duration: '2 Days', difficulty: 'BEGINNER' },
    { title: 'Data Preprocessing for Machine Learning', tech: 'Scikit-Learn, Data Scaling', desc: 'Prepare complex datasets using feature scaling, encoding, and imputation techniques.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'Machine Learning Classification Model', tech: 'Scikit-Learn, SVM, Random Forest', desc: 'Build models to classify data into discrete categories and evaluate accuracy metrics.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Deep Learning using TensorFlow', tech: 'TensorFlow, Keras, Neural Networks', desc: 'Construct and train a basic Artificial Neural Network for complex pattern recognition.', duration: '5 Days', difficulty: 'ADVANCED' },
    { title: 'AI-Based Image Classification Project', tech: 'CNNs, OpenCV, TensorFlow', desc: 'Develop a Convolutional Neural Network to accurately classify images into multiple categories.', duration: '6 Days', difficulty: 'ADVANCED' }
  ],
  'Cybersecurity & Ethical Hacking': [
    { title: 'Networking Fundamentals', tech: 'TCP/IP, OSI Model, Wireshark', desc: 'Understand core networking concepts, protocols, and how to analyze network traffic.', duration: '2 Days', difficulty: 'BEGINNER' },
    { title: 'Linux Command Line Basics', tech: 'Linux, Bash, File Permissions', desc: 'Master essential Linux commands required for penetration testing and system administration.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'Vulnerability Assessment', tech: 'Nmap, Nessus, OpenVAS', desc: 'Scan and identify security vulnerabilities in systems and network infrastructures.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Web Application Security Testing', tech: 'Burp Suite, OWASP Top 10', desc: 'Test web applications for common vulnerabilities like SQLi and XSS.', duration: '5 Days', difficulty: 'ADVANCED' },
    { title: 'Capture The Flag (CTF) Challenge', tech: 'Kali Linux, Metasploit, Recon', desc: 'Apply ethical hacking skills to solve practical CTF challenges and exploit vulnerable machines.', duration: '5 Days', difficulty: 'ADVANCED' }
  ],
  'Python Development': [
    { title: 'Python Fundamentals & OOP', tech: 'Python, OOP concepts', desc: 'Learn core Python syntax and object-oriented programming principles.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'File Handling & Exception Handling', tech: 'Python I/O, Try/Except', desc: 'Read and write files securely while handling unexpected errors gracefully.', duration: '2 Days', difficulty: 'BEGINNER' },
    { title: 'Python GUI Calculator', tech: 'Tkinter / PyQt', desc: 'Develop a desktop graphical user interface application for a functioning calculator.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'REST API using Flask', tech: 'Flask, REST, JSON', desc: 'Create lightweight backend endpoints for web applications using the Flask framework.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Employee Management System', tech: 'Python, SQLite / MySQL, Flask', desc: 'Build a complete system to manage employee data with a database backend.', duration: '6 Days', difficulty: 'ADVANCED' }
  ],
  'Web Development': [
    { title: 'Personal Portfolio Website', tech: 'HTML, CSS, JavaScript', desc: 'Design and build a responsive static website to showcase your skills and resume.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'Responsive Landing Page', tech: 'HTML, CSS (Flexbox/Grid), Tailwind', desc: 'Create a landing page that looks great on mobile, tablet, and desktop devices.', duration: '3 Days', difficulty: 'BEGINNER' },
    { title: 'To-Do List Web Application', tech: 'JavaScript, DOM Manipulation, LocalStorage', desc: 'Build an interactive task manager that saves data in the browser.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'Weather Forecast Dashboard', tech: 'JavaScript, Fetch API, OpenWeatherMap', desc: 'Fetch real-time weather data from a third-party API and display it dynamically.', duration: '4 Days', difficulty: 'INTERMEDIATE' },
    { title: 'E-Commerce Shopping Website', tech: 'React / JS, State Management, API', desc: 'Develop a storefront with a product catalog, shopping cart, and mock checkout flow.', duration: '7 Days', difficulty: 'ADVANCED' }
  ]
};

const DOMAIN_RESOURCES: Record<string, any> = {
  'Cloud Computing': {
    studyMaterials: [
      { title: 'AWS Documentation', link: 'https://docs.aws.amazon.com/' },
      { title: 'Microsoft Learn (Azure)', link: 'https://learn.microsoft.com/azure' },
      { title: 'Google Cloud Documentation', link: 'https://cloud.google.com/docs' },
      { title: 'GeeksforGeeks Cloud Computing', link: 'https://www.geeksforgeeks.org/cloud-computing/' },
      { title: 'DigitalOcean Tutorials', link: 'https://www.digitalocean.com/community/tutorials' },
      { title: 'W3Schools Git', link: 'https://www.w3schools.com/git/' }
    ],
    youtube: [
      { title: 'TechWorld with Nana', link: 'https://www.youtube.com/@TechWorldwithNana' },
      { title: 'AWS', link: 'https://www.youtube.com/@amazonwebservices' },
      { title: 'Google Cloud Tech', link: 'https://www.youtube.com/@googlecloudtech' },
      { title: 'Microsoft Azure', link: 'https://www.youtube.com/@MicrosoftAzure' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'Minikube', 'VirtualBox', 'Git']
  },
  'Java Full Stack Developer': {
    studyMaterials: [
      { title: 'Oracle Java Documentation', link: 'https://docs.oracle.com/en/java/' },
      { title: 'Spring Documentation', link: 'https://spring.io/projects' },
      { title: 'Baeldung', link: 'https://www.baeldung.com/' },
      { title: 'GeeksforGeeks Java', link: 'https://www.geeksforgeeks.org/java/' },
      { title: 'W3Schools Java', link: 'https://www.w3schools.com/java/' },
      { title: 'MDN Web Docs', link: 'https://developer.mozilla.org/' }
    ],
    youtube: [
      { title: 'Telusko', link: 'https://www.youtube.com/@Telusko' },
      { title: 'Java Brains', link: 'https://www.youtube.com/@JavaBrainsChannel' },
      { title: 'Amigoscode', link: 'https://www.youtube.com/@amigoscode' },
      { title: 'Programming with Mosh', link: 'https://www.youtube.com/@programmingwithmosh' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['IntelliJ IDEA Community', 'Eclipse IDE', 'VS Code', 'Apache Maven', 'MySQL Community', 'Postman']
  },
  'UI/UX': {
    studyMaterials: [
      { title: 'Figma Learn', link: 'https://help.figma.com/' },
      { title: 'Material Design', link: 'https://m3.material.io/' },
      { title: 'Nielsen Norman Group', link: 'https://www.nngroup.com/' },
      { title: 'Adobe XD Learn', link: 'https://helpx.adobe.com/xd.html' },
      { title: 'W3Schools HTML/CSS', link: 'https://www.w3schools.com/' },
      { title: 'CSS Tricks', link: 'https://css-tricks.com/' }
    ],
    youtube: [
      { title: 'DesignCourse', link: 'https://www.youtube.com/@DesignCourse' },
      { title: 'Flux Academy', link: 'https://www.youtube.com/@FluxAcademy' },
      { title: 'Jesse Showalter', link: 'https://www.youtube.com/@JesseShowalter' },
      { title: 'Figma', link: 'https://www.youtube.com/@Figma' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['Figma', 'Penpot', 'GIMP', 'Inkscape', 'Canva', 'FigJam']
  },
  'Data Science': {
    studyMaterials: [
      { title: 'Kaggle Learn', link: 'https://www.kaggle.com/learn' },
      { title: 'NumPy Documentation', link: 'https://numpy.org/doc/' },
      { title: 'Pandas Documentation', link: 'https://pandas.pydata.org/docs/' },
      { title: 'Scikit-Learn', link: 'https://scikit-learn.org/' },
      { title: 'GeeksforGeeks Data Science', link: 'https://www.geeksforgeeks.org/data-science/' },
      { title: 'W3Schools Python', link: 'https://www.w3schools.com/python/' }
    ],
    youtube: [
      { title: 'Krish Naik', link: 'https://www.youtube.com/@krishnaik06' },
      { title: 'CampusX', link: 'https://www.youtube.com/@campusx-official' },
      { title: 'StatQuest', link: 'https://www.youtube.com/@statquest' },
      { title: 'Data School', link: 'https://www.youtube.com/@dataschool' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['Jupyter Notebook', 'Google Colab', 'Python', 'NumPy', 'Pandas', 'Apache Spark']
  },
  'Artificial Intelligence & Machine Learning': {
    studyMaterials: [
      { title: 'TensorFlow', link: 'https://www.tensorflow.org/' },
      { title: 'PyTorch', link: 'https://pytorch.org/' },
      { title: 'Hugging Face', link: 'https://huggingface.co/' },
      { title: 'Kaggle Learn', link: 'https://www.kaggle.com/learn' },
      { title: 'GeeksforGeeks AI', link: 'https://www.geeksforgeeks.org/artificial-intelligence/' },
      { title: 'OpenCV', link: 'https://opencv.org/' }
    ],
    youtube: [
      { title: 'Andrew Ng', link: 'https://www.youtube.com/@Deeplearningai' },
      { title: 'DeepLearningAI', link: 'https://www.youtube.com/@Deeplearningai' },
      { title: 'Krish Naik', link: 'https://www.youtube.com/@krishnaik06' },
      { title: 'CampusX', link: 'https://www.youtube.com/@campusx-official' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['TensorFlow', 'PyTorch', 'Hugging Face', 'Google Colab', 'Jupyter Notebook', 'OpenCV']
  },
  'Cybersecurity & Ethical Hacking': {
    studyMaterials: [
      { title: 'OWASP', link: 'https://owasp.org/' },
      { title: 'PortSwigger Academy', link: 'https://portswigger.net/web-security' },
      { title: 'TryHackMe', link: 'https://tryhackme.com/' },
      { title: 'Hack The Box', link: 'https://www.hackthebox.com/' },
      { title: 'GeeksforGeeks Cyber Security', link: 'https://www.geeksforgeeks.org/cyber-security/' },
      { title: 'Kali Linux Docs', link: 'https://www.kali.org/docs/' }
    ],
    youtube: [
      { title: 'John Hammond', link: 'https://www.youtube.com/@_JohnHammond' },
      { title: 'NetworkChuck', link: 'https://www.youtube.com/@NetworkChuck' },
      { title: 'David Bombal', link: 'https://www.youtube.com/@davidbombal' },
      { title: 'LiveOverflow', link: 'https://www.youtube.com/@LiveOverflow' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['Kali Linux', 'Nmap', 'Wireshark', 'Metasploit Framework', 'Burp Suite Community', 'OWASP ZAP']
  },
  'Python Development': {
    studyMaterials: [
      { title: 'Python Documentation', link: 'https://docs.python.org/3/' },
      { title: 'Real Python', link: 'https://realpython.com/' },
      { title: 'Django Documentation', link: 'https://docs.djangoproject.com/' },
      { title: 'FastAPI Documentation', link: 'https://fastapi.tiangolo.com/' },
      { title: 'GeeksforGeeks Python', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { title: 'W3Schools Python', link: 'https://www.w3schools.com/python/' }
    ],
    youtube: [
      { title: 'Corey Schafer', link: 'https://www.youtube.com/@coreyms' },
      { title: 'Tech With Tim', link: 'https://www.youtube.com/@TechWithTim' },
      { title: 'Programming with Mosh', link: 'https://www.youtube.com/@programmingwithmosh' },
      { title: 'Bro Code', link: 'https://www.youtube.com/@BroCodez' },
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' }
    ],
    tools: ['VS Code', 'PyCharm Community', 'Jupyter Notebook', 'Google Colab', 'Git', 'Pip']
  },
  'Web Development': {
    studyMaterials: [
      { title: 'MDN Web Docs', link: 'https://developer.mozilla.org/' },
      { title: 'W3Schools', link: 'https://www.w3schools.com/' },
      { title: 'GeeksforGeeks Web Development', link: 'https://www.geeksforgeeks.org/web-development/' },
      { title: 'freeCodeCamp Learn', link: 'https://www.freecodecamp.org/learn/' },
      { title: 'JavaScript.info', link: 'https://javascript.info/' },
      { title: 'CSS Tricks', link: 'https://css-tricks.com/' },
      { title: 'React Documentation', link: 'https://react.dev/' },
      { title: 'Node.js Documentation', link: 'https://nodejs.org/docs/latest/api/' },
      { title: 'Express.js Documentation', link: 'https://expressjs.com/' },
      { title: 'MongoDB Documentation', link: 'https://www.mongodb.com/docs/' }
    ],
    youtube: [
      { title: 'freeCodeCamp', link: 'https://www.youtube.com/@freecodecamp' },
      { title: 'Traversy Media', link: 'https://www.youtube.com/@TraversyMedia' },
      { title: 'The Net Ninja', link: 'https://www.youtube.com/@NetNinja' },
      { title: 'Programming with Mosh', link: 'https://www.youtube.com/@programmingwithmosh' },
      { title: 'Web Dev Simplified', link: 'https://www.youtube.com/@WebDevSimplified' },
      { title: 'CodeWithHarry', link: 'https://www.youtube.com/@CodeWithHarry' },
      { title: 'Kevin Powell (HTML & CSS)', link: 'https://www.youtube.com/@KevinPowell' },
      { title: 'JavaScript Mastery', link: 'https://www.youtube.com/@javascriptmastery' }
    ],
    tools: [
      'Visual Studio Code',
      'Git',
      'GitHub Desktop',
      'Node.js',
      'npm',
      'Postman',
      'MongoDB Community Server',
      'Docker Desktop',
      'Vite',
      'React Developer Tools',
      'Chrome DevTools',
      'Firebase'
    ]
  }
};

const StudentTasks = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore(state => state.user);
  
  const [links, setLinks] = useState<Record<number, { drive: string, github: string }>>({});
  const [submittedTasks, setSubmittedTasks] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`submittedTasks_${user?.id}`);
      if (saved) return JSON.parse(saved);
      // Fallback: if backend has a link but no local storage, assume first task was completed
      if (user?.assignmentLink) return { 1: true };
    } catch (e) {}
    return {};
  });
  const [expandedTask, setExpandedTask] = useState<number | null>(null);

  const domain = user?.domain || 'Internship';

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['studentTasks', user?.domain],
    queryFn: async () => {
      if (!user?.domain) return [];
      
      const domainTasks = DOMAIN_TASKS[user.domain];
      
      if (domainTasks) {
        return domainTasks.map((t, i) => ({
          id: i + 1,
          order: i + 1,
          difficulty: t.difficulty,
          status: 'PENDING_SUBMISSION',
          title: t.title,
          duration: t.duration,
          tech: t.tech,
          description: t.desc,
          icon: Code,
          taskTemplate: { youtubeUrl: 'https://youtube.com' }
        }));
      }

      return Array.from({ length: 5 }).map((_, i) => ({
        id: i + 1, order: i + 1, 
        difficulty: i < 2 ? 'BEGINNER' : i < 4 ? 'INTERMEDIATE' : 'ADVANCED',
        status: 'PENDING_SUBMISSION',
        title: `${user.domain} - Module ${i + 1}`,
        duration: '3 Days',
        tech: `${user.domain} Technologies`,
        description: `Complete practical assignments related to ${user.domain} module ${i + 1} to strengthen your foundation.`,
        icon: Code,
        taskTemplate: { youtubeUrl: 'https://youtube.com' }
      }));
    }
  });

  const submitMutation = useMutation({
    mutationFn: async ({ taskId, data }: { taskId: number, data: any }) => {
      return api.put(`/users/profile`, {
        assignmentLink: data.googleDriveLink,
        githubUrl: data.githubLink
      });
    },
    onSuccess: (data, variables) => {
      setSubmittedTasks(prev => {
        const next = { ...prev, [variables.taskId]: true };
        try {
          localStorage.setItem(`submittedTasks_${user?.id}`, JSON.stringify(next));
        } catch (e) {}
        return next;
      });
      queryClient.invalidateQueries({ queryKey: ['studentTasks'] });
    }
  });

  const toggleTask = (taskId: number) => {
    if (expandedTask === taskId) setExpandedTask(null);
    else setExpandedTask(taskId);
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-primary-500" size={40} /></div>;

  const totalTasks = tasks.length;
  const completedCount = Object.keys(submittedTasks).length;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-slate-700/50">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-md">
            {domain} Internship
          </h1>
          <p className="text-slate-300 md:text-lg max-w-2xl leading-relaxed font-medium">
            Complete the following practical tasks to build a strong foundation in {domain}.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        
        {/* Main Content - Tasks */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <ListChecks className="text-primary-500" /> Assigned Tasks
            </h2>
            <div className="bg-white dark:bg-slate-800 px-5 py-2.5 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Completed Tasks:</span>
              <div className="w-24 h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-700 ease-out" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <span className="text-sm font-bold text-primary-600 dark:text-primary-400">{completedCount}/{totalTasks}</span>
            </div>
          </div>

          <div className="space-y-5">
            {tasks.map((task: any) => {
              const Icon = task.icon || FileText;
              const isSubmitted = submittedTasks[task.id] || false;
              const isExpanded = expandedTask === task.id;

              return (
                <div key={task.id} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/40 dark:border-slate-700/50 rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden group">
                  <div 
                    className="p-5 md:p-6 cursor-pointer flex flex-col md:flex-row gap-4 md:items-center relative"
                    onClick={() => toggleTask(task.id)}
                  >
                    {/* Status Indicator */}
                    <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors shadow-sm ${
                      isSubmitted ? 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400 border border-green-200 dark:border-green-800' 
                      : 'bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 dark:from-slate-800 dark:to-slate-800 dark:text-blue-400 group-hover:from-blue-100 group-hover:to-indigo-100 border border-blue-100 dark:border-slate-700'
                    }`}>
                      {isSubmitted ? <CheckCircle2 size={24} /> : <Icon size={24} />}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-100 dark:border-blue-900">
                          Task {task.order}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider border ${
                          task.difficulty === 'BEGINNER' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-900' :
                          task.difficulty === 'INTERMEDIATE' ? 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-900' :
                          'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-900'
                        }`}>
                          {task.difficulty}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">{task.title}</h3>
                    </div>

                    <div className="shrink-0 flex items-center justify-between md:flex-col md:items-end gap-2 text-slate-500">
                      <span className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 shadow-inner">
                        ⏱ <span className="opacity-80">Duration:</span> {task.duration}
                      </span>
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors bg-slate-50 dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-5 pb-6 md:px-6 md:pb-6 pt-0 border-t border-slate-100 dark:border-slate-800 mt-2 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/50">
                      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
                            <BookOpen size={16} className="text-blue-500" /> Task Description
                          </h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-white dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50 shadow-sm">
                            {task.description}
                          </p>
                          
                          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-6 mb-3 flex items-center gap-2">
                            <Code size={16} className="text-indigo-500" /> Technologies Required
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {task.tech.split(',').map((t: string, idx: number) => (
                              <span key={idx} className="text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 px-3 py-1.5 rounded-md text-indigo-700 dark:text-indigo-300 shadow-sm">
                                {t.trim()}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="bg-white dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                          


                          <div className="relative z-10">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Submit Your Work</h4>
                            <div className="space-y-3">
                              <div className="relative">
                                <ExternalLink className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input 
                                  type="url" 
                                  placeholder={task.order === 1 ? "LinkedIn Post Link (Required)" : "Cloud Console/Drive Link (Required)"}
                                  required 
                                  value={links[task.id]?.drive || ''}
                                  onChange={(e) => setLinks({...links, [task.id]: {...links[task.id], drive: e.target.value}})}
                                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none text-sm transition-all" 
                                />
                              </div>
                              {task.order !== 1 && (
                                <div className="relative">
                                  <Code className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                  <input 
                                    type="url" 
                                    placeholder="GitHub Repository Link (Optional)" 
                                    value={links[task.id]?.github || ''}
                                    onChange={(e) => setLinks({...links, [task.id]: {...links[task.id], github: e.target.value}})}
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none text-sm transition-all" 
                                  />
                                </div>
                              )}
                              
                              <button 
                                onClick={() => submitMutation.mutate({ 
                                  taskId: task.id, 
                                  data: { googleDriveLink: links[task.id]?.drive, githubLink: links[task.id]?.github }
                                })}
                                disabled={submitMutation.isPending || !links[task.id]?.drive || isSubmitted}
                                className={`w-full flex items-center justify-center gap-2 px-5 py-3 text-white rounded-xl transition-all font-bold shadow-lg ${
                                  isSubmitted ? 'bg-green-500 shadow-green-500/20 cursor-not-allowed opacity-90' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25 disabled:opacity-50'
                                } mt-2`}
                              >
                                {submitMutation.isPending ? <Loader2 className="animate-spin" size={18} /> : 
                                 isSubmitted ? <CheckCircle2 size={18} /> : <Send size={18} />} 
                                {isSubmitted ? 'Task Successfully Submitted!' : 'Start Task & Submit'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 rounded-3xl p-7 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-500/10 rounded-full blur-2xl"></div>
            
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2 relative z-10">
              <Info className="text-primary-500" size={22} /> Program Guide
            </h3>

            <div className="space-y-7 relative z-10">
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-2">
                  <Target size={18} className="text-blue-500" /> Internship Overview
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-700/50">
                  Master core concepts and practical implementation of {domain} technologies.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-2">
                  <BookOpen size={18} className="text-orange-500" /> Learning Outcomes
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-700/50">
                  Industry best practices, coding standards, and project development.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-3">
                  <Globe size={18} className="text-green-500" /> Essential Resources
                </h4>
                
                {DOMAIN_RESOURCES[domain] ? (
                  <div className="space-y-4">
                    {/* Online Study Materials */}
                    <div>
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Book size={14} className="text-blue-500" /> Online Study Materials</h5>
                      <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                        {DOMAIN_RESOURCES[domain].studyMaterials.map((res: any, idx: number) => (
                          <li key={idx}>
                            <a href={res.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-50 hover:bg-white dark:bg-slate-800/50 dark:hover:bg-slate-800 p-2.5 rounded-lg border border-slate-100 hover:border-blue-200 dark:border-slate-700/50 dark:hover:border-blue-500/30 transition-all shadow-sm hover:shadow group text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 font-medium">
                              <ExternalLink size={14} className="text-slate-400 group-hover:text-blue-500 transition-colors"/> 
                              {res.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* YouTube Tutorials */}
                    <div>
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 mt-4"><PlayCircle size={14} className="text-red-500" /> YouTube Channels</h5>
                      <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                        {DOMAIN_RESOURCES[domain].youtube.map((res: any, idx: number) => (
                          <li key={idx}>
                            <a href={res.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-50 hover:bg-white dark:bg-slate-800/50 dark:hover:bg-slate-800 p-2.5 rounded-lg border border-slate-100 hover:border-red-200 dark:border-slate-700/50 dark:hover:border-red-500/30 transition-all shadow-sm hover:shadow group text-slate-700 hover:text-red-600 dark:text-slate-300 dark:hover:text-red-400 font-medium">
                              <ExternalLink size={14} className="text-slate-400 group-hover:text-red-500 transition-colors"/> 
                              {res.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Useful Tools */}
                    <div>
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 mt-4"><Wrench size={14} className="text-orange-500" /> Useful Tools</h5>
                      <div className="flex flex-wrap gap-2">
                        {DOMAIN_RESOURCES[domain].tools.map((tool: string, idx: number) => (
                          <span key={idx} className="text-xs font-medium bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 px-3 py-1.5 rounded-md text-slate-700 dark:text-slate-300 shadow-sm">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50 text-center text-sm text-slate-500 italic">
                    Resources coming soon.
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-slate-700/50">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-3">
                  <Award size={18} className="text-purple-500" /> Certificate Criteria
                </h4>
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-500/10 dark:to-indigo-500/10 p-4 rounded-xl border border-purple-100 dark:border-purple-500/20 shadow-inner">
                  <p className="text-sm text-purple-800 dark:text-purple-300 font-medium leading-relaxed">
                    You must complete all {totalTasks} tasks and have them verified to unlock your final internship certificate.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentTasks;
