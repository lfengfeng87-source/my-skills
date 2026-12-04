---
name: a-protector-elf-repair
description: Recover, reconstruct, and validate evidence-bound Android/Linux AArch64 ELF files protected by A-Protector, AProtect, A-Protect, or legacy ANP. Use for MSFT v3 encrypted descriptor containers, flattened or indirect AArch64 loader flow, A-Protector mapping capture, runtime-dump-to-standalone-ELF r...
---
# A-Protector ELF Repair

Use `A-Protector` as the family name. Treat `ANP` as a legacy project label
and compatibility trigger, not as the protector name.

## Core Rule

Keep every stage evidence-bearing and reversible. Do not reuse VAs, offsets,
keys, constructor targets, or decoder assumptions from a prior sample unless
the current run proves them again.

Use this state model:

```text
TRIAGE -> MSFT_VALID -> STATIC_STAGE2_VALID
STATIC_STAGE2_VALID -> STATIC_ASSEMBLY_REQUIRED or STATIC_INNER_ELF_VALID
RUNTIME_IMAGE_VALID -> ELF_REBUILD_VALID -> DYNAMIC_VALID
RUNTIME_TEMPLATE_REBUILD_VALID -> DEVICE_APP_PATH_VALID
CTOR_PROVEN -> DEVICE_APP_PATH_VALID -> AUTH_OPTIONAL
```

`RUNTIME_REQUIRED` is a valid outcome. It means the static loader structure
was recovered but the full stage-2 state was not proven; capture the already
materialized inner image instead of emitting a guessed ELF.

The automated decoder and dynamic adapter cover little-endian ELF64/AArch64
MSFT v3 containers and the current zero-base dynamic layout. A profile match
proves a route, not universal decoder compatibility. Treat a new metadata
layout, nonzero dynamic base, or VM dispatcher as a new adapter-evidence task.

`RUNTIME_TEMPLATE_REBUILD_VALID` is a compatibility state for nested generic
loaders. It is not an A-Protector-layout promotion: it requires an exact full
static template, a live runtime ELF proven to be that template's inner image,
and a PT_LOAD-by-PT_LOAD memory reconstruction followed by a direct device
application-path test.

## Fast Autorun

Start a new investigation with the hash-bound triage front end. It creates the
run manifest, probes the current input against the bundled profile, inventories
ELF/PHDR facts, records untrusted format hints separately, and selects the
least speculative route:

```powershell
python <skill-dir>\scripts\aprotect_autorun.py protected.elf `
  --out-dir _analysis\aprotect\run-001 --with-static
```

The command writes `run_manifest.json`, `triage/profile.json`, and
`triage/route.json`. `--with-static` runs the MSFT extractor only after the
profile reaches `PROFILE_MATCH_STATIC_READY`. `PROVEN_ROUTE` starts the
A-Protector static path; `HINT_ONLY` and `GENERIC` preserve the facts and
route to bounded loader analysis rather than choosing a decoder from marker
bytes. Use `--force` only to continue a run whose existing manifest binds the
same input SHA-256 and size; a new directory containing only `doctor.json` is
also accepted so the documented preflight order remains reproducible.

## Start A Run

Create a unique run directory before parallel work:

```text
_analysis/aprotect/<run-id>/
  input/ triage/ static/ runtime/ rebuild/ verify/ auth/
```

`aprotect_autorun.py` records the input, profile, route, and optional static
invocation in `run_manifest.json`. Later rebuild, dynamic, capture, and device
commands each emit their own hash-bound report; add those report descriptors to
the coordinator handoff before promotion. Keep the original input immutable.

Run the environment check first:

```powershell
python <skill-dir>\scripts\aprotect_workflow.py doctor `
  --json-out _analysis\aprotect\run-001\doctor.json
```

Classify the wrapper before running a decoder.  This stores the selected
profile and every locator fact in a hash-bound report:

```powershell
python <skill-dir>\scripts\aprotect_profile.py protected.elf `
  --out _analysis\aprotect\run-001\triage\profile.json --require-match
```

`PROFILE_AMBIGUOUS` is a handoff state, not a selection instruction.  Select
a candidate only after current-sample code/data-flow evidence.  A profile that
contains `manual_*` overrides must bind those values to the input SHA-256;
the probe removes mismatched overrides from its effective configuration.

The static decoder requires Python 3.10+, `unicorn>=2.1`, and `capstone>=5`
for bounded AArch64 constructor store-path proofs. Runtime capture
requires the bundled Android dumper or an equivalent evidence-producing tool.

## Workflow

### 1. Triage and Static Metadata

Run the MSFT v3 extractor against the protected ELF:

```powershell
python <skill-dir>\scripts\aprotect_workflow.py static protected.elf `
  --out-dir _analysis\aprotect\run-001\static `
  --probe-report _analysis\aprotect\run-001\triage\profile.json
```

This validates ELF64/AArch64 structure, locates the profile container,
recovers stage-1 key material through bounded AArch64 emulation, decodes the
MSFT v3 metadata, and records encrypted stage-2 descriptor ranges. Read
`references/aprotect-msft-v3.md` for field-level checks.

The bundled `assets/profiles/a-protector-msft-v3.json` is a format profile,
not a reference-sample address table.  Create a new profile only after its
fact report proves a new layout.  Read `references/profile-contract.md` for
the schema and override-binding rule.

`aprotect_unpack.py --probe-report` accepts only a
`PROFILE_MATCH_STATIC_READY` report whose input SHA-256 equals the wrapper.
It applies only the report's allowlisted `effective_overrides`; a stale,
ambiguous, malformed, or conflicting report exits with `PROFILE_GATE_REJECTED`
and does not silently use CLI fallback values.

If a candidate stage-2 key exists, validate every descriptor before treating
it as a static decode:

```powershell
python <skill-dir>\scripts\aprotect_stage2_validate.py `
  static\metadata\msft_v3.bin static\container\payload_A.encrypted.bin `
  --key candidate_stage2_key.bin `
  --integrity-manifest candidate_stage2_integrity.json `
  --static-report static\report.json `
  --assemble-inner-elf inner.static.elf `
  --out-dir stage2
```

`STATIC_STAGE2_VALID` proves the complete hash-bound descriptor set. Without
an `--assemble-inner-elf` request, its continuation is
`STATIC_ASSEMBLY_REQUIRED`; this does not publish an inner ELF. A reproducible
descriptor-map and retained-PHDR rebuild produces `STATIC_INNER_ELF_VALID`
with continuation `DYNAMIC_RECOVERY_REQUIRED`. Verify either static result
with `aprotect_verify.py --static-report static\report.json --stage2-report
stage2\stage2_validation.json`. On `RUNTIME_REQUIRED`, move directly to
runtime capture.

Every descriptor with `file_size > 0` needs a matching SHA-256 entry in the
integrity manifest before it can be published. ELF writable permissions do
not exempt a descriptor from this gate; zero-file BSS is the only normal
exception.

### 2. Capture the Materialized Inner Image

Build the Android capture binary from the bundled template:

```powershell
& <skill-dir>\scripts\build_android_dumper.ps1 `
  -NdkRoot $env:ANDROID_NDK_HOME `
  -OutDir _analysis\aprotect\run-001\tools
```

Capture the selected process with a unique device-side directory:

```powershell
& <skill-dir>\scripts\capture_android_aprotect.ps1 `
  -Serial SERIAL -TargetPid PID `
  -Dumper _analysis\aprotect\run-001\tools\a_protector_dumper `
  -OutDir _analysis\aprotect\run-001\runtime -UseSu
```

The dumper selects an inner image only after validating anonymous mappings,
ELF headers, program-header coverage, and the A-Protector VMA layout. The
host capture helper promotes only `aprotect_layout` by default; use
`-AllowAnonymousElf` only for an explicitly documented compatibility capture.
The default capture sends the target through one bounded `SIGSTOP`/resume
window. `-AllowLiveTarget` is an explicit analysis-only mode: it may emit a
complete `OBSERVED` capture but never a promotion-eligible repair input.
It produces maps, VMA pieces, `capture.virtual.bin`, a reconstructed base ELF
named `capture.reconstructed.elf` when a valid inner header or retained
first-page `PT_PHDR` table is present, and an
`aprotect.runtime.capture/v4` manifest. v4 derives VMA artifacts and the
virtual image from one remote-read pass, binds selection/read-pre/read-post
selected-VMA fingerprints, and records any adjacent RW context separately
from the MSFT-sized protected core. The host bundle is
`aprotect.capture.host/v2`. Verify the pulled host bundle before consuming its
image:

```powershell
python <skill-dir>\scripts\aprotect_verify.py `
  --capture-manifest _analysis\aprotect\run-001\runtime\<case>\capture_host.manifest.json `
  --out _analysis\aprotect\run-001\verify\capture.verify.json
```

When the first ELF header bytes were cleared, the bundled native dumper can
rebuild from a retained first-page `PT_PHDR` table rather than trusting a later
writable-memory ELF decoy. Re-run that deterministic native reconstruction
against a pulled image when needed:

```powershell
adb -s SERIAL shell '/data/local/tmp/a_protector_dumper --rebuild-virtual /data/local/tmp/capture.virtual.bin --out /data/local/tmp/inner.memory.elf'
```

The output-side `.rebuild.json` must report valid header, PHDR, PT_LOAD, and
PT_INTERP checks before it is treated as a native reconstruction fact. Read
`references/runtime-reconstruction.md` for the retained-PHDR constraints.

Keep the pulled virtual image, base ELF, native `.rebuild.json`, MSFT metadata,
dynamic report, and final ELF in one directory. Verify the native handoff with:

```powershell
python <skill-dir>\scripts\aprotect_verify.py `
  --memory-rebuild-report rebuild\inner.memory.elf.rebuild.json `
  --dynamic-report rebuild\inner.dynamic.elf.dynamic.json `
  --elf rebuild\inner.dynamic.elf `
  --out rebuild\verify.native.json
```

`memory_dynamic_link=PASS` proves the pulled native base is the dynamic input.
The separate strict runtime gate remains required for repair-graph promotion.

For the proven zero-base MSFT v3 layout, pass current-sample metadata to
restore the Android dynamic-link view in the same native process:

```powershell
adb -s SERIAL shell '/data/local/tmp/a_protector_dumper --rebuild-virtual /data/local/tmp/capture.virtual.bin --msft /data/local/tmp/msft_v3.bin --out /data/local/tmp/inner.dynamic.elf'
adb -s SERIAL shell '/data/local/tmp/a_protector_dumper --repair-msft /data/local/tmp/inner.memory.elf --msft /data/local/tmp/msft_v3.bin --out /data/local/tmp/inner.dynamic.elf'
```

The v5 adapter accepts only validated zero-base MSFT v3 metadata, a zeroed
base `PT_DYNAMIC`, matching descriptor/load layout, known relocation types,
and writable relocation targets. It emits an
`aprotect.dynamic-rebuild.native/v2` report with the exact dynamic table.
It deliberately does not synthesize `DT_INIT_ARRAY`; constructor admission
remains the separate v2 evidence/audit stage.

Read `references/runtime-reconstruction.md` before accepting a dump. Do not
select the largest RX mapping, an arbitrary memfd, or a process-name match.

### 2a. Generic Nested Loader And Shared-Mapping Compatibility

Use this branch only when current-sample evidence proves all of the following:

1. A static decoder recovered a complete plaintext ELF template, including its
   original trailing section or overlay range.
2. That template is structurally valid but direct execution fails before the
   expected application path, while a current nested loader stage reaches that
   path.
3. The live process maps an ELF with the same machine, entry, and PT_LOAD
   layout. The mapping may be `/memfd:*`, shared executable (`r-xs`), or have
   normal p_align holes between loads.

Do not flat-copy the virtual span and do not publish an earlier loader stage
as the final payload. Shared executable maps and holes are valid only after
the ELF program headers prove the complete inner image.

Keep stdin open when an interactive target would otherwise repeatedly receive
EOF. A pipe with no writer data is suitable for a bounded capture window:

```sh
tail -f /dev/null | ./nested_stage > runtime.stdout 2>&1
```

Build the generic AArch64 rebuilder, then use root on the device to quiesce
the proven process and replace only the template's file-backed PT_LOAD bytes:

```powershell
& <skill-dir>\scripts\build_runtime_template_rebuilder.ps1 `
  -NdkRoot $env:ANDROID_NDK_HOME -OutDir tools

adb -s SERIAL push static\inner.complete.elf /data/local/tmp/template.elf
adb -s SERIAL push tools\runtime_template_rebuilder /data/local/tmp/
adb -s SERIAL shell "chmod 755 /data/local/tmp/runtime_template_rebuilder"
adb -s SERIAL shell "su -c '/data/local/tmp/runtime_template_rebuilder `
  --pid PID --base 0xLOAD_BIAS --template /data/local/tmp/template.elf `
  --out /data/local/tmp/inner.materialized.elf && chmod 644 /data/local/tmp/inner.materialized.elf'"
adb -s SERIAL pull /data/local/tmp/inner.materialized.elf rebuild\inner.materialized.elf

python <skill-dir>\scripts\validate_runtime_template.py `
  static\inner.complete.elf rebuild\inner.materialized.elf `
  --out rebuild\runtime_template.validation.json
```

The rebuilder copies the complete static template first, preserving section
headers and any non-loadable tail, then reads each file-backed PT_LOAD from
`load_bias + p_vaddr` and writes it at `p_offset`. It tolerates ordinary
unmapped alignment gaps because it never interprets those gaps as ELF bytes.
It does not use an address, hash, key, map name, or program-header value from
another sample.

The default rebuilder command verifies the runtime ELF identity fields against
the template. Add `--allow-cleared-header` only when an earlier quiesced maps
or memory record already proved the same image and the loader subsequently
cleared the runtime header; it is not a bypass for a mismatched candidate.

Accept this branch only when the validator reports identical ELF/program
headers, unchanged bytes outside PT_LOAD ranges, at least one materialized
byte change, and a direct untraced device launch of the rebuilt file reaches
the expected application checkpoint. Record stdout, stderr, maps, exit state,
and the final SHA-256. An expected interactive prompt counts only when the
process remains alive at the blocked input read and the prompt matches the
documented target flow.

### 3. Rebuild ELF and Dynamic Linking

Use the full orchestrator after the runtime image has a verified capture
bundle. The first pass intentionally reconstructs only the base ELF and stops
at `CTOR_REQUIRED`; omit both constructor options for that pass:

```powershell
python <skill-dir>\scripts\aprotect_workflow.py full protected.elf `
  runtime\<case>\capture.virtual.bin `
  --out-dir _analysis\aprotect\run-001\rebuild `
  --probe-report _analysis\aprotect\run-001\triage\profile.json `
  --runtime-manifest runtime\<case>\capture.manifest.json `
  --runtime-provenance runtime\<case>\capture_host.manifest.json `
  --readelf path\to\llvm-readelf.exe
```

After the constructor audit approves a current-sample VA, rerun the same
directory with `--force` to publish the final dynamic ELF:

```powershell
python <skill-dir>\scripts\aprotect_workflow.py full protected.elf `
  runtime\<case>\capture.virtual.bin `
  --out-dir _analysis\aprotect\run-001\rebuild `
  --probe-report _analysis\aprotect\run-001\triage\profile.json `
  --runtime-manifest runtime\<case>\capture.manifest.json `
  --runtime-provenance runtime\<case>\capture_host.manifest.json `
  --init-array-call-va 0xPROVEN_CTOR `
  --ctor-audit rebuild\ctor_audit.json `
  --readelf path\to\llvm-readelf.exe `
  --force
```

The full flow performs static extraction, reconstructs file bytes by PT_LOAD
mapping, restores a clean dynamic-link view from MSFT tables, adds a
load-bias-relative constructor relocation, and verifies the final ELF against
the base-bound audit.

Use `repair_memory_elf.py` and `restore_dynamic_elf.py` individually when
one stage needs inspection. Read `references/dynamic-link-and-constructors.md`
before providing an init-array call VA.

### 4. Constructor and Obfuscation Evidence

Treat flattened control flow, `BLR`/`BR`, nearby relocation values, and
contiguous executable-looking pointers as hypotheses. Prove a constructor by
all of these facts:

1. The address is in an executable PT_LOAD.
2. A relocation-backed object is uninitialized in fresh BSS and initialized
   in the materialized image.
3. The candidate writes that object.
4. A fresh Android launch proves a zero-argument constructor ABI.

Record the matrix with:

```powershell
python <skill-dir>\scripts\aprotect_object_diff.py `
  --elf rebuild\inner.memory.elf --runtime-image runtime\<case>\capture.virtual.bin `
  --va 0xOBJECT_VA --size 0xOBJECT_SIZE `
  --before rebuild\object.before.bin --after rebuild\object.after.bin `
  --out rebuild\object.diff.json

python <skill-dir>\scripts\aprotect_make_ctor_evidence.py `
  --elf rebuild\inner.memory.elf `
  --before rebuild\object.before.bin --after rebuild\object.after.bin `
  --candidate 0xCANDIDATE `
  --dataflow-trace obfuscation\candidate_trace.json `
  --fresh-launch verify\fresh_launch.json `
  --out rebuild\ctor_evidence.json

python <skill-dir>\scripts\aprotect_ctor_audit.py rebuild\inner.memory.elf `
  --candidate 0xCANDIDATE --write-evidence ctor_evidence.json `
  --before fresh_object.bin --after runtime_object.bin `
  --out rebuild\ctor_audit.json
```

Use `assets/ctor_evidence.template.json` only for same-image v2 diagnostic
evidence. A constructor observation made on a dynamically restored image uses
the v3 chain represented by `assets/ctor_evidence.v3.template.json`: a
base-to-observed image bridge, device-side SHA records, entry/write-after/RET
breakpoint probes, a bounded `ADRP -> LDR relocation slot -> store` proof,
the sectionless relocation query, and a fresh process/maps/code-snapshot
record. Build it with `aprotect_ctor_v3_evidence.py`; it recomputes every
referenced hash and refuses an image bridge whose runtime code bytes or map
offsets do not match the observed ELF.

```powershell
python <skill-dir>\scripts\aprotect_query_relocations.py rebuilt\observed.elf `
  --target-va 0xRELOCATION_SLOT --target-va 0xINIT_ARRAY_SLOT `
  --out ctor\relocations.json

python <skill-dir>\scripts\aprotect_ctor_store_path.py `
  --elf rebuilt\observed.elf --candidate 0xCANDIDATE `
  --slot-page-pc 0xADRP_PC --slot-load-pc 0xLDR_PC `
  --write-pc 0xSTORE_PC --after-write-pc 0xNEXT_PC `
  --relocation-slot-va 0xRELOCATION_SLOT --out ctor\store_path.json

python <skill-dir>\scripts\aprotect_ctor_probe.py `
  --uninstrumented-elf rebuilt\observed.elf --patched-elf ctor\entry.brk.elf `
  --patch-report ctor\entry.patch.json --patched-remote-sha256 device\entry.sha256 `
  --logcat device\entry.logcat --exit-status device\entry.exit `
  --expected-pc 0xCANDIDATE --device-path /data/local/tmp/entry.brk.elf `
  --out ctor\entry.probe.json
```

Run one probe at the entry, one immediately after the proven store, and one
at the returned `RET`. Then call `aprotect_ctor_v3_evidence.py` with those
three probe files, the image bridge, store-path proof, relocation query,
the hash-bound `aprotect_object_diff.py` report, object snapshots, and fresh
process records; pass its output to
`aprotect_ctor_audit.py`. The v3 audit is bound to the base ELF while the
bridge binds the observed dynamic image. `aprotect_verify.py` also requires
the final dynamic output SHA-256 to equal the bridge's observed-image SHA-256.
Missing, stale, unbound, or different-VA evidence yields `CTOR_REQUIRED`.

Read `references/aarch64-obfuscation-evidence.md` and
`references/dynamic-link-and-constructors.md` for the false-address and VM
decision rules.

### 5. Verify and Run on Device

Run artifact validation before any optional patch work:

```powershell
python <skill-dir>\scripts\aprotect_verify.py `
  --static-report static\report.json `
  --dynamic-report rebuild\inner.dynamic.elf.dynamic.json `
  --elf rebuild\inner.dynamic.elf `
  --runtime-gate rebuild\runtime_gate.json `
  --memory-rebuild-report rebuild\inner.memory.elf.rebuild.json `
  --ctor-audit rebuild\ctor_audit.json `
  --out verify\verify.json
```

Then capture fresh stdout, stderr, exit status, logcat, maps, and application
state on an Android device. A linker launch or an unrelated prompt alone is
not an application-path success. For an interactive program, the expected
prompt plus a stable blocked input read is a valid checkpoint when the test
records the open stdin condition and process identity.

## Variant Routing

Read `references/variant-routing.md` when MSFT magic/version, descriptor
validation, or the A-Protector VMA profile does not match. Route to a
fake-load, modified-UPX, custom VM, or generic ELF workflow only after the
current sample has that format's evidence. Read
`references/allvm-source-boundaries.md` when source correlation is used.

## Optional Local Auth Continuation

Begin this branch only after `DEVICE_APP_PATH_VALID`. Reuse
`elf-local-auth-patcher` for guarded byte patches, APK replacement, signing,
and device evidence. Read `references/local-auth-continuation.md` first.

Create hash-bound device evidence and a rebased v2 contract from the physical
regression artifacts before running the gate. This helper records facts; it
does not approve a patch or replace the result-contract analysis:

```powershell
python <skill-dir>\scripts\aprotect_make_auth_evidence.py `
  --analysis-run run-001 --repaired-elf rebuild\inner.dynamic.elf `
  --verify verify\verify.json --stdout verify\device\stdout.txt `
  --stderr verify\device\stderr.txt --maps verify\device\maps.txt `
  --logcat verify\device\logcat.txt --checkpoint APP_CHECKPOINT `
  --exit-status 0 --fresh-process `
  --out-device verify\device_evidence.json `
  --out-contract auth\local_auth_contract.json
```

Fill the result producer, consumers, ownership, initialization, and lifecycle
fields in that contract from current-build evidence. Add the matching
`--worker-retry`, `--target-attach`, or `--overlay-lifecycle` and `--require-*`
flags when the continuation requires those physical checks.

Record the device result and the filled result/lifecycle contract, then run
the gate before creating any patch plan:

```powershell
python <skill-dir>\scripts\aprotect_auth_gate.py `
  --verify verify\verify.json `
  --device-evidence verify\device_evidence.json `
  --contract auth\local_auth_contract.json `
  --out auth\gate.json
```

Only `AUTH_OPTIONAL_READY` enters `elf-local-auth-patcher`. The gate reopens
the runtime gate and the supported v2 or native-v1 memory-rebuild report,
accepts a revalidated v2 or bridge-backed v3 constructor audit, binds runtime
bytes to the rebuilt ELF and dynamic input, then binds the verify report,
device bundle, and contract to the same repaired ELF hash. It also rehashes
stdout/stderr/maps/logcat artifact references and checks requested worker,
target-attach, and overlay lifecycle evidence.

The mandatory order is:

```text
result producer -> result consumer -> preflight context -> ownership cleanup
-> heartbeat worker -> target monitor / overlay lifecycle
```

Construct a success-shaped result object and preserve all required context
initialization. Do not flip a failure branch without tracing its downstream
contract.

## Parallel Work

Use no more than three workers plus a coordinator:

| Worker | Scope | Required handoff |
| --- | --- | --- |
| `container_static` | Container layout, MSFT, bounded stage-2 validation. | `static/report.json`, `stage2/stage2_validation.json`, and an explicit static continuation. |
| `runtime_capture` | Android dumper, maps, VMA selection, virtual image. | `runtime/<case>/capture.manifest.json`, `capture_host.manifest.json`, and read-statistics proof. |
| `obfuscation_source` | Indirect-target proof, fake-address rejection, source-boundary notes. | Candidate evidence matrix, never a copied VA table. |
| coordinator | Rebuild, dynamic restore, ctor audit, and device regression. | One run manifest with matching hashes. |

Assign each worker a unique output directory. Verify every cross-worker hash
before consuming its artifact.

## Resources

- `scripts/aprotect_autorun.py`: fast hash-bound ELF/profile/route triage that
  creates the initial run manifest and invokes static extraction only for a
  proven profile route.
- `scripts/aprotect_workflow.py`: orchestration, environment doctor, static,
  rebuild, dynamic, full, and structural verification flow.
- `scripts/aprotect_profile.py`: profile-driven pre-decoder triage with
  candidate-score, ambiguity, and hash-bound override gates.
- `scripts/aprotect_unpack.py`: MSFT v3 container and stage-1 analyzer.
- `scripts/aprotect_stage2_validate.py`: strict descriptor-level stage-2 gate.
- `scripts/repair_memory_elf.py`: retained-PHDR runtime image rebuild.
- `scripts/build_runtime_template_rebuilder.ps1`: builds the generic Android
  PT_LOAD template rebuilder for proven nested-loader compatibility cases.
- `scripts/validate_runtime_template.py`: validates template/header retention
  and confines runtime materialization differences to PT_LOAD ranges.
- `scripts/restore_dynamic_elf.py`: MSFT-backed PT_DYNAMIC reconstruction.
- `scripts/aprotect_object_diff.py`: reproducible fresh-BSS versus
  materialized-object snapshots from current ELF and runtime bytes.
- `scripts/aprotect_make_ctor_evidence.py`: hash-bound v2 structured evidence
  assembly from current snapshots, trace, and fresh-launch artifacts.
- `scripts/aprotect_ctor_image_bridge.py`: base-to-observed ELF chain, device
  SHA, PT_LOAD code equivalence, and optional runtime code/map proof.
- `scripts/aprotect_ctor_probe.py`: hash-bound Android AArch64 BRK observation.
- `scripts/aprotect_ctor_store_path.py`: bounded ADRP/LDR/store relocation-path
  proof with Capstone.
- `scripts/aprotect_query_relocations.py`: program-header dynamic relocation
  query for sectionless ELF files.
- `scripts/aprotect_ctor_v3_evidence.py`: cross-image constructor evidence
  builder and revalidator.
- `scripts/aprotect_ctor_audit.py`: constructor evidence matrix.
- `scripts/aprotect_verify.py`: cross-stage artifact verification.
- `scripts/aprotect_auth_gate.py`: optional local-auth entry gate binding the
  repaired ELF, device evidence, and result/lifecycle contract.
- `scripts/aprotect_make_auth_evidence.py`: hash-bound v2 device-evidence and
  local-auth-contract input builder from physical stdout, stderr, maps, and
  logcat artifacts; it never grants auth readiness by itself.
- `scripts/xg_elf_tool.py`: guarded ELF/APK patch and device helper.
- `scripts/build_android_dumper.ps1` and `capture_android_aprotect.ps1`:
  Android NDK build and capture helpers.
- `assets/android-ndk/`: AArch64 Android dumper source and reference binary.
- `assets/android-ndk/jni/src/RuntimeTemplateRebuild.cpp`: generic AArch64
  runtime-to-template PT_LOAD rebuilder, separate from the strict
  A-Protector VMA-layout dumper.
- `assets/profiles/a-protector-msft-v3.json`: reusable format profile with no
  sample-specific override values.
- `assets/ctor_evidence.template.json`: hash-bound constructor evidence contract.
- `assets/ctor_evidence.v3.template.json`: bridge-backed cross-image
  constructor evidence contract.
- `assets/local_auth_contract.template.json`: optional result/lifecycle audit manifest.
- `assets/device_evidence.template.json`: fresh Android application-path
  evidence manifest consumed by the optional auth gate.
- `references/aprotect-msft-v3.md`: validated profile and decoder boundary.
- `references/runtime-reconstruction.md`: map selection and ELF rebuilding.
- `references/dynamic-link-and-constructors.md`: linker and ctor recovery.
- `references/aarch64-obfuscation-evidence.md`: flattened-CFG, fake-address,
  and virtualization analysis rules.
- `references/variant-routing.md`: future-variant decision tree.
- `references/profile-contract.md`: profile schema, evidence requirements,
  and current-input override binding.
- `references/local-auth-continuation.md`: optional post-repair auth path.
- `references/agent-orchestration.md`: evidence handoff contract.
- `references/allvm-source-boundaries.md`: source correlation limits.

