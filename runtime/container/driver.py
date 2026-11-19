import json, pathlib, subprocess, shutil, os
data=json.loads(pathlib.Path('/input/cases.json').read_text())
source=pathlib.Path('/input/submission.txt').read_text()
outputs=[]
for index,test in enumerate(data['cases']):
    work=pathlib.Path('/work')/str(index)
    work.mkdir()
    try:
        for name,content in test.get('files',{}).items():
            target=work/name
            if target.resolve().is_relative_to(work.resolve()):
                target.parent.mkdir(parents=True,exist_ok=True);target.write_text(content)
            else: raise ValueError('Fixture fora da pasta do caso.')
        if data['engine']=='java':
            (work/'Solucao.java').write_text(source)
            (work/'Runner.java').write_text('import java.util.*;import java.util.function.*;public class Runner { public static void main(String[] args) throws Exception { '+test['harness']+' } }')
            compiled=subprocess.run(['javac','--release','21','Solucao.java','Runner.java'],cwd=work,capture_output=True,text=True,timeout=10)
            if compiled.returncode:
                outputs.append({'status':'syntax','message':compiled.stderr[-1800:]});continue
            command=['java','-Xmx96m','-XX:ActiveProcessorCount=1','-cp','.','Runner']
        elif data['engine']=='maven':
            shutil.copy('/opt/project/pom.xml',work/'pom.xml')
            main=work/'src/main/java';main.mkdir(parents=True)
            tests=work/'src/test/java';tests.mkdir(parents=True)
            (main/'Solucao.java').write_text(source)
            (tests/'ContratoTest.java').write_text(test['harness'])
            result=subprocess.run(['mvn','-o','-B','-Dmaven.repo.local=/opt/m2','-Duser.home=/work','test'],cwd=work,capture_output=True,text=True,timeout=25)
            outputs.append({'status':'ok','actual':'true'} if result.returncode==0 else {'status':'runtime','message':(result.stdout+result.stderr)[-2500:]})
            continue
        elif data['engine']=='python':
            (work/'solucao.py').write_text(source)
            (work/'runner.py').write_text('from solucao import *\n'+test['harness'])
            command=['python3','runner.py']
        elif data['engine']=='shell':
            (work/'solucao.sh').write_text(source)
            result=subprocess.run(['sh','solucao.sh'],cwd=work,capture_output=True,text=True,timeout=5)
            if result.returncode: raise ValueError(result.stderr[-1200:])
            for name,content in test.get('files',{}).items():
                if (work/name).read_text()!=content: raise ValueError('O ficheiro sintético foi alterado ou substituído; o contrato só permite mudar permissões.')
            (work/'runner.py').write_text(test['harness'])
            command=['python3','runner.py']
        else: raise ValueError('Perfil desconhecido.')
        result=subprocess.run(command,cwd=work,capture_output=True,text=True,timeout=5)
        if result.returncode:outputs.append({'status':'runtime','message':result.stderr[-1800:]})
        else:outputs.append({'status':'ok','actual':result.stdout if data['engine']=='java' else result.stdout.removesuffix('\n')})
    except subprocess.TimeoutExpired:outputs.append({'status':'timeout','message':'Tempo limite no compilador ou programa.'})
    except Exception as error:outputs.append({'status':'runtime','message':str(error)[:1200]})
print(json.dumps(outputs))
