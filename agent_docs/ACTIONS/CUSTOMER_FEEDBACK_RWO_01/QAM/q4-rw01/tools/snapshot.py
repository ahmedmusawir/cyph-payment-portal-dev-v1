from pathlib import Path
import hashlib, json, re, shutil, subprocess, os
base=Path.cwd().parent
work=Path.cwd()/'q4-rw01'
downloads=Path('/home/moose/Downloads')
return_file=downloads/'CUSTOMER_FEEDBACK_RWO_01_REWORK_01_RETURN.md'
prompt=downloads/'QA_EXECUTOR_PROMPT_Q4_REWORK_01_VERIFY_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md'
response='agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md'
sha=lambda p:hashlib.sha256(os.fsencode(os.readlink(p)) if p.is_symlink() else p.read_bytes()).hexdigest()
def git(repo,*args):
 return subprocess.check_output(['git','-C',str(repo),'--no-optional-locks',*args])
items=[('owedbook','cyph-v1-dev','f2d1b4c3bc2f179045e11598d5d195a5f0202402','**OwedBook**'),
 ('billing','cyph-payment-portal-dev-v1','5d4c4fd0b10809d7749dbdb3a44488407ca03c0f','**Account & Billing**')]
contents=return_file.read_text()
evidence={}
for label,folder,head,heading in items:
 repo=base/folder
 assert git(repo,'rev-parse','HEAD').decode().strip()==head
 assert git(repo,'rev-parse','--abbrev-ref','HEAD').decode().strip()=='qa/customer-feedback-01'
 section=contents.split('## 2. Changed and new paths',1)[1].split('## 3.',1)[0].split(heading,1)[1].split('**Account & Billing**',1)[0]
 declared={m[0]:m[1] or None for m in re.findall(r'^\| `([^`]+)` \| [^|]+ \| (?:`([0-9a-f]{64})`|[^|]+) \|$',section,re.M)}
 assert response in declared and declared[response] is None
 status=git(repo,'status','--short','--untracked-files=normal').decode().splitlines()
 observed={s[3:]:s[:2] for s in status if not s[3:].startswith('agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/QAM/')}
 zips=[p for p in observed if p.startswith('agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/') and p.endswith('.zip') and observed[p]=='??']
 assert len(zips)==(11 if label=='billing' else 0)
 assert set(observed)-set(zips)==set(declared),(label,sorted(set(observed)-set(zips)^set(declared)))
 stats={}
 for path,want in declared.items():
  actual=sha(repo/path)
  assert want is None or actual==want,(label,path,'hash mismatch')
  stats[path]={'sha256':actual,'declared':want,'matchesDownloads':actual==sha(return_file) if path==response else None}
 tracked={p.decode() for p in git(repo,'ls-files','-z').split(b'\0') if p}
 paths=sorted(tracked|set(declared))
 dest=work/label
 dest.mkdir()
 manifest={}
 for path in paths:
  src=repo/path
  rel=Path(path)
  assert not rel.is_absolute() and '..' not in rel.parts and rel.name not in ('.env','.env.local','.env.qa.local')
  target=dest/path
  target.parent.mkdir(parents=True,exist_ok=True)
  assert src.is_symlink() or src.is_file(),(label,path)
  shutil.copy2(src,target,follow_symlinks=False)
  manifest[path]=sha(target)
  if path in stats: assert manifest[path]==stats[path]['sha256']
 for path,digest in manifest.items():
  assert sha(repo/path)==digest,(label,path,'changed during copy')
 mf=work/'evidence'/f'{label}-content-manifest.json'
 mf.write_text(json.dumps(manifest,sort_keys=True,indent=1)+'\n')
 diff=git(repo,'diff','--no-ext-diff',head,'--',*sorted(declared))
 (work/'evidence'/f'{label}-tracked.diff').write_bytes(diff)
 for path in sorted(set(declared)-tracked):
  if path.startswith('src/'):
   (work/'evidence'/f'{label}-added-product.txt').write_bytes((dest/path).read_bytes())
 evidence[label]={'head':head,'tracked':len(tracked),'manifestPaths':len(manifest),'manifestFingerprint':sha(mf),
    'zipCount':len(zips),'declaredFileChecks':stats,
    'envStat':subprocess.check_output(['stat','-c','%s | %y',repo/'.env.local'],text=True).strip()}
evidence['inputDocuments']={p.name:sha(p) for p in [prompt,return_file]}
out=base/'cyph-payment-portal-dev-v1/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/QAM/q4-rw01'
out.mkdir()
for p in [prompt,return_file]:shutil.copyfile(p,out/p.name)
(work/'evidence'/'identity.json').write_text(json.dumps(evidence,indent=2)+'\n')
print(json.dumps(evidence,indent=2))
