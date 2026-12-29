import { createGuard } from "agent-permission-kit";
import { jsonSchema, tool } from "ai";

const guard = createGuard({ rules: { "notes.read": "allow", "notes.delete": "deny" } });

const deleteNote = tool({
  description: "Delete a note by ID",
  inputSchema: jsonSchema<{ id: string }>({
    type: "object",
    properties: { id: { type: "string" } },
    required: ["id"],
  }),
  execute: async (input) => {
    const result = await guard.execute({ tool: "notes.delete", input }, async ({ id }) => {
      return `Deleted note ${id}`;
    });
    return result.ok ? result.value : result.reason;
  },
});

// Simulate a tool call locally without a provider or an API key.
console.log(
  await deleteNote.execute({ id: "demo" }, { toolCallId: "demo", messages: [], context: {} }),
);
