# Capturing size-level stock across storefronts

[All engineering case studies](../README.md)

A storefront can list a product as available while most sizes are sold out. A product-level flag loses the detail that a comparison actually needs.

## My contribution

I worked on storefront-specific collection for retail data, including separation of category discovery from product extraction and structured price and stock outputs.

## Architecture

Category discovery queues product pages. Workers extract detail fields and record stock by product size. Failed tasks can be resubmitted, while snapshot outputs keep data tied to a collection time.

```mermaid
flowchart LR
    A["Category listings"]
    B["Product detail queue"]
    C["Storefront parser"]
    D["Retry failed tasks"]
    E["Size-level snapshot"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Fictional tee `T-17` is listed at 24 credits. Small and large are sold out, and medium is in stock. |
| Processing | Resolve the listing to its detail record and map the page’s size-specific statuses to a common representation. |
| Expected output | Three size rows retain the same observed price. Only medium is marked buyable in the illustrative snapshot. |

## What the design enables

A comparison can filter by the size that is actually available. A later collection can compare a change in one size without treating it as a change in the entire product.

## Verification

The saved extracts preserve product and size states, and run logs document extraction and retry behavior. Some logs also contain database-write failures. The inspected exports provide the clearest evidence of what was collected.
