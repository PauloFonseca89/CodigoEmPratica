import json, pathlib, subprocess, shutil, os
data=json.loads(pathlib.Path('/input/cases.json').read_text())
source=pathlib.Path('/input/submission.txt').read_text()
outputs=[]
for index,test in enumerate(data['cases']):
    work=pathlib.Path('/work')/str(index)
    work.mkdir()
    try:
        lab=work/'laboratorio' if data['engine']=='shell' else work
        lab.mkdir(exist_ok=True)
        for name in test.get('directories',[]):
            target=lab/name
            if not target.resolve().is_relative_to(lab.resolve()): raise ValueError('Pasta fora do caso.')
            target.mkdir(parents=True,exist_ok=True)
        for name,content in test.get('files',{}).items():
            target=lab/name
            if target.resolve().is_relative_to(lab.resolve()):
                target.parent.mkdir(parents=True,exist_ok=True);target.write_text(content)
            else: raise ValueError('Fixture fora da pasta do caso.')
        original_inodes={name:(lab/name).stat().st_ino for name in test.get('files',{})}
        for name,mode in test.get('modes',{}).items():
            target=lab/name
            if not target.resolve().is_relative_to(lab.resolve()): raise ValueError('Modo fora do caso.')
            target.chmod(mode)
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
            result=subprocess.run(['sh',str(work/'solucao.sh')],cwd=lab,capture_output=True,text=True,timeout=5)
            if result.returncode:
                message=result.stderr[-1200:]
                if 'Permission denied' in message: message='Permissão negada: confere os bits do ficheiro e o acesso à pasta.\n'+message
                raise ValueError(message)
            directory_modes={name:(lab/name).stat().st_mode & 0o777 for name in test.get('directories',[])}
            for name,mode in directory_modes.items(): (lab/name).chmod(mode|0o700)
            for name,content in test.get('files',{}).items():
                target=lab/name
                if target.is_symlink() or target.stat().st_ino!=original_inodes[name]: raise ValueError('O ficheiro foi substituído; conserva o original e altera só as permissões.')
                # O controlador restaura o modo após verificar bytes, incluindo casos sem r.
                mode=target.stat().st_mode & 0o777
                try:
                    target.chmod(mode|0o400)
                    if target.read_text()!=content: raise ValueError('O conteúdo foi alterado; o contrato só permite mudar permissões.')
                finally: target.chmod(mode)
            for name,mode in directory_modes.items(): (lab/name).chmod(mode)
            if test.get('observeStdout'):
                outputs.append({'status':'ok','actual':result.stdout.removesuffix('\n')});continue
            (work/'runner.py').write_text('saida='+repr(result.stdout)+'\n'+test['harness'])
            command=['python3',str(work/'runner.py')]
        else: raise ValueError('Perfil desconhecido.')
        result=subprocess.run(command,cwd=lab,capture_output=True,text=True,timeout=5)
        if result.returncode:outputs.append({'status':'runtime','message':result.stderr[-1800:]})
        else:outputs.append({'status':'ok','actual':result.stdout if data['engine']=='java' else result.stdout.removesuffix('\n')})
    except subprocess.TimeoutExpired:outputs.append({'status':'timeout','message':'Tempo limite no compilador ou programa.'})
    except Exception as error:outputs.append({'status':'runtime','message':str(error)[:1200]})
print(json.dumps(outputs))
