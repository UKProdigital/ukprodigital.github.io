import pathlib
import subprocess

REPLACEMENTS = {
    "index.html": [
        (
            "        <p>We are a small team of humans working out of a small online shop in Cardiff, South Wales. Every pack is put together by people and checked before it goes on sale.</p>",
            "        <p>UK Pro Digital turns UK rules into plain-English documents businesses can use the same day. Every pack is put together by people in Cardiff and checked before it goes on sale.</p>",
            1,
        ),
    ],
    "made-to-order.html": [
        (
            "        <p>You deal with real people. We are a small team of humans working out of a small online shop in Cardiff, South Wales, and your pack is put together by people, not automated output.</p>",
            "        <p>You deal with real people. UK Pro Digital turns UK rules into plain-English documents businesses can use the same day. Your pack is written and checked in Cardiff by Jamie and a small team of expert digital creators.</p>",
            1,
        ),
    ],
}

for name, edits in REPLACEMENTS.items():
    path = pathlib.Path(name)
    text = path.read_text(encoding="utf-8")
    for old, new, count in edits:
        found = text.count(old)
        assert found == count, f"{name}: expected {count} match, found {found}"
        text = text.replace(old, new)
    path.write_text(text, encoding="utf-8")
    print("updated", name)

subprocess.run(["git", "config", "user.name", "UKProdigital"], check=True)
subprocess.run(["git", "config", "user.email", "UKProdigital@gmail.com"], check=True)
subprocess.run(["git", "add", "index.html", "made-to-order.html"], check=True)
subprocess.run(
    ["git", "commit", "-m", "Replace the small online shop line with the approved wording"],
    check=True,
)
subprocess.run(["git", "push", "origin", "HEAD:main"], check=True)
