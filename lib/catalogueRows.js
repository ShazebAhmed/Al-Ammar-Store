// Advance by the number actually returned, even if PostgREST caps the range.
// A failed request must not turn a partial collection into a successful result.
export async function readCatalogueRows(query, size = 100) {
  const rows = [];
  for (;;) {
    const { data, count, error } = await query.range(
      rows.length,
      rows.length + size - 1,
    );
    if (error || !data) return null;
    rows.push(...data);
    if (count != null && rows.length >= count) return rows;
    if (!data.length) return count == null ? rows : null;
  }
}
