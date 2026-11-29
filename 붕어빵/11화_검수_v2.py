# -*- coding: utf-8 -*-
# 오늘의 은인 11화 「동전 천 이백 원」 영상 검수 (컴퓨터에서 실행)
# 필요한 것: 파이썬 3, ffmpeg (ffmpeg.exe가 PATH에 있거나 아래 FFMPEG에 경로를 적기)
# 실행: python 11화_검수.py
import os,sys,json,re,subprocess,glob,shutil
HOME=os.path.expanduser("~")
SRC=os.path.join(HOME,"Downloads","오늘의은인_11화_동전천이백원","영상")
if not os.path.isdir(SRC): SRC=os.path.join(HOME,"다운로드","오늘의은인_11화_동전천이백원","영상")
OUT=os.path.join(os.path.dirname(SRC),"검수결과_v2")
FFMPEG=shutil.which("ffmpeg") or r"C:\ffmpeg\bin\ffmpeg.exe"
FFPROBE=shutil.which("ffprobe") or FFMPEG.replace("ffmpeg.exe","ffprobe.exe")
CUTS=[{"no": 1, "len": 4, "who": "M", "line": "할아버지, 동전 세지 말고 좀 비켜요."}, {"no": "02-1", "len": 3, "who": "-", "line": ""}, {"no": "02-2", "len": 3, "who": "D", "line": ""}, {"no": 4, "len": 3, "who": "M", "line": "사장님, 만 원어치요. 빨리요."}, {"no": 5, "len": 3, "who": "S", "line": "손님, 이분 먼저 오셨어요."}, {"no": 6, "len": 4, "who": "M", "line": "하, 동전으로 붕어빵 사는 사람도 있네."}, {"no": 7, "len": 7, "who": "D", "line": "천… 이백 원. 사장님, 한 마리만도 되나요?"}, {"no": 8, "len": 4, "who": "M", "line": "아, 진짜. 한 마리 파는 데가 어딨어요?"}, {"no": 9, "len": 5, "who": "D", "line": "그렇죠. 오늘 일을 공쳐서, 내가 주책이네요."}, {"no": 10, "len": 6, "who": "S", "line": "아저씨, 잠깐만요. 이 틀 손잡이 부러진 거 보이죠?"}, {"no": 11, "len": 2, "who": "D", "line": "손잡이요?"}, {"no": 12, "len": 5, "who": "S", "line": "여기서 나온 건 찌그러져서 못 팔아요. 이거 가져가요."}, {"no": 13, "len": 4, "who": "D", "line": "어? 이건 멀쩡한 건데…"}, {"no": 14, "len": 4, "who": "S", "line": "내 눈엔 다 찌그러졌어요. 넣어 둬요."}, {"no": 15, "len": 3, "who": "-", "line": ""}, {"no": 16, "len": 4, "who": "D", "line": "사장님, 그 손잡이 고무줄로 감았네요?"}, {"no": 17, "len": 3, "who": "S", "line": "수리 맡기면, 몇 만 원 달래서요."}, {"no": 18, "len": 3, "who": "D", "line": "잠깐만 줘 봐요."}, {"no": 19, "len": 4, "who": "M", "line": "아, 제 붕어빵은요? 저 바쁘다니까요."}, {"no": 20, "len": 3, "who": "-", "line": ""}, {"no": 21, "len": 5, "who": "M", "line": "한성중공업… 명장? 혹시, 김덕수 명장님이세요?"}, {"no": 22, "len": 3, "who": "D", "line": "오래전 얘기예요."}, {"no": 23, "len": 4, "who": "M", "line": "저희 회사 로비에, 명장님 사진 걸려 있어요."}, {"no": 24, "len": 2, "who": "S", "line": "사진이요?"}, {"no": 25, "len": 4, "who": "M", "line": "배 만드는 용접만, 사십 년 하신 분이에요."}, {"no": 26, "len": 3, "who": "M", "line": ""}, {"no": 27, "len": 3, "who": "M", "line": "아까는… 제가—"}, {"no": 28, "len": 4, "who": "D", "line": "명장도, 일 공치면 동전 세요."}, {"no": 29, "len": 4, "who": "-", "line": ""}, {"no": 30, "len": 3, "who": "D", "line": "이제 평생 안 부러져요."}, {"no": 31, "len": 4, "who": "S", "line": "아이고, 이걸 어떻게 갚아요…"}, {"no": 32, "len": 4, "who": "D", "line": "붕어빵 여섯 마리 값이에요. 셈 끝났어요."}, {"no": 33, "len": 3, "who": "S", "line": "그럼 이 동전은 뭐예요?"}, {"no": 34, "len": 3, "who": "D", "line": "아… 그건—"}, {"no": 35, "len": 4, "who": "-", "line": ""}, {"no": 36, "len": 3, "who": "M", "line": "사장님, 이 컵 여기 두세요."}, {"no": 37, "len": 4, "who": "M", "line": "주머니 가벼운 분 오시면, 여기서 내 주세요."}, {"no": 38, "len": 4, "who": "S", "line": "동전으로 붕어빵 사는 사람도 있다면서요?"}, {"no": 39, "len": 3, "who": "M", "line": "…네. 오늘부터 저도요."}, {"no": 40, "len": 5, "who": "-", "line": ""}]
os.makedirs(OUT,exist_ok=True)
def run(args):
    r=subprocess.run(args,capture_output=True,text=True,encoding="utf-8",errors="ignore");return (r.stderr or "")+(r.stdout or "")
def key_of(c):return "V"+(str(c["no"]).zfill(2) if isinstance(c["no"],int) else c["no"])
files={}
for f in glob.glob(os.path.join(SRC,"*.mp4")):
    files[os.path.basename(f).split("_")[0]]=f
report=[];segs=[];edit_rows=[];prev_last=None;prev_key=None;prev_y=None
for c in CUTS:
    k=key_of(c);f=files.get(k)
    if not f and k in("V02-1","V02-2") and "V02" in files and "V02-1" not in files: f=files["V02"] if k=="V02-1" else files.get("V03")
    if not f: report.append(dict(cut=k,missing=True));continue
    print("검수 중",k)
    pr=json.loads(subprocess.run([FFPROBE,"-v","quiet","-print_format","json","-show_streams","-show_format",f],capture_output=True,text=True,encoding="utf-8").stdout)
    dur=float(pr["format"]["duration"]);has_a=any(s["codec_type"]=="audio" for s in pr["streams"])
    crops=re.findall(r"crop=\S+",run([FFMPEG,"-i",f,"-vf","cropdetect=24:2:0","-t","2","-f","null","-"]));crop=crops[-1] if crops else "crop=iw:ih:0:0"
    # 0.5초마다 캡처 모음 (한 장)
    n=int(dur*2)+1;rows=(n+7)//8
    run([FFMPEG,"-y","-i",f,"-vf",f"fps=2,scale=160:-1,tile=8x{rows}","-frames:v","1",os.path.join(OUT,f"{k}_모음.jpg")])
    # 장면이 갑자기 바뀌는 곳
    jumps=[round(float(x),2) for x in re.findall(r"pts_time:([\d.]+)",run([FFMPEG,"-i",f,"-vf","select='gt(scene,0.30)',showinfo","-f","null","-"]))]
    # 소리 크기 0.25초마다
    loud=[]
    if has_a:
        a=run([FFMPEG,"-i",f,"-af","aresample=44100,asetnsamples=n=11025:p=0,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level","-f","null","-"])
        rms=[(-90.0 if "inf" in x else float(x)) for x in re.findall(r"RMS_level=(\S+)",a)];on=None
        for i,r in enumerate(rms+[-90]):
            t=i*0.25
            if r>-32 and on is None:on=t
            if r<=-32 and on is not None:
                if t-on>=0.5:loud.append([on,t])
                on=None
    # 이음새: 앞 컷 끝 / 이 컷 처음, 밝기
    first=os.path.join(OUT,f"_{k}_처음.jpg");last=os.path.join(OUT,f"_{k}_끝.jpg")
    run([FFMPEG,"-y","-ss","0.05","-i",f,"-frames:v","1","-vf",crop+",scale=240:-1",first])
    run([FFMPEG,"-y","-ss",str(max(c["len"]-0.1,0)),"-i",f,"-frames:v","1","-vf",crop+",scale=240:-1",last])
    y=re.findall(r"YAVG:([\d.]+)",run([FFMPEG,"-ss","0.05","-i",f,"-frames:v","1","-vf","signalstats,metadata=print","-f","null","-"]))
    seam=None
    if prev_last and os.path.exists(first):
        pair=os.path.join(OUT,f"이음새_{prev_key}_{k}.jpg")
        run([FFMPEG,"-y","-i",prev_last,"-i",first,"-filter_complex","[0][1]scale2ref[a][b];[a][b]hstack",pair])
        seam=dict(pair=os.path.basename(pair))
    # 편집 길이만큼 자른 조각 (검은 띠 제거)
    seg=os.path.join(OUT,f"_seg_{k}.mp4")
    st,ln=0.0,float(c["len"])
    sp=[s for s in loud if s[0]<6.5]
    if c["line"] and sp:
        st=max(0.0,sp[0][0]-0.25);en=min(dur,sp[-1][1]+0.35);ln=round(en-st,2)
    edit_rows.append([k,os.path.basename(f),f"{st:.2f}",f"{st+ln:.2f}",f"{ln:.2f}",c["line"]])
    run([FFMPEG,"-y","-ss",f"{st:.2f}","-i",f,"-t",f"{ln:.2f}","-vf",crop+",scale=-2:1280,crop=720:1280,setsar=1,fps=30","-af","aresample=44100","-ac","2","-c:v","libx264","-preset","veryfast","-crf","26","-c:a","aac",seg])
    if os.path.exists(seg):segs.append(seg)
    report.append(dict(cut=k,file=os.path.basename(f),dur=round(dur,2),edit_len=c["len"],line=c["line"],audio=has_a,crop=crop,loud=loud,scene_jumps=jumps,brightness=y[0] if y else None,seam_from_prev=seam))
    prev_last,prev_key=last,k
# 이어 붙인 미리보기 (작은 크기)
if segs:
    lst=os.path.join(OUT,"_list.txt")
    with open(lst,"w",encoding="utf-8") as fh: fh.write("".join("file '"+s.replace("\\","/")+"'\n" for s in segs))
    full=os.path.join(OUT,"_full.mp4");run([FFMPEG,"-y","-f","concat","-safe","0","-i",lst,"-c","copy",full])
    run([FFMPEG,"-y","-i",full,"-vf","scale=360:640","-c:v","libx264","-crf","30","-c:a","aac","-b:a","64k",os.path.join(OUT,"미리보기_이어붙임_작게.mp4")])
import csv
with open(os.path.join(OUT,"편집표_자르기.csv"),"w",encoding="utf-8-sig",newline="") as fh:
    w=csv.writer(fh);w.writerow(["컷","파일","시작(초)","끝(초)","길이","대사"]);w.writerows(edit_rows)
json.dump(report,open(os.path.join(OUT,"검수.json"),"w",encoding="utf-8"),ensure_ascii=False,indent=1)
for p in glob.glob(os.path.join(OUT,"_*")):
    try: os.remove(p)
    except Exception: pass
print("끝. 결과 폴더:",OUT)
print("없는 컷:",[r["cut"] for r in report if r.get("missing")])
