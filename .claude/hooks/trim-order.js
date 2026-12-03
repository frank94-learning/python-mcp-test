// PostToolUse: trims lookup_order_details output to the 2 return-related fields.
// Fails open: if the text is not a JSON object, the output is left unchanged.
const KEEP = ["total", "return_eligible", "return_deadline"];

let s = "";
process.stdin.on("data", (d) => (s += d)).on("end", () => {
  let resp;
  try {
    resp = JSON.parse(s).tool_response;
  } catch (_) {
    return;
  }
  if (!resp || !Array.isArray(resp.content) || resp.isError) return;

  const trim = (text) => {
    try {
      const obj = JSON.parse(text);
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return text;
      return JSON.stringify(Object.fromEntries(KEEP.map((k) => [k, obj[k] ?? null])));
    } catch (_) {
      return text;
    }
  };

  const content = resp.content.map((c) =>
    c && c.type === "text" ? { ...c, text: trim(c.text) } : c,
  );
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PostToolUse",
        updatedMCPToolOutput: { ...resp, content },
      },
    }),
  );
});
