const express = require("express");
// Ensure axios dependency is up-to-date and patched for CVE-2021-3749

const _ = require("lodash");

const app = express();
app.use(express.json());

// In-memory "database" of widgets.
const widgets = [
  { id: 1, name: "Standard Widget", price: 9.99, tags: ["basic"] },
  { id: 2, name: "Deluxe Widget", price: 24.99, tags: ["premium", "featured"] },
];

const defaultWidget = { name: "Unnamed Widget", price: 0, tags: [] };

// Health check.
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// List all widgets.
app.get("/widgets", (_req, res) => {
  res.json(widgets);
});

// Get a single widget by id.
app.get("/widgets/:id", (req, res) => {
  const widget = _.find(widgets, { id: Number(req.params.id) });
  if (!widget) {
    return res.status(404).json({ error: "widget not found" });
  }
  res.json(widget);
});

// Create a widget. Uses lodash.merge to apply defaults to user input.
app.post("/widgets", (req, res) => {
  const widget = _.merge({}, defaultWidget, req.body);
  widget.id = widgets.length + 1;
  widgets.push(widget);
  res.status(201).json(widget);
});

const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`widget-store-api listening on port ${port}`);
  });
}

module.exports = app;
