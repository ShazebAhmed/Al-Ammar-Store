import test from "node:test";
import assert from "node:assert/strict";
import { readCatalogueRows } from "../lib/catalogueRows.js";
import { categoryTabs } from "../lib/format.js";

test("the entire catalogue remains visible when the server caps each response", async () => {
  const items = Array.from({ length: 217 }, (_, i) => ({ id: i }));
  const query = {
    range: (start, end) => ({
      data: items.slice(start, Math.min(start + 37, end + 1)),
      count: items.length,
    }),
  };
  assert.deepEqual(await readCatalogueRows(query), items);
});
test("an interrupted catalogue never looks like a complete listing", async () => {
  assert.equal(
    await readCatalogueRows({
      range: (start) => (start ? { error: true } : { data: [1], count: 4 }),
    }),
    null,
  );
  assert.deepEqual(
    await readCatalogueRows({ range: () => ({ data: [], count: 0 }) }),
    [],
  );
});
test("products in categories missing from settings still get a tab", () => {
  assert.deepEqual(
    categoryTabs(
      ["Fashion", "Stationery"],
      ["Janitorial", "Stationery", "Janitorial", null],
      "All",
    ),
    ["All", "Stationery", "Janitorial"],
  );
});
