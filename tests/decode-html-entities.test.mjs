import test from "node:test";
import assert from "node:assert/strict";
import { decodeHtmlEntities } from "../js/utils.js";

test("decodeHtmlEntities - named entities", () => {
  assert.equal(decodeHtmlEntities("Aldo Giuffr&egrave;"), "Aldo Giuffr\u00e8");
  assert.equal(decodeHtmlEntities("Caf&eacute;"), "Caf\u00e9");
  assert.equal(decodeHtmlEntities("M&uuml;nchen"), "M\u00fcnchen");
  assert.equal(decodeHtmlEntities("Ni&ntilde;o"), "Ni\u00f1o");
  assert.equal(decodeHtmlEntities("S&atilde;o Paulo"), "S\u00e3o Paulo");
});

test("decodeHtmlEntities - numeric decimal", () => {
  assert.equal(decodeHtmlEntities("Ni&#241;o"), "Ni\u00f1o");
  assert.equal(decodeHtmlEntities("&#233;"), "\u00e9");
});

test("decodeHtmlEntities - numeric hex", () => {
  assert.equal(decodeHtmlEntities("Ni&#xF1;o"), "Ni\u00f1o");
  assert.equal(decodeHtmlEntities("&#xE9;"), "\u00e9");
});

test("decodeHtmlEntities - basic entities", () => {
  const input = "&amp; &lt; &gt; &apos; &#039; &quot;";
  const expected = "& < > ' ' \"";
  assert.equal(decodeHtmlEntities(input), expected);
});

test("decodeHtmlEntities - mixed content", () => {
  assert.equal(
    decodeHtmlEntities("Jos&eacute; & Mar&#xED;a"),
    "Jos\u00e9 & Mar\u00eda",
  );
});

test("decodeHtmlEntities - edge cases", () => {
  assert.equal(decodeHtmlEntities(null), "");
  assert.equal(decodeHtmlEntities(undefined), "");
  assert.equal(decodeHtmlEntities(""), "");
  assert.equal(decodeHtmlEntities("no entities"), "no entities");
});

test("decodeHtmlEntities - unknown entity preserved", () => {
  assert.equal(decodeHtmlEntities("&xyz;"), "&xyz;");
});
