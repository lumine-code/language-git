const { describe, beforeEach, it } = require("node:test");
const assert = require("node:assert/strict");
describe("Git rebase upstream parser regressions", () => {
  let editor;

  beforeEach(async (t) => {
    editor = await globalThis.grammarFixtures.open(t, "language-git", "text.git-rebase");
  });

  it("accepts semicolon comments alongside hash comments", async () => {
    editor.setText("; Choose commits\n# Another comment\npick 6a635bd Example\n");
    assert.equal(await editor.whenGrammarSettled(), true);
    const root = editor.getSyntaxNodeAtBufferPosition([0, 0], (node) => !node.parent);
    assert.equal(root.hasError, false);
    assert.ok(
      editor
        .scopeDescriptorForBufferPosition([0, 2])
        .getScopesArray()
        .includes("comment.line.git-rebase"),
    );
  });
});
