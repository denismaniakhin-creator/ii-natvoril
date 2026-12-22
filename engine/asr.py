import subprocess,glob,sys,numpy as np,sherpa_onnx as so
a=glob.glob('voices/sherpa-onnx-nemo-ctc-giga*')[0]
rec=so.OfflineRecognizer.from_nemo_ctc(model=a+'/model.int8.onnx',tokens=a+'/tokens.txt',num_threads=2,feature_dim=64)
f=sys.argv[1]
for r_ in sys.argv[2:]:
    s,t=r_.split('+')
    r=subprocess.run(['ffmpeg','-loglevel','error','-ss',s,'-t',t,'-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    q=rec.create_stream();q.accept_waveform(16000,np.frombuffer(r,np.float32));rec.decode_stream(q);print(f,s,q.result.text)
