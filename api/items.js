let items = [
  { id: 1, name: "API Gateway", category: "Integration" },
  { id: 2, name: "DataWeave Mapping", category: "Transformation" },
  { id: 3, name: "Salesforce CDP Stream", category: "Data" }
];

module.exports = (req, res) => {
  if (req.method === "GET") {
    return res.status(200).json({ count: items.length, items });
  }
  if (req.method === "POST") {
    const { name, category } = req.body || {};
    if (!name) {
      return res.status(400).json({ error: "VALIDATION", message: "name is required" });
    }
    const item = { id: items.length + 1, name, category: category || "General" };
    items.push(item);
    return res.status(201).json(item);
  }
  return res.status(405).json({ error: "METHOD_NOT_ALLOWED", message: "Use GET or POST" });
};
