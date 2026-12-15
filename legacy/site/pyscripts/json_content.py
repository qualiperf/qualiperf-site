import yaml
from typing import Dict
from pathlib import Path
from pprint import pprint
import json
import re

import bibtexparser
import pandas as pd

content_path = Path(__file__).parent.parent / "public" / "content"


def load_yaml(path: Path) -> Dict:
    """Parse people information."""
    with open(path, "r") as f_yaml:
        data = yaml.load(f_yaml, Loader=yaml.FullLoader)
    return data


def load_bibtex(path: Path):
    parser = bibtexparser.bparser.BibTexParser(common_strings=True)
    with open(path) as f:
        bibtex_str = f.read()

    db = bibtexparser.loads(bibtex_str, parser=parser)

    replacements = {
        '\\"{a}': 'ä',
        '\\"{o}': 'ö',
        '\\"{u}': 'ü',
        '\\"a': 'ä',
        '\\"o': 'ö',
        '\\"u': 'ü',
        "\\'A": 'Á',
        "\\'a": 'á',
        "\\'e": 'é',
        "\\'o": 'ó',
        "\\'c": 'ć',
        "\\'i": 'í',
        "\\`e": 'è',
        "\\ae": 'ae',
        "\\%": '%',

    }
    p_bold = re.compile(r"\\textbf{(.+?)}")
    p_bold2 = re.compile(r"{<b><u>(.+?)</u></b>}")

    # create dictionary
    entries = {}
    for entry in db.entries:

        astr = entry.get("author", None)
        if astr:
            # special characters
            for key, rep in replacements.items():
                # replace bracket version
                astr = astr.replace(f"{{{key}}}", rep)
                # replace normal version
                astr = astr.replace(key, rep)

            # replace bold
            astr = p_bold.sub(r'<b><u>\1</u></b>', astr)
            astr = p_bold2.sub(r'<b><u>\1</u></b>', astr)

            # remove remaining brackets (these are for structuring of names)
            astr = astr.replace("{", "")
            astr = astr.replace("}", "")
            #if "{" in authors:
            #    print("->", authors)

            # Only use second name
            authors = []
            for a in astr.split(" and "):
                tokens = a.split(",")
                author = tokens[0].strip()
                authors.append(author)


            entry["author"] = ", ".join(authors)
        entries[entry["ID"]] = entry

    # replace \\textbf{ }, replace \and

    return entries


def parse_all():
    data = load_yaml(path=content_path / "researchers.yml")
    researchers = {p['id']: p for p in data}

    # filter researchers
    del researchers["Rauchfuss"]
    del researchers["Settmacher"]

    data = load_yaml(path=content_path / "projects.yml")
    projects = {p['id']: p for p in data}

    # add people to projects
    for key in projects.keys():
        projects[key]["people"] = []
    for rid, researcher in researchers.items():
        for pid, project in projects.items():
            for pid_r in researcher['projects']:
                if pid == pid_r:
                    project["people"].append(rid)

    # FIX: reverse order in P6
    projects['P6']["people"] = list(reversed(projects['P6']["people"]))

    # videos
    data = load_yaml(path=content_path / "videos.yml")
    videos = {p['id']: p for p in data}

    # load bibliography
    publications = load_bibtex(path=content_path / "publications.bib")

    # check missing publications
    missing_pids = {}
    for rid, researcher in researchers.items():
        missing = []
        for publication in researcher["publications"]:
            if publication not in publications:
                missing.append(publication)
        missing_pids[rid] = missing

    print("-" * 80)
    pprint(missing_pids)
    print("-" * 80)

    #pprint(publications)
    # pprint(researchers)
    pprint(projects)
    # pprint(videos)

    # create json data in javascript
    lines = [
        f"export const projects = {projects};",
        f"export const researchers = {researchers};",
        f"export const publications = {publications};",
        f"export const videos = {videos};",
        "",
        "function values(d) {return Object.keys(d).map(function (key) {return d[key];});}",
        "export const researchers_values = values(researchers);",
        "export const projects_values = values(projects);",
        "export const videos_values = values(videos);",
    ]
    with open(content_path.parent.parent / "src" / "data.js", "w") as f_out:
        f_out.write("\n".join(lines))

    # with open(content_path / "projects.json", "w") as f_out:
    #    json.dump(projects, f_out, indent=2)
    # with open(content_path / "researchers.json", "w") as f_out:
    #    json.dump(researchers, f_out, indent=2)


if __name__ == "__main__":
    parse_all()
