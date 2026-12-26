const { describe, beforeEach, it } = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");

// The fixture beside this file is a plain sample of the language — the file to
// open when you want to look at the highlighting rather than assert on it. This
// spec is only what stops the sample quietly rotting: the grammar still claims
// it, and it still tokenizes.

describe("Git sample fixtures", () => {
  beforeEach(async () => {
    await lumine.packages.activatePackage("language-git");
  });

  it("parses sample.gitconfig without error", async () => {
    const editor = await lumine.workspace.open(
      path.join(__dirname, "../../spec/fixtures", "sample.gitconfig"),
    );
    const languageMode = editor.getBuffer().getLanguageMode();
    await languageMode.ready;

    assert.equal(editor.getGrammar().scopeName, "source.git-config");
    assert.equal(editor.languageMode.tree.rootNode.hasError, false);
  });

  it("parses sample.gitignore without error", async () => {
    const editor = await lumine.workspace.open(
      path.join(__dirname, "../../spec/fixtures", "sample.gitignore"),
    );
    const languageMode = editor.getBuffer().getLanguageMode();
    await languageMode.ready;

    assert.equal(editor.getGrammar().scopeName, "source.gitignore");
    assert.equal(editor.languageMode.tree.rootNode.hasError, false);
  });

  it("parses sample.gitattributes without error", async () => {
    const editor = await lumine.workspace.open(
      path.join(__dirname, "../../spec/fixtures", "sample.gitattributes"),
    );
    const languageMode = editor.getBuffer().getLanguageMode();
    await languageMode.ready;

    assert.equal(editor.getGrammar().scopeName, "source.gitattributes");
    assert.equal(editor.languageMode.tree.rootNode.hasError, false);
  });

  it("parses and highlights a final gitattributes comment without a newline", async () => {
    const editor = await lumine.workspace.open();
    editor.setGrammar(lumine.grammars.grammarForScopeName("source.gitattributes"));
    editor.setText("*.c text\n# trailing comment");
    await editor.whenGrammarSettled();

    assert.equal(editor.languageMode.tree.rootNode.hasError, false);
    assert.ok(
      editor
        .scopeDescriptorForBufferPosition([1, 3])
        .getScopesArray()
        .includes("comment.line.gitattributes"),
    );
  });

  it("parses git-rebase-todo without error", async () => {
    const editor = await lumine.workspace.open(
      path.join(__dirname, "../../spec/fixtures", "git-rebase-todo"),
    );
    const languageMode = editor.getBuffer().getLanguageMode();
    await languageMode.ready;

    assert.equal(editor.getGrammar().scopeName, "text.git-rebase");
    assert.equal(editor.languageMode.tree.rootNode.hasError, false);
  });

  it("parses and highlights COMMIT_EDITMSG", async () => {
    const editor = await lumine.workspace.open(
      path.join(__dirname, "../../spec/fixtures", "COMMIT_EDITMSG"),
    );
    const languageMode = editor.getBuffer().getLanguageMode();
    await languageMode.ready;

    assert.equal(editor.getGrammar().scopeName, "text.git-commit");
    assert.equal(editor.languageMode.tree.rootNode.hasError, false);
    assert.ok(
      editor
        .scopeDescriptorForBufferPosition([0, 2])
        .getScopesArray()
        .includes("markup.heading.git-commit"),
    );
    assert.ok(
      editor
        .scopeDescriptorForBufferPosition([9, 2])
        .getScopesArray()
        .includes("comment.line.number-sign.git-commit"),
    );
    assert.ok(
      editor
        .scopeDescriptorForBufferPosition([16, 15])
        .getScopesArray()
        .includes("string.unquoted.path.git-commit"),
    );
  });
});
