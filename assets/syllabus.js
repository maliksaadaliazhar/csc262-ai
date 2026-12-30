// The whole course in one place. Every page builds its navigation from this list.
// Topic:    [file name, title, one-line summary, subtopics, book reference, page written?]
// Subtopic: [id, label]. Ids are the keys saved in people's browsers: never rename one.
const SYLLABUS = [
  { n: 1, name: 'Foundations', topics: [
    ['what-is-ai', 'What is AI?', 'Four ways to define AI and the fields it grew from.', [['views', 'Four views of AI'], ['foundations', 'Intellectual foundations'], ['early-history', 'Brief history: founding to statistical return']], 'AIMA §1.1–1.3', true],
    ['state-of-the-art', 'State of the art, risks and benefits', 'What modern AI can and cannot do.', [['deep-era', 'The deep learning era'], ['can-cannot', 'What AI can and cannot do'], ['risks', 'Risks and benefits']], 'AIMA §1.3–1.5', true],
    ['agents', 'Intelligent agents and PEAS', 'Agents, environments and rational behaviour.', [['agent-env', 'Agents and environments'], ['peas', 'PEAS descriptions'], ['rationality', 'Rationality and omniscience']], 'AIMA §2.1–2.2', true],
    ['environments', 'Environments and agent types', 'Properties of environments and five agent designs.', [['properties', 'Environment properties'], ['agent-types', 'Agent types, from reflex to learning']], 'AIMA §2.3–2.4', true],
  ]},
  { n: 2, name: 'Problem solving and search', topics: [
    ['bfs', 'Problem formulation and BFS', 'Turning a task into a search problem.', [['formulation', 'Formulating a problem'], ['bfs', 'Breadth-first search'], ['measures', 'Completeness, optimality, time and space']], 'AIMA §3.1–3.4', true],
    ['uninformed-search', 'DFS, UCS and iterative deepening', 'Searching without any hint about the goal.', [['dfs', 'Depth-first search'], ['ucs', 'Uniform-cost search'], ['ids', 'Iterative deepening'], ['comparison', 'Comparison of strategies']], 'AIMA §3.4', true],
    ['informed-search', 'Greedy search and A*', 'Using an estimate of the remaining distance.', [['heuristics', 'Heuristic functions'], ['greedy', 'Greedy best-first search'], ['astar', 'A* search'], ['admissible', 'Admissible and consistent heuristics'], ['accuracy', 'Effect of heuristic accuracy']], 'AIMA §3.5–3.6', true],
    ['local-search', 'Local search', 'Improving one state step by step.', [['hill-climbing', 'Hill climbing'], ['annealing', 'Simulated annealing'], ['beam', 'Local beam search']], 'AIMA §4.1–4.2', true],
    ['genetic-algorithms', 'Genetic algorithms', 'Evolving a population of solutions.', [['encoding', 'Encoding and fitness'], ['selection', 'Selection methods'], ['operators', 'Crossover and mutation'], ['convergence', 'Convergence and comparison']], 'AIMA §4.1', true],
    ['minimax', 'Minimax', 'Choosing moves against a perfect opponent.', [['games', 'Zero-sum games and game trees'], ['minimax', 'The minimax algorithm']], 'AIMA §5.1–5.2', true],
    ['alpha-beta', 'Alpha-beta pruning', 'The same answer as minimax with less work.', [['idea', 'The pruning idea'], ['trace', 'Tracing a tree']], 'AIMA §5.2', true],
    ['mcts', 'Monte Carlo tree search and games of chance', 'Judging moves by simulated play.', [['mcts', 'The four steps of MCTS'], ['chance', 'Stochastic and partially observable games']], 'AIMA §5.4–5.6', true],
    ['csp', 'Constraint satisfaction problems', 'Variables, domains and constraints.', [['definition', 'Defining a CSP'], ['backtracking', 'Backtracking and ordering heuristics'], ['min-conflicts', 'Min-conflicts local search']], 'AIMA §6.1–6.5', true],
  ]},
  { n: 3, name: 'Knowledge and reasoning', topics: [
    ['propositional-logic', 'Knowledge and propositional logic', 'Knowledge-based agents and the Wumpus world.', [['types', 'Types of knowledge'], ['kb-agents', 'Knowledge-based agents'], ['logic', 'Syntax, semantics and entailment']], 'AIMA §7.1–7.4', true],
    ['resolution', 'Propositional theorem proving', 'Proving statements by resolution.', [['rules', 'Inference rules'], ['cnf', 'Conversion to CNF'], ['resolution', 'Resolution'], ['sat', 'DPLL and SAT in brief']], 'AIMA §7.5–7.6', true],
    ['first-order-logic', 'First-order logic', 'Objects, relations and quantifiers.', [['syntax', 'Syntax and semantics'], ['using', 'Representing facts'], ['engineering', 'Knowledge engineering']], 'AIMA §8.1–8.4', true],
    ['expert-systems', 'Rule-based expert systems', 'Encoding expertise as if-then rules.', [['architecture', 'Architecture'], ['chaining', 'Forward and backward chaining'], ['conflict', 'Conflict resolution and MYCIN']], 'AIMA §9.3–9.4', true],
    ['fol-inference', 'Inference in first-order logic', 'Unification, chaining and resolution with variables.', [['unification', 'Unification and lifting'], ['fol-chaining', 'Chaining in FOL'], ['fol-resolution', 'Resolution in FOL']], 'AIMA §9.1–9.5', true],
    ['uncertainty', 'Uncertainty and probabilistic reasoning', 'Acting sensibly without certainty.', [['probability', 'Probability basics'], ['bayes', "Bayes' rule"], ['naive-bayes', 'Naive Bayes'], ['networks', 'Bayesian networks']], 'AIMA Ch. 12–13', true],
  ]},
  { n: 4, name: 'Automated planning', topics: [
    ['classical-planning', 'Classical planning', 'Describing actions with STRIPS and PDDL.', [['problem', 'The planning problem'], ['strips', 'STRIPS and PDDL'], ['example', 'Worked example: blocks world']], 'AIMA §11.1', true],
    ['state-space-planning', 'State-space planning and planning graphs', 'Searching forwards, backwards and by levels.', [['progression', 'Forward search'], ['regression', 'Backward search'], ['graphs', 'Planning graphs']], 'AIMA §11.2–11.3', true],
    ['hierarchical-planning', 'Hierarchical planning', 'Refining big actions into small ones.', [['htn', 'Hierarchical task networks'], ['refinement', 'Refining high-level actions']], 'AIMA §11.4', true],
  ]},
  { n: 5, name: 'Modern AI and deep learning', topics: [
    ['learning-paradigms', 'Learning paradigms', 'Three ways a machine can learn, in brief.', [['supervised', 'Supervised learning'], ['unsupervised', 'Unsupervised learning'], ['reinforcement', 'Reinforcement learning']], 'AIMA §19.1, Ch. 22', true],
    ['neural-networks', 'Neural networks and backpropagation', 'One full training step, worked out in numbers.', [['neuron', 'The artificial neuron'], ['layers', 'Layers and deep learning'], ['forward', 'Forward pass'], ['error', 'Measuring the error'], ['output-weights', 'Backward pass: output weights'], ['hidden-weights', 'Backward pass: hidden weights'], ['training', 'Updating and repeating']], 'AIMA §21.1', true],
    ['nn-applications', 'Applications of neural networks', 'Where neural networks are used.', [['uses', 'Main application areas'], ['limits', 'Strengths and limits']], 'AIMA §21.8', true],
  ]},
  { n: 6, name: 'AI applications', topics: [
    ['text-and-vision', 'AI in text and computer vision', 'Everyday uses with text and images.', [['text', 'Use cases in text'], ['vision', 'Use cases in vision']], 'CDF Unit 6', true],
    ['ai-in-industry', 'AI in drug discovery, speech, robotics and transport', 'Four more fields where AI is applied.', [['drug', 'Drug discovery'], ['speech', 'Speech recognition and generation'], ['robotics', 'Robotics'], ['transport', 'Transportation']], 'CDF Unit 6', true],
  ]},
  { n: 7, name: 'Trends and ethics', topics: [
    ['emerging-trends', 'Emerging trends', 'Where the field is heading.', [['trends', 'Current directions']], 'CDF Unit 7', true],
    ['ethics', 'AI ethics and human-AI interaction', 'Building systems people can trust.', [['ethics', 'Ethical principles'], ['interaction', 'Human-AI interaction']], 'CDF Unit 7', true],
  ]},
].map(u => ({ ...u, topics: u.topics.map(([id, title, summary, subs, ref, ready]) =>
  ({ id, title, summary, ref, ready: !!ready, unit: u.n, subs: subs.map(([s, label]) => ({ id: s, label, key: id + '/' + s })) })) }));
const TOPICS = SYLLABUS.flatMap(u => u.topics);
if (typeof module !== 'undefined') module.exports = { SYLLABUS, TOPICS };
