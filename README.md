<p align="center">
  <img src="./processor.svg" width="360" alt="A yellow terminal chip above an exploded circuit board">
</p>

<h1 align="center">Stacktrail</h1>
<p align="center">Pick an engineering path. Practice every day. Ship six projects.</p>
<p align="center"><a href="https://stacktrail.vercel.app"><b>Launch Stacktrail ↗</b></a> &nbsp;·&nbsp; <a href="./ROADMAP.md"><b>Read the roadmap</b></a> &nbsp;·&nbsp; <a href="#run-locally">Run locally</a> &nbsp;·&nbsp; <a href="https://github.com/abhir4j/stacktrail/archive/refs/heads/main.zip">Download ZIP</a></p>

## Your first session

1. Choose **Switch path** on the dashboard. Each track has 21 shared skills, six specialist skills and six projects.
2. Open **Settings** to choose JavaScript, C++ or Python and a full or busy day.
3. Select **Start learning** to open your next exercise. Try the task in your editor, check your work, then mark it complete.
4. Visit **Practice lab** for a Linux, Git or Docker challenge. Use the hint if you need the simulator’s exact syntax.
5. Write one thing you figured out in **Journal**. Click a date in **Activity** to revisit it.

## What you’ll build

| Path | First build | Capstone |
| --- | --- | --- |
| Backend Engineer | Log explorer | Checkout service |
| Software Engineer | Unit converter | Offline workspace |
| AI Engineer | Data quality report | Evidence desk |
| Security Engineer | Privacy checklist | Secure notes prototype |
| DevOps Engineer | Health reporter | Release rehearsal |

Each project has a brief and four milestones. Publish your own work on GitHub, then paste the repository URL into **Projects**. Stacktrail stores the link locally. It never asks for a GitHub token or pushes commits for you.

## A practice day

| Session | Full | Busy |
| --- | ---: | ---: |
| Practice one language | 120 min | 20 min |
| Build from scratch | 30 min | 15 min |
| Learn a networking concept | 15 min | 5 min |
| Design a system | 60 min | 15 min |
| Read and reflect | 15 min | 5 min |
| **Total** | **4 hours** | **1 hour** |

The six-week cycle starts on your first visit. The core coding and design drills repeat weekly with a different constraint, from failure handling to observability. Networking rotates through 42 topics with worked answers. The build session uses the first project without a saved repository link.

**Ctrl K** or **⌘ K** opens search. Find skills, projects, games and 25 reading resources from the same place.

## Run locally

Download and extract the ZIP, then open `index.html` in a modern browser. For consistent browser storage, serve the folder from a stable localhost address.

```sh
git clone https://github.com/abhir4j/stacktrail.git
cd stacktrail
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). The application uses plain HTML, CSS, JavaScript and local SVGs. No dependencies, build step, paid API or account is required. The project also works on static hosting with the repository root as the publish directory.

## Your data

- Progress and notes stay in this browser’s local storage for this site. Private browsing, clearing storage or changing domains can make the data unavailable.
- Use **Settings → Export backup** to save JSON. Importing a backup replaces the current data after confirmation. The journal also exports to Markdown.
- Daily task completion and the journal are shared across paths. Specialisms, languages and project progress are tracked per role. The activity grid shows practice recorded in Stacktrail.
- The terminal games compare answers against a small list of accepted commands and show simulated output. They cannot run shell commands. Resource links open external sites.

## Contribute a better exercise

Read [the field guide](./ROADMAP.md) and edit [curriculum.js](./curriculum.js). Include a clear prompt, a way to check the result and a source the learner can consult. Update the matching Markdown entry. Keep existing item order stable because progress uses array positions.

Run `node --test curriculum.test.mjs` with Node.js 20 or later. Before opening a pull request, try the exercise in both themes and at a narrow screen width. Include your test case and the expected result.

Built by [Abhiraj Singh](https://github.com/abhir4j).
