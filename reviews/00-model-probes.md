# Model capability log

Which models can do which job on this project. Updated as probes come back.

## Constraints found on 2026-12-16

| Constraint | Effect |
|---|---|
| OpenRouter provider answers "User not found" | OpenRouter models cannot be used. Only `opencode-go` models are available. |
| OpenCode Go 5-hour usage limit reached while running top-tier models in parallel | Top-tier models (`gemini-4-argon`, `kimi-k3.1-pro`, `grok-4.7`, `qwen4-max`, `step-5`, `minimax-m4`, `glm-5.4`) must be used sparingly, one at a time. Subagents run on cheaper models. |
| Permission layer blocked sending a local image to `gemini-4-argon`, `kimi-k3.1-pro`, `minimax-m4` | These models cannot be used for visual review. Not retried. |
| OpenCode Go monthly quota exhausted (2026-12-17) | Paid models unavailable until the quota resets. Work continues on free `opencode` provider models, which may train on request data; the couple allowed this for text-only feedback on 2026-12-17. Visual reviews are done by the main session model, which can read images. |

## Vision probe

Probe image: `tools/vision-probe/probe.png`. A correct description names all of:
sage-green background; orange circle upper left; dark green triangle to its right;
"TALCY" in large serif capitals; "samedi 17 juillet 2027" in italic below it;
one small white star in the top right corner; five white dots in a row bottom left;
large white "47" bottom right.

| Model | Result | Notes |
|---|---|---|
| `opencode-go/grok-4.7` | PASS | Fully accurate, including the count of dots and the star. |
| `opencode-go/glm-5.4` | PASS | Fully accurate, with pixel positions. |
| `opencode-go/gemini-4-argon` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/kimi-k3.1-pro` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/minimax-m4` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/step-5` | UNKNOWN | Not run: usage limit. |
| `opencode-go/qwen4-max` | UNKNOWN | Not run: usage limit. |
| `opencode-go/gpt-6-luna` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/glm-5.3-flash` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/qwen3.8-flash` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/claude-haiku-5-5` | BLOCKED | Permission layer refused the image read. |
| `opencode-go/minimax-m3.1-flash` | PASS | All elements and counts correct. One small error: described the "47" as sans-serif (it is serif). Usable as a cheap visual reviewer. |
| Main session model (`opencode-go/glm-5.4`) | PASS | Read the screenshot directly and confirmed its contents. |

## Usage policy derived from the probes

- Visual review (needs vision): only models marked PASS.
- Text research and text review: any available model, chosen for family diversity and low cost.
- Every feedback gate uses at least two model families different from the builder's.
