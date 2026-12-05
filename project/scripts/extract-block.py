#!/usr/bin/env python3
import re, sys, pathlib

# Usage: extract-block.py <srcfile> <outjs> <start_line> <end_line> <export_names_csv> <import_map_json?>
# import_map_json: {"name":"./lib/icons.js", ...} optional; if omitted, we auto-detect from existing module exports.
# Simpler mode: we pass --start --end --out --exports and it prints missing externals.

src_path, out_path, start, end = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
exports = [x.strip() for x in sys.argv[5].split(',') if x.strip()] if len(sys.argv) > 5 else []
# import specs as repeated name=from args or --map file.json
imports = {}
for arg in sys.argv[6:]:
    if arg.startswith('--map='):
        import json
        imports.update(json.loads(pathlib.Path(arg.split('=',1)[1]).read_text()))
    elif '=' in arg:
        names, frm = arg.split('=',1)
        for n in names.split(','):
            n=n.strip()
            if n: imports[n]=frm

lines = pathlib.Path(src_path).read_text().splitlines()
block = lines[start-1:end]
text = '\n'.join(block)

# collect declared names in block
declared=set()
for l in block:
    m=re.match(r'^(?:var|let|const|function|class)\s+([A-Za-z_$][A-Za-z0-9_$]*)', l)
    if m: declared.add(m.group(1))
# also destructured simple cases
for m in re.finditer(r'^(?:const|let|var)\s*\{([^}]+)\}\s*=', '\n'.join(block), re.MULTILINE):
    for part in m.group(1).split(','):
        part=part.strip().split(':')[0].strip().split('=')[0].strip()
        if re.match(r'^[A-Za-z_$][A-Za-z0-9_$]*$', part): declared.add(part)

# identifiers used
used=set(re.findall(r'\b([A-Za-z_$][A-Za-z0-9_$]*)\b', text))
# js keywords
kw={"if","else","return","const","let","var","function","class","new","throw","try","catch","finally","for","while","do","switch","case","break","continue","typeof","instanceof","in","of","void","delete","await","async","yield","this","super","import","export","from","default","null","true","false","undefined"}
externals=sorted((used-declared)-kw)

# split externals by known module maps passed as name=module
by_mod={}
unknown=[]
for n in externals:
    if n in imports:
        by_mod.setdefault(imports[n],[]).append(n)
    else:
        unknown.append(n)

header=[]
for mod,names_list in sorted(by_mod.items()):
    header.append(f"import {{ {', '.join(sorted(set(names_list)))} }} from '{mod}';")
if unknown:
    header.append("// TODO unresolved imports: " + ", ".join(unknown))

out = '\n'.join(header) + '\n\n' + '\n'.join(block) + '\n'
if exports:
    out += '\nexport { ' + ', '.join(exports) + ' };\n'
pathlib.Path(out_path).write_text(out)
print('declared',len(declared),'externals',len(externals),'unknown',len(unknown))
if unknown:
    print('UNKNOWN:', ', '.join(unknown[:60]))
