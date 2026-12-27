// Complete job preparation syllabus. Edit freely: add, remove or rename topics.
// Ticks are stored by section id + group name + topic text, so renaming a topic resets only that tick.
window.SYLLABUS = [
  {
    id: 'prog', title: '1. Programming fundamentals: Python + JavaScript',
    groups: [
      { name: 'Python', items: [
        'Variables and data types', 'Operators', 'Conditional statements', 'Loops', 'Strings and string methods',
        'Lists, tuples, sets, dictionaries', 'Functions and arguments', 'Lambda, map, filter', 'List and dictionary comprehension',
        'Recursion', 'File handling', 'Exception handling', 'OOP: classes, objects, inheritance, polymorphism, encapsulation, abstraction',
        'Modules and packages', 'Iterators and generators', 'Decorators', 'Virtual environments and pip'
      ] },
      { name: 'JavaScript', items: [
        'Variables: var, let, const', 'Data types and type conversion', 'Operators and conditions', 'Loops and functions',
        'Arrays and objects', 'Array methods: map, filter, reduce', 'Scope and hoisting', 'Closures', 'this keyword',
        'Destructuring and spread/rest', 'DOM manipulation', 'Events and event bubbling', 'Callbacks', 'Promises',
        'Async/await', 'Fetch API', 'Event loop', 'ES6+ features', 'TypeScript fundamentals'
      ] }
    ]
  },
  {
    id: 'fs', title: '2. Full Stack Development', note: 'Primary job track',
    groups: [
      { name: 'A. HTML5', items: [
        'HTML document structure', 'Semantic elements', 'Headings, paragraphs, lists', 'Links and images', 'Tables',
        'Forms and input types', 'Form validation', 'Audio and video', 'Accessibility basics', 'SEO fundamentals'
      ] },
      { name: 'B. CSS3', items: [
        'Selectors and specificity', 'Box model', 'Margin, padding and border', 'Display and positioning', 'Flexbox', 'CSS Grid',
        'Responsive design', 'Media queries', 'Transitions and animations', 'Pseudo-classes and pseudo-elements', 'CSS variables', 'Tailwind CSS'
      ] },
      { name: 'C. React.js', items: [
        'React setup and JSX', 'Components', 'Props and state', 'Event handling', 'Conditional rendering', 'Lists and keys',
        'useState', 'useEffect', 'useRef', 'useContext', 'Custom hooks', 'React Router', 'Context API', 'Redux Toolkit basics',
        'API integration', 'Form handling', 'Error and loading states', 'React performance basics', 'React testing fundamentals'
      ] },
      { name: 'D. Backend: Node.js + Express.js', items: [
        'Node.js fundamentals', 'npm and package management', 'Modules', 'File system basics', 'Express setup', 'Routing', 'Middleware',
        'REST API development', 'HTTP methods and status codes', 'Request and response handling', 'Input validation', 'Error handling',
        'Authentication', 'JWT', 'Password hashing', 'Role-based authorization', 'File uploads', 'API security', 'API documentation'
      ] },
      { name: 'E. Databases', items: [
        'Database fundamentals', 'Relational vs NoSQL databases', 'PostgreSQL', 'MySQL basics', 'MongoDB', 'CRUD operations',
        'Primary and foreign keys', 'Joins', 'Subqueries', 'CTEs', 'Window functions', 'Indexing', 'Normalization', 'Transactions',
        'Aggregation', 'Database relationships'
      ] },
      { name: 'F. Tools and deployment', items: [
        'Git', 'GitHub', 'Branching and merging', 'Postman', 'VS Code debugging', 'npm scripts', 'Linux commands',
        'Unit and integration testing', 'Docker fundamentals', 'GitHub Actions CI/CD', 'Cloud fundamentals (AWS)',
        'Frontend and backend deployment', 'Environment variables'
      ] }
    ]
  },
  {
    id: 'ds', title: '3. Data Science', note: 'Primary job track',
    groups: [
      { name: 'A. Python libraries', items: [
        'NumPy arrays', 'Array indexing and slicing', 'Broadcasting', 'Mathematical operations', 'Pandas Series and DataFrames',
        'Data selection and filtering', 'Missing-value handling', 'Duplicate handling', 'GroupBy and aggregation',
        'Merge, join and concatenate', 'Pivot tables', 'Outlier detection', 'Data transformation'
      ] },
      { name: 'B. Statistics and probability', items: [
        'Mean, median and mode', 'Range, variance and standard deviation', 'Probability fundamentals', 'Conditional probability',
        'Bayes\u2019 theorem', 'Random variables', 'Normal, binomial and Poisson distributions', 'Sampling techniques',
        'Population vs sample', 'Correlation and covariance', 'Hypothesis testing', 'Null and alternative hypotheses', 'p-value',
        'Confidence intervals', 'A/B testing', 'Linear algebra basics', 'Derivatives and gradients basics'
      ] },
      { name: 'C. Data analysis and visualisation', items: [
        'Data cleaning', 'Exploratory Data Analysis (EDA)', 'Univariate analysis', 'Bivariate analysis', 'Multivariate analysis',
        'Matplotlib', 'Seaborn', 'Histograms', 'Box plots', 'Scatter plots', 'Heatmaps', 'Power BI', 'Tableau basics',
        'Dashboard creation', 'Data storytelling', 'Business insights'
      ] },
      { name: 'D. Machine Learning', items: [
        'AI vs ML vs Deep Learning', 'Supervised learning', 'Unsupervised learning', 'Regression', 'Classification',
        'Linear Regression', 'Logistic Regression', 'Decision Trees', 'Random Forest', 'K-Nearest Neighbours (KNN)',
        'Support Vector Machines (SVM)', 'Naive Bayes', 'K-Means Clustering', 'Hierarchical Clustering',
        'Principal Component Analysis (PCA)', 'Feature engineering', 'Feature selection', 'Encoding categorical data',
        'Feature scaling', 'Train-test split', 'Cross-validation', 'Hyperparameter tuning', 'Overfitting and underfitting',
        'Bias-variance trade-off'
      ] },
      { name: 'E. Model evaluation', items: [
        'Confusion matrix', 'Accuracy', 'Precision', 'Recall', 'F1-score', 'ROC curve', 'ROC-AUC', 'MAE', 'MSE', 'RMSE',
        'R-squared', 'Imbalanced datasets', 'Model comparison', 'Error analysis'
      ] },
      { name: 'F. Advanced and production skills', items: [
        'Scikit-learn pipelines', 'Model serialization (Pickle / Joblib)', 'FastAPI for model serving', 'Model deployment',
        'Docker for ML', 'MLflow basics', 'Model monitoring basics', 'Data pipelines', 'Cloud ML fundamentals',
        'PyTorch fundamentals', 'TensorFlow / Keras fundamentals', 'Neural network basics', 'GenAI fundamentals',
        'LLM and Transformer basics', 'RAG fundamentals'
      ] }
    ]
  },
  {
    id: 'dsa', title: '4. DSA: Data Structures and Algorithms', note: 'Daily coding preparation. Python-la primary problem solving practice pannu. Java-layum implementation and interview coding practice continue pannu.',
    groups: [
      { name: '', items: [
        'Time and space complexity', 'Arrays', 'Strings', 'HashMap and HashSet', 'Two pointers', 'Sliding window', 'Sorting algorithms',
        'Searching algorithms', 'Binary search', 'Recursion', 'Backtracking', 'Linked lists', 'Stack', 'Queue', 'Circular queue',
        'Trees', 'Binary trees', 'Binary Search Trees', 'Tree traversals', 'Heap and priority queue', 'Graphs', 'BFS', 'DFS',
        'Topological sorting', 'Greedy algorithms', 'Dynamic programming', 'Basic bit manipulation', 'Intervals and prefix sums'
      ] }
    ]
  },
  {
    id: 'sql', title: '5. SQL: separate placement focus',
    groups: [
      { name: '', items: [
        'DBMS fundamentals', 'RDBMS concepts', 'SQL syntax', 'CREATE, ALTER, DROP', 'INSERT, UPDATE, DELETE', 'SELECT and WHERE',
        'DISTINCT', 'ORDER BY', 'GROUP BY', 'HAVING', 'Aggregate functions', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN',
        'Self Join', 'Subqueries', 'Correlated subqueries', 'CTEs', 'Window functions', 'ROW_NUMBER, RANK, DENSE_RANK', 'Views',
        'Indexes', 'Transactions', 'ACID properties', 'Normalization', 'Stored procedures basics'
      ] }
    ]
  },
  {
    id: 'cs', title: '6. Computer Science fundamentals',
    groups: [
      { name: 'OOP', items: [
        'Class and object', 'Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction', 'Constructor',
        'Method overloading and overriding', 'Interface and abstract class'
      ] },
      { name: 'DBMS', items: ['Keys', 'Normalization', 'ACID', 'Transactions', 'Indexing', 'Joins', 'Deadlocks basics'] },
      { name: 'Operating Systems', items: [
        'Process and thread', 'Process scheduling', 'CPU scheduling algorithms', 'Context switching', 'Deadlock',
        'Memory management', 'Paging and segmentation', 'Virtual memory', 'Synchronization'
      ] },
      { name: 'Computer Networks', items: [
        'OSI model', 'TCP/IP model', 'IP address', 'DNS', 'HTTP and HTTPS', 'TCP vs UDP', 'Client-server architecture',
        'REST API', 'Cookies and sessions', 'Basic network security'
      ] },
      { name: 'Software Engineering', items: [
        'SDLC', 'Agile methodology', 'Scrum', 'Software testing', 'Unit testing', 'Integration testing', 'System testing',
        'Debugging', 'Clean code', 'Version control'
      ] }
    ]
  },
  {
    id: 'apt', title: '7. Aptitude and placement assessment',
    groups: [
      { name: '', items: [
        'Number systems', 'Percentages', 'Ratio and proportion', 'Profit and loss', 'Simple and compound interest', 'Time and work',
        'Pipes and cisterns', 'Speed, time and distance', 'Averages', 'Mixtures and allegations', 'Permutations and combinations',
        'Probability', 'Ages', 'Data interpretation', 'Logical reasoning', 'Seating arrangement', 'Blood relations', 'Directions',
        'Coding-decoding', 'Number series', 'Verbal ability', 'Reading comprehension', 'Sentence correction'
      ] }
    ]
  },
  {
    id: 'proj', title: '8. Projects: topics to implement practically', note: 'Theory mattum padichaa job kidaikkaradhu difficult. Project-la concepts demonstrate panna theriyanum.',
    groups: [
      { name: 'Project 1: Task Management SaaS', sub: 'Full Stack', items: [
        'User registration and login', 'JWT authentication', 'CRUD operations', 'Admin and user roles', 'Search, filters and pagination',
        'PostgreSQL database', 'API testing', 'Deployment'
      ] },
      { name: 'Project 2: Customer Churn Prediction', sub: 'Data Science', items: [
        'Dataset collection', 'Data preprocessing', 'EDA', 'Statistical analysis', 'ML model training', 'Model comparison',
        'Evaluation metrics', 'Prediction API'
      ] },
      { name: 'Project 3: AI Student Performance Dashboard', sub: 'Combined Full Stack + Data Science', items: [
        'Student profiles', 'Assessment management', 'Performance tracking', 'Skill-gap analysis', 'ML-based recommendations',
        'Dashboard and visualisation', 'Backend APIs', 'Database integration'
      ] },
      { name: 'For every project, learn these concepts too', items: [
        'Requirement analysis', 'System architecture', 'Database schema design', 'API design', 'Git branching and commits',
        'Testing and debugging', 'Deployment', 'README documentation', 'Project demonstration',
        'Explaining technical decisions in interviews'
      ] }
    ]
  },
  {
    id: 'int', title: '9. Interview preparation topics',
    groups: [
      { name: 'Full Stack interview', items: [
        'HTML/CSS interview questions', 'JavaScript output-based questions', 'React hooks and lifecycle', 'React rendering and state',
        'Node.js event loop', 'Express middleware', 'REST API design', 'JWT authentication', 'SQL query writing', 'Database design',
        'Debugging scenarios', 'Project architecture explanation'
      ] },
      { name: 'Data Science interview', items: [
        'Python coding questions', 'NumPy and Pandas questions', 'Statistics questions', 'Probability questions',
        'ML algorithm explanations', 'Regression vs classification', 'Overfitting vs underfitting', 'Feature engineering',
        'Model evaluation', 'Real-world case studies', 'Business problem solving', 'ML project explanation'
      ] },
      { name: 'HR interview', items: [
        'Tell me about yourself', 'Strengths and weaknesses', 'Why should we hire you?', 'Why this company?', 'Explain your projects',
        'Teamwork experience', 'Handling failure', 'Career goals', 'Salary expectations', 'Relocation and joining availability'
      ] }
    ]
  }
];
