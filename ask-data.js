/* Questions and answers for the "Ask about John" bot.
   Every answer comes from John's resume or this site. Nothing is generated at runtime.
   Fields: id, category, title (the question shown to visitors), k (keywords and phrases that match it),
   a (answer), r (ids of related questions), l (links as [label, url]). */
(function () {
  var MAIL = 'mailto:Jwinterhouse3@gmail.com?subject=Quality%20engineering%20role';
  var LI = 'https://www.linkedin.com/in/johnwinterhouse/';
  var GH = 'https://github.com/MrWinterhouse';
  var REPO = 'https://github.com/MrWinterhouse/hire-me';
  var EMAIL = ['Email John', MAIL];

  var C = {
    hire: 'Hiring John',
    role: 'The role',
    ai: 'AI in testing',
    work: 'Experience',
    skill: 'Skills and tools',
    res: 'Results',
    lead: 'Leadership',
    how: 'How John works',
    edu: 'Education',
    site: 'This site and bot',
    fun: 'Just for fun'
  };

  var D = [];
  function e(id, cat, title, k, a, r, l) { D.push({ id: id, category: C[cat], title: title, k: k, a: a, r: r || [], l: l || [] }); }

  /* ---------- Hiring John ---------- */
  e('why-hire', 'hire', 'Why should we hire John?',
    ['why hire', 'why should we hire', 'should we hire', 'reasons to hire', 'why john', 'stand out', 'what makes john different', 'different from other', 'selling point', 'convince'],
    'He builds automation, keeps it healthy and teaches the team how. John has 9+ years across UI, API and backend testing. He cut automated test run time by 33%, moved regression into overnight CI/CD runs, and built a Claude skill that investigates a failing test and opens the fix as a pull request. He has also supervised a team and mentored 4+ engineers.',
    ['results-top', 'ai-use', 'availability'], [['See his results', '#results']]);
  e('summary', 'hire', 'Can you give me a quick summary of John?',
    ['summary', 'summarize', 'who is john', 'about john', 'tell me about john', 'overview', 'introduce', 'in a nutshell', 'elevator pitch', 'bio'],
    'John Winterhouse is an AI-native quality engineer with 9+ years of experience building automated tests for UI, API, integration and backend applications. He works with Playwright, TypeScript, JavaScript and C#, uses Claude and agentic workflows to write, repair and expand tests, and has led and mentored other engineers. He is based in Colorado and looking for a remote role.',
    ['why-hire', 'roles-seeking', 'career-path']);
  e('strengths', 'hire', 'What are John\'s biggest strengths?',
    ['strength', 'strengths', 'good at', 'best at', 'excels', 'greatest'],
    'Automation design, finding root causes, and teaching others. He has built test suites in Selenium, TestComplete and Playwright, traced defects through front-end, back-end and SQL, and mentored engineers on test design and debugging. More recently he adds AI-assisted testing to that.',
    ['root-cause', 'mentoring', 'ai-use']);
  e('weakness', 'hire', 'What is John\'s biggest weakness?',
    ['weakness', 'weaknesses', 'area for growth', 'areas to improve', 'bad at', 'flaw', 'needs improvement'],
    'That is a better question for John in person. This bot only knows what is on his resume and this site, so it would rather not guess. If you ask him in an interview, he will give you a straight answer.',
    ['interview', 'contact'], [EMAIL]);
  e('years', 'hire', 'How many years of experience does John have?',
    ['years of experience', 'how many years of experience', 'how many years has john been', 'how many years does john have', 'how many years has john worked', 'how long', 'how experienced', 'experience level', 'senior', 'seniority', 'junior'],
    '9+ years. He started in testing in November 2016 as a Senior Tester at Dire Wolf Digital and has worked in test automation ever since, at Catalyst Healthcare, Connect for Health Colorado and GoFundMe.',
    ['career-path', 'gofundme', 'summary']);
  e('career-path', 'hire', 'What has John\'s career path looked like?',
    ['career path', 'career progression', 'career history', 'work history', 'employment history', 'timeline', 'progression', 'promoted', 'promotion', 'jobs'],
    '2016: Senior Tester at Dire Wolf Digital. 2017: Test Engineer at Catalyst Healthcare, where he started the Colorado QA department. 2021: Technical Quality Analyst at Connect for Health Colorado, promoted to supervisor in September 2021. 2023: Quality Engineer II at GoFundMe, until October 2026.',
    ['dire-wolf', 'catalyst', 'connect', 'gofundme'], [['See the timeline', '#experience']]);
  e('best-achievements', 'hire', 'What are John\'s top achievements?',
    ['achievement', 'accomplishment', 'proud', 'biggest win', 'greatest', 'highlight', 'impact'],
    'A few that stand out: automated test runs cut from 24 hours to 16 (33%), 8+ hours saved on every regression run by running it overnight, 30 minutes of smoke testing saved per release, 20%+ more automated coverage from testing new features, starting a QA department from scratch, and building a Claude skill that repairs failing tests and opens the pull request.',
    ['results-top', 'heal-skill', 'catalyst'], [['See his results', '#results']]);
  e('contact', 'hire', 'How can I contact John?',
    ['contact', 'reach john', 'get in touch', 'reach out', 'email', 'e-mail', 'message john', 'talk to john', 'speak with john', 'connect with john', 'hire him', 'how to hire', 'how do i hire', 'get in contact'],
    'Email is the fastest way: Jwinterhouse3@gmail.com. He is also on LinkedIn and GitHub.',
    ['interview', 'resume', 'availability'], [EMAIL, ['LinkedIn', LI], ['GitHub', GH]]);
  e('resume', 'hire', 'Where can I download John\'s resume?',
    ['resume', 'cv', 'curriculum vitae', 'download', 'pdf'],
    'Use the "Download my resume" button near the top of the page or in the contact section. It is the same up-to-date PDF that this bot draws its answers from.',
    ['contact', 'summary'], [['Download resume', 'John-Winterhouse-Resume.pdf']]);
  e('interview', 'hire', 'How do I schedule an interview with John?',
    ['interview', 'schedule', 'set up a call', 'book a call', 'meeting', 'chat with john', 'phone screen', 'call john', 'availability for interview', 'calendar'],
    'Send him an email with a couple of times that work and the role you have in mind. He is available right away, so he can usually reply quickly.',
    ['contact', 'availability'], [EMAIL]);
  e('references', 'hire', 'Does John have references or testimonials?',
    ['reference', 'references', 'testimonial', 'testimonials', 'recommendation', 'recommendations', 'vouch', 'endorse', 'what do others say', 'former manager'],
    'Testimonials are not on this page yet. John is collecting them. For references, email him and he can follow up directly.',
    ['contact'], [EMAIL, ['LinkedIn', LI]]);
  e('linkedin', 'hire', 'Is John on LinkedIn?',
    ['linkedin', 'linked in', 'social media', 'profile'],
    'Yes. His profile is linkedin.com/in/johnwinterhouse, and he is happy to connect.',
    ['contact', 'github'], [['LinkedIn', LI]]);
  e('github', 'hire', 'Does John have a GitHub I can look at?',
    ['github', 'git hub', 'repos', 'repositories', 'code samples', 'portfolio', 'source code', 'show me code', 'work samples'],
    'Yes. The code for this site and a demo of his test-healing skill are public on his GitHub. You can read the tests, the CI setup and the skill itself.',
    ['heal-demo', 'bot-source', 'tested-site'], [['GitHub', GH], ['This site\'s repo', REPO]]);

  /* ---------- The role ---------- */
  e('roles-seeking', 'role', 'What kind of role is John looking for?',
    ['looking for', 'what role', 'what kind of role', 'what job', 'target role', 'job title', 'job titles', 'seeking', 'want to do', 'open to roles', 'positions'],
    'A remote Quality Engineer, QA Automation Engineer, SDET, Test Engineer or Automation Engineer role, on a team that wants automation built well and kept healthy.',
    ['remote', 'availability', 'team-fit']);
  e('remote', 'role', 'Is John looking for a remote job?',
    ['remote', 'work from home', 'wfh', 'distributed', 'telecommute', 'work remotely', 'remote only'],
    'Yes. He is looking for a remote role and is based in Colorado, in the Mountain time zone.',
    ['onsite', 'location', 'availability']);
  e('onsite', 'role', 'Would John consider hybrid, onsite or relocating?',
    ['hybrid', 'onsite', 'on site', 'in office', 'in person', 'relocate', 'relocation', 'move to', 'commute', 'office'],
    'His search is focused on remote roles. If your team is hybrid or onsite, it is worth an email to ask. The bot does not know his flexibility on that.',
    ['remote', 'contact'], [EMAIL]);
  e('availability', 'role', 'When can John start?',
    ['start date', 'when can john start', 'available', 'availability', 'notice period', 'how soon', 'start right away', 'immediately', 'asap', 'start work', 'can he start', 'when can he start', 'when does he start', 'when is he available'],
    'Right away. He has been available since October 2026 and can start as soon as you agree on terms.',
    ['interview', 'contact', 'roles-seeking']);
  e('location', 'role', 'Where is John located and what time zone does he work in?',
    ['where is john', 'where does john live', 'located', 'location', 'time zone', 'timezone', 'mountain time', 'colorado', 'city', 'state'],
    'John lives in Colorado and works on Mountain Time. He has worked with teams in Denver and in San Diego.',
    ['remote', 'availability']);
  e('salary', 'role', 'What are John\'s salary expectations?',
    ['salary', 'pay', 'compensation', 'rate', 'how much', 'expectations', 'money', 'hourly', 'wage', 'pay range'],
    'He has not put a number on this site. Send him the role and the range and he will answer directly.',
    ['contact'], [EMAIL]);
  e('work-auth', 'role', 'Is John authorized to work in the US?',
    ['authorized to work', 'work authorization', 'visa', 'sponsorship', 'citizen', 'citizenship', 'eligible to work', 'work permit'],
    'That is not covered on this page. Ask him directly in an email so you get an accurate answer.',
    ['contact'], [EMAIL]);
  e('contract', 'role', 'Is John open to contract or full-time work?',
    ['contract', 'contractor', 'full time', 'full-time', 'part time', 'part-time', 'freelance', 'consulting', 'w2', 'employment type', 'temp'],
    'His site says he is looking for a role on a team. Whether that is full-time, contract or something else is worth asking him. Email him the details.',
    ['contact', 'roles-seeking'], [EMAIL]);
  e('laid-off', 'role', 'Why did John leave GoFundMe?',
    ['why did john leave', 'leave gofundme', 'left gofundme', 'laid off', 'layoff', 'let go', 'fired', 'terminated', 'why leave', 'why left', 'reason for leaving', 'gap'],
    'He was laid off on October 20, 2026. Since then he has kept building: the test-healing demo, this site, and this bot.',
    ['heal-demo', 'story', 'gofundme']);
  e('team-fit', 'role', 'What kind of team does John want to join?',
    ['team fit', 'what kind of team', 'culture', 'ideal team', 'ideal company', 'what does john want', 'company', 'values', 'work environment'],
    'A team that wants automation built well and kept healthy. He likes working closely with developers and product people, and he enjoys teaching others how to write and maintain good tests.',
    ['roles-seeking', 'devs', 'mentoring']);
  e('story', 'role', 'What is John\'s story?',
    ['story', 'background', 'his journey', 'how did john get into', 'got into testing', 'got into qa', 'origin'],
    'He started as a Senior Tester on a mobile card game, then started the Colorado QA department at Catalyst Healthcare, then moved up from analyst to supervisor at Connect for Health Colorado, then joined GoFundMe as a Quality Engineer. Read the full version in the My story section.',
    ['career-path', 'laid-off'], [['Read the story', '#story']]);
  e('first-job', 'role', 'What was John\'s first QA job?',
    ['first job', 'first qa job', 'first testing job', 'started in testing', 'started his career', 'entry level'],
    'Senior Tester at Dire Wolf Digital in Denver, starting in November 2016. He led mobile testing for the Eternal Card Game.',
    ['dire-wolf', 'career-path']);
  e('first-30', 'role', 'What would John do in his first 30, 60 and 90 days?',
    ['first 30 days', '30 60 90', '30/60/90', 'thirty sixty ninety', '90 day plan', '90 days', '60 days', 'first month', 'first 90', 'onboarding', 'ramp up', 'ramp-up', 'first week', 'day one', 'first thing', 'get started', 'plan for'],
    'Days 1 to 30: listen and learn. He reads the tests and CI setup, asks developers what breaks most, fixes the loudest pain and sends an early pull request. Days 31 to 60: measure run time, flake rate and coverage, stabilize flaky tests, run regression overnight in CI/CD and add tests for new features. Days 61 to 90: automate the next priorities, add smoke checks to the release process, document the suite, mentor teammates and share a plan for the next quarter.',
    ['automate-first', 'flaky', 'devs'], [['See the plan', '#plan']]);
  e('automate-first', 'role', 'What would John automate first?',
    ['automate first', 'what to automate', 'prioritize', 'prioritise', 'where to start', 'priority', 'automation strategy', 'what should be automated'],
    'Whatever hurts the team most. That is usually flaky tests, slow runs or regression that someone has to start by hand. After that, he ranks the next work by risk and how often it breaks, and writes it down so the team can see the order.',
    ['first-30', 'strategy', 'flaky']);

  /* ---------- AI in testing ---------- */
  e('ai-use', 'ai', 'How does John use AI in his testing?',
    ['use ai', 'uses ai', 'ai in testing', 'ai assisted', 'ai-assisted', 'ai driven', 'ai-driven', 'artificial intelligence', 'ai workflow', 'llm'],
    'He uses Claude across the testing lifecycle: turning Jira tickets and manual test cases into Playwright UI and REST API tests in TypeScript, finding gaps in coverage, catching edge cases in existing tests, and investigating failures. At GoFundMe he used it across 100+ automated tests. He also built a Claude skill that repairs failing tests on its own.',
    ['heal-skill', 'ai-tests', 'ai-trust']);
  e('heal-skill', 'ai', 'What is the /heal skill?',
    ['heal', 'heal skill', 'test healing', 'self healing', 'self-healing', 'autonomous test', 'repair tests', 'claude skill', 'fix failing tests', 'auto fix'],
    'A custom Claude skill John built. When a test fails, it investigates, reads the application code, implements and validates a fix, creates a Git branch and submits a pull request. A person reviews the result.',
    ['heal-how', 'heal-demo', 'ai-trust'], [['Read how it works', 'writing/heal-skill.html'], ['Try the demo repo', REPO + '/tree/main/heal-demo']]);
  e('heal-how', 'ai', 'How does the /heal skill work?',
    ['how does heal work', 'how does the skill work', 'heal works', 'steps', 'rules', 'hands off', 'hand off', 'what does heal do', 'under the hood'],
    'It reads the failing test output, finds the cause in the test or the application, makes the smallest fix that works, re-runs the suite to confirm, then opens a pull request. John wrote an article on the rules it must follow and the point where it stops and hands the problem to a person.',
    ['heal-skill', 'heal-demo', 'ai-trust'], [['Read the article', 'writing/heal-skill.html']]);
  e('heal-demo', 'ai', 'Can I try the /heal skill myself?',
    ['try heal', 'demo', 'try it', 'run heal', 'heal demo', 'try the skill', 'sandbox', 'break a test', 'playground'],
    'Yes. The demo repo is a small app with a Playwright suite and three ways to break it. You can run the skill against the failures. There is also a play version in the terminal at the top of this page: click Break a test, then Run /heal.',
    ['heal-skill', 'github'], [['Demo repo', REPO + '/tree/main/heal-demo']]);
  e('ai-tests', 'ai', 'Does John use AI to write tests?',
    ['ai write tests', 'generate tests', 'test generation', 'ai generated', 'requirements to tests', 'test cases from', 'write test cases', 'ai test generation'],
    'Yes. He uses Claude to translate requirements into test cases and to generate and refine Playwright tests for the UI and REST APIs. He reviews what it writes before it goes in.',
    ['ai-use', 'ai-trust', 'playwright']);
  e('ai-trust', 'ai', 'Does John trust AI-written tests?',
    ['trust ai', 'trust', 'review ai', 'ai mistakes', 'hallucinate', 'hallucination', 'ai reliable', 'ai risk', 'safe', 'human in the loop'],
    'He treats AI like a fast pair of hands that still needs review. The /heal skill validates its fix by re-running the tests and opens a pull request instead of changing things silently, so a person always reviews what it did.',
    ['heal-how', 'ai-use']);
  e('ai-tools', 'ai', 'Which AI tools does John use?',
    ['which ai tools', 'ai tools', 'chatgpt', 'claude', 'augment', 'copilot', 'gpt', 'openai', 'anthropic', 'cursor'],
    'Claude (including Claude Skills), ChatGPT and Augment. His resume does not list others.',
    ['ai-use', 'ai-tools-other']);
  e('ai-tools-other', 'ai', 'Has John tested AI or LLM products?',
    ['test llm', 'testing ai products', 'ai evaluation', 'evals', 'prompt testing', 'test ai features', 'test chatbot', 'model evaluation', 'guardrails'],
    'His resume focuses on using AI to do testing, such as writing and repairing tests. It does not list testing AI products themselves, so ask him about that directly.',
    ['ai-use', 'contact'], [EMAIL]);
  e('ai-coverage', 'ai', 'Can John use AI to find missing test coverage?',
    ['missing coverage', 'coverage gaps', 'coverage gap', 'edge cases', 'edge case', 'overlooked', 'review existing tests', 'inspect application code', 'improve regression coverage'],
    'Yes. He has Claude inspect the application code for areas with no tests and review existing automation for edge cases that were overlooked, then identifies where regression coverage can improve. He checks and refines what it suggests.',
    ['ai-tests', 'ai-trust', 'jira']);
  e('jira', 'ai', 'Can John turn Jira tickets into automated tests?',
    ['jira', 'jira tickets', 'acceptance criteria', 'manual test cases', 'user stories', 'tickets', 'requirements', 'convert manual'],
    'Yes. At GoFundMe he used Claude to convert Jira tickets, acceptance criteria and existing manual test cases into Playwright UI and REST API automation in TypeScript, then validated and refined the results for accuracy and maintainability.',
    ['ai-tests', 'ai-coverage', 'playwright']);
  e('agentic', 'ai', 'What agentic workflows has John built?',
    ['agentic', 'agentic workflow', 'agentic workflows', 'agent', 'agents', 'autonomous', 'ai native', 'ai-native', 'end to end agentic', 'multi step ai'],
    'His main one is the /heal skill: it finds failing Playwright tests, investigates the root cause in the errors and the application code, implements a fix, reruns the tests, creates a Git branch and submits a pull request. That is an end-to-end workflow for test maintenance and defect resolution.',
    ['heal-skill', 'heal-how', 'ai-trust']);
  e('s3', 'ai', 'How does John use AWS S3 in testing?',
    ['s3', 'aws s3', 'test results storage', 'store results', 'artifacts', 'aws'],
    'Test results from the automation runs go to AWS S3, and his quality dashboard reads them from there to show failures, flaky tests, Lighthouse performance and coverage across repositories.',
    ['dashboard', 'docker']);
  e('dashboard', 'ai', 'What is the AI-driven quality dashboard?',
    ['dashboard', 'quality dashboard', 'visualiz', 'metrics', 'lighthouse', 'coverage dashboard', 'monitoring dashboard', 'reporting'],
    'A centralized dashboard John built with Claude. It pulls automation results from AWS S3 and shows failing tests, flaky tests, Lighthouse performance and code coverage across multiple repositories, so the team can see the health of the test suite at a glance.',
    ['checkly', 'flaky', 'ai-use']);
  e('checkly', 'ai', 'What are the Checkly synthetic checks?',
    ['checkly', 'synthetic', 'synthetic monitoring', 'synthetic checks', 'slack', 'alerts', 'production monitoring', 'uptime', 'monitor production'],
    'John set up 15+ AI-assisted Checkly synthetic checks for critical application workflows, with Slack notifications when one fails. They catch broken workflows in real environments, not just in the test pipeline.',
    ['dashboard', 'results-top']);

  /* ---------- Experience ---------- */
  e('gofundme', 'work', 'What did John do at GoFundMe?',
    ['gofundme', 'go fund me', 'job title at gofundme', 'title at gofundme', 'role at gofundme', 'position at gofundme', 'most recent job', 'last job', 'current job', 'previous job', 'latest role', 'ai-quality engineer', 'san diego'],
    'Quality Engineer II from January 2023 to October 2026. He engineered 100+ automated UI and REST API tests with Playwright and TypeScript, used Claude to speed up test creation and find coverage gaps, built the /heal skill and a quality dashboard fed by AWS S3 test results, moved regression into overnight CI/CD runs, added 15+ Checkly checks with Slack alerts, and mentored 4+ engineers.',
    ['gf-ci', 'ai-use', 'laid-off']);
  e('gf-ci', 'work', 'How did John improve CI/CD at GoFundMe?',
    ['overnight', 'overnight regression', 'nightly', 'nightly run', 'regression in ci', 'manual initiation', 'hours saved', 'saved hours', 'ci improvement', 'smoke test', 'smoke testing'],
    'He moved regression into the CI/CD pipelines so it runs overnight and nobody has to start it by hand. That saved 8+ hours on every regression run. When the automated run became part of the release process, it also saved 30 minutes of smoke testing per release.',
    ['cicd', 'gofundme', 'hours-saved']);
  e('gf-strategy', 'work', 'Did John work across multiple repositories at GoFundMe?',
    ['multiple repositories', 'tooling decisions', 'repositories', 'repos at gofundme', '5 repositories', 'many repos', 'monorepo'],
    'Yes. His quality reporting covered 5+ repositories, combining automation results from AWS S3 into one view of failures, flaky tests, Lighthouse performance and coverage.',
    ['strategy', 'architecture']);
  e('connect', 'work', 'What did John do at Connect for Health Colorado?',
    ['connect for health', 'connect for health colorado', 'cfhc', 'denver job', 'quality analyst', 'supervisor job'],
    'He worked there from January 2021 to January 2023. He started as a Technical Quality Analyst, building 30+ automated UI and API regression tests, and was promoted to Technical Quality Analyst Supervisor in September 2021. There he led 3 analysts, grew automated coverage by 20%+ and cut automated run time by 33%.',
    ['supervisor', 'testcomplete', 'results-top']);
  e('supervisor', 'work', 'What did John do as a supervisor?',
    ['supervisor', 'supervised', 'supervise', 'lead teams', 'led teams', 'lead people', 'led people', 'team of three', 'three analysts', 'led a team', 'managed', 'manager', 'management', 'team lead', 'direct reports'],
    'He supervised 3 Quality Analysts across functional, regression and automation testing. He also led defect investigations across 3+ repositories and mentored the analysts in building and maintaining automated regression tests.',
    ['lead-style', 'mentoring', 'connect']);
  e('testcomplete', 'work', 'What did John automate with TestComplete?',
    ['testcomplete', 'test complete', '30 automated', 'xpath', 'multi-factor', 'multi factor', 'mfa', '2fa', 'external website', 'external workflows'],
    'He created 30+ automated UI and API regression tests with TestComplete and JavaScript, migrated 100% of the automated suite to XPath-based element identification, and automated complex external website workflows, including multi-factor authentication.',
    ['connect', 'code-review']);
  e('catalyst', 'work', 'What did John do at Catalyst Healthcare?',
    ['catalyst', 'catalyst healthcare', 'lafayette', 'qa department', 'started qa', 'founded', 'built the qa', 'colorado location', 'from scratch'],
    'Test Engineer from December 2017 to January 2021. He established the Colorado location\'s QA department and its first testing processes, owned test planning and automation across web, mobile and backend applications, and wrote automation in SpecFlow, Selenium WebDriver and C#.',
    ['sql', 'selenium', 'qa-dept']);
  e('qa-dept', 'work', 'Has John built a QA department or process from scratch?',
    ['from scratch', 'build a qa', 'start a qa', 'new qa', 'qa process', 'testing process', 'set up testing', 'greenfield', 'no qa'],
    'Yes. At Catalyst Healthcare he established the Colorado location\'s QA department and developed its foundational testing processes and practices.',
    ['catalyst', 'strategy']);
  e('dire-wolf', 'work', 'What did John do at Dire Wolf Digital?',
    ['dire wolf', 'direwolf', 'eternal card game', 'card game', 'mobile game', 'game testing', 'games', 'senior tester', 'gaming'],
    'Senior Tester from November 2016 to December 2017. He led mobile testing for the Eternal Card Game, validating functionality and release readiness, and worked with engineers to reproduce defects, verify fixes and test new features.',
    ['mobile', 'first-job']);
  e('mobile', 'work', 'Does John have mobile testing experience?',
    ['mobile', 'ios', 'android', 'mobile testing', 'mobile app', 'mobile automation', 'phone app'],
    'Yes. He led mobile testing for the Eternal Card Game at Dire Wolf Digital, and at Catalyst Healthcare he owned test planning and automation across web, mobile and backend applications.',
    ['dire-wolf', 'catalyst']);
  e('manual', 'work', 'Does John do manual testing too?',
    ['manual testing', 'manual', 'exploratory', 'exploratory testing', 'functional testing', 'ad hoc', 'test cases manual'],
    'Yes, where it makes sense. He started as a tester validating functionality and release readiness, and his analysts at Connect for Health Colorado did functional testing too. His focus today is automating the repeatable work so manual effort goes to what needs a human.',
    ['dire-wolf', 'automate-first']);
  e('domains', 'work', 'What industries has John worked in?',
    ['industry', 'industries', 'domain', 'domains', 'healthcare', 'health care', 'fintech', 'nonprofit', 'crowdfunding', 'gaming industry', 'sectors'],
    'Mobile gaming (Dire Wolf Digital), healthcare (Catalyst Healthcare and Connect for Health Colorado), and online fundraising (GoFundMe).',
    ['career-path']);
  e('company-size', 'work', 'Has John worked in different team sizes?',
    ['team size', 'startup', 'large company', 'small team', 'big company', 'enterprise', 'company size'],
    'His resume does not say, but his roles range from starting a QA department at Catalyst Healthcare to supervising a team of three, to reporting on quality across 5+ repositories at GoFundMe. Ask him for details.',
    ['career-path', 'contact'], [EMAIL]);

  /* ---------- Skills and tools ---------- */
  e('playwright', 'skill', 'How much Playwright experience does John have?',
    ['playwright', 'playwright experience', 'playwright typescript', 'ui automation', 'browser automation', 'e2e', 'end to end', 'end-to-end'],
    'Playwright with TypeScript is his main stack. At GoFundMe he built and maintained UI and REST API tests with it across multiple environments, and he uses it for the tests on this site and the demo repo.',
    ['typescript', 'api-testing', 'gofundme']);
  e('typescript', 'skill', 'Does John know TypeScript?',
    ['typescript', 'type script', 'ts', 'strongly typed'],
    'Yes. TypeScript is the language of his Playwright suites at GoFundMe and in his own projects.',
    ['javascript', 'csharp', 'playwright']);
  e('javascript', 'skill', 'Does John know JavaScript?',
    ['javascript', 'java script', 'js', 'node', 'nodejs', 'node.js'],
    'Yes. He wrote 30+ automated tests in JavaScript with TestComplete, and he works in JavaScript and TypeScript on Node for his current projects.',
    ['typescript', 'testcomplete']);
  e('csharp', 'skill', 'Does John know C#?',
    ['c#', 'c sharp', 'csharp', 'dotnet', '.net', 'net core'],
    'Yes. He wrote SpecFlow and Selenium WebDriver automation in C# at Catalyst Healthcare and debugged C# application code to find the root causes of defects.',
    ['selenium', 'specflow', 'root-cause']);
  e('selenium', 'skill', 'Does John have Selenium experience?',
    ['selenium', 'webdriver', 'selenium webdriver'],
    'Yes. At Catalyst Healthcare he built functional and regression automation with Selenium WebDriver and C# across 2+ applications.',
    ['specflow', 'csharp', 'playwright']);
  e('specflow', 'skill', 'Has John used SpecFlow or BDD?',
    ['specflow', 'spec flow', 'bdd', 'gherkin', 'cucumber', 'behavior driven', 'behaviour driven', 'given when then'],
    'Yes. He used SpecFlow with Selenium WebDriver and C# at Catalyst Healthcare for functional and regression automation.',
    ['selenium', 'csharp']);
  e('api-testing', 'skill', 'Does John test APIs?',
    ['api', 'api testing', 'rest', 'rest api', 'postman', 'endpoint', 'web services', 'http', 'json'],
    'Yes. He tests REST APIs with Postman and with Playwright in TypeScript, and he created API regression tests at Connect for Health Colorado as well.',
    ['playwright', 'sql', 'backend']);
  e('sql', 'skill', 'Does John know SQL and databases?',
    ['sql', 'database', 'databases', 'postgres', 'postgresql', 'db', 'queries', 'data validation', 'database validation', 'backend data'],
    'Yes. He queries and validates SQL databases, including PostgreSQL. At Catalyst Healthcare he queried and validated SQL databases to investigate defects and increase backend test coverage by 30%.',
    ['backend', 'root-cause', 'api-testing']);
  e('backend', 'skill', 'Can John test backend systems?',
    ['backend', 'back end', 'back-end', 'server side', 'integration', 'integration testing', 'services'],
    'Yes. He has tested backend and integration layers throughout his career. He queries databases, tests REST APIs, and debugged C# application code to trace defects to their source.',
    ['sql', 'api-testing', 'root-cause']);
  e('cicd', 'skill', 'What CI/CD tools does John use?',
    ['ci cd', 'ci/cd', 'cicd', 'pipeline', 'pipelines', 'github actions', 'gitlab', 'gitlab ci', 'continuous integration', 'jenkins', 'build pipeline', 'devops'],
    'GitHub Actions and GitLab CI/CD. He has put regression suites into pipelines so they run on every change or overnight, and this site\'s tests run in GitHub Actions on every push.',
    ['gf-ci', 'docker', 'tested-site']);
  e('docker', 'skill', 'Does John use Docker or cloud tools?',
    ['docker', 'container', 'containers', 'aws', 's3', 'cloud', 'kubernetes', 'k8s', 'terraform'],
    'Docker and AWS S3 are on his resume. Anything beyond that, such as Kubernetes, is not listed, so ask him about it.',
    ['cicd', 'contact'], [EMAIL]);
  e('other-langs', 'skill', 'Does John know Python, Java or Cypress?',
    ['python', 'java', 'cypress', 'ruby', 'go', 'golang', 'kotlin', 'swift', 'robot framework', 'appium', 'rest assured', 'k6', 'jmeter', 'other languages', 'other tools'],
    'None of those are on his resume. His languages are TypeScript, JavaScript and C#, and his tools include Playwright, Selenium, TestComplete and SpecFlow. The concepts carry over, but ask him about a specific tool.',
    ['typescript', 'csharp', 'contact'], [EMAIL]);
  e('perf', 'skill', 'Has John done performance or load testing?',
    ['performance', 'performance testing', 'load testing', 'load test', 'stress', 'speed', 'scalability', 'lighthouse', 'web vitals'],
    'Performance testing is on his resume, and he built a dashboard that tracks Lighthouse performance scores across repositories. For load testing in particular, ask him directly.',
    ['dashboard', 'connect']);
  e('regression', 'skill', 'How does John approach regression testing?',
    ['regression', 'regression suite', 'regression testing', 'smoke test', 'release testing', 'release confidence', 'release readiness'],
    'He automates it and puts it in CI/CD so it runs without anyone starting it. At GoFundMe that meant overnight runs, and at Connect for Health Colorado he cut run time by 33% so feedback came sooner.',
    ['gf-ci', 'speed-up']);
  e('tools-list', 'skill', 'What is John\'s full tech stack?',
    ['tech stack', 'stack', 'tools', 'tools does john use', 'technologies', 'skills', 'skill set', 'skillset', 'toolkit', 'proficient'],
    'Automation: Playwright (TypeScript), Selenium WebDriver, TestComplete, SpecFlow. Languages: TypeScript, JavaScript, C#. Data: REST API testing, Postman, SQL, PostgreSQL. CI/CD and tooling: GitHub Actions, GitLab CI/CD, Docker, Checkly, AWS S3, Lighthouse. AI: Claude, Claude Skills, ChatGPT, Augment.',
    ['playwright', 'ai-tools'], [['See all tools', '#skills']]);
  e('architecture', 'skill', 'Can John design a test automation framework?',
    ['automation architecture', 'framework', 'test framework', 'design a framework', 'page object', 'architecture', 'build a framework', 'test design'],
    'Yes. Automation architecture is on his resume, and he mentored engineers on it at GoFundMe. At Connect for Health Colorado he also set consistent automation practices by moving the whole suite to XPath-based element identification.',
    ['gf-strategy', 'strategy', 'testcomplete']);
  e('strategy', 'skill', 'Does John have QA strategy experience?',
    ['strategy', 'test strategy', 'test plan', 'test planning', 'qa planning', 'roadmap', 'quality strategy'],
    'Yes. He owned test planning and automation at Catalyst Healthcare, started that location\'s QA process, and listed QA strategy among his skills. By day 90 on a team he shares a one-page plan with what to automate next and how to know it worked.',
    ['qa-dept', 'gf-strategy', 'first-30']);
  e('sdet', 'skill', 'Does John have SDET experience?',
    ['sdet', 'software development engineer in test', 'developer in test', 'sde in test', 'test developer', 'software engineer in test'],
    'Yes, the work matches. He writes production-quality automation in TypeScript, JavaScript and C#, reviews code, designs frameworks, builds CI/CD integrations, and has debugged application code to find defects. He lists SDET among the roles he wants.',
    ['architecture', 'code-review', 'roles-seeking']);
  e('qa-vs-sdet', 'skill', 'What is the difference between QA, QE and SDET?',
    ['difference between', 'qa vs', 'qe vs', 'sdet vs', 'quality assurance vs', 'what is a quality engineer', 'what does a quality engineer do', 'qa engineer meaning'],
    'The titles overlap and vary by company. In general, QA focuses on checking that the product works, a quality engineer also improves how the team builds quality in, and an SDET leans most toward writing code and tooling. John has done all three kinds of work and is open to any of those titles.',
    ['roles-seeking', 'sdet']);

  /* ---------- Results ---------- */
  e('results-top', 'res', 'What results has John delivered?',
    ['results', 'metrics', 'numbers', 'delivered', 'accomplishments', 'measurable', 'impact', 'roi', 'outcomes', 'achieved'],
    'Automated test runs cut from 24 hours to 16 (33%), 8+ hours saved on every regression run, 30 minutes of smoke testing saved per release, and 20%+ more automated coverage from testing new features. He has also built 30+ regression tests, 15+ Checkly checks, mentored 4+ engineers and supervised 3 analysts.',
    ['speed-up', 'coverage', 'gf-ci'], [['See the results', '#results']]);
  e('speed-up', 'res', 'How did John cut test run time by 33%?',
    ['33', '33%', 'run time', 'runtime', 'shorter test runs', 'faster tests', 'speed up tests', 'execution time', 'slow tests', 'reduce runtime', 'test duration', '24 hours', '16 hours'],
    'At Connect for Health Colorado he reduced automated test execution from 24 hours to 16, a 33% cut, across 4 application areas. His resume gives the result rather than the technique, so ask him for the details in an interview.',
    ['connect', 'results-top'], [EMAIL]);
  e('coverage', 'res', 'How much did John increase test coverage?',
    ['coverage', 'test coverage', '20%', 'code coverage', 'increase coverage', 'more tests', 'expanded'],
    'Automated test coverage grew 20%+ at Connect for Health Colorado, from building automated tests for new features while he supervised 3 analysts.',
    ['connect', 'results-top', 'tests-count']);
  e('tests-count', 'res', 'How many tests has John written?',
    ['how many tests', 'number of tests', '100 tests', '100+', '30+', 'test count', 'tests written', 'tests built', 'tests created'],
    'He created 30+ automated UI and API regression tests at Connect for Health Colorado. At GoFundMe he built and maintained a suite of 100+ automated tests, and used Claude to troubleshoot failures across them.',
    ['connect', 'ai-use']);
  e('hours-saved', 'res', 'How much time did John\'s automation save?',
    ['time saved', 'hours', '8 hours', 'saved time', 'efficiency', 'productivity', 'save time', 'manual effort', '30 minutes'],
    '8+ hours on every regression run at GoFundMe, by running regression overnight in CI/CD instead of by hand, and 30 minutes of smoke testing per release once it was part of the release process. He also cut automated run time from 24 hours to 16 at Connect for Health Colorado.',
    ['gf-ci', 'speed-up']);

  /* ---------- Leadership ---------- */
  e('mentoring', 'lead', 'Has John mentored other engineers?',
    ['mentor', 'mentoring', 'mentored', 'teach', 'teaching', 'coach', 'coaching', 'train', 'training', 'help others', 'junior engineers', 'onboard'],
    'Yes. He mentored 4+ engineers at GoFundMe on test design, automation frameworks, debugging and quality practices, mentored analysts at Connect for Health Colorado in building regression tests, and mentored teammates through code reviews.',
    ['supervisor', 'code-review']);
  e('code-review', 'lead', 'Does John do code reviews?',
    ['code review', 'code reviews', 'pull request', 'pull requests', 'pr review', 'review code', 'approve', 'reviewer'],
    'Yes. At Connect for Health Colorado he reviewed and approved about 50% of the QA pull requests, to keep automation code maintainable and consistent with testing standards.',
    ['mentoring', 'testcomplete']);
  e('lead-style', 'lead', 'What is John\'s leadership style?',
    ['leadership', 'leadership style', 'management style', 'lead by', 'technical leader', 'leader', 'lead a team', 'team player'],
    'Hands-on and teaching-first. His resume shows it: he supervised 3 analysts, reviewed about half of a QA team\'s pull requests, and mentored engineers on design and debugging rather than just handing out tasks.',
    ['supervisor', 'mentoring']);
  e('devs', 'lead', 'How does John work with developers?',
    ['developers', 'engineers', 'work with devs', 'collaborate', 'collaboration', 'cross functional', 'cross-functional', 'product managers', 'communication', 'stakeholders', 'partner with'],
    'Closely. He reproduces defects with engineers, verifies fixes, and leads front-end and back-end investigations that coordinate the resolution. In a new job he starts by asking developers and product managers what breaks most, and he sends an early pull request so they can see how he works.',
    ['root-cause', 'first-30']);

  /* ---------- How John works ---------- */
  e('root-cause', 'how', 'How does John find root causes of bugs?',
    ['root cause', 'root causes', 'debug', 'debugging', 'defect investigation', 'investigate', 'triage', 'defect triage', 'bug', 'bugs', 'troubleshoot', 'troubleshooting'],
    'He follows the defect through the stack. He has led front-end and back-end investigations across 3+ repositories, queried SQL databases, and debugged C# application code to find where things actually broke. He also uses Claude to investigate failures faster.',
    ['sql', 'csharp', 'ai-use']);
  e('flaky', 'how', 'How does John handle flaky tests?',
    ['flaky', 'flakey', 'flake', 'flaky tests', 'unstable tests', 'intermittent', 'nondeterministic', 'random failures', 'unreliable tests', 'test stability'],
    'He measures them first. His quality dashboard visualizes flaky tests, and early on a team he sets a baseline for flake rate, run time and coverage. Then he fixes the worst ones, because a test the team ignores is worse than no test.',
    ['dashboard', 'first-30', 'heal-skill']);
  e('quality-view', 'how', 'What does John think quality engineering is?',
    ['philosophy', 'quality philosophy', 'approach to quality', 'what is quality', 'testing philosophy', 'belief', 'beliefs', 'mindset', 'approach to testing', 'how does john approach'],
    'Helping a team ship with confidence. John builds tests people trust, keeps them fast and healthy, and gives the team numbers that show whether quality is improving. His line on the site is: "I keep test suites green so teams can ship."',
    ['flaky', 'strategy']);
  e('agile', 'how', 'Has John worked in Agile or Scrum teams?',
    ['agile', 'scrum', 'sprint', 'kanban', 'standup', 'jira', 'ceremonies'],
    'Yes. Agile and Scrum are on his resume, and he has worked closely with engineering teams throughout his career.',
    ['devs', 'career-path']);
  e('test-types', 'how', 'What types of testing has John done?',
    ['types of testing', 'kinds of testing', 'functional', 'integration', 'unit', 'system testing', 'ui testing', 'acceptance', 'uat', 'testing types'],
    'Functional, regression, UI, API, integration, end-to-end, backend and database, performance, and synthetic monitoring. He has supervised teams doing functional, regression and automation testing.',
    ['regression', 'perf', 'checkly']);

  /* ---------- Education ---------- */
  e('education', 'edu', 'What is John\'s education?',
    ['education', 'degree', 'university', 'college', 'school', 'graduated', 'bachelor', 'bachelors', 'physics', 'math', 'mathematics', 'minor', 'csu', 'san marcos', 'major'],
    'A Bachelor of Applied Physics from California State University, San Marcos, with a minor in Mathematics. He graduated in June 2015.',
    ['certs', 'summary']);
  e('certs', 'edu', 'Does John have any certifications?',
    ['certification', 'certifications', 'certified', 'istqb', 'certificate', 'certs', 'courses', 'training courses', 'license'],
    'His resume does not list any certifications. His credentials are his degree and his shipped work, including the public repos linked on this page.',
    ['education', 'github']);

  /* ---------- This site and bot ---------- */
  e('tested-bot', 'site', 'Is this chatbot even tested?',
    ['is this chatbot tested', 'chatbot tested', 'bot tested', 'is the bot tested', 'tested', 'is this tested', 'do you have tests', 'test the bot', 'quality of this bot', 'does this bot work', 'qa the bot'],
    'Yes. Playwright tests check that the bot opens, that every question in its list returns its own answer, that links and related questions all point to real answers, that typed questions are matched, and that something it cannot answer gets a polite fallback instead of a made-up reply. They run on every push in GitHub Actions.',
    ['tested-site', 'bot-ai', 'bot-source'], [['See the test results', REPO + '/actions/workflows/tests.yml'], ['Read the tests', REPO + '/blob/main/tests/site.spec.ts']]);
  e('tested-site', 'site', 'Is this website tested?',
    ['site tested', 'website tested', 'test this site', 'tests for this site', 'badge', 'green', 'passing', 'actions', 'does the site have tests', 'how is this site tested'],
    'Yes. A Playwright suite runs against the site on desktop and mobile in GitHub Actions on every change. It checks the content, the links, the interactive terminal, the hover behaviour and this bot. The badge in the footer shows whether the latest run passed.',
    ['tested-bot', 'bot-source'], [['See the test runs', REPO + '/actions/workflows/tests.yml']]);
  e('bot-ai', 'site', 'Is this chatbot powered by AI?',
    ['is this ai', 'powered by ai', 'are you ai', 'are you a robot', 'are you real', 'are you human', 'llm powered', 'language model', 'gpt', 'how does this bot work', 'how do you work', 'who are you', 'what are you', 'real person'],
    'No. It is a scripted bot. The answers are written from John\'s resume and this site, and the bot matches your question to the closest one by keywords. That means it cannot make things up, but it will say so when it does not know.',
    ['bot-built', 'tested-bot']);
  e('bot-built', 'site', 'Who built this chatbot?',
    ['who built', 'who made', 'who wrote', 'who created', 'built with', 'how was this built', 'how was this made', 'how was this site built', 'made with', 'behind this site', 'tech behind'],
    'John built this site and bot, with Claude\'s help. It is plain HTML, CSS and JavaScript with no frameworks and no server, hosted on GitHub Pages and tested with Playwright.',
    ['bot-source', 'ai-use', 'tested-site']);
  e('bot-source', 'site', 'Can I see the code for this site and bot?',
    ['source', 'open source', 'view source', 'repo for this site', 'this site code', 'bot code', 'how does the bot match', 'matching'],
    'Yes, it is all public. The bot is two small files, ask-data.js (the questions and answers) and ask.js (the matching and the interface).',
    ['github', 'tested-bot'], [['This site\'s repo', REPO]]);
  e('bot-limits', 'site', 'What can I ask this bot?',
    ['what can i ask', 'help', 'what do you know', 'questions', 'what can you do', 'topics', 'how to use', 'commands', 'options', 'menu'],
    'Anything about John\'s experience, skills, results, availability and how to reach him. Try "Why should we hire John?", "What did John do at GoFundMe?" or "Does John know SQL?". The Browse all questions list shows everything it can answer.',
    ['why-hire', 'tools-list', 'availability']);
  e('bot-wrong', 'site', 'What if the bot gets my question wrong?',
    ['wrong answer', 'incorrect', 'not answer', 'doesn\'t answer', 'bug in bot', 'report a bug', 'report bug', 'feedback', 'broken', 'not working', 'mistake'],
    'Please tell John. Email him the question you asked and he will fix it, the same way he would for a failing test.',
    ['contact'], [EMAIL]);
  e('terminal', 'site', 'What is the terminal at the top of the page?',
    ['terminal', 'what is the terminal', 'break a test', 'run heal', 'bug icon', 'space invader', 'interactive'],
    'It is an illustrated run of his /heal skill. Click Break a test to make a Playwright test fail, then Run /heal to watch the fix. For a real run, use the demo repo.',
    ['heal-skill', 'heal-demo']);

  /* ---------- Just for fun ---------- */
  e('hello', 'fun', 'Hello',
    ['hello', 'hi', 'hey', 'hi there', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings', 'yo'],
    'Hello! I am a scripted bot that answers questions about John Winterhouse, a remote Quality Engineer, QA Automation and SDET candidate. Try a question from the list.',
    ['why-hire', 'bot-limits', 'availability']);
  e('thanks', 'fun', 'Thank you',
    ['thanks', 'thank you', 'thx', 'cheers', 'appreciate', 'great', 'awesome', 'nice', 'cool', 'perfect'],
    'You are welcome. If you want to talk to John, email is the quickest way.',
    ['contact', 'interview'], [EMAIL]);
  e('bye', 'fun', 'Goodbye',
    ['bye', 'goodbye', 'see you', 'see ya', 'later', 'good night', 'take care', 'that is all', 'done'],
    'Thanks for stopping by. John is available right away.',
    ['contact'], [EMAIL]);
  e('joke', 'fun', 'Tell me a QA joke',
    ['joke', 'funny', 'humor', 'humour', 'make me laugh', 'tell me a joke', 'pun'],
    'A QA engineer walks into a bar and orders a beer, 0 beers, 99999999 beers, a lizard, and -1 beers. Then the first customer asks where the bathroom is, and the bar catches fire.',
    ['joke2', 'quote']);
  e('joke2', 'fun', 'Tell me another joke',
    ['another joke', 'one more', 'another one', 'more jokes', 'second joke', 'works on my machine'],
    'The footer says it best: "Works on my machine. Tested on yours, too."',
    ['joke', 'quote']);
  e('quote', 'fun', 'Does John have a sense of humor?',
    ['sense of humor', 'sense of humour', 'kids', 'children', 'family', 'wife', 'married', 'patience', 'car shopping', 'personal', 'about his family'],
    'You decide. His own words from the My story section: "Raising three kids taught me patience. QA taught me to question everything. Car shopping taught my wife I take both very seriously."',
    ['story', 'board-game']);
  e('board-game', 'fun', 'What does John like to do for fun?',
    ['hobby', 'hobbies', 'for fun', 'free time', 'interests', 'outside of work', 'board game', 'board games', 'dice throne', 'favorite game', 'games'],
    'He is a board game fan, and his favorite is Dice Throne.',
    ['quote']);
  e('easter', 'fun', 'Are there any easter eggs on this site?',
    ['easter egg', 'easter eggs', 'secret', 'hidden', 'roll the die', 'dice', 'fun fact', 'random fact'],
    'There is a die near the top of the page. Roll it for a random fact about John.',
    ['terminal', 'quote']);

  window.ASK_DATA = D;
})();
