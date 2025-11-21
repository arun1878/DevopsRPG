
const position = { x: 0, y: 0 };

export const skillTreeNodes = [
  // Level 0
  {
    id: 'cs-basics',
    data: { label: 'CS Basics', category: 'foundation', description: 'Understanding of OS, Process, Memory' },
    position,
  },
  {
    id: 'linux',
    data: { label: 'Linux Fundamentals', category: 'foundation', description: 'File system, Permissions, CLI' },
    position,
  },

  // Level 1
  {
    id: 'git',
    data: { label: 'Git & Version Control', category: 'skill', description: 'Branching, Merging, PRs' },
    position,
  },
  {
    id: 'networking',
    data: { label: 'Networking Basics', category: 'foundation', description: 'DNS, HTTP, TCP/IP, SSH' },
    position,
  },
  {
    id: 'bash',
    data: { label: 'Bash Scripting', category: 'skill', description: 'Automating tasks with shell scripts' },
    position,
  },

  // Level 2
  {
    id: 'docker',
    data: { label: 'Docker Basics', category: 'skill', description: 'Containers, Images, Dockerfile' },
    position,
  },
  {
    id: 'python',
    data: { label: 'Python for DevOps', category: 'skill', description: 'Scripting, Automation, APIs' },
    position,
  },
  {
    id: 'aws-cloud-practitioner',
    data: { label: 'AWS Cloud Practitioner', category: 'certification', description: 'Cloud concepts, Security, Core Services' },
    position,
  },

  // Level 3
  {
    id: 'cicd',
    data: { label: 'CI/CD Pipelines', category: 'skill', description: 'GitHub Actions, Jenkins, GitLab CI' },
    position,
  },
  {
    id: 'terraform',
    data: { label: 'Terraform (IaC)', category: 'skill', description: 'Infrastructure as Code' },
    position,
  },
  {
    id: 'kubernetes-cka',
    data: { label: 'Kubernetes (CKA)', category: 'certification', description: 'Cluster Architecture, Workloads, Scheduling' },
    position,
  },
  {
    id: 'monitoring',
    data: { label: 'Monitoring & Logging', category: 'skill', description: 'Prometheus, Grafana, ELK' },
    position,
  },

  // Level 4 (Roles / End Game)
  {
    id: 'role-devops',
    data: { label: 'DevOps Engineer', category: 'role', description: 'Bridge between Dev and Ops' },
    position,
  },
  {
    id: 'role-sre',
    data: { label: 'Site Reliability Engineer', category: 'role', description: 'Scalability, Reliability, Performance' },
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
