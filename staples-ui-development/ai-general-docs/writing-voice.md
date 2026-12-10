# Writing Voice

Use this guidance for release notes, publish emails, Storybook pages, migration guides, README content, and other consumer-facing documentation.

## Core Tone

Write in a direct, concise, practical voice.

- Lead with what changed, what it means, or what the reader needs to do.
- Use plain language and the actual library terms.
- Sound natural and professional, not promotional or overly polished.
- Keep the useful technical detail and remove process narration.
- Preserve clear spelling and grammar without copying conversational typos.

## Word Choice

Prefer specific, familiar wording.

| Avoid                                     | Prefer                     |
| ----------------------------------------- | -------------------------- |
| Icon discovery                            | Icon search                |
| Artwork                                   | Icons or logos             |
| Refined or streamlined                    | State exactly what changed |
| Realized gains                            | Actual results             |
| Remains available as a compatibility path | Still works                |

Do not use broad words such as "enhanced," "improved," "guidance," or "workflow" by themselves. Explain the concrete change when it matters.

Never use "artwork" to refer to icons, logos, or other library assets in consumer-facing copy. Name the asset type instead. Before finalizing consumer-facing documentation, scan the copy for avoided terms in this table and replace them with the preferred wording.

## Sentence Flow

- Make the text after a heading or label read as a complete sentence.
- Combine closely related points instead of stacking short, repetitive sentences.
- Keep one clear purpose per paragraph or list item.
- Avoid long sentences that hide the main point behind qualifications.
- Read the copy as normal speech before finishing. Rewrite anything that sounds stiff, vague, or unnatural.

## Compatibility and Migrations

Keep compatibility language short and clear. For example: "The old icon props are deprecated but still work, so teams can transition over time."

When a migration applies broadly:

- describe the full transition
- do not name a small subset in a way that suggests partial migration is enough
- state what teams can start doing now
- distinguish deprecated behavior from removed behavior
- cover each major usage pattern affected by the migration; do not present one code pattern, such as passing a prop, as though it represents the whole migration
- summarize the capability and scope in status communications, then link to the migration guide for code examples and component-level details
- explain unfamiliar API terms in plain language, but omit examples that narrow or distort the overall change
- lead with the consumer-facing outcome, not an inventory of affected components

## Performance Claims

Explain why a performance change helps, but state its conditions accurately.

- Separate measured results from possible results in consuming applications.
- Include the test scope when quoting a benchmark.
- State important conditions, such as application chunking or the need to remove all registry-backed usage from a loaded bundle.
- Do not imply that migrating a few icon usages produces the full bundle benefit.
- Use direct wording such as "Actual results depend on how the app splits its bundles."

## Examples and Scope

Use concrete examples when they make the change easier to understand. For example, say that searching for `bath` returns the `relax` icon instead of only saying that search was improved.

Focus public-facing copy on information that helps consumers, QA, or domain teams:

- what changed
- why it matters
- what needs testing
- what action is required

Do not highlight internal navigation changes, file organization, test mechanics, or documentation cleanup unless they change how consumers complete a task.

## Final Review

Before finishing, check that:

- the main point is easy to find
- every sentence adds useful information
- component names, prop names, measurements, and links are accurate
- compatibility and performance claims include the conditions that materially change their meaning
- the copy sounds like a person explaining the change, not generated marketing language
