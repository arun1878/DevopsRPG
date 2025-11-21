
const position = { x: 0, y: 0 };

export const skillTreeNodes = [
  // Level 0
  {
    id: 'cs-basics',
    data: { 
      label: 'CS Basics', 
      category: 'foundation', 
      description: 'Understanding of OS, Process, Memory',
      topics: [
        'Operating System Concepts',
        'Process Management',
        'Memory Management',
        'CPU Scheduling',
        'File Systems'
      ]
    },
    position,
  },
  {
    id: 'linux',
    data: { 
      label: 'Linux Fundamentals', 
      category: 'foundation', 
      description: 'File system, Permissions, CLI',
      topics: [
        'File System Hierarchy',
        'File Permissions (chmod, chown)',
        'Command Line Interface (CLI)',
        'Package Management (apt, yum)',
        'Process Management (ps, top, kill)',
        'Text Processing (grep, sed, awk)',
        'Shell Environment Variables',
        'SSH and Remote Access'
      ]
    },
    position,
  },

  // Level 1
  {
    id: 'git',
    data: { 
      label: 'Git & Version Control', 
      category: 'skill', 
      description: 'Branching, Merging, PRs',
      topics: [
        'Git Basics (init, clone, add, commit)',
        'Branching and Merging',
        'Pull Requests and Code Review',
        'Git Workflows (GitFlow, GitHub Flow)',
        'Resolving Merge Conflicts',
        'Git Hooks',
        'Rebasing vs Merging'
      ]
    },
    position,
  },
  {
    id: 'networking',
    data: { 
      label: 'Networking Basics', 
      category: 'foundation', 
      description: 'DNS, HTTP, TCP/IP, SSH',
      topics: [
        'OSI Model and TCP/IP',
        'DNS Resolution',
        'HTTP/HTTPS Protocols',
        'SSH and Secure Connections',
        'Ports and Firewalls',
        'Load Balancing Concepts',
        'Network Troubleshooting (ping, traceroute, netstat)'
      ]
    },
    position,
  },
  {
    id: 'bash',
    data: { 
      label: 'Bash Scripting', 
      category: 'skill', 
      description: 'Automating tasks with shell scripts',
      topics: [
        'Bash Script Syntax',
        'Variables and Arrays',
        'Conditionals and Loops',
        'Functions and Script Organization',
        'Error Handling',
        'Command Substitution',
        'File I/O Operations'
      ]
    },
    position,
  },

  // Level 2
  {
    id: 'docker',
    data: { 
      label: 'Docker Basics', 
      category: 'skill', 
      description: 'Containers, Images, Dockerfile',
      topics: [
        'Container Concepts',
        'Docker Images and Containers',
        'Dockerfile Best Practices',
        'Docker Compose',
        'Container Networking',
        'Volume Management',
        'Docker Registry',
        'Container Orchestration Basics'
      ]
    },
    position,
  },
  {
    id: 'python',
    data: { 
      label: 'Python for DevOps', 
      category: 'skill', 
      description: 'Scripting, Automation, APIs',
      topics: [
        'Python Basics and Syntax',
        'Working with APIs (requests library)',
        'File Operations and Automation',
        'Error Handling and Logging',
        'Working with JSON/YAML',
        'Subprocess and System Commands',
        'Python Virtual Environments'
      ]
    },
    position,
  },
  {
    id: 'aws-cloud-practitioner',
    data: { 
      label: 'AWS Cloud Practitioner', 
      category: 'certification', 
      description: 'Cloud concepts, Security, Core Services',
      topics: [
        'Cloud Computing Concepts',
        'AWS Global Infrastructure',
        'EC2 and Compute Services',
        'S3 and Storage Services',
        'IAM and Security',
        'VPC and Networking',
        'Cloud Pricing and Billing',
        'AWS Well-Architected Framework'
      ]
    },
    position,
  },

  // Level 3
  {
    id: 'cicd',
    data: { 
      label: 'CI/CD Pipelines', 
      category: 'skill', 
      description: 'GitHub Actions, Jenkins, GitLab CI',
      topics: [
        'CI/CD Concepts',
        'GitHub Actions Workflows',
        'Jenkins Pipeline as Code',
        'GitLab CI/CD',
        'Build and Test Automation',
        'Deployment Strategies',
        'Pipeline Security Best Practices'
      ]
    },
    position,
  },
  {
    id: 'terraform',
    data: { 
      label: 'Terraform (IaC)', 
      category: 'skill', 
      description: 'Infrastructure as Code',
      topics: [
        'Terraform Basics and HCL',
        'Providers and Resources',
        'State Management',
        'Modules and Reusability',
        'Variables and Outputs',
        'Terraform Workspaces',
        'Best Practices and Security'
      ]
    },
    position,
  },
  {
    id: 'kubernetes-cka',
    data: { 
      label: 'Kubernetes (CKA)', 
      category: 'certification', 
      description: 'Cluster Architecture, Workloads, Scheduling',
      topics: [
        'Kubernetes Architecture',
        'Pods, Deployments, and Services',
        'ConfigMaps and Secrets',
        'Persistent Volumes',
        'Networking (Services, Ingress)',
        'Scheduling and Resource Management',
        'Troubleshooting and Debugging',
        'Cluster Maintenance'
      ]
    },
    position,
  },
  {
    id: 'monitoring',
    data: { 
      label: 'Monitoring & Logging', 
      category: 'skill', 
      description: 'Prometheus, Grafana, ELK',
      topics: [
        'Monitoring Concepts and Metrics',
        'Prometheus Setup and Configuration',
        'Grafana Dashboards',
        'ELK Stack (Elasticsearch, Logstash, Kibana)',
        'Alerting and Notifications',
        'Log Aggregation',
        'Performance Monitoring'
      ]
    },
    position,
  },

  // Level 4 (Roles / End Game)
  {
    id: 'role-devops',
    data: { 
      label: 'DevOps Engineer', 
      category: 'role', 
      description: 'Bridge between Dev and Ops',
      topics: [
        'CI/CD Pipeline Implementation',
        'Infrastructure Automation',
        'Container Orchestration',
        'Cloud Platform Expertise',
        'Monitoring and Observability',
        'Security Best Practices',
        'Collaboration and Communication'
      ]
    },
    position,
  },
  {
    id: 'role-sre',
    data: { 
      label: 'Site Reliability Engineer', 
      category: 'role', 
      description: 'Scalability, Reliability, Performance',
      topics: [
        'SRE Principles and Practices',
        'Service Level Objectives (SLOs)',
        'Error Budgets',
        'Incident Response',
        'Capacity Planning',
        'Performance Optimization',
        'Reliability Engineering'
      ]
    },
    position,
  },
];

export const skillTreeEdges = [
  // Level 0 -> Level 1
  { id: 'e-cs-git', source: 'cs-basics', target: 'git' },
  { id: 'e-cs-networking', source: 'cs-basics', target: 'networking' },
  { id: 'e-linux-bash', source: 'linux', target: 'bash' },
  { id: 'e-linux-docker', source: 'linux', target: 'docker' },

  // Level 1 -> Level 2
  { id: 'e-git-cicd', source: 'git', target: 'cicd' },
  { id: 'e-networking-aws', source: 'networking', target: 'aws-cloud-practitioner' },
  { id: 'e-cs-python', source: 'cs-basics', target: 'python' },

  // Level 2 -> Level 3
  { id: 'e-docker-cicd', source: 'docker', target: 'cicd' },
  { id: 'e-docker-k8s', source: 'docker', target: 'kubernetes-cka' },
  { id: 'e-aws-terraform', source: 'aws-cloud-practitioner', target: 'terraform' },
  { id: 'e-python-monitoring', source: 'python', target: 'monitoring' },

  // Level 3 -> Level 4 (Roles)
  { id: 'e-cicd-devops', source: 'cicd', target: 'role-devops' },
  { id: 'e-terraform-devops', source: 'terraform', target: 'role-devops' },
  { id: 'e-python-devops', source: 'python', target: 'role-devops' },

  { id: 'e-k8s-sre', source: 'kubernetes-cka', target: 'role-sre' },
  { id: 'e-monitoring-sre', source: 'monitoring', target: 'role-sre' },
  { id: 'e-python-sre', source: 'python', target: 'role-sre' },
  { id: 'e-networking-sre', source: 'networking', target: 'role-sre' },
];
