import yaml
from typing import Dict
from pathlib import Path
from pprint import pprint
import json

import bibtexparser

content_path = Path(__file__).parent.parent / "public" / "content"


def load_yaml(path: Path) -> Dict:
    """Parse people information."""
    with open(path, "r") as f_yaml:
        data = yaml.load(f_yaml, Loader=yaml.FullLoader)
    return data


def load_bibtex(path: Path):
    with open(path, "r") as bibtex_file:
        bib_database = bibtexparser.load(bibtex_file)

    return bib_database.entries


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

    # load bibliography
    # FIXME: bibliography cannot be read
    # entries = load_bibtex(path=content_path / "publications2.bib")
    # print(entries)

    pprint(researchers)
    print("-" * 80)
    pprint(projects)

    # create json data in javascript
    lines = [
        f"export const projects = {projects};",
        f"export const researchers = {researchers};"
    ]
    with open(content_path.parent.parent / "src" / "data.js", "w") as f_out:
        f_out.write("\n".join(lines))

    # with open(content_path / "projects.json", "w") as f_out:
    #    json.dump(projects, f_out, indent=2)
    # with open(content_path / "researchers.json", "w") as f_out:
    #    json.dump(researchers, f_out, indent=2)


if __name__ == "__main__":
    parse_all()
