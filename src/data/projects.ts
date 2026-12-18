import beacon from '../assets/projects/motion-beacon-render-review.png'
import verifier from '../assets/projects/teststory-verifier-output.png'
import requirements from '../assets/projects/teststory-fixture-document.png'
import workflow from '../assets/projects/orchestrator-workflow-document.png'
import dashboard from '../assets/projects/orchestrator-synthetic-dashboard.png'
import godotEditor from '../assets/projects/godot-mcp-editor.png'
import godotSceneTest from '../assets/projects/godot-mcp-scene-test.png'
import godotTools from '../assets/projects/godot-mcp-tools.png'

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
  {
    id: 'godot-mcp',
    title: 'Godot MCP for Codex',
    captures: [
      {
        src: godotEditor,
        width: 2940,
        height: 1666,
        label: 'Harbor scene in the Godot editor',
        alt: 'Godot’s 3D viewport shows a striped lighthouse and pine trees on a small island. The scene tree lists the island and lighthouse nodes.',
        caption: 'Coding-Solo’s MCP server created the scene and its three parent nodes. The server then opened the completed demo in Godot 4.7.2 and continued running in the background.',
      },
      {
        src: godotSceneTest,
        width: 2200,
        height: 1630,
        label: 'Creating and running a test scene',
        alt: 'The test script checks for a Node2D root and reads the engine log. The stop response reports an empty error list.',
        caption: 'These excerpts show a separate local smoke test. It created a temporary 2D scene, launched it, checked the debug output and stopped the project.',
      },
      {
        src: godotTools,
        width: 1560,
        height: 1320,
        label: 'Available MCP tools',
        alt: 'The output lists 14 tools, including launch_editor, create_scene, add_node and get_debug_output, followed by the Godot version.',
        caption: 'The smoke test queried the MCP server for its available tools and the installed engine version. The list includes tools for editing scenes, managing assets and running projects.',
      },
    ],
  },
]
