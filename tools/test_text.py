# /// script
# requires-python = ">=3.11"
# dependencies = ["pyyaml>=6", "pillow>=11"]
# ///
"""Tests of tools/text: uv run --script tools/test_text.py"""
import importlib.util
import sys
import tempfile
import unicodedata
import unittest
from importlib.machinery import SourceFileLoader
from pathlib import Path

import yaml
from PIL import Image

sys.dont_write_bytecode = True
loader = SourceFileLoader("text", str(Path(__file__).with_name("text")))
text = importlib.util.module_from_spec(importlib.util.spec_from_loader("text", loader))
sys.modules["text"] = text
loader.exec_module(text)


class Case(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name) / "vault"
        for page in text.REQUIRED:
            self.note(f"Pages/{page}.md", page, "text", publish=True)

    def note(self, rel, page, body, **props):
        props = {"title": "T", "page": page, "date": "2026-01-02", **props}
        head = "".join(f"{k}: {str(v).lower() if isinstance(v, bool) else v}\n" for k, v in props.items())
        self.write(rel, f"---\n{head}---\n{body}\n")

    def write(self, rel, content):
        p = self.root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content, "utf-8")

    def body(self, md, preview=False):
        self.note("Notes/a/v1.md", "notes/a", md, publish=True)
        out = text.build(self.root, preview).files["content/notes/a.md"].decode()
        return out.split("---\n", 2)[2].strip()

    def stops(self, fragment):
        with self.assertRaises(text.Problems) as e:
            text.build(self.root, False)
        self.assertIn(fragment, str(e.exception))


class Versions(Case):
    def test_only_the_checked_version_is_published(self):
        self.note("Notes/a/v1.md", "notes/a", "DRAFT-ONE")
        self.note("Notes/a/v2.md", "notes/a", "CHOSEN", publish=True)
        self.note("Notes/b/v1.md", "notes/b", "DRAFT-TWO", publish=False, preview=True)
        self.write("Ideas.md", "PRIVATE")
        files = text.build(self.root, False).files
        everything = b"".join(files.values())
        self.assertIn(b"CHOSEN", everything)
        for hidden in (b"DRAFT-ONE", b"DRAFT-TWO", b"PRIVATE"):
            self.assertNotIn(hidden, everything)
        self.assertNotIn("content/notes/b.md", files)

    def test_preview_version_replaces_the_published_one(self):
        self.note("Notes/a/v1.md", "notes/a", "OLD", publish=True)
        self.note("Notes/a/v2.md", "notes/a", "NEW", preview=True)
        self.assertIn(b"OLD", text.build(self.root, False).files["content/notes/a.md"])
        self.assertIn(b"NEW", text.build(self.root, True).files["content/notes/a.md"])

    def test_two_checked_versions(self):
        self.note("Notes/a/v1.md", "notes/a", "1", publish=True)
        self.note("Notes/a/v2.md", "notes/a", "2", publish=True)
        self.stops("several versions")

    def test_bad_properties(self):
        for props, fragment in (
            (dict(page="../x"), "must be contacts"),
            (dict(page="notes/index"), "must be contacts"),
            (dict(page="notes/Ой"), "must be contacts"),
            (dict(page=""), "`page` is empty"),
            (dict(publish="'yes'"), "must be a checkbox"),
            (dict(date="soon"), "must be a date"),
            (dict(date=""), "needs a `date`"),
            (dict(title=""), "`title` is empty"),
            (dict(title="'a %%b%%'"), "comments do not work"),
        ):
            with self.subTest(props):
                self.note("Notes/a/v1.md", **{"page": "notes/a", "body": "x", "publish": True, **props})
                self.stops(fragment)

    def test_missing_name_comes_from_the_folder_or_file(self):
        for rel, page, want in (
            ("Notes/Big Idea/v1.md", "notes/", "notes/big-idea"),
            ("Notes/spore.md", "notes/", "notes/spore"),
            ("Projects/Tree/long.md", "projects/", "projects/tree"),
        ):
            with self.subTest(rel):
                self.note(rel, page, "x", publish=True)
                self.assertIn(f"content/{want}.md", text.build(self.root, False).files)
        self.note("Notes/Мой текст/v1.md", "notes/", "x", publish=True)
        self.stops("page 'notes/' must be")

    def test_unfinished_text_does_not_stop_anything(self):
        self.note("Notes/Мой текст/v1.md", "notes/", "x")
        self.write("Notes/New/v1.md", "---\npage: whatever\npublish: false\n---\nx")
        self.assertEqual(text.build(self.root, False).warnings, [])
        self.assertEqual(text.build(self.root, True).problems, [])

    def test_preview_leaves_out_only_the_text_with_the_mistake(self):
        self.note("Notes/a/v1.md", "notes/a", "GOOD", preview=True)
        self.note("Notes/b/v1.md", "notes/Ой", "BAD", preview=True)
        self.write("Notes/c.md", "---\ntitle: [\n---\nx")
        res = text.build(self.root, True)
        self.assertIn(b"GOOD", res.files["content/notes/a.md"])
        self.assertNotIn(b"BAD", b"".join(res.files.values()))
        self.assertEqual(len(res.problems), 2)
        self.stops("cannot read the properties")  # publishing stays strict

    def test_required_page(self):
        self.note("Pages/legal.md", "legal", "x", publish=False)
        self.stops("legal: no version")

    def test_other_properties_stay_private(self):
        self.note("Notes/a/v1.md", "notes/a", "x", publish=True, secret="HIDDEN", tags="HIDDEN2")
        out = text.build(self.root, False).files["content/notes/a.md"].decode()
        props = yaml.safe_load(out.split("---\n")[1])
        self.assertEqual(set(props), {"title", "date"})

    def test_templates_and_hidden_folders_are_skipped(self):
        self.write("Templates/Note.md", "---\npage: notes/x\npublish: true\ndate: {{date}}\n---\n")
        self.write(".trash/a.md", "---\npage: notes/x\npublish: true\n---\n")
        self.assertNotIn("content/notes/x.md", text.build(self.root, False).files)

    def test_link_out_of_the_folder_is_skipped(self):
        outside = self.root.parent / "outside.md"
        outside.write_text("---\ntitle: T\npage: notes/x\npublish: true\ndate: 2026-01-01\n---\nX")
        (self.root / "in.md").symlink_to(outside)
        self.assertNotIn("content/notes/x.md", text.build(self.root, False).files)


class Comments(Case):
    def test_removed_everywhere(self):
        md = ("a %%S1%% b\n\n%%\nS2\n\n```\nS3\n```\n%%\n\n<!-- S4\nS5 --> c [x %%S6%%](https://e.org) "
              "[[#H|y %%S7%%]]\n\n- `code` %%S8 `x` S9%%")
        out = self.body(md)
        self.assertNotRegex(out, r"S\d|%%|<!--")
        self.assertIn("[x ](https://e.org)", out)

    def test_not_closed(self):
        for md in ("a %% b", "a <!-- b", "%%x%% then %% y", "use ` here %% secret ` more %%"):
            with self.subTest(md):
                self.note("Notes/a/v1.md", "notes/a", md, publish=True)
                self.stops("not closed")

    def test_code_is_kept(self):
        for code in ("`%% x $a$ [[b]]`", "```\n%% $a$ [[b]]\n```", "~~~tex\n<!-- $$x$$\n~~~", "``a ` %% b``"):
            with self.subTest(code):
                self.assertEqual(self.body(code), code)

    def test_text_after_code_is_converted(self):
        self.assertEqual(self.body("```\ncode\n```\n\n%%S%%$x$"), "```\ncode\n```\n\n\\(x\\)")


class Math(Case):
    def test_math(self):
        for md, want in (
            ("$x^2$, $a_1$.", r"\(x^2\), \(a_1\)."),
            ("it costs $5 and $6", "it costs $5 and $6"),
            (r"\$x\$ and $y$", r"\$x\$ and \(y\)"),
            (r"$\$5$", r"\(\$5\)"),
            ("$$\na\n+ b % note\n\n- c\n$$", "$$a + b - c$$"),
            (r"$$10\% x$$", r"$$10\% x$$"),
            ("\\[\na\n+ b\n\\]", "$$a + b$$"),
            (r"\(x\)", r"\(x\)"),
            ("> $$\n> a\n> > b\n> $$", "> $$a b$$"),
            ("$[[a]]$", r"\([[a]]\)"),
        ):
            with self.subTest(md):
                self.assertEqual(self.body(md), want)


class Links(Case):
    def setUp(self):
        super().setUp()
        self.note("Notes/Мой текст/v1.md", "notes/my", "x", title="My", publish=True)
        self.note("Notes/Draft/d.md", "notes/draft", "x")
        self.write("Free.md", "x")
        self.write("One/same.md", "x")
        self.write("Two/same.md", "x")

    def test_links(self):
        for md, want in (
            ("[[Notes/Мой текст/v1]]", "[My](/notes/my/)"),
            (unicodedata.normalize("NFD", "[[Notes/Мой текст/v1|й]]"), None),
            ("[[Notes/Мой текст/v1#Some Heading, here|see]]", "[see](/notes/my/#some-heading-here)"),
            ("[[#Part one]]", "[Part one](#part-one)"),
            ("[s](../%D0%9C%D0%BE%D0%B9%20%D1%82%D0%B5%D0%BA%D1%81%D1%82/v1.md)", "[s](/notes/my/)"),
            ("[[Pages/contacts|me]]", "[me](/contacts/)"),
            ("[a](https://e.org/x_(y))", "[a](https://e.org/x_(y))"),
            ("[a](/demos/kuramoto/demo.html)", "[a](/demos/kuramoto/demo.html)"),
            ("[a](/notes/my/)", "[a](/notes/my/)"),
            ("[m](mailto:a@b.c)", "[m](mailto:a@b.c)"),
            ("x[^1]\n\n[^1]: note", "x[^1]\n\n[^1]: note"),
        ):
            with self.subTest(md):
                got = self.body(md)
                self.assertIn("/notes/my/", got) if want is None else self.assertEqual(got, want)

    def test_links_that_stop_publishing(self):
        for md, why in (
            ("[[Draft/d]]", "not published"), ("[x](/notes/draft/)", "not published"),
            ("[x](../Draft/d.md)", "not published"), ("[[Free]]", "not a page"),
            ("[[Nowhere]]", "nothing is called"), ("[[same]]", "several files"),
            ("[[Pages/contacts#^abc]]", "block"), ("![[Free]]", "only JPEG"),
            ("![x](https://e.org/a.png)", "other sites"), ("![[no.png]]", "nothing is called"),
        ):
            with self.subTest(md):
                self.note("Notes/a/v1.md", "notes/a", md, publish=True)
                self.stops(why)
                self.assertTrue(any(why in w for w in text.build(self.root, True).problems))


class Images(Case):
    def test_only_used_images_without_metadata(self):
        files = self.root / "Files"
        files.mkdir()
        exif = Image.Exif()
        exif[0x010F] = "SECRETCAMERA"
        exif[0x0112] = 6  # rotated by 90 degrees
        exif.get_ifd(0x8825)[1] = "N"
        Image.new("RGB", (3000, 1500), "red").save(files / "my photo.jpg", exif=exif, comment=b"SECRETCOMMENT")
        Image.new("RGBA", (10, 10), (0, 0, 255, 100)).save(files / "t.png")
        Image.new("RGB", (9, 9)).save(files / "unused.png")
        self.note("Notes/a/v1.md", "notes/a", "![[my photo.jpg|300]] ![A %%S%%cat|200](../../Files/t.png) ![[my photo.jpg|tree]]",
                  publish=True)
        out = text.build(self.root, False).files
        images = {k: v for k, v in out.items() if k.startswith("static/")}
        self.assertEqual(len(images), 2)
        self.assertNotIn(b"SECRET", b"".join(images.values()))
        md = out["content/notes/a.md"].decode()
        self.assertIn("![A cat](/img/text/a-", md)
        self.assertIn("![tree](/img/text/a-", md)
        self.assertNotIn("my photo", md)
        for rel, data in images.items():
            with Image.open(text.io.BytesIO(data)) as im:
                self.assertFalse(im.getexif())
                if rel.endswith(".jpg"):
                    self.assertEqual(im.size, (1000, 2000))
                else:
                    self.assertEqual(im.convert("RGBA").getpixel((0, 0)), (0, 0, 255, 100))


class Quotes(Case):
    def test_quotes(self):
        self.note("Home/Quotes.md", "quotes",
                  "A note to myself\n\n> one\n> two\n>\n> three\n> — Someone Else\n\n> alone %%S%%\n\n>\n> — Nobody", publish=True)
        got = yaml.safe_load(text.build(self.root, False).files["data/quotes.yaml"])
        self.assertEqual(got, [{"text": "one\\\ntwo\n\nthree", "author": "Someone Else"},
                               {"text": "alone", "author": ""}])

    def test_no_quotes(self):
        self.assertEqual(yaml.safe_load(text.build(self.root, False).files["data/quotes.yaml"]), [])


class Managed(unittest.TestCase):
    def test_managed(self):
        for rel in ("content/contacts.md", "content/legal.md", "content/notes/a.md", "content/notes/a/index.md",
                    "data/quotes.yaml", "static/img/text/a.jpg"):
            self.assertTrue(text.managed(rel), rel)
        for rel in ("content/_index.md", "content/cv.md", "content/notes/_index.md", "content/projects/_index.md", "data/cv.yaml",
                    "data/palette.yaml", "static/me.png", "content/notes/.DS_Store"):
            self.assertFalse(text.managed(rel), rel)


if __name__ == "__main__":
    unittest.main()
