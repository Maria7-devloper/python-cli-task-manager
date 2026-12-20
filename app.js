const categories = ["Study", "Work", "Personal", "Health"];
let tasks = JSON.parse(localStorage.getItem("taskflow_tasks") || "[]");
let nextId = tasks.reduce((m,t)=>Math.max(m,t.id),0)+1;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const counts = () => ({total:tasks.length,done:tasks.filter(t=>t.status==="Completed").length,pending:tasks.filter(t=>t.status==="Pending").length});
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function taskHTML(t){return `<div class="task-row"><button class="task-check ${t.status==="Completed"?"checked":""}" data-toggle="${t.id}" aria-label="Toggle task status">${t.status==="Completed"?"✓":""}</button><div class="task-info"><strong>${esc(t.title)}</strong><small>#${t.id} · ${esc(t.description)}</small></div><div class="task-meta"><span class="tag">${esc(t.category)}</span><span class="status ${t.status.toLowerCase()}">${t.status}</span><button class="more-button" data-delete="${t.id}" title="Delete task">×</button></div></div>`}
function categoryHTML(){return categories.map(c=>{let n=tasks.filter(t=>t.category===c).length;let pct=tasks.length?n/tasks.length*100:0;return `<div class="category-line"><span>${c}</span><div class="bar"><span style="width:${pct}%"></span></div><strong>${n}</strong></div>`}).join("")}
function render(){
 const c=counts(), rate=c.total?Math.round(c.done/c.total*100):0;
 $("stat-total").textContent=c.total;$("stat-completed").textContent=c.done;$("stat-pending").textContent=c.pending;$("stat-rate").textContent=rate+"%";$("nav-total").textContent=c.total;
 $("ring-value").textContent=rate+"%";$("progress-ring").style.background=`conic-gradient(var(--purple) ${rate}%,#efedf5 0)`;$("legend-done").textContent=c.done;$("legend-pending").textContent=c.pending;$("category-breakdown").innerHTML=categoryHTML();
 $("recent-tasks").innerHTML=tasks.length?tasks.slice(-5).reverse().map(taskHTML).join(""):'<div class="empty-state">No tasks yet. Add your first task to get started.</div>';
 const q=$("search").value.toLowerCase(),cat=$("filter-category").value,status=$("filter-status").value;
 const filtered=tasks.filter(t=>(!q||t.title.toLowerCase().includes(q)||String(t.id)===q)&&(cat==="All"||t.category===cat)&&(status==="All"||t.status===status));
 $("all-tasks").innerHTML=filtered.length?filtered.slice().reverse().map(taskHTML).join(""):'<div class="empty-state">No matching tasks found.</div>';
 $("a-total").textContent=c.total;$("a-completed").textContent=c.done;$("a-pending").textContent=c.pending;$("a-rate").textContent=(c.total?c.done/c.total*100:0).toFixed(2)+"%";$("analyzer-categories").innerHTML=categoryHTML();
 $("analyzer-lists").innerHTML=`<div class="report-group"><h3>Pending tasks (${c.pending})</h3>${tasks.filter(t=>t.status==="Pending").map(t=>`<div class="report-item">${esc(t.title)} <span>${esc(t.category)}</span></div>`).join("")||'<div class="report-item">None</div>'}</div><div class="report-group"><h3>Completed tasks (${c.done})</h3>${tasks.filter(t=>t.status==="Completed").map(t=>`<div class="report-item done">${esc(t.title)} <span>${esc(t.category)}</span></div>`).join("")||'<div class="report-item">None</div>'}</div>`;
}
function showView(view){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$(view+"-view").classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("crumb").textContent=({dashboard:"Overview",tasks:"All tasks",analyzer:"Progress analyzer"})[view];}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
function openDialog(){$("task-dialog").showModal();$("task-title").focus()}
$("open-add").onclick=openDialog;$("open-add-2").onclick=openDialog;$("close-dialog").onclick=$("cancel-dialog").onclick=()=>$("task-dialog").close();
$("task-form").addEventListener("submit",e=>{e.preventDefault();const title=$("task-title").value.trim(),description=$("task-description").value.trim();if(!title||!description){toast("Please complete all fields.");return}tasks.push({id:nextId++,title,description,category:$("task-category").value,status:"Pending"});save();render();$("task-dialog").close();e.target.reset();toast("Task created successfully.")});
document.addEventListener("click",e=>{const toggle=e.target.closest("[data-toggle]");if(toggle){const t=tasks.find(x=>x.id===Number(toggle.dataset.toggle));if(t){t.status=t.status==="Pending"?"Completed":"Pending";save();render();toast("Task status updated.")}}const del=e.target.closest("[data-delete]");if(del){tasks=tasks.filter(t=>t.id!==Number(del.dataset.delete));save();render();toast("Task deleted.")}});
$("search").addEventListener("input",render);$("filter-category").addEventListener("change",render);$("filter-status").addEventListener("change",render);
$("export-report").onclick=()=>{const c=counts(),rate=c.total?c.done/c.total*100:0;let lines=["TASK PROGRESS REPORT",`Total tasks: ${c.total}`,`Completed tasks: ${c.done}`,`Pending tasks: ${c.pending}`,`Completion: ${rate.toFixed(2)}%`,"","TASKS",...tasks.map(t=>`#${t.id} | ${t.title} | ${t.category} | ${t.status}`)];const blob=new Blob([lines.join("\\n")],{type:"text/plain"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="task-progress-report.txt";a.click();URL.revokeObjectURL(url);toast("Report exported.")};
$("today").textContent=new Intl.DateTimeFormat("en",{weekday:"short",month:"short",day:"numeric"}).format(new Date());
render();