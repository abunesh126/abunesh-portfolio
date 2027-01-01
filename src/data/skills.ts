import type { Skill, SkillCategory } from '../types/background';

export const skillCategories = ['Languages', 'Frontend', 'Backend', 'Database', 'AI & ML', 'Tools', 'Design'] as const satisfies readonly SkillCategory[];

type SkillEntry = readonly [
  name: string,
  id: string,
  summary: string,
  capabilities: string,
  concepts: readonly string[],
  application: string,
  relatedProjectSlugs?: readonly string[],
];

const sampleSkills: readonly [SkillCategory, readonly SkillEntry[]][] = [
  ['Languages', [
    ['Python', 'python', 'Readable programs and data workflows.', 'Organize scripts into functions and modules.', ['Collections', 'Exceptions', 'Virtual environments'], 'Prepare data for an analysis notebook.'],
    ['JavaScript', 'javascript', 'Web interactions and async workflows.', 'Handle user events and work with asynchronous results.', ['DOM events', 'Promises', 'Modules'], 'Load and render a list from an API.'],
    ['TypeScript', 'typescript', 'Typed interfaces and safer refactoring.', 'Model application state and narrow optional values.', ['Union types', 'Generics', 'Type narrowing'], 'Define contracts for shared React components.'],
    ['Java', 'java', 'Object-oriented application structure.', 'Separate responsibilities into classes and interfaces.', ['Collections', 'Interfaces', 'Exceptions'], 'Build a small command-line application.'],
  ]],
  ['Frontend', [
    ['HTML5', 'html5', 'Semantic, accessible page structure.', 'Choose meaningful elements and label form controls.', ['Landmarks', 'Form semantics', 'Media elements'], 'Build a keyboard-friendly application form.'],
    ['CSS3', 'css3', 'Responsive layout and visual systems.', 'Compose adaptive layouts using Grid and Flexbox.', ['Custom properties', 'Grid', 'Media queries'], 'Lay out an editorial page across screen sizes.'],
    ['React', 'react', 'Reusable components and UI state.', 'Compose views and keep derived state predictable.', ['Props', 'Hooks', 'Component composition'], 'Build a filterable gallery.'],
    ['Tailwind CSS', 'tailwindcss', 'Utility-based responsive styling.', 'Compose styles with consistent spacing and responsive variants.', ['Utilities', 'Theme tokens', 'Breakpoints'], 'Prototype a responsive interface.'],
  ]],
  ['Backend', [
    ['Node.js', 'nodejs', 'Server-side JavaScript and I/O.', 'Write asynchronous services and handle file input.', ['Event loop', 'Streams', 'Packages'], 'Run a service that processes uploaded files.'],
    ['Express.js', 'express', 'HTTP routing and middleware.', 'Structure routes and handle request errors consistently.', ['Routing', 'Middleware', 'Status codes'], 'Expose an API for a collection of records.'],
    ['Flask', 'flask', 'Small Python services and routes.', 'Separate routes, configuration and request processing.', ['Blueprints', 'Request context', 'Templates'], 'Serve a form and process its results.'],
    ['FastAPI', 'fastapi', 'Typed Python API endpoints.', 'Validate payloads and describe endpoint contracts.', ['Pydantic', 'OpenAPI', 'Dependency injection'], 'Wrap a data-processing service in an API.'],
  ]],
  ['Database', [
    ['PostgreSQL', 'postgresql', 'Relational data and SQL queries.', 'Design related tables and query them efficiently.', ['Joins', 'Indexes', 'Transactions'], 'Store and query time-series records.'],
    ['MongoDB', 'mongodb', 'Document storage and aggregation.', 'Structure records around access patterns.', ['Documents', 'Aggregation', 'Indexes'], 'Store lightweight product metadata.'],
    ['SQLite', 'sqlite', 'Local storage with relational queries.', 'Use an embedded database for local persistence.', ['Schema migrations', 'Transactions', 'SQL'], 'Persist settings in a small desktop tool.'],
    ['Qdrant', 'qdrant', 'Vector similarity and retrieval.', 'Filter and search collections of embeddings.', ['Vectors', 'Payload filtering', 'Similarity metrics'], 'Retrieve matching items by semantic similarity.'],
  ]],
  ['AI & ML', [
    ['TensorFlow', 'tensorflow', 'Model training and evaluation.', 'Prepare inputs and evaluate model behaviour on held-out data.', ['Keras', 'Loss functions', 'Validation'], 'Prototype an image classification model.'],
    ['PyTorch', 'pytorch', 'Tensor operations and training loops.', 'Compose models and inspect training behaviour.', ['Autograd', 'Datasets', 'Optimizers'], 'Train a small classifier in a notebook.'],
    ['Scikit-learn', 'scikitlearn', 'Classical ML and evaluation pipelines.', 'Preprocess data and compare model baselines.', ['Pipelines', 'Cross-validation', 'Metrics'], 'Compare regression models on structured data.'],
    ['OpenCV', 'opencv', 'Image processing and feature extraction.', 'Transform image inputs before extracting features.', ['Color spaces', 'Thresholding', 'Contours'], 'Detect simple shapes from image frames.'],
  ]],
  ['Tools', [
    ['Git', 'git', 'Version history and branch workflows.', 'Track changes and integrate separate lines of work.', ['Branches', 'Merges', 'Diffs'], 'Review changes before merging a feature.'],
    ['GitHub', 'github', 'Repository collaboration and review.', 'Use issues and pull requests to discuss code.', ['Pull requests', 'Reviews', 'Actions'], 'Review a proposed change and its test run.'],
    ['VS Code', 'vscode', 'Editing, debugging and workspace setup.', 'Configure a project workspace and debug it locally.', ['Breakpoints', 'Tasks', 'Formatting'], 'Trace an unexpected value during a local run.'],
    ['Jupyter', 'jupyter', 'Exploratory work in notebooks.', 'Combine analysis code, notes and visual output.', ['Cells', 'Kernels', 'Reproducibility'], 'Document the steps of a dataset exploration.'],
  ]],
  ['Design', [
    ['Figma', 'figma', 'Interface design and prototypes.', 'Build component variants and prototype interaction flows.', ['Auto layout', 'Variants', 'Prototypes'], 'Explore layouts before implementing an interface.'],
    ['Blender', 'blender', '3D scenes and rendered assets.', 'Compose simple objects, lighting and camera views.', ['Meshes', 'Materials', 'Lighting'], 'Render a study of a digital object.'],
    ['Canva', 'canva', 'Typography and visual compositions.', 'Arrange text and imagery for legible layouts.', ['Hierarchy', 'Templates', 'Export settings'], 'Compose a short project presentation.'],
  ]],
];

export const skills: readonly Skill[] = sampleSkills.flatMap(([category, entries]) =>
  entries.map(([name, id, description, capabilities, concepts, applications, relatedProjectSlugs]) => ({
    id, name, category, logo: '/background/logos/' + id + '.svg', description, capabilities, concepts, applications, relatedProjectSlugs,
  })),
);
