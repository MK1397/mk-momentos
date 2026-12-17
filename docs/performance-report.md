# Performance report

**Validation date:** 2026-12-18

## Lab Web Vitals

Measured with `agent-browser vitals` on the homepage at `/`, in the v0 workspace's Vite **development** server (`http://localhost:5173`), Chrome, 1280×800, light theme:

| Metric | Result | Interpretation |
| --- | ---: | --- |
| First Contentful Paint (FCP) | 352 ms | Lab result; below the 1.8 s good threshold. |
| Largest Contentful Paint (LCP) | 352 ms | The hero `h1`; below the 2.5 s good threshold. |
| Cumulative Layout Shift (CLS) | 0.00 | Below the 0.10 good threshold. |
| Interaction to Next Paint (INP) | Not measured | The vitals run did not include an interaction sample. |

These figures are single-run lab measurements from the development server, not production or field data. Do not use them as a deployment SLA.

## Production bundle

The successful Vite build reported the following generated assets:

| Asset | Raw size | Gzip size |
| --- | ---: | ---: |
| HTML entry | 1.22 kB | 0.58 kB |
| CSS | 56.16 kB | 12.02 kB |
| Main JavaScript | 477.45 kB | 159.80 kB |
| Scientific tools chunk | 417.42 kB | 117.82 kB |

The science toolkit is loaded through a lazy React `Suspense` boundary, so its heavier scientific visualization dependencies are split from the main JavaScript request. The map data is bundled locally rather than fetched from a map service. The Spotify iframe is lazy-loaded.

## Notes

The separate science chunk is the largest bundle and is the clearest future optimization target. If the toolkit grows, consider splitting charts from sequence calculators and reviewing Recharts imports. Capture production-mode Web Vitals on a deployed preview before making further performance claims; the current vitals sample was development-mode only.
