# Examples

Three prompts to try after installing. Each shows which skill the router should
pick and what to look for in the output.

| Prompt | Router picks | What to check |
| --- | --- | --- |
| "Build a landing page for a coffee subscription" | `hallmark` | One visual direction, no eyebrow above every heading, a real subscribe action |
| "The hero animation feels janky" | `emil/improve-animations` | Easing is `ease-out` on enter, duration 150–300ms, no `will-change` abuse |
| "Audit this dashboard for UX problems" | `impeccable` | It states `Using: impeccable (audit)` and follows the critique rubric |

## With and without the router

Run the same prompt twice:

1. With only `hallmark` enabled.
2. With all five skills enabled and no router.

Then diff the two outputs. The second usually mixes three directions in one
page. That is the failure mode this repo exists for.
