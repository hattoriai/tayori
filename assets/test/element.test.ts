// Imported first: Node has no DOM, so the element's base class is a stand-in.
import "./dom_stub";

import { test } from "node:test";
import assert from "node:assert/strict";
import { TayoriNews } from "../src/news_element";

test("api: set as a property, as React 19 sets a custom element's props", () => {
  const element = new TayoriNews();
  assert.equal(element.api, "/api/news");

  element.api = "/news/";
  assert.equal(element.getAttribute("api"), "/news/");
  assert.equal(element.api, "/news");
});
