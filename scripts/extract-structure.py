"""Prepare the decorative 7AQF model from the same deposited file as the gallery.

Run offline with gemmi 0.7.5. Only a digest-pinned public input is accepted.
No uploaded structures, private records, fits or inferred ligand bonds.
"""
from hashlib import sha256
from pathlib import Path
import json
import sys

import gemmi

assets = Path(__file__).resolve().parents[1] / "dist" / "assets"
source = Path(sys.argv[1])
manifest = json.loads((assets / "content-evidence.json").read_text(encoding="utf-8"))
record = next(item for item in manifest["assets"] if item["file"] == "assets/structure.jpg")
if sha256(source.read_bytes()).hexdigest() != record["source_sha256"]:
    raise ValueError("Expected the deposited 7AQF file used in the gallery")

block = gemmi.cif.read(str(source)).sole_block()
structure = gemmi.make_structure_from_block(block)
structure.merge_chain_parts()
chain = structure[0]["A"]
secondary = {}
for kind, segments in [
    ("H", structure.helices),
    ("E", [strand for sheet in structure.sheets for strand in sheet.strands]),
]:
    for segment in segments:
        if segment.start.chain_name == "A":
            for seq in range(segment.start.res_id.seqid.num, segment.end.res_id.seqid.num + 1):
                secondary[seq] = kind


def coords(atom):
    return [round(x, 3) for x in atom.pos]


backbone = []
for res in chain.get_polymer():
    seq = res.seqid.num
    if "CA" not in res or "O" not in res:
        continue
    backbone.append([seq, secondary.get(seq, "C"), coords(res["CA"][0]), coords(res["O"][0])])

ligand = next(res for res in chain if res.name == "RV2" and res.seqid.num == 401)
atoms = {a.name: coords(a) for a in ligand if not a.is_hydrogen()}
bonds = [
    [a, b] for comp, a, b in block.find("_chem_comp_bond.", ["comp_id", "atom_id_1", "atom_id_2"])
    if comp == "RV2" and a in atoms and b in atoms
]
if len(backbone) != 370 or len(atoms) != 27 or len(bonds) != 29:
    raise ValueError("Unexpected trace or ligand")

model = {"backbone": backbone, "atoms": atoms, "bonds": bonds}
(assets / "7aqf.js").write_text(
    "// PDB 7AQF chain A, C-alpha / O trace and RV2 heavy atoms (angstroms).\n"
    "export default " + json.dumps(model, separators=(",", ":")) + ";\n",
    encoding="utf-8", newline="\n",
)
