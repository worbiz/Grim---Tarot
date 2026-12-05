#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WWW_DIR="${1:-$ROOT/../www}"
VERSION="${VERSION:-1.0.7}"
OUT="${2:-$ROOT/build/grimtarot-${VERSION}-debug.apk}"

SDK="${ANDROID_SDK_ROOT:-/home/johndoe/Android/Sdk}"
BT="$SDK/build-tools/36.0.0"
AJAR="$SDK/platforms/android-36/android.jar"
JAVAC="/home/johndoe/tools/jdk17/bin/javac"
D8="$BT/d8"
AAPT2="$BT/aapt2"
ZIPALIGN="$BT/zipalign"
APKSIGNER="$BT/apksigner"
KS="${DEBUG_KEYSTORE:-/home/johndoe/.android/debug.keystore}"

export PATH="/home/johndoe/tools/jdk17/bin:$PATH"

WORK="$ROOT/build/work"
rm -rf "$WORK"
mkdir -p "$WORK/classes" "$WORK/gen" "$WORK/apk" "$ROOT/build"

"$AAPT2" compile --dir "$ROOT/res" -o "$WORK/res.zip"
"$AAPT2" link -o "$WORK/base.apk" -I "$AJAR" --manifest "$ROOT/AndroidManifest.xml" --java "$WORK/gen" --auto-add-overlay "$WORK/res.zip"

JAVA_FILES=$(find "$ROOT/src" -name '*.java')
"$JAVAC" -source 1.8 -target 1.8 -classpath "$AJAR" -d "$WORK/classes" $JAVA_FILES
"$D8" --min-api 24 --output "$WORK/" $(find "$WORK/classes" -name '*.class')

python3 - "$WORK" "$WWW_DIR" <<'PY'
import zipfile, os, sys
work, www = sys.argv[1], sys.argv[2]
base = os.path.join(work,'base.apk')
stage = os.path.join(work,'apk')
os.makedirs(stage, exist_ok=True)
with zipfile.ZipFile(base) as z: z.extractall(stage)
import shutil
shutil.copy(os.path.join(work,'classes.dex'), os.path.join(stage,'classes.dex'))
dst = os.path.join(stage,'assets','www')
os.makedirs(os.path.dirname(dst), exist_ok=True)
shutil.copytree(www, dst)
out = os.path.join(work,'unsigned.apk')
store_exts = {'.arsc','.png','.jpg','.jpeg','.webp','.gif','.ico'}
def store(name):
    if name=='resources.arsc': return True
    return os.path.splitext(name.lower())[1] in store_exts
with zipfile.ZipFile(out,'w') as z:
    files=[]
    for root,_,fns in os.walk(stage):
        for fn in fns:
            full=os.path.join(root,fn)
            rel=os.path.relpath(full,stage).replace(os.sep,'/')
            files.append((rel,full))
    order={'AndroidManifest.xml':0,'resources.arsc':1,'classes.dex':2}
    files.sort(key=lambda x:(order.get(x[0],10),x[0]))
    for rel,full in files:
        z.write(full,rel,compress_type=zipfile.ZIP_STORED if store(rel) else zipfile.ZIP_DEFLATED)
print('packed')
PY

"$ZIPALIGN" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"
"$APKSIGNER" sign --ks "$KS" --ks-key-alias androiddebugkey --ks-pass pass:android --key-pass pass:android --out "$OUT" "$WORK/aligned.apk"
echo "Built: $OUT"
