# Making visual draft decisions traceable

[All engineering case studies](../README.md)

An iterative visual task can produce several plausible drafts. The reviewer needs to see which branch was selected and how the final result relates to earlier versions.

## My contribution

I worked on a team application prototype. My contribution is grounded in the inspected application checkout and its React and TanStack session routes.

## Architecture

The inspected UI exposes a new-session form, a session view, draft history and a final report tab. The local checkout contains scripted session data and version state. The public example uses a fictional layout design.

```mermaid
flowchart LR
    A["New session"]
    B["Draft variants"]
    C["Select and revise"]
    D["Review history"]
    E["Final report"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Create a session to arrange three information cards on a poster. |
| Processing | Draft A uses a single column. Draft B uses two columns. The reviewer picks B and widens the first card in a second version. |
| Expected output | The history retains A and B, identifies B as the parent of the second version, and shows the second version in the report. |

## What the design enables

A reviewer can discuss an intermediate choice or recover the reasoning behind the final draft without relying on the finished image alone.

## Verification

Static inspection confirmed the session routes, variant and version types, scripted fixtures and report view. The public example illustrates the interaction. Live visual generation, persistence and serving were outside the checks.
