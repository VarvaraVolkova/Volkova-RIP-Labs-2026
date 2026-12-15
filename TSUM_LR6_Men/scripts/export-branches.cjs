// Создаёт отдельный локальный Git-репозиторий. Существующий репозиторий не изменяет.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname,'..');
const dest = path.join(root,'branches-output');
function run(command,args,cwd=root) { return execFileSync(command,args,{cwd,stdio:'inherit'}); }
function git(...args) { run('git',args,dest); }
function copy(name) { fs.cpSync(path.join(root,name),path.join(dest,name),{recursive:true}); }
function write(name,data) { fs.writeFileSync(path.join(dest,name),typeof data==='string'?data:JSON.stringify(data,null,2)+'\n'); }
function commit(message) { git('add','-A'); git('-c','user.name=TSUM Lab','-c','user.email=tsum-lab@example.invalid','commit','-m',message); }
if (fs.existsSync(dest)) { console.error('Папка branches-output уже существует. Переименуйте её перед повторным экспортом.'); process.exit(1); }
run(process.execPath,[path.join(root,'node_modules/vite/bin/vite.js'),'build','--config','vite.config.mjs']);
if (!fs.existsSync(path.join(root,'public/assets/bundle.js'))) throw new Error('Сборка bundle.js не найдена');
fs.mkdirSync(dest); git('init','-b','lab6');
copy('frontend'); copy('vite.config.mjs'); copy('PHOTO-SOURCES.md');
write('package.json',{name:'tsum-lab6-source',private:true,scripts:{dev:'vite --config vite.config.mjs',build:'vite build --config vite.config.mjs',preview:'vite preview --config vite.config.mjs'},dependencies:{three:'0.160.0'},devDependencies:{vite:'^6.3.5'}});
write('.gitignore','node_modules/\n/public/\n');
write('README.md','ЛР 6: исходники фронтенда. npm install, npm run build. Для dev нужен запущенный API на порту 3000. Результат сборки в public не коммитится.\n');
commit('ЛР 6: fetch, Promise и Vite — исходники');
git('switch','--orphan','lab4');
copy('src'); copy('public'); copy('postman'); copy('PHOTO-SOURCES.md');
write('package.json',{name:'tsum-lab4-server',private:true,scripts:{start:'node src/index.js'},dependencies:{express:'^5.1.0'}});
write('.gitignore','node_modules/\n.env\n');
write('README.md','ЛР 4: Express и готовый bundle ЛР 6. npm install, npm start, http://localhost:3000. Исходников фронтенда в этой ветке нет.\n');
commit('ЛР 4: API и собранный frontend');
console.log('Готово: branches-output, локальные ветки lab4 и lab6. Текущая ветка lab4.');
