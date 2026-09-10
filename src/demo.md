---
layout: base.njk
title: Fake Mirrors in action
permalink: /demo/
eleventyNavigation:
  key: Demo
  title: Live Demo
  order: 3
---

# Live demo

## Campaigns

### httpbin.org

Using this mirror, you can make arbitrary requests to the server and see the result from the donor
site's perspective.

- Modify spec.json, change title
- Transparent reverse-proxy
- Handle streaming responses
- Capture some endpoints

> https://httpbin.fake-mirrors.net

### ja3.zone

This mirror shows JA3, JA4, PeetPrint and Akamai fingerprints of your browser.

- Transparent reverse-proxy

[Live demo](https://ja3zone.fake-mirrors.net)

### browserleaks.com

Suite of tools that offers a range of tests to evaluate the security and privacy of your web
browser.

- Transparent reverse-proxy

[Live demo](https://browserleaks.fake-mirrors.net)

### hackernews

This is an example of a typical website on the Internet with authentication.

- Change site title
- Capture auth session and login credentials and store to S3
- Bypass Google re-captcha v2
- Closed from the outside world via secret links aka 'lures'
- Block user logout to save captured session

[Live demo](https://hackernews.fake-mirrors.net/foo-bar-baz)
