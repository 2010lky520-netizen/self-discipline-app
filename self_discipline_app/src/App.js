import React, { useEffect, useState } from "react";

export default function App() {
  const initial = [
    { id: 1, text: "早起喝水", done: false },
    { id: 2, text: "10分钟热身", done: false },
    { id: 3, text: "阅读30分钟", done: false },
  ];

  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("sd_tasks_v1");
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("sd_tasks_v1", JSON.stringify(tasks));
    } catch (e) {}
  }, [tasks]);

  function addTask(e) {
    e && e.preventDefault();
    const t = input.trim();
    if (!t) return;
    const id = Date.now();
    setTasks((s) => [{ id, text: t, done: false }, ...s]);
    setInput("");
  }

  function removeTask(id) {
    setTasks((s) => s.filter((x) => x.id !== id));
  }

  function toggleDone(id) {
    setTasks((s) => s.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  }

  function clearAll() {
    if (confirm("确定清除所有任务吗？此操作不可逆。")) setTasks([]);
  }

  return (
    <div className="app-root">
      <style>{\`
        :root{--mint1:#C8FACC;--mint2:#87E6B4;--mint3:#2DB26A;--deep:#0B7C47}
        *{box-sizing:border-box}
        body,html,#root{height:100%}
        .app-root{min-height:100vh;display:flex;flex-direction:column;background:linear-gradient(180deg,var(--mint1),var(--deep));font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial}
        header{display:flex;align-items:center;justify-content:space-between;padding:18px 18px 6px;color:white}
        .title{font-size:20px;font-weight:700;letter-spacing:0.6px}
        .add-btn{background:transparent;border:2px solid rgba(255,255,255,0.18);padding:6px 10px;border-radius:10px;color:white;display:inline-flex;align-items:center;gap:8px}

        main{flex:1;padding:18px}
        .card{background:rgba(255,255,255,0.92);border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 6px 18px rgba(11,124,71,0.12)}
        form.add{display:flex;gap:8px}
        .input{flex:1;padding:10px;border-radius:10px;border:1px solid #e6e6e6;font-size:15px}
        .primary{background:var(--mint3);color:white;border:none;padding:10px 12px;border-radius:10px;font-weight:600}

        .task{display:flex;align-items:center;justify-content:space-between;padding:10px 6px;border-radius:10px}
        .left{display:flex;align-items:center;gap:10px}
        .badge{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:20px;background:linear-gradient(135deg,var(--mint2),var(--mint3));color:white}
        .text{font-size:16px}
        .text.done{opacity:0.5;text-decoration:line-through}
        .controls{display:flex;gap:10px;align-items:center}
        .icon-btn{background:transparent;border:1px solid rgba(0,0,0,0.06);padding:8px;border-radius:8px}

        nav.bottom{display:flex;justify-content:space-around;padding:12px;background:linear-gradient(90deg,rgba(11,124,71,0.95),rgba(23,100,60,0.95));color:white}
        .nav-col{display:flex;flex-direction:column;align-items:center;font-size:13px}

        @media(min-width:720px){.app-root{max-width:720px;margin:24px auto;border-radius:18px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.12)}}
      \`}</style>

      <header>
        <div className="title">源泉自律</div>
        <div>
          <button className="add-btn" onClick={() => window.scrollTo({ top: 9999, behavior: "smooth" })}>
            ＋ 新任务
          </button>
        </div>
      </header>

      <main>
        <div className="card">
          <form className="add" onSubmit={addTask}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="写下你要做的事，例如：跑步20分钟"
              className="input"
            />
            <button type="submit" className="primary">添加</button>
          </form>
        </div>

        <div className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
            <div style={{fontWeight:700}}>今日任务</div>
            <div style={{fontSize:13,color:'#666'}}>{tasks.length} 项</div>
          </div>

          {tasks.length === 0 && (
            <div style={{padding:18,color:'#666'}}>当前没有任务。你可以右上角添加第一个任务。</div>
          )}

          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {tasks.map((t) => (
              <div key={t.id} className="task" style={{background:t.done? 'linear-gradient(90deg, rgba(11,124,71,0.06), rgba(11,124,71,0.02))' : 'transparent'}}>
                <div className="left">
                  <div className="badge">{t.text[0] || '✓'}</div>
                  <div>
                    <div className={\`text ${t.done ? 'done' : ''}\`}>{t.text}</div>
                    <div style={{fontSize:12,color:'#888',marginTop:6}}>{new Date(t.id).toLocaleString()}</div>
                  </div>
                </div>
                <div className="controls">
                  <button className="icon-btn" onClick={() => toggleDone(t.id)}>
                    {t.done ? '✔ 已完成' : '标记完成'}
                  </button>
                  <button className="icon-btn" onClick={() => removeTask(t.id)}>删除</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{display:'flex',justifyContent:'flex-end',marginTop:12}}>
            <button className="icon-btn" onClick={clearAll}>清除全部</button>
          </div>
        </div>
      </main>

      <nav className="bottom">
        <div className="nav-col">
          <div style={{fontSize:20}}>🏠</div>
          <div>主页</div>
        </div>
        <div className="nav-col">
          <div style={{fontSize:20}}>📊</div>
          <div>统计</div>
        </div>
        <div className="nav-col">
          <div style={{fontSize:20}}>⚙️</div>
          <div>设置</div>
        </div>
      </nav>
    </div>
  );
}
