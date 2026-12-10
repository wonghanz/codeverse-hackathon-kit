// Mochi Bot rules. Same checks as Bot Mochi in the CodeVerse app.
// Pure functions: they read text and return a checklist. No code from pull requests is ever run.
const BLANKS = ['WHO', 'WHAT', 'WHERE', 'WHEN', 'BECAUSE'];

function section(md, title) {
  const m = new RegExp('^##\\s*' + title + '[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))', 'mi').exec(md);
  return m ? m[1].trim() : '';
}

function checkReadme(md, branch) {
  const blanks = {};
  for (const b of BLANKS) {
    const m = new RegExp('^\\|\\s*' + b + '\\s*\\|\\s*(.*?)\\s*\\|\\s*$', 'mi').exec(md);
    blanks[b] = m ? m[1].trim() : '';
  }
  const missing = BLANKS.filter(b => !blanks[b]);
  const link = (/\*\*Live link:\*\*\s*(\S+)/i.exec(md) || [])[1] || '';
  const feats = section(md, 'MVP features').split('\n').map(l => (/^\s*\d+[.)]\s*(.*)$/.exec(l) || [])[1]).filter(f => f && f.trim());
  const impact = section(md, 'Impact');
  const title = (/^#\s+(.+)$/m.exec(md) || [])[1] || '';
  const checks = [
    { ok: !!title && !/^team name$/i.test(title.trim()), msg: 'Team name in the title' },
    { ok: !missing.length, msg: 'Problem statement has all 5 blanks', fix: missing.length ? 'Fill in: ' + missing.join(', ') : '' },
    { ok: /^https?:\/\/[^\s/]+\.[^\s]+/.test(link), msg: 'Live link starts with https://', fix: 'Paste your AI Studio, Google Sites or Canvas link after **Live link:**' },
    { ok: feats.length >= 3, msg: '3 MVP features listed', fix: 'You have ' + feats.length + '. List exactly 3.' },
    { ok: feats.length <= 3, msg: 'No more than 3 features (MVP!)', fix: 'Move extra features into "next steps" for your pitch.' },
    { ok: /\d/.test(impact), msg: 'One number for impact', soft: true, fix: 'Judges trust numbers: minutes saved, people helped, % less waste.' }
  ];
  if (branch !== undefined) checks.push({ ok: /^team\/[a-z0-9-]+$/i.test(branch), msg: 'Branch is named team/<your-team-name>', soft: true, fix: 'Next time, name your branch team/your-team-name.' });
  const words = (blanks.WHO || '').toLowerCase().split(/\s+/);
  if (blanks.WHO && words.length <= 2 && /(people|everyone|students|users|public|society)/.test(blanks.WHO.toLowerCase()))
    checks.push({ ok: false, soft: true, msg: 'WHO is a specific person or group', fix: '"' + blanks.WHO + '" is a crowd. Add an age, class, job or town.' });
  return checks;
}

function checkIssue(body) {
  const field = (label) => { const m = new RegExp('###\\s*' + label + '[^\\n]*\\n+([\\s\\S]*?)(?=\\n###\\s|$(?![\\s\\S]))', 'i').exec(body || ''); const v = m ? m[1].trim() : ''; return v === '_No response_' ? '' : v; };
  const problem = field('Problem statement'), link = field('Live link'), feats = field('3 MVP features').split('\n').map(l => l.replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim()).filter(Boolean);
  return [
    { ok: !!field('Team name'), msg: 'Team name' },
    { ok: problem.split(/\s+/).length >= 12 && /because/i.test(problem), msg: 'Problem statement has all 5 blanks', fix: 'Use: WHO faces the problem of WHAT at WHERE during WHEN because BECAUSE.' },
    { ok: /^https?:\/\/[^\s/]+\.[^\s]+/.test(link), msg: 'Live link starts with https://' },
    { ok: feats.length === 3, msg: 'Exactly 3 MVP features', fix: 'You have ' + feats.length + '.' },
    { ok: /\d/.test(field('Impact')), msg: 'One number for impact', soft: true }
  ];
}

function comment(checks, who) {
  const ready = checks.every(c => c.ok || c.soft);
  const lines = checks.map(c => (c.ok ? '✅ ' : c.soft ? '💡 ' : '❌ ') + c.msg + (!c.ok && c.fix ? ': ' + c.fix : ''));
  return [
    '<!-- mochi-bot -->',
    '### 🤖 Beep boop! Mochi Bot checked your submission',
    '',
    ...lines,
    '',
    ready ? '🎉 **Ready for the judges!** Great job' + (who ? ', @' + who : '') + '.' : '🔧 Fix the ❌ items, commit again, and I’ll re-check automatically.',
    '',
    '<sub>Made with ♥ by [UMochi Squad](https://www.instagram.com/umochi.squad/) · ✅ done · ❌ needed · 💡 nice to have</sub>'
  ].join('\n');
}

module.exports = { checkReadme, checkIssue, comment };
