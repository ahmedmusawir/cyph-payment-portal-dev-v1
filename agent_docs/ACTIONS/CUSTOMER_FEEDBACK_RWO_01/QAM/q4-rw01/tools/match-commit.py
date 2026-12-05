#!/usr/bin/env python3
"""Compare an exact commit tree with a Q4 manifest. Reads Git objects only."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('repository')
parser.add_argument('manifest',type=Path)
parser.add_argument('commit',nargs='?',default='HEAD')
args=parser.parse_args()
base=['git','-C',args.repository,'--no-optional-locks']
commit=subprocess.check_output([*base,'rev-parse','--verify','--end-of-options',args.commit+'^{commit}'],text=True).strip()
raw=subprocess.check_output([*base,'ls-tree','-rz',commit])
actual={}
for entry in raw.split(b'\0'):
    if not entry:continue
    meta,path=entry.split(b'\t',1)
    mode,kind,oid=meta.split()
    actual[path.decode()]=(mode,kind,oid)
expected=json.loads(args.manifest.read_text())
missing=sorted(expected.keys()-actual.keys())
extra=sorted(actual.keys()-expected.keys())
changed=[]
with subprocess.Popen([*base,'cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE) as reader:
    for path in sorted(expected.keys()&actual.keys()):
        _,kind,oid=actual[path]
        if kind!=b'blob':
            changed.append(path);continue
        reader.stdin.write(oid+b'\n')
        reader.stdin.flush()
        header=reader.stdout.readline().split()
        if len(header)!=3 or header[1]!=b'blob':raise RuntimeError('Unexpected Git object format')
        remaining=int(header[2])
        digest=hashlib.sha256()
        while remaining:
            chunk=reader.stdout.read(min(remaining,1024*1024))
            if not chunk:raise RuntimeError('Truncated Git object')
            remaining-=len(chunk)
            digest.update(chunk)
        if reader.stdout.read(1)!=b'\n':raise RuntimeError('Invalid Git object terminator')
        if digest.hexdigest()!=expected[path]:changed.append(path)
    reader.stdin.close()
    reader.wait()
    if reader.returncode:raise RuntimeError('Git object reader failed')
print(json.dumps({'commit':commit,'match':not(missing or extra or changed),
                  'missingPaths':missing,'extraPaths':extra,'changedPaths':changed},indent=2))
raise SystemExit(int(bool(missing or extra or changed)))
