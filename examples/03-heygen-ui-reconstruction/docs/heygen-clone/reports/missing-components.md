# Missing, Redacted, and Plan-Gated Components (`missing-components.md`)

Per DeepCloner's strict non-fabrication and security hygiene rules, unobserved, credential-sensitive, or cloud-GPU-backed features are documented transparently below rather than fabricated or misrepresented.

## 1. Intentionally Uninspected / Redacted Routes (`UNKNOWN`)
| Route / Surface | Classification | Reason & Local Fallback |
| :--- | :---: | :--- |
| `/developers/api` (Bottom-left `</>` rail button) | `UNKNOWN` (Security Redacted) | Intentionally not opened during Phase 1 inspection to guarantee zero exposure of the user's private HeyGen API keys. Clicking `</>` in the reconstructed app opens an honest boundary notice modal. |
| Billing / Payment Card Entry (`Settings > Plan & Billing` checkout) | `UNKNOWN` (Security Redacted) | Payment/checkout pages are never automated or scraped. Reconstructed as a read-only local plan summary (`Free Plan` vs `Creator` preview). |

## 2. Plan-Gated or Onboarding-Gated Features Observed (`PLAN_GATED`)
| Feature | Observed UI Marker | Local Reconstruction Behavior |
| :--- | :--- | :--- |
| **AI Studio — `Fast Beta` toggle** | Gold diamond icon (`#ffaa00`) | Implemented as a working interactive UI switch with the gold diamond badge; affects local mock state only. |
| **AI Studio — `Render Scene` button** | Gold diamond icon (`#ffaa00`) | Implemented with the gold diamond badge and toast feedback explaining simulated pre-rendering. |
| **AI Studio — `Interactivity` tool** | Gold diamond badge on bottom-right tool icon | Displays an honest inspector card noting branching hotspots/quizzes are plan-gated (`PLAN_GATED`). |
| **Home — `Step 2: Tune Avatar` & `Step 3: Create Video`** | Padlock icon (`🔒`) until Step 1 avatar onboarding finishes | Preserves the exact observed lock pill styling while allowing clicks to open Avatar guidance or the `Create New Video` modal for testing convenience. |

## 3. Cloud Backend vs Local Mock Boundaries
- **AI Video Synthesis & Lip-Sync**: Real neural video rendering occurs on HeyGen's cloud GPUs. In AI Studio, clicking **`Generate` -> `Submit Mock Render`** displays a clear transparency banner (*"Local frontend simulation using persisted mock data, not real cloud AI avatar video synthesis"*), runs a progress simulation, and updates the project status to `Completed` in `localStorage`.
- **Proprietary Fonts & Avatar Photography**: HeyGen serves licensed `ABC Solar Display` and `SF Pro Display` webfonts and proprietary actor photography/videos. This reconstruction uses open-licensed `Plus Jakarta Sans` + `Inter` and original vector SVG portraits/slides to ensure 100% legal asset usage and zero broken external URLs.
- **Voice Preview Audio**: Uses offline Web Audio API studio chime + browser `SpeechSynthesis` preview rather than streaming proprietary HeyGen TTS endpoints.
