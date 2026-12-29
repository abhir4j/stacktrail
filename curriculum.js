// Resource IDs are referenced by the lessons, games and daily exercises.
const resources = {
 packets:['Computer Networking','Kurose & Ross','Course','https://gaia.cs.umass.edu/kurose_ross/lectures.php','Follow the internet stack from applications to links.'],
 sockets:['Guide to Network Programming','Beej','Book','https://beej.us/guide/bgnet/html/split/','Understand addresses, ports and sockets with code.'],
 records:['DNS records','Cloudflare','Guide','https://www.cloudflare.com/learning/dns/dns-records/','Distinguish address records, aliases and mail records.'],
 shell:['The Missing Semester','MIT','Course','https://missing.csail.mit.edu/','Automate a task with the shell and debug it.'],
 os:['Operating Systems: Three Easy Pieces','UW–Madison','Book','https://pages.cs.wisc.edu/~remzi/OSTEP/','Explore how processes, memory and storage work.'],
 hardware:['Nand to Tetris','Nisan & Schocken','Course','https://www.nand2tetris.org/','Follow a computation from logic gates to software.'],
 git:['Pro Git','Git','Book','https://git-scm.com/book/en/v2','Learn commits, branches, merging and remotes.'],
 open:['GitHub Skills','GitHub','Course','https://skills.github.com/','Practice pull requests, reviews and automation.'],
 js:['The Modern JavaScript Tutorial','JavaScript.info','Guide','https://javascript.info/','Build fluency with functions, objects and promises.'],
 py:['The Python Tutorial','Python','Guide','https://docs.python.org/3/tutorial/','Practice data structures, modules and exceptions.'],
 algo:['Competitive Programmer’s Handbook','Antti Laaksonen','Book','https://cses.fi/book/book.pdf','Learn algorithms, complexity and C++ patterns.'],
 http:['HTTP fundamentals','MDN','Guide','https://developer.mozilla.org/en-US/docs/Web/HTTP','Look up request methods, response codes and caching.'],
 dns:['Domain names explained','MDN','Guide','https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name','Understand the names behind network addresses.'],
 sql:['SQLBolt','SQLBolt','Course','https://sqlbolt.com/','Query tables, join rows and group results.'],
 architecture:['System Design Primer','Donne Martin','Code','https://github.com/donnemartin/system-design-primer','Compare storage, caching and scaling patterns.'],
 docker:['Get started with Docker','Docker','Guide','https://docs.docker.com/get-started/workshop/','Learn to build an image and run a container.'],
 cloud:['Getting started with AWS','AWS','Guide','https://aws.amazon.com/getting-started/','Compare managed computing and storage options.'],
 secure:['Proactive Controls','OWASP','Guide','https://owasp.org/projects/proactive-controls','Study safer defaults for software development.'],
 ai:['LLM Course','Hugging Face','Course','https://huggingface.co/learn/llm-course/chapter1/1','Learn about tokens, transformers and inference.'],
 ml:['Learn the basics','PyTorch','Course','https://pytorch.org/tutorials/beginner/basics/intro.html','Trace a model from tensors to evaluation.'],
 sre:['Site Reliability Engineering','Google','Book','https://sre.google/sre-book/table-of-contents/','Read about monitoring, incident response and rollouts.'],
 accessible:['Learn accessibility','web.dev','Course','https://web.dev/learn/accessibility/','Test keyboard access, color and form labels.'],
 express:['Express source code','Express','Code','https://github.com/expressjs/express','Follow a request into a real JavaScript framework.'],
 cf:['The Cloudflare Blog','Cloudflare','Blog','https://blog.cloudflare.com/','Read field reports about networks and outages.'],
 netflix:['Netflix TechBlog','Netflix','Blog','https://netflixtechblog.com/','Study architecture decisions at streaming scale.']
}
const tracks = [
 ['Backend Engineer','db','Design APIs, work with databases, and build scalable systems.','JavaScript','Data & services',[
 ['Model relational data','sql','Use a foreign key to link orders to customers. Return every customer, including those who have never placed an order. Explain the difference a LEFT JOIN makes.'],
 ['Design a predictable API','http','Sketch create, list and update requests for a task. Document success, invalid input and missing records. Write one contract test for each.'],
 ['Make writes reliable','sql','Treat a balance transfer as one transaction. Simulate failure after the debit in a toy database and prove that both balances stay unchanged.'],
 ['Handle retries','architecture','A network timeout can hide a successful write. Give a request an idempotency key, send it twice, and test that only one order exists.'],
 ['Measure a cache','architecture','Measure repeated lookups with and without a cache. Set an expiry time and show what happens when the source changes first.'],
 ['Process jobs in the background','sre','Decouple the request from a slow notification. Draw queued, running, completed and failed states. Set a retry limit and log failed jobs.']
 ],[
 ['Log explorer','Parse a sample server log. Group requests by status and print the three slowest paths. Skip malformed rows and count them.'],
 ['Task API','Build a JSON API with create, update, list and delete. Test invalid input, pagination and a missing task.'],
 ['Library database','Model books and loans in SQLite. Stop double loans in one transaction and display overdue books.'],
 ['Short link service','Create short codes and handle redirects. Test collisions and expired links. Measure how many lookups hit the cache.'],
 ['Job queue','Persist a queue of thumbnail jobs. Handle one failed job without losing the next. Demonstrate a restart.'],
 ['Checkout service','Combine an order API, inventory and a notification worker. Replay duplicate orders and document recovery from an offline worker.']
 ]],
 ['Software Engineer','code','Turn ideas into maintainable software with algorithms, tests, and thoughtful interfaces.','C++','Software construction',[
 ['Choose a data structure','algo','Build a contact lookup with a list and a map. Compare lookup times on the same inputs and explain the memory cost.'],
 ['Trace a graph','algo','Model rooms as nodes. Implement breadth-first search to find the fewest doors between two rooms. Test an unreachable room.'],
 ['Separate modules','express','Keep file access outside your business logic. Inject an in-memory storage implementation and run the same tests against both versions.'],
 ['Design a keyboard flow','accessible','Build a short form. Complete it with only the keyboard and make error text point to the correct field.'],
 ['Handle asynchronous state','js','Simulate two searches where the older one resolves last. Make sure only the newest results are displayed.'],
 ['Profile before optimizing','shell','Time a slow operation over several runs. Change one part, compare medians, and verify the same output.']
 ],[
 ['Unit converter','Support three unit families. Separate conversion logic from input and test rounding and invalid values.'],
 ['Searchable notebook','Create notes, persist edits and filter by tag. Verify that a refresh preserves data.'],
 ['Route visualizer','Display a grid and find a shortest path around walls. Show what happens when the destination is unreachable.'],
 ['Accessible planner','Build a keyboard-friendly planner with focus indicators, shortcuts and undo. Write a manual accessibility test.'],
 ['File indexer','Index a local sample folder and search its contents. Benchmark a repeated query before and after indexing.'],
 ['Offline workspace','Combine a command palette, linked notes and export. Add a migration test that loads older saved data.']
 ]],
 ['AI Engineer','cpu','Prepare data, train models, and measure how well they work on new examples.','Python','Models & evaluation',[
 ['Inspect a dataset','py','Summarize row counts, missing values, duplicates and ranges for a small public dataset. Record the data license and provenance.'],
 ['Build a baseline','ml','Split examples before fitting transformations. Use the most common class as a baseline and report performance on unseen examples.'],
 ['Trace a training loop','ml','Write down tensor shapes before each operation. Track train and validation losses over five epochs. Explain any divergence.'],
 ['Inspect prediction errors','ml','Compare false positives and false negatives. Label ten errors by cause and describe which would matter most to a user.'],
 ['Retrieve evidence','ai','Split your notes into passages. Rank them for five queries and check whether the best three include the expected evidence.'],
 ['Evaluate an assistant','ai','Create an evaluation set including unanswerable questions. Score citations and refusals separately, then compare two versions.']
 ],[
 ['Data quality report','Read a CSV, summarize missing values and duplicates, and export a small report with three deliberate test cases.'],
 ['Tiny classifier','Fit a classifier on a small open dataset and compare it with a constant prediction on held-out examples.'],
 ['Model error atlas','Group errors from a classifier by pattern. Visualize a confusion matrix and inspect three failure cases.'],
 ['Notes search','Build local search over your own notes. Score retrieval on ten questions with known answers.'],
 ['Evaluation toolkit','Read predictions from two JSON files. Compare accuracy, response time and abstentions on the same labeled examples.'],
 ['Evidence desk','Return cited passages for user queries and abstain below a threshold. Include a model card and an offline demo.']
 ]],
 ['Security Engineer','shield','Build safer applications, protect user data, and practice incident response.','Python','Defensive engineering',[
 ['Map data flows','secure','Map the personal data in a fictional notes app. Mark each trust boundary and remove one unnecessary data collection step.'],
 ['Define permissions','secure','Create a role matrix for readers, writers and owners. Write tests that reject an unknown role and cross-account reads.'],
 ['Validate inputs','secure','Define a schema for a profile edit. Test missing fields and invalid lengths, and return helpful errors.'],
 ['Protect application logs','secure','Replace private fields in synthetic request logs with a redaction marker. Test nested objects and missing fields.'],
 ['Review dependencies','open','Inventory direct dependencies in your own practice app. Record owners, update policies and rollback steps.'],
 ['Rehearse recovery','sre','Write an incident timeline for a fictional accidental data exposure. Assign containment, communication and verification tasks.']
 ],[
 ['Privacy checklist','Map the fields in a mock signup form to purpose, retention and deletion rules. Remove one unneeded field.'],
 ['Safe log formatter','Redact sensitive labels from fictional JSON. Prove that nested objects and lists are covered.'],
 ['Permission test suite','Write allow and deny tests for a toy document app. Include the case where a user changes teams.'],
 ['Dependency inventory','Generate a report of package names, versions and licenses from a local sample manifest. Flag entries that need review.'],
 ['Recovery rehearsal','Back up sample notes, restore them into a fresh directory and compare every record. Document the recovery time.'],
 ['Secure notes prototype','Combine role checks, schema validation, minimal logs and a tested backup procedure. Include a privacy review.']
 ]],
 ['DevOps Engineer','cloud','Automate deployments, monitor services, and recover when things break.','Python','Delivery & reliability',[
 ['Package a service','docker','Build a container image for a small web app. Run it locally, check the port mapping and rebuild it from a clean folder.'],
 ['Automate checks','open','Set up a workflow for your sample repo. Run tests on a pull request and verify that a failing test stops the build.'],
 ['Separate configuration','cloud','Use one build with two sample configurations. Validate required settings before startup. Keep real secrets out of Git.'],
 ['Define service health','sre','Pick a user-visible operation. Specify the acceptable latency, measurement window and response to a missed target.'],
 ['Plan a rollout','sre','Draw a gradual release with a pause condition. Rehearse returning to the last working artifact in a local test environment.'],
 ['Restore data','sre','Back up a demo database. Restore into a new directory and compare record counts and sample queries. Measure elapsed time.']
 ],[
 ['Health reporter','Collect local disk and process metrics into a JSON report. Make missing data explicit.'],
 ['Containerized site','Serve a single-page app in a container. Document the port, build steps and how to stop it.'],
 ['CI pipeline','Run formatting and tests on pull requests for your demo project. Demonstrate a failing and passing check.'],
 ['Local service stack','Connect a web service and a database with Compose. Verify a restart preserves sample data.'],
 ['Latency dashboard','Graph request durations from a sample application. Show a percentile and a threshold with a test incident.'],
 ['Release rehearsal','Build two versions of a service, simulate a bad release and roll back locally. Include a runbook and a short incident report.']
 ]]
]
const foundation = [
 ['Computer fundamentals','cpu',[
 ['Explore your hardware','hardware','Find the core count, RAM and storage type on your machine. Draw where the bytes go when you open a file and edit a line.'],
 ['Processes and memory','os','A process has its own address space. Start two copies of an editor, compare their process IDs and memory, then explain what closing one changes.'],
 ['Linux and the shell','shell','A pipe connects the output of one command to the input of another. In the Linux game, navigate to the log folder and count the matching lines.'],
 ['Data structures and complexity','algo','Count repeated words with a nested loop and with a map. Double the input size and record how the number of comparisons changes.']
 ]],
 ['Developer workflow','terminal',[
 ['Git and version control','git','A commit records a snapshot of staged changes. Create a feature branch, stage one file and review the result before committing. Practice in the Git game.'],
 ['Pick one language','js','Use your chosen language for the next week. Write a function that groups a list by category. Test empty inputs and repeated keys.'],
 ['Software development lifecycle','open','Go from a one-line issue to a small release. Add acceptance criteria, a plan, a test and a review checklist before writing the changelog.'],
 ['Debugging and tests','shell','Reproduce a bug using the smallest input you can. Write a failing test first, fix the underlying cause and run the whole suite.']
 ]],
 ['Networks and systems','net',[
 ['DNS and transport','dns','Draw a request from a domain name to an IP address and a listening port. Explain which value DNS supplies and which identifies the service.'],
 ['HTTP and APIs','http','Inspect a page request in browser developer tools. Identify method, URL, status, response headers and body. Compare a successful request with a missing file.'],
 ['SQL foundations','sql','Create tables for notes and tags. Write a query to count notes per tag and explain what a missing association does.'],
 ['Architecture and boundaries','architecture','Split a todo app into user interface, application logic and storage. Trace an edit through these boundaries and identify possible failures.']
 ]]
]
const advanced = [
 ['Ship and operate','cloud',[
 ['Docker images and containers','docker','An image is a reusable template. A container is a running or stopped instance. In the Docker game, build an image, map a port and inspect the logs.'],
 ['Explore one cloud provider','cloud','Sketch an AWS version of a static site with object storage, a CDN and access controls. Estimate request and storage costs on paper without provisioning anything.'],
 ['System design under load','architecture','Estimate reads and writes per second for a campus event site. Draw the busiest path, then show where a queue or cache would help.'],
 ['Reliability and safe defaults','secure','Choose one action that changes data. Specify who can perform it, what a failed attempt returns, and how a user can recover.']
 ]],
 ['Beyond the stack','book',[
 ['LLM fundamentals','ai','Trace a prompt through tokenization, attention and next-token prediction. Describe how input length affects the available context.'],
 ['Evaluate an AI feature','ai','Write five questions about your documentation. Include one whose answer is absent. Define a passing answer for each before trying a model.'],
 ['Read an engineering blog','cf','Find an incident report. Summarize the trigger, the customer impact and one change you would test to reduce the impact.'],
 ['Explore open-source code','express','Choose an Express method, follow it from the public API into the source and find a test. Write a map with three file paths.'],
 ['Publish and explain your work','open','Publish six small builds with a README, evidence, tests and setup instructions. Link each repository in Projects and write a retrospective.']
 ]]
]
const languages={JavaScript:'js',Python:'py','C++':'algo'}
const coding=[
 ['Arrays and frequency maps','Count the occurrences of each word in a list. Try a loop inside a loop, then use a map. Compare both on 1,000 items.','Empty input returns an empty result. Repeated words increase the count.'],
 ['Strings and validation','Normalize a list of labels. Trim spaces, lowercase each label, drop empty strings and remove duplicates in order.','Test adjacent spaces, blank labels and mixed case.'],
 ['Queues and ordering','Implement enqueue, dequeue and peek. Trace a sequence of events and compare removing from the front with moving a read pointer.','A queue of three tasks returns them in arrival order.'],
 ['Binary search','Find the first sorted timestamp greater than or equal to a target. Compare a linear scan with binary search.','Cover duplicates, an empty input and a target beyond the final value.'],
 ['File parsing','Parse a small CSV containing task names and integer durations. Sum minutes per task and report invalid rows separately.','A malformed duration cannot change the total. State how you handle quoted commas.'],
 ['Graph traversal','Model a course prerequisite graph. Return every course reachable from one starting node using a queue.','A cycle terminates and each course appears only once.'],
 ['Refactor and test','Pick your longest function this week. Write a test that captures its behavior, then split the function around two responsibilities.','Old and new versions give identical results for three edge cases.']
]
const network=[
 ['How DNS resolves a domain','Follow a domain from a browser cache to a recursive resolver, then to the authoritative nameserver. Label what each cache stores.','Explain how an old address could persist after a DNS change.','dns'],
 ['IP addresses and ports','Draw two applications on the same machine, each listening on its own port. Show how a client distinguishes them.','Give two example local URLs for those services.','sockets'],
 ['TCP and UDP','Compare sending a file with sending voice frames. Decide where ordering and retransmission are valuable.','Explain what each application should do with missing data.','packets'],
 ['HTTP status codes','Compare responses for a valid request, a missing record, and an unexpected server failure.','Pick an appropriate status for each and explain whether the client should retry.','http'],
 ['Browser caching','Compare a cached response with a conditional request using an ETag. Sketch what goes over the network in both cases.','Explain the response body of a 304.','http'],
 ['Load balancing','Split ten requests between three workers. Mark one unavailable and redistribute the traffic.','Describe how a health check changes the routing decision.','architecture'],
 ['CDNs and latency','Draw a user, an edge cache and an origin. Compare a hit with a miss.','Describe when the user might see stale content.','cf']
]
const design=[
 ['Design a URL shortener','Estimate redirects per second, choose a way to create unique codes and sketch a read path.','Show what happens to an expired code.'],
 ['Design a notification queue','Split a notification into submission, scheduling, delivery and acknowledgement.','Handle a duplicate message and a temporary outage.'],
 ['Design a file store','Draw how a file upload and its metadata reach storage. Compare storing bytes with storing references.','Describe recovery from an interrupted upload.'],
 ['Design a chat service','Trace two users exchanging messages. Decide how to order messages and store unread counts.','Show how a disconnected client catches up.'],
 ['Design a search index','Map words to documents and sketch an update when one document changes.','Estimate the cost of rebuilding the index.'],
 ['Design a ticket service','Handle two people requesting the last seat. Draw the state transitions for a temporary reservation.','Demonstrate why only one confirmation is issued.'],
 ['Review your architecture','Choose an earlier sketch. Find a single point of failure, propose a fallback and estimate the cost.','Write a trade-off you would accept at ten times the traffic.']
]
const buildSteps=[
 ['Define the smallest working version','Write one input, expected output and failure case. Build the simplest path that connects them.'],
 ['Build the core behavior','Implement the core behavior without styling. Run it on the example you wrote.'],
 ['Handle invalid data','Add input validation. Try a blank value and a malformed input.'],
 ['Save and reload','Make the result easy to reproduce. Write it to a fixture or persist the relevant state.'],
 ['Test the edge cases','Add a regression test and one test for a boundary value.'],
 ['Make it easy to try','Write setup steps and run them in a clean folder. Add a screenshot or example output.'],
 ['Publish a small release','Review the diff for accidental private data. Commit a useful milestone and add the repository link to Projects.']
]
// The practice console matches commands to simulated results. No commands run on the host.
const games=[
 ['Linux','terminal','Find a broken build in the server logs.','shell',[
 ['Show your working directory.','pwd','/home/learner','Print working directory.'],
 ['List the files and directories here.','ls','logs/   notes/   app/','List the current directory using two letters.'],
 ['Move into the logs directory.','cd logs|cd logs/|cd ./logs','/home/learner/logs','Change directory, followed by the folder name.'],
 ['Print the contents of app.log.','cat app.log','INFO boot\nERROR build failed\nINFO retry\nERROR missing file','Concatenate a file to standard output.'],
 ['Show only lines containing ERROR.','grep ERROR app.log|grep "ERROR" app.log|grep \'ERROR\' app.log','ERROR build failed\nERROR missing file','Use grep with the pattern first, then the file.'],
 ['Pipe those matches into wc to count lines.','grep ERROR app.log | wc -l|grep "ERROR" app.log | wc -l|grep \'ERROR\' app.log | wc -l|grep -c ERROR app.log','2','Add a vertical pipe, then wc with its lines option.']
 ]],
 ['Git','path','Take a fix from a fresh branch to a commit.','git',[
 ['Check the current state of the repository.','git status','On branch main\nWorking tree clean','Ask Git for status.'],
 ['Create and switch to a branch named fix-docs.','git switch -c fix-docs|git checkout -b fix-docs','Switched to fix-docs\nEditor saved a change to README.md.','Use git switch with the create flag.'],
 ['Review the unstaged change.','git diff|git diff README.md','- npm strat\n+ npm start','Show the difference in the working tree.'],
 ['Stage only README.md.','git add README.md','README.md staged','Add a single file by name.'],
 ['Review only the staged changes.','git diff --staged|git diff --cached','- npm strat\n+ npm start','Use diff with the staged option.'],
 ['Commit with the message Fix typo.','git commit -m "Fix typo"|git commit -m \'Fix typo\'','[fix-docs] Fix typo\n1 file changed','The -m flag accepts a quoted message.']
 ]],
 ['Docker','cube','Package a web service and inspect its output.','docker',[
 ['List running containers.','docker ps|docker container ls','CONTAINER ID   IMAGE   STATUS\n(no running containers)','Use the short process list command.'],
 ['Build an image tagged demo from this directory.','docker build -t demo .|docker build . -t demo','Built demo:latest','Use the tag option and a dot for the build context.'],
 ['List the images on this machine.','docker images|docker image ls','demo   latest   18 MB','Ask Docker for images.'],
 ['Run demo detached as web. Map host port 8080 to container port 80.','docker run -d --name web -p 8080:80 demo|docker run --name web -d -p 8080:80 demo|docker run -d -p 8080:80 --name web demo','Started web on localhost:8080','Use -d, --name web and -p host:container before the image.'],
 ['Read the output from web.','docker logs web|docker container logs web','Ready on port 80','Ask for logs by container name.'],
 ['Stop web without removing it.','docker stop web|docker container stop web','web stopped','Use stop, followed by the name.']
 ]]
]

// Each additional week pairs a new network concept with a design constraint.
// The practice cycle repeats after six weeks. Projects advance when linked.
const weeks = [
 ['First working version','Start with the smallest design that satisfies the example.'],
 ['Failure handling','Now inject a timeout, a missing value or an unavailable dependency. Record how the result changes.'],
 ['Scale','Estimate what happens at 100 times the input size. Identify the most expensive step and test one improvement.'],
 ['Data integrity','Decide what must remain true if an operation runs twice. Add a concrete test for that property.'],
 ['Observability','Choose one metric that would reveal a bad result. Show a normal example and an abnormal one.'],
 ['Explain and review','Write a five-line handoff for another engineer. Include the trade-off, a rejected approach and a way to verify your result.']
]
network.push(
 ['DHCP leases','Imagine a laptop reconnecting to campus Wi-Fi. List the settings it needs before it can reach a website.','Which address might change when a lease expires?','packets'],
 ['Local address resolution','Draw two IPv4 hosts on the same local network. Label IP and link-layer addresses on a frame.','Explain which address ARP resolves.','packets'],
 ['Subnets','Draw a /24 IPv4 network divided into two /25 networks. Mark the first and last address in each.','Check which side contains 192.0.2.130.','packets'],
 ['Default gateways','Compare a packet sent to a neighbor with one sent to a remote network.','Identify the next hop in each case.','packets'],
 ['Address translation','Draw two home devices sharing a public IPv4 address. Follow a request and its response.','Explain why the gateway tracks ports.','architecture'],
 ['IPv6','Write the long and compressed form of 2001:db8::1. Explain how to delimit the port in a URL.','Recover all eight groups from the short form.','sockets'],
 ['Network latency','Total the propagation and processing delays on a fictional three-hop link.','Distinguish a one-way measurement from a round trip.','packets'],
 ['DNS record types','List the record types for IPv4, IPv6 and an alias. Sketch where a mail server would be recorded.','Match A, AAAA, CNAME and MX records to these roles.','records'],
 ['TCP connection setup','Sketch SYN, SYN-ACK and ACK between a client and a server.','Identify when the client learns the initial server sequence number.','packets'],
 ['TLS certificates','Draw the certificate chain for a fictional domain. Describe why the browser checks both the name and the issuer.','Explain why an expired certificate should stop a normal connection.','http'],
 ['HTTP headers','Use the Network panel on a static page to compare Content-Type and Accept.','Explain which one describes the representation sent.','http'],
 ['Cookies','Diagram a Set-Cookie response and a later request. Use only fictional values.','Distinguish browser storage from a server session.','http'],
 ['Same-origin policy','Change one part of an example URL at a time. Compare scheme, host and port.','Predict whether a change of path alone changes the origin.','http'],
 ['CORS','Draw a browser making a cross-origin request with a custom header.','Identify the preflight request and the headers it checks.','http'],
 ['HTTP methods','Model editing and deleting a task. Compare replacing a resource with submitting a new one.','Explain idempotency using one repeated request.','http'],
 ['Redirects','Draw an old article URL moving permanently. Compare a temporary and a permanent redirect.','Which header tells the client where to go?','http'],
 ['Response compression','Compare a large text file with its compressed transfer.','Distinguish content encoding from media type.','http'],
 ['Persistent connections','Draw three consecutive requests with and without connection reuse.','Count the handshakes saved.','http'],
 ['HTTP/2 streams','Sketch multiple requests sharing one connection. Label each stream.','Explain why one response can finish before an earlier request.','http'],
 ['HTTP/3 and QUIC','Compare two independent resource streams when one loses a packet.','Explain how stream-level delivery affects waiting.','cf'],
 ['WebSockets','Draw an interactive chat session on a persistent connection.','What happens when the connection drops mid-message?','http'],
 ['Server-sent events','Sketch a one-way live scoreboard and its reconnect behavior.','Explain when a client still needs a separate request to send data.','http'],
 ['Polling','Compare polling a scoreboard every second with every minute for 100 clients.','Estimate requests per minute and maximum update delay.','architecture'],
 ['Reverse proxies','Place a proxy in front of two application instances.','Track a request from the public address to one instance.','architecture'],
 ['Timeouts','Allocate a 900 ms deadline across three dependent service calls.','Leave explicit time to assemble the final response.','sre'],
 ['Backoff and jitter','Draw a timeline for three clients retrying after an outage. Spread out the retries.','Explain why identical retry intervals can overload a recovered service.','sre'],
 ['Rate limits','Model a bucket with ten tokens and a refill rate of two per second.','Count accepted requests during a burst of 15 simultaneous arrivals.','architecture'],
 ['Health checks','Compare testing whether a process is alive with testing whether it can serve a request.','Describe a service that passes the first test and fails the second.','sre'],
 ['Bandwidth and throughput','Estimate transfer time for a 50 MB file over a 10 Mb/s link before overhead.','Show the conversion between bytes and bits.','packets'],
 ['Queueing delay','Sketch requests arriving at 12 per second and being processed at 10 per second.','How much backlog accumulates in a minute?','sre'],
 ['Connection pools','Model 20 concurrent requests sharing five database connections.','Explain why a query can be fast while the request still waits.','architecture'],
 ['Cache invalidation','Update an article that has copies in three regions.','Compare explicit removal with waiting for expiration.','cf'],
 ['Service discovery','Draw a worker finding a service whose address can change.','Explain how an outdated service record can cause a failed request.','architecture'],
 ['Regional failover','Move a fictional app from an unavailable region to a second region.','Identify which writes may be missing and how to detect it.','sre'],
 ['End-to-end request tracing','Trace a page load through DNS, transport, a CDN, a service and a database.','Name the measurement you would check at each stage.','sre']
)
const recall = [
 ['Why start with the slower solution?','A simple reference gives you a way to check an optimized version. Run both on the same cases and compare outputs before timing them.'],
 ['What makes this a useful milestone?','Someone else can reproduce one behavior from a clean checkout and see what happens when it fails.'],
 ['Which evidence would confirm your explanation?','Label the two endpoints, the data exchanged and the observation you would expect if the behavior changed. Revisit the guide if your prediction conflicts with it.'],
 ['What should you draw first?','Trace one successful request. Then choose the slowest or least reliable dependency and show a failed request through the same diagram.'],
 ['Can you recall the main idea without the article?','Close the article, write down the constraint and solution, then check the source for one detail you missed.']
]

// Show these explanations only after the learner tries the prompt.
const networkAnswers = [
 'A resolver can reuse a cached answer until its time to live expires. A browser or operating system may also cache the address. Different clients can therefore reach different servers during a change.',
 'DNS can provide an IP address. A port identifies a service at that address. For example, http://localhost:3000 and http://localhost:8000 point to different listening ports on your machine.',
 'TCP delivers an ordered byte stream and retransmits lost data. UDP sends independent datagrams without that guarantee. A file needs every byte, while a live call may be better off skipping a late frame.',
 'A successful read can return 200. A missing record can return 404 and an unexpected server failure 500. Repeating the same 404 usually wastes work. Retry temporary failures only with limits and attention to duplicate effects.',
 'A fresh cached response may avoid the network. A stale response can be checked using If-None-Match with its ETag. A 304 carries no response body and tells the browser to reuse the stored representation.',
 'Round robin gives three healthy workers 4, 3 and 3 requests. After a failed health check, routing ten new requests between the two healthy workers gives 5 each. They need spare capacity.',
 'A cache hit can be served at a nearby edge. A miss reaches the origin and may populate the cache. A cached copy can be older than the origin until expiration or explicit invalidation.',
 'A typical IPv4 DHCP lease supplies an address, subnet mask, default gateway and DNS settings. A different device address may be assigned after a lease has expired.',
 'For a local destination, ARP maps the next IPv4 address to a link-layer address such as an Ethernet MAC. A remote destination normally requires the MAC address of the gateway.',
 'The ranges are 192.0.2.0–192.0.2.127 and 192.0.2.128–192.0.2.255. A /25 leaves seven address bits, or 128 addresses per range. The address ending in 130 is in the second subnet.',
 'A directly connected neighbor is its own next hop. For a destination without a more specific route, the host sends a frame to the default gateway. The destination IP still identifies the remote host.',
 'A common home router maps different internal connections to different public source ports. The reverse mapping lets the router deliver each reply to the right device and port.',
 '2001:0db8:0000:0000:0000:0000:0000:0001 compresses to 2001:db8::1. Brackets separate an IPv6 literal from the port in a URL, as in http://[2001:db8::1]:8080.',
 'Add processing, transmission, queueing and propagation delays for every hop. Three hops costing 4, 7 and 9 ms give 20 ms one way. The round trip would be 40 ms if the return path cost the same.',
 'A points to an IPv4 address and AAAA to an IPv6 address. CNAME gives an alias for another name. MX identifies mail servers for a domain and includes a preference.',
 'The client sends SYN. The server replies with SYN-ACK carrying its own initial sequence number. The client learns it there and acknowledges it in the final ACK.',
 'The certificate must cover the requested hostname and chain to a trusted authority within the allowed validity period. An expired certificate fails the normal validity check even if the name matches.',
 'Accept lists media types the client is willing to receive. Content-Type describes the representation actually carried by the message, such as application/json.',
 'A server can send Set-Cookie in its response. The browser stores the value and sends it with eligible future requests. A session cookie may contain only an identifier for state held by the server.',
 'An origin combines scheme, host and effective port. Changing only the path keeps the same origin. A change from http to https changes it.',
 'The browser uses OPTIONS to ask whether the origin, requested method and requested headers are allowed. The server’s Access-Control-Allow-* response headers guide whether the browser continues.',
 'An idempotent operation has the same intended effect when repeated. A second DELETE can return 404 while the record remains absent. Repeating a create request could make two records unless the service deduplicates it.',
 'The Location header supplies the destination. A 301 or 308 indicates a permanent move, while 302 or 307 is temporary. A 307 or 308 preserves the request method.',
 'Content-Type describes the format, such as text/html. Content-Encoding describes a transformation, such as gzip. The browser decodes the transferred bytes before parsing the HTML.',
 'Three new connections require three setups. Reusing a single connection saves two setups and potentially two TLS handshakes as well.',
 'HTTP/2 labels frames with stream identifiers so responses can interleave. A small response can finish ahead of an earlier large one. Loss on the underlying TCP connection can still delay every stream.',
 'QUIC delivers stream data independently. A missing packet on one stream need not prevent delivery of available data on another. Shared congestion limits can still affect both.',
 'A WebSocket allows messages in both directions. An application can store a message ID and resume from the last acknowledged ID after reconnecting. Deduplication prevents replays from appearing twice.',
 'Server-sent events carry updates from server to client. A client may reconnect using the last event ID. Submitting a new score still requires a separate outgoing request.',
 'At one poll per second, 100 clients generate 6,000 requests per minute. At one per minute, they generate 100. In the latter case a change can wait nearly a minute before the next poll.',
 'The client connects to the proxy, which chooses an upstream instance and forwards the request. The client receives the response through the same public endpoint even if a different instance handles the next request.',
 'One possible budget is 200, 300 and 300 ms for the three calls, leaving 100 ms for the response. Pass the remaining deadline to downstream work so retries cannot consume a new full budget.',
 'If all clients retry at the same instant, they can overwhelm a recovering service. Increase the intervals, add a small random delay and stop after a bounded number of retries.',
 'With a full bucket and one token per request, ten simultaneous requests can proceed. Five must wait or be rejected. At two tokens per second, one more token appears after half a second.',
 'A process might respond to a liveness probe while it loads data. A readiness probe keeps it out of normal traffic until it can handle real requests.',
 'Using decimal units, 50 MB is 400 megabits. At 10 megabits per second the ideal transfer time is 40 seconds. Headers, contention and retransmissions can add time.',
 'The backlog grows by two requests each second. After 60 seconds, 120 requests are waiting if there are no drops, cancellations or spare workers.',
 'With five connections, at most five independent single-connection queries run at once. The other requests wait for a free connection. Measure pool wait time separately from query execution.',
 'An explicit purge can update caches quickly but needs reliable delivery to every region. Expiration is simpler and allows old copies to live until their freshness period ends.',
 'A worker can resolve a stable service name to a changing address. A stale cached record may point to a retired instance until the worker refreshes it.',
 'An asynchronously replicated secondary may lack the newest acknowledged writes. Compare replication offsets and reconcile recent operation IDs before declaring the recovery complete.',
 'Check lookup time for DNS, connection time for transport, hit status at the edge, request duration in the service and wait or query time in the database. Use a request ID to connect the observations.'
]
