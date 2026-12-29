# The Stacktrail field guide

Use this as a standalone worksheet. Copy it into your own repository or notes, then check a skill when you can show the result. Start with stages 1–3, pick one specialism at stage 4, and complete stages 5–6. You can work on a project alongside any stage.

[Foundations](#foundations) · [Choose a specialism](#choose-a-specialism) · [Shipping and further practice](#shipping-and-further-practice) · [42 network exercises](#daily-networking)

## Foundations

### 1 · Computer fundamentals

- [ ] **Explore your hardware.** Find the core count, RAM and storage type on your machine. Draw where the bytes go when you open a file and edit a line. [Nand to Tetris](https://www.nand2tetris.org/)
- [ ] **Processes and memory.** A process has its own address space. Start two copies of an editor, compare their process IDs and memory, then explain what closing one changes. [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- [ ] **Linux and the shell.** A pipe connects the output of one command to the input of another. In the Linux game, navigate to the log folder and count the matching lines. [The Missing Semester](https://missing.csail.mit.edu/)
- [ ] **Data structures and complexity.** Count repeated words with a nested loop and with a map. Double the input size and record how the number of comparisons changes. [Competitive Programmer’s Handbook](https://cses.fi/book/book.pdf)

### 2 · Developer workflow

- [ ] **Git and version control.** A commit records a snapshot of staged changes. Create a feature branch, stage one file and review the result before committing. Practice in the Git game. [Pro Git](https://git-scm.com/book/en/v2)
- [ ] **Pick one language.** Use your chosen language for the next week. Write a function that groups a list by category. Test empty inputs and repeated keys. [The Modern JavaScript Tutorial](https://javascript.info/)
- [ ] **Software development lifecycle.** Go from a one-line issue to a small release. Add acceptance criteria, a plan, a test and a review checklist before writing the changelog. [GitHub Skills](https://skills.github.com/)
- [ ] **Debugging and tests.** Reproduce a bug using the smallest input you can. Write a failing test first, fix the underlying cause and run the whole suite. [The Missing Semester](https://missing.csail.mit.edu/)

### 3 · Networks and systems

- [ ] **DNS and transport.** Draw a request from a domain name to an IP address and a listening port. Explain which value DNS supplies and which identifies the service. [Domain names explained](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
- [ ] **HTTP and APIs.** Inspect a page request in browser developer tools. Identify method, URL, status, response headers and body. Compare a successful request with a missing file. [HTTP fundamentals](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] **SQL foundations.** Create tables for notes and tags. Write a query to count notes per tag and explain what a missing association does. [SQLBolt](https://sqlbolt.com/)
- [ ] **Architecture and boundaries.** Split a todo app into user interface, application logic and storage. Trace an edit through these boundaries and identify possible failures. [System Design Primer](https://github.com/donnemartin/system-design-primer)

## Choose a specialism

Each path includes six skills and six projects. Use the same language for a week. Change it later if the work calls for it.

### 4 · Backend Engineer

- [ ] **Model relational data.** Use a foreign key to link orders to customers. Return every customer, including those who have never placed an order. Explain the difference a LEFT JOIN makes. [SQLBolt](https://sqlbolt.com/)
- [ ] **Design a predictable API.** Sketch create, list and update requests for a task. Document success, invalid input and missing records. Write one contract test for each. [HTTP fundamentals](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] **Make writes reliable.** Treat a balance transfer as one transaction. Simulate failure after the debit in a toy database and prove that both balances stay unchanged. [SQLBolt](https://sqlbolt.com/)
- [ ] **Handle retries.** A network timeout can hide a successful write. Give a request an idempotency key, send it twice, and test that only one order exists. [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [ ] **Measure a cache.** Measure repeated lookups with and without a cache. Set an expiry time and show what happens when the source changes first. [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [ ] **Process jobs in the background.** Decouple the request from a slow notification. Draw queued, running, completed and failed states. Set a retry limit and log failed jobs. [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)

#### Backend Engineer projects

- [ ] **Log explorer.** Parse a sample server log. Group requests by status and print the three slowest paths. Skip malformed rows and count them.
- [ ] **Task API.** Build a JSON API with create, update, list and delete. Test invalid input, pagination and a missing task.
- [ ] **Library database.** Model books and loans in SQLite. Stop double loans in one transaction and display overdue books.
- [ ] **Short link service.** Create short codes and handle redirects. Test collisions and expired links. Measure how many lookups hit the cache.
- [ ] **Job queue.** Persist a queue of thumbnail jobs. Handle one failed job without losing the next. Demonstrate a restart.
- [ ] **Checkout service.** Combine an order API, inventory and a notification worker. Replay duplicate orders and document recovery from an offline worker.

### 4 · Software Engineer

- [ ] **Choose a data structure.** Build a contact lookup with a list and a map. Compare lookup times on the same inputs and explain the memory cost. [Competitive Programmer’s Handbook](https://cses.fi/book/book.pdf)
- [ ] **Trace a graph.** Model rooms as nodes. Implement breadth-first search to find the fewest doors between two rooms. Test an unreachable room. [Competitive Programmer’s Handbook](https://cses.fi/book/book.pdf)
- [ ] **Separate modules.** Keep file access outside your business logic. Inject an in-memory storage implementation and run the same tests against both versions. [Express source code](https://github.com/expressjs/express)
- [ ] **Design a keyboard flow.** Build a short form. Complete it with only the keyboard and make error text point to the correct field. [Learn accessibility](https://web.dev/learn/accessibility/)
- [ ] **Handle asynchronous state.** Simulate two searches where the older one resolves last. Make sure only the newest results are displayed. [The Modern JavaScript Tutorial](https://javascript.info/)
- [ ] **Profile before optimizing.** Time a slow operation over several runs. Change one part, compare medians, and verify the same output. [The Missing Semester](https://missing.csail.mit.edu/)

#### Software Engineer projects

- [ ] **Unit converter.** Support three unit families. Separate conversion logic from input and test rounding and invalid values.
- [ ] **Searchable notebook.** Create notes, persist edits and filter by tag. Verify that a refresh preserves data.
- [ ] **Route visualizer.** Display a grid and find a shortest path around walls. Show what happens when the destination is unreachable.
- [ ] **Accessible planner.** Build a keyboard-friendly planner with focus indicators, shortcuts and undo. Write a manual accessibility test.
- [ ] **File indexer.** Index a local sample folder and search its contents. Benchmark a repeated query before and after indexing.
- [ ] **Offline workspace.** Combine a command palette, linked notes and export. Add a migration test that loads older saved data.

### 4 · AI Engineer

- [ ] **Inspect a dataset.** Summarize row counts, missing values, duplicates and ranges for a small public dataset. Record the data license and provenance. [The Python Tutorial](https://docs.python.org/3/tutorial/)
- [ ] **Build a baseline.** Split examples before fitting transformations. Use the most common class as a baseline and report performance on unseen examples. [Learn the basics](https://pytorch.org/tutorials/beginner/basics/intro.html)
- [ ] **Trace a training loop.** Write down tensor shapes before each operation. Track train and validation losses over five epochs. Explain any divergence. [Learn the basics](https://pytorch.org/tutorials/beginner/basics/intro.html)
- [ ] **Inspect prediction errors.** Compare false positives and false negatives. Label ten errors by cause and describe which would matter most to a user. [Learn the basics](https://pytorch.org/tutorials/beginner/basics/intro.html)
- [ ] **Retrieve evidence.** Split your notes into passages. Rank them for five queries and check whether the best three include the expected evidence. [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)
- [ ] **Evaluate an assistant.** Create an evaluation set including unanswerable questions. Score citations and refusals separately, then compare two versions. [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)

#### AI Engineer projects

- [ ] **Data quality report.** Read a CSV, summarize missing values and duplicates, and export a small report with three deliberate test cases.
- [ ] **Tiny classifier.** Fit a classifier on a small open dataset and compare it with a constant prediction on held-out examples.
- [ ] **Model error atlas.** Group errors from a classifier by pattern. Visualize a confusion matrix and inspect three failure cases.
- [ ] **Notes search.** Build local search over your own notes. Score retrieval on ten questions with known answers.
- [ ] **Evaluation toolkit.** Read predictions from two JSON files. Compare accuracy, response time and abstentions on the same labeled examples.
- [ ] **Evidence desk.** Return cited passages for user queries and abstain below a threshold. Include a model card and an offline demo.

### 4 · Security Engineer

- [ ] **Map data flows.** Map the personal data in a fictional notes app. Mark each trust boundary and remove one unnecessary data collection step. [Proactive Controls](https://owasp.org/projects/proactive-controls)
- [ ] **Define permissions.** Create a role matrix for readers, writers and owners. Write tests that reject an unknown role and cross-account reads. [Proactive Controls](https://owasp.org/projects/proactive-controls)
- [ ] **Validate inputs.** Define a schema for a profile edit. Test missing fields and invalid lengths, and return helpful errors. [Proactive Controls](https://owasp.org/projects/proactive-controls)
- [ ] **Protect application logs.** Replace private fields in synthetic request logs with a redaction marker. Test nested objects and missing fields. [Proactive Controls](https://owasp.org/projects/proactive-controls)
- [ ] **Review dependencies.** Inventory direct dependencies in your own practice app. Record owners, update policies and rollback steps. [GitHub Skills](https://skills.github.com/)
- [ ] **Rehearse recovery.** Write an incident timeline for a fictional accidental data exposure. Assign containment, communication and verification tasks. [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)

#### Security Engineer projects

- [ ] **Privacy checklist.** Map the fields in a mock signup form to purpose, retention and deletion rules. Remove one unneeded field.
- [ ] **Safe log formatter.** Redact sensitive labels from fictional JSON. Prove that nested objects and lists are covered.
- [ ] **Permission test suite.** Write allow and deny tests for a toy document app. Include the case where a user changes teams.
- [ ] **Dependency inventory.** Generate a report of package names, versions and licenses from a local sample manifest. Flag entries that need review.
- [ ] **Recovery rehearsal.** Back up sample notes, restore them into a fresh directory and compare every record. Document the recovery time.
- [ ] **Secure notes prototype.** Combine role checks, schema validation, minimal logs and a tested backup procedure. Include a privacy review.

### 4 · DevOps Engineer

- [ ] **Package a service.** Build a container image for a small web app. Run it locally, check the port mapping and rebuild it from a clean folder. [Get started with Docker](https://docs.docker.com/get-started/workshop/)
- [ ] **Automate checks.** Set up a workflow for your sample repo. Run tests on a pull request and verify that a failing test stops the build. [GitHub Skills](https://skills.github.com/)
- [ ] **Separate configuration.** Use one build with two sample configurations. Validate required settings before startup. Keep real secrets out of Git. [Getting started with AWS](https://aws.amazon.com/getting-started/)
- [ ] **Define service health.** Pick a user-visible operation. Specify the acceptable latency, measurement window and response to a missed target. [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)
- [ ] **Plan a rollout.** Draw a gradual release with a pause condition. Rehearse returning to the last working artifact in a local test environment. [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)
- [ ] **Restore data.** Back up a demo database. Restore into a new directory and compare record counts and sample queries. Measure elapsed time. [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)

#### DevOps Engineer projects

- [ ] **Health reporter.** Collect local disk and process metrics into a JSON report. Make missing data explicit.
- [ ] **Containerized site.** Serve a single-page app in a container. Document the port, build steps and how to stop it.
- [ ] **CI pipeline.** Run formatting and tests on pull requests for your demo project. Demonstrate a failing and passing check.
- [ ] **Local service stack.** Connect a web service and a database with Compose. Verify a restart preserves sample data.
- [ ] **Latency dashboard.** Graph request durations from a sample application. Show a percentile and a threshold with a test incident.
- [ ] **Release rehearsal.** Build two versions of a service, simulate a bad release and roll back locally. Include a runbook and a short incident report.

## Shipping and further practice

### 5 · Ship and operate

- [ ] **Docker images and containers.** An image is a reusable template. A container is a running or stopped instance. In the Docker game, build an image, map a port and inspect the logs. [Get started with Docker](https://docs.docker.com/get-started/workshop/)
- [ ] **Explore one cloud provider.** Sketch an AWS version of a static site with object storage, a CDN and access controls. Estimate request and storage costs on paper without provisioning anything. [Getting started with AWS](https://aws.amazon.com/getting-started/)
- [ ] **System design under load.** Estimate reads and writes per second for a campus event site. Draw the busiest path, then show where a queue or cache would help. [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [ ] **Reliability and safe defaults.** Choose one action that changes data. Specify who can perform it, what a failed attempt returns, and how a user can recover. [Proactive Controls](https://owasp.org/projects/proactive-controls)

### 6 · Beyond the stack

- [ ] **LLM fundamentals.** Trace a prompt through tokenization, attention and next-token prediction. Describe how input length affects the available context. [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)
- [ ] **Evaluate an AI feature.** Write five questions about your documentation. Include one whose answer is absent. Define a passing answer for each before trying a model. [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)
- [ ] **Read an engineering blog.** Find an incident report. Summarize the trigger, the customer impact and one change you would test to reduce the impact. [The Cloudflare Blog](https://blog.cloudflare.com/)
- [ ] **Explore open-source code.** Choose an Express method, follow it from the public API into the source and find a test. Write a map with three file paths. [Express source code](https://github.com/expressjs/express)
- [ ] **Publish and explain your work.** Publish six small builds with a README, evidence, tests and setup instructions. Link each repository in Projects and write a retrospective. [GitHub Skills](https://skills.github.com/)

## Daily networking

Use one prompt a day. Sketch a concrete example first, then check the linked resource. Keep a question for tomorrow in your journal.

### Week 1 · First working version

Start with the smallest design that satisfies the example.

- [ ] Day 1 · **How DNS resolves a domain.** Follow a domain from a browser cache to a recursive resolver, then to the authoritative nameserver. Label what each cache stores. Explain how an old address could persist after a DNS change. [Reading](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
- [ ] Day 2 · **IP addresses and ports.** Draw two applications on the same machine, each listening on its own port. Show how a client distinguishes them. Give two example local URLs for those services. [Reading](https://beej.us/guide/bgnet/html/split/)
- [ ] Day 3 · **TCP and UDP.** Compare sending a file with sending voice frames. Decide where ordering and retransmission are valuable. Explain what each application should do with missing data. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 4 · **HTTP status codes.** Compare responses for a valid request, a missing record, and an unexpected server failure. Pick an appropriate status for each and explain whether the client should retry. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 5 · **Browser caching.** Compare a cached response with a conditional request using an ETag. Sketch what goes over the network in both cases. Explain the response body of a 304. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 6 · **Load balancing.** Split ten requests between three workers. Mark one unavailable and redistribute the traffic. Describe how a health check changes the routing decision. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 7 · **CDNs and latency.** Draw a user, an edge cache and an origin. Compare a hit with a miss. Describe when the user might see stale content. [Reading](https://blog.cloudflare.com/)

### Week 2 · Failure handling

Now inject a timeout, a missing value or an unavailable dependency. Record how the result changes.

- [ ] Day 8 · **DHCP leases.** Imagine a laptop reconnecting to campus Wi-Fi. List the settings it needs before it can reach a website. Which address might change when a lease expires? [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 9 · **Local address resolution.** Draw two IPv4 hosts on the same local network. Label IP and link-layer addresses on a frame. Explain which address ARP resolves. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 10 · **Subnets.** Draw a /24 IPv4 network divided into two /25 networks. Mark the first and last address in each. Check which side contains 192.0.2.130. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 11 · **Default gateways.** Compare a packet sent to a neighbor with one sent to a remote network. Identify the next hop in each case. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 12 · **Address translation.** Draw two home devices sharing a public IPv4 address. Follow a request and its response. Explain why the gateway tracks ports. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 13 · **IPv6.** Write the long and compressed form of 2001:db8::1. Explain how to delimit the port in a URL. Recover all eight groups from the short form. [Reading](https://beej.us/guide/bgnet/html/split/)
- [ ] Day 14 · **Network latency.** Total the propagation and processing delays on a fictional three-hop link. Distinguish a one-way measurement from a round trip. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)

### Week 3 · Scale

Estimate what happens at 100 times the input size. Identify the most expensive step and test one improvement.

- [ ] Day 15 · **DNS record types.** List the record types for IPv4, IPv6 and an alias. Sketch where a mail server would be recorded. Match A, AAAA, CNAME and MX records to these roles. [Reading](https://www.cloudflare.com/learning/dns/dns-records/)
- [ ] Day 16 · **TCP connection setup.** Sketch SYN, SYN-ACK and ACK between a client and a server. Identify when the client learns the initial server sequence number. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 17 · **TLS certificates.** Draw the certificate chain for a fictional domain. Describe why the browser checks both the name and the issuer. Explain why an expired certificate should stop a normal connection. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 18 · **HTTP headers.** Use the Network panel on a static page to compare Content-Type and Accept. Explain which one describes the representation sent. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 19 · **Cookies.** Diagram a Set-Cookie response and a later request. Use only fictional values. Distinguish browser storage from a server session. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 20 · **Same-origin policy.** Change one part of an example URL at a time. Compare scheme, host and port. Predict whether a change of path alone changes the origin. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 21 · **CORS.** Draw a browser making a cross-origin request with a custom header. Identify the preflight request and the headers it checks. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)

### Week 4 · Data integrity

Decide what must remain true if an operation runs twice. Add a concrete test for that property.

- [ ] Day 22 · **HTTP methods.** Model editing and deleting a task. Compare replacing a resource with submitting a new one. Explain idempotency using one repeated request. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 23 · **Redirects.** Draw an old article URL moving permanently. Compare a temporary and a permanent redirect. Which header tells the client where to go? [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 24 · **Response compression.** Compare a large text file with its compressed transfer. Distinguish content encoding from media type. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 25 · **Persistent connections.** Draw three consecutive requests with and without connection reuse. Count the handshakes saved. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 26 · **HTTP/2 streams.** Sketch multiple requests sharing one connection. Label each stream. Explain why one response can finish before an earlier request. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 27 · **HTTP/3 and QUIC.** Compare two independent resource streams when one loses a packet. Explain how stream-level delivery affects waiting. [Reading](https://blog.cloudflare.com/)
- [ ] Day 28 · **WebSockets.** Draw an interactive chat session on a persistent connection. What happens when the connection drops mid-message? [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)

### Week 5 · Observability

Choose one metric that would reveal a bad result. Show a normal example and an abnormal one.

- [ ] Day 29 · **Server-sent events.** Sketch a one-way live scoreboard and its reconnect behavior. Explain when a client still needs a separate request to send data. [Reading](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ ] Day 30 · **Polling.** Compare polling a scoreboard every second with every minute for 100 clients. Estimate requests per minute and maximum update delay. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 31 · **Reverse proxies.** Place a proxy in front of two application instances. Track a request from the public address to one instance. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 32 · **Timeouts.** Allocate a 900 ms deadline across three dependent service calls. Leave explicit time to assemble the final response. [Reading](https://sre.google/sre-book/table-of-contents/)
- [ ] Day 33 · **Backoff and jitter.** Draw a timeline for three clients retrying after an outage. Spread out the retries. Explain why identical retry intervals can overload a recovered service. [Reading](https://sre.google/sre-book/table-of-contents/)
- [ ] Day 34 · **Rate limits.** Model a bucket with ten tokens and a refill rate of two per second. Count accepted requests during a burst of 15 simultaneous arrivals. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 35 · **Health checks.** Compare testing whether a process is alive with testing whether it can serve a request. Describe a service that passes the first test and fails the second. [Reading](https://sre.google/sre-book/table-of-contents/)

### Week 6 · Explain and review

Write a five-line handoff for another engineer. Include the trade-off, a rejected approach and a way to verify your result.

- [ ] Day 36 · **Bandwidth and throughput.** Estimate transfer time for a 50 MB file over a 10 Mb/s link before overhead. Show the conversion between bytes and bits. [Reading](https://gaia.cs.umass.edu/kurose_ross/lectures.php)
- [ ] Day 37 · **Queueing delay.** Sketch requests arriving at 12 per second and being processed at 10 per second. How much backlog accumulates in a minute? [Reading](https://sre.google/sre-book/table-of-contents/)
- [ ] Day 38 · **Connection pools.** Model 20 concurrent requests sharing five database connections. Explain why a query can be fast while the request still waits. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 39 · **Cache invalidation.** Update an article that has copies in three regions. Compare explicit removal with waiting for expiration. [Reading](https://blog.cloudflare.com/)
- [ ] Day 40 · **Service discovery.** Draw a worker finding a service whose address can change. Explain how an outdated service record can cause a failed request. [Reading](https://github.com/donnemartin/system-design-primer)
- [ ] Day 41 · **Regional failover.** Move a fictional app from an unavailable region to a second region. Identify which writes may be missing and how to detect it. [Reading](https://sre.google/sre-book/table-of-contents/)
- [ ] Day 42 · **End-to-end request tracing.** Trace a page load through DNS, transport, a CDN, a service and a database. Name the measurement you would check at each stage. [Reading](https://sre.google/sre-book/table-of-contents/)

<details>
<summary>Reveal worked answers for days 1–42</summary>

1. A resolver can reuse a cached answer until its time to live expires. A browser or operating system may also cache the address. Different clients can therefore reach different servers during a change.
2. DNS can provide an IP address. A port identifies a service at that address. For example, http://localhost:3000 and http://localhost:8000 point to different listening ports on your machine.
3. TCP delivers an ordered byte stream and retransmits lost data. UDP sends independent datagrams without that guarantee. A file needs every byte, while a live call may be better off skipping a late frame.
4. A successful read can return 200. A missing record can return 404 and an unexpected server failure 500. Repeating the same 404 usually wastes work. Retry temporary failures only with limits and attention to duplicate effects.
5. A fresh cached response may avoid the network. A stale response can be checked using If-None-Match with its ETag. A 304 carries no response body and tells the browser to reuse the stored representation.
6. Round robin gives three healthy workers 4, 3 and 3 requests. After a failed health check, routing ten new requests between the two healthy workers gives 5 each. They need spare capacity.
7. A cache hit can be served at a nearby edge. A miss reaches the origin and may populate the cache. A cached copy can be older than the origin until expiration or explicit invalidation.
8. A typical IPv4 DHCP lease supplies an address, subnet mask, default gateway and DNS settings. A different device address may be assigned after a lease has expired.
9. For a local destination, ARP maps the next IPv4 address to a link-layer address such as an Ethernet MAC. A remote destination normally requires the MAC address of the gateway.
10. The ranges are 192.0.2.0–192.0.2.127 and 192.0.2.128–192.0.2.255. A /25 leaves seven address bits, or 128 addresses per range. The address ending in 130 is in the second subnet.
11. A directly connected neighbor is its own next hop. For a destination without a more specific route, the host sends a frame to the default gateway. The destination IP still identifies the remote host.
12. A common home router maps different internal connections to different public source ports. The reverse mapping lets the router deliver each reply to the right device and port.
13. 2001:0db8:0000:0000:0000:0000:0000:0001 compresses to 2001:db8::1. Brackets separate an IPv6 literal from the port in a URL, as in http://[2001:db8::1]:8080.
14. Add processing, transmission, queueing and propagation delays for every hop. Three hops costing 4, 7 and 9 ms give 20 ms one way. The round trip would be 40 ms if the return path cost the same.
15. A points to an IPv4 address and AAAA to an IPv6 address. CNAME gives an alias for another name. MX identifies mail servers for a domain and includes a preference.
16. The client sends SYN. The server replies with SYN-ACK carrying its own initial sequence number. The client learns it there and acknowledges it in the final ACK.
17. The certificate must cover the requested hostname and chain to a trusted authority within the allowed validity period. An expired certificate fails the normal validity check even if the name matches.
18. Accept lists media types the client is willing to receive. Content-Type describes the representation actually carried by the message, such as application/json.
19. A server can send Set-Cookie in its response. The browser stores the value and sends it with eligible future requests. A session cookie may contain only an identifier for state held by the server.
20. An origin combines scheme, host and effective port. Changing only the path keeps the same origin. A change from http to https changes it.
21. The browser uses OPTIONS to ask whether the origin, requested method and requested headers are allowed. The server’s Access-Control-Allow-* response headers guide whether the browser continues.
22. An idempotent operation has the same intended effect when repeated. A second DELETE can return 404 while the record remains absent. Repeating a create request could make two records unless the service deduplicates it.
23. The Location header supplies the destination. A 301 or 308 indicates a permanent move, while 302 or 307 is temporary. A 307 or 308 preserves the request method.
24. Content-Type describes the format, such as text/html. Content-Encoding describes a transformation, such as gzip. The browser decodes the transferred bytes before parsing the HTML.
25. Three new connections require three setups. Reusing a single connection saves two setups and potentially two TLS handshakes as well.
26. HTTP/2 labels frames with stream identifiers so responses can interleave. A small response can finish ahead of an earlier large one. Loss on the underlying TCP connection can still delay every stream.
27. QUIC delivers stream data independently. A missing packet on one stream need not prevent delivery of available data on another. Shared congestion limits can still affect both.
28. A WebSocket allows messages in both directions. An application can store a message ID and resume from the last acknowledged ID after reconnecting. Deduplication prevents replays from appearing twice.
29. Server-sent events carry updates from server to client. A client may reconnect using the last event ID. Submitting a new score still requires a separate outgoing request.
30. At one poll per second, 100 clients generate 6,000 requests per minute. At one per minute, they generate 100. In the latter case a change can wait nearly a minute before the next poll.
31. The client connects to the proxy, which chooses an upstream instance and forwards the request. The client receives the response through the same public endpoint even if a different instance handles the next request.
32. One possible budget is 200, 300 and 300 ms for the three calls, leaving 100 ms for the response. Pass the remaining deadline to downstream work so retries cannot consume a new full budget.
33. If all clients retry at the same instant, they can overwhelm a recovering service. Increase the intervals, add a small random delay and stop after a bounded number of retries.
34. With a full bucket and one token per request, ten simultaneous requests can proceed. Five must wait or be rejected. At two tokens per second, one more token appears after half a second.
35. A process might respond to a liveness probe while it loads data. A readiness probe keeps it out of normal traffic until it can handle real requests.
36. Using decimal units, 50 MB is 400 megabits. At 10 megabits per second the ideal transfer time is 40 seconds. Headers, contention and retransmissions can add time.
37. The backlog grows by two requests each second. After 60 seconds, 120 requests are waiting if there are no drops, cancellations or spare workers.
38. With five connections, at most five independent single-connection queries run at once. The other requests wait for a free connection. Measure pool wait time separately from query execution.
39. An explicit purge can update caches quickly but needs reliable delivery to every region. Expiration is simpler and allows old copies to live until their freshness period ends.
40. A worker can resolve a stable service name to a changing address. A stale cached record may point to a retired instance until the worker refreshes it.
41. An asynchronously replicated secondary may lack the newest acknowledged writes. Compare replication offsets and reconcile recent operation IDs before declaring the recovery complete.
42. Check lookup time for DNS, connection time for transport, hit status at the edge, request duration in the service and wait or query time in the database. Use a request ID to connect the observations.

</details>

## Before calling a project done

- [ ] A first-time visitor can see an example in the README.
- [ ] The setup works in a clean directory.
- [ ] A test covers the happy path and another covers a failure.
- [ ] No sample data contains credentials or identifying information.
- [ ] A design note explains a trade-off, a limitation and the next improvement.
- [ ] The repository is on GitHub and linked from your portfolio.
