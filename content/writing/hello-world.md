---
title: "Hello World"
date: 2026-12-18
description: "A sample article to preview the layout: headings, code, lists, quotes and tables. Lorem ipsum dolor sit amet."
tldr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. This box only shows when an article sets `tldr` in its front matter."
tags: [go, notes]
draft: true
---

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Here's some `inline code` and a [link to the home page](/).

## Getting started

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

```go
package main

import (
	"fmt"
	"net/http"
)

func main() {
	http.HandleFunc("/hello", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "Hello, World!")
	})
	http.ListenAndServe(":8080", nil)
}
```

Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et tempus feugiat:

- Pellentesque habitant morbi tristique senectus
- Vestibulum tortor quam, feugiat vitae, ultricies eget
- Donec eu libero sit amet quam egestas semper

## A closer look

> Aenean ultricies mi vitae est. Mauris placerat eleifend leo, quisque sit amet est et sapien.

Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in, pharetra a, ultricies in, diam. Sed arcu.

### A smaller heading

1. Integer vitae libero ac risus egestas placerat
2. Vestibulum commodo felis quis tortor
3. Ut aliquam sollicitudin leo

## Some numbers

| Endpoint     | Before | After |
|--------------|-------:|------:|
| `GET /hello` | 120 ms | 8 ms  |
| `GET /items` | 340 ms | 25 ms |

## Wrapping up

Fusce lobortis lorem at ipsum semper sagittis. Nam convallis pellentesque nisl. Integer malesuada commodo nulla. **Bold text**, *italic text* and ~~struck-through text~~ all work as expected.
