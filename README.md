# Rational Bézier Weight Lab

Move quadratic Bézier control points and adjust their weights to see how the curve bends.

[Open the browser app](https://surfingcoder.com/apps/rational-bezier-weight-lab/)

![Browser capture of the working app](docs/demo.webp)

Drag any of the three points, or enter its coordinates next to the graph. Change a weight to see how the curve pulls toward its point. The quarter-circle example uses a middle weight of √2 / 2.

Enable the tangent to see the curve’s local direction at the selected parameter. The readout gives dx/dt and dy/dt. Coincident control points produce a stationary sample.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
