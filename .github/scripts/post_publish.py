import pathlib
import subprocess
import urllib.request

EDITIONS = {
    "blog.html": [
        (
            '    <div class="card-list">\n      <div class="card">\n        <span class="card-tag">Family</span>\n        <div class="card-body">\n          <h2><a href="blog/the-letters-do-not-wait.html">The letters do not wait for you to grieve</a></h2>',
            '    <div class="card-list">\n      <div class="card">\n        <span class="card-tag">Family</span>\n        <div class="card-body">\n          <h2><a href="blog/you-are-not-failing-this-christmas.html">You are not failing this Christmas</a></h2>\n          <p>For everyone holding it together on very little this year. Why Christmas feels harder, why the money worry and the empty chair feel so heavy, and where to get help that will not judge you.</p>\n          <p class="meta">24 December 2026</p>\n          <a class="more" href="blog/you-are-not-failing-this-christmas.html">Read the post &rarr;</a>\n        </div>\n      </div>\n      <div class="card">\n        <span class="card-tag">Family</span>\n        <div class="card-body">\n          <h2><a href="blog/the-letters-do-not-wait.html">The letters do not wait for you to grieve</a></h2>',
            1,
        ),
    ],
    "sitemap.xml": [
        (
            '  <url><loc>https://ukprodigital.github.io/blog/the-letters-do-not-wait.html</loc><lastmod>2026-12-22</lastmod><priority>0.7</priority></url>',
            '  <url><loc>https://ukprodigital.github.io/blog/you-are-not-failing-this-christmas.html</loc><lastmod>2026-12-24</lastmod><priority>0.7</priority></url>\n  <url><loc>https://ukprodigital.github.io/blog/the-letters-do-not-wait.html</loc><lastmod>2026-12-22</lastmod><priority>0.7</priority></url>',
            1,
        ),
    ],
    "site.css": [
        (
            '.content .kicker { margin-bottom: 14px; }',
            '.content .kicker { margin-bottom: 14px; }\n.post-cover { margin: 0 0 30px; }\n.post-cover img { display: block; width: 100%; height: auto; border: 1px solid var(--line); }',
            1,
        ),
    ],
}

for name, edits in EDITIONS.items():
    path = pathlib.Path(name)
    text = path.read_text(encoding="utf-8")
    for old, new, count in edits:
        found = text.count(old)
        assert found == count, f"{name}: expected {count} match, found {found}"
        text = text.replace(old, new)
    path.write_text(text, encoding="utf-8")
    print("updated", name)

img = pathlib.Path("images/you-are-not-failing-this-christmas.png")
req = urllib.request.Request(
    "https://pomf2.lain.la/f/qcqjoqj0.png", headers={"User-Agent": "Mozilla/5.0"}
)
with urllib.request.urlopen(req, timeout=60) as response:
    img.write_bytes(response.read())
print("image bytes", img.stat().st_size)
assert img.read_bytes()[:8] == b"\x89PNG\r\n\x1a\n"

subprocess.run(["git", "config", "user.name", "UKProdigital"], check=True)
subprocess.run(["git", "config", "user.email", "UKProdigital@gmail.com"], check=True)
subprocess.run(["git", "add", "blog.html", "sitemap.xml", "site.css", "images/you-are-not-failing-this-christmas.png"], check=True)
subprocess.run(
    ["git", "commit", "-m", "List the Christmas post and add its cover image"],
    check=True,
)
subprocess.run(["git", "push", "origin", "HEAD:main"], check=True)
