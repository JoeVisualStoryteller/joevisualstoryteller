import beacon from '../assets/projects/motion-beacon-render-review.png'
import verifier from '../assets/projects/teststory-verifier-output.png'
import requirements from '../assets/projects/teststory-fixture-document.png'
import workflow from '../assets/projects/orchestrator-workflow-document.png'
import dashboard from '../assets/projects/orchestrator-synthetic-dashboard.png'

interface Capture {
  src: string
  width: number
  height: number
  label: string
  alt: string
  caption: string
}

interface Project {
  id: string
  title: string
  captures: Capture[]
}

export const projects: Project[] = [
  {
    id: 'motion-studio',
    title: 'Motion Studio / Remotion Studio',
    captures: [
      {
        src: beacon,
        width: 1848,
        height: 1832,
        label: 'Beacon V3 frame review',
        alt: 'Six frames from Beacon: Coming Home show a robot following a signal across moonlit mountains and meeting a friend beneath the aurora.',
        caption: 'This render review pairs Beacon V3 frames with an excerpt from the Motion Studio README. The Remotion Studio editor interface is not shown.',
      },
    ],
  },
  {
    id: 'test-story',
    title: 'Test Story Dev Engine',
    captures: [
      {
        src: verifier,
        width: 2460,
        height: 1558,
        label: 'Offline routing verifier',
        alt: 'Python test output lists checks for missing briefs, reused receipts, incorrect routing and other cases. Each line ends in “ok”.',
        caption: 'All 20 tests passed in 3.425 seconds. The verifier ran offline on disposable synthetic fixtures. This run did not test a live authoring session.',
      },
      {
        src: requirements,
        width: 2048,
        height: 2038,
        label: 'Scene revision requirements',
        alt: 'Seven steps assign a continuity researcher, scene writer and story editor to introduce, detect and correct a north gate versus south gate mismatch.',
        caption: 'This REQUIREMENTS.md excerpt defines a controlled exercise. Only the writer may change the sample scene. The editor must check the correction independently.',
      },
    ],
  },
  {
    id: 'orchestrator',
    title: 'Custom Orchestrator',
    captures: [
      {
        src: workflow,
        width: 2048,
        height: 1532,
        label: 'Implementation workflow',
        alt: 'Five steps show Luna preparing briefs, Terra implementing a change, Sol reviewing it, Luna checking for gaps and Astra running regression tests.',
        caption: 'The README describes how the agents hand off work and repeat review after a repair. This excerpt documents the intended process.',
      },
      {
        src: dashboard,
        width: 2048,
        height: 960,
        label: 'Synthetic dashboard sample',
        alt: 'Performance and Compliance dashboard showing one sample run with zero checks passed, zero failed and ten blocked.',
        caption: 'The dashboard shows synthetic records. All 10 checks are BLOCKED because the sample lacks supporting evidence. No live run is shown.',
      },
    ],
  },
]
