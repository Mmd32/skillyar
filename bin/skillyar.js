#!/usr/bin/env node

/**
 * Skillyar Unified CLI (`skillyar`)
 * Desktop-grade CLI for AI agents (Claude Code, Antigravity, Cursor, Codex)
 * and developers. Shares the exact same data model as the Desktop GUI.
 */

import http from 'node:http';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const BACKEND_URL = 'http://127.0.0.1:4949';

const args = process.argv.slice(2);
const isJson = args.includes('--json');
const isDryRun = args.includes('--dry-run');
const cleanArgs = args.filter(a => a !== '--json' && a !== '--dry-run');

function printResult(data, humanPrinter) {
  if (isJson) {
    console.log(JSON.stringify(data, null, 2));
  } else {
    humanPrinter(data);
  }
}

function printError(code, message, details = null) {
  if (isJson) {
    console.error(JSON.stringify({ ok: false, code, message, details }, null, 2));
  } else {
    console.error(`❌ [${code}] ${message}`);
    if (details) console.error(details);
  }
  process.exit(1);
}

// Execute command via python desktop engine directly if daemon not running
function runPythonCommand(commandJson) {
  const pyCode = `
import sys, json
import skillyar_desktop_engine as eng
eng.ensure_desktop_environment()

cmd = json.loads('''${JSON.stringify(commandJson)}''')
op = cmd.get("op")

try:
    if op == "status":
        print(json.dumps({"ok": True, "data": eng.get_git_backup_status()}))
    elif op == "skills_list":
        print(json.dumps({"ok": True, "data": eng.list_central_library()}))
    elif op == "skills_show":
        skills = eng.list_central_library()
        target = next((s for s in skills if s["id"] == cmd["name"] or s["name"] == cmd["name"]), None)
        if target:
            print(json.dumps({"ok": True, "data": target}))
        else:
            print(json.dumps({"ok": False, "code": "NOT_FOUND", "message": f"Skill '{cmd['name']}' not found"}))
    elif op == "skills_adopt":
        res = eng.adopt_skill_to_library(cmd.get("name"), cmd["path"])
        print(json.dumps({"ok": True, "data": res}))
    elif op == "skills_remove":
        res = eng.remove_from_library(cmd["name"], undeploy_all=True)
        print(json.dumps({"ok": True, "data": res}))
    elif op == "skills_install":
        src = cmd["source"]
        if src.startswith("http") or src.startswith("git@"):
            res = eng.import_from_git(src, cmd.get("name"))
        elif src.endswith(".zip") or src.endswith(".skill"):
            res = eng.import_from_archive(src, cmd.get("name"))
        else:
            res = eng.import_from_folder(src, cmd.get("name"))
        print(json.dumps({"ok": True, "data": res}))
    elif op == "skills_deploy":
        res = eng.deploy_skill_to_agents(cmd["name"], cmd["agents"], mode=cmd.get("mode", "copy"), overwrite=cmd.get("overwrite", False))
        print(json.dumps({"ok": True, "data": res}))
    elif op == "skills_undeploy":
        res = eng.undeploy_skill_from_agents(cmd["name"], cmd["agents"])
        print(json.dumps({"ok": True, "data": res}))
    elif op == "workspaces_list":
        print(json.dumps({"ok": True, "data": eng.get_workspaces_list()}))
    elif op == "workspaces_scan":
        print(json.dumps({"ok": True, "data": eng.scan_project_workspace(cmd["path"])}))
    elif op == "workspaces_add":
        print(json.dumps({"ok": True, "data": eng.add_workspace_item(cmd.get("name"), cmd["path"], cmd.get("type", "project"))}))
    elif op == "presets_list":
        print(json.dumps({"ok": True, "data": eng.get_all_presets()}))
    elif op == "presets_apply":
        res = eng.apply_preset_to_agent(cmd["preset"], cmd["agent"], mode=cmd.get("mode", "copy"))
        print(json.dumps({"ok": True, "data": res}))
    elif op == "presets_remove":
        res = eng.remove_preset_from_agent(cmd["preset"], cmd["agent"])
        print(json.dumps({"ok": True, "data": res}))
    elif op == "backup_snapshot":
        res = eng.create_backup_snapshot(cmd.get("message", "CLI Snapshot"))
        print(json.dumps({"ok": True, "data": res}))
    elif op == "backup_list":
        print(json.dumps({"ok": True, "data": eng.list_backup_snapshots()}))
    elif op == "backup_restore":
        res = eng.restore_backup_snapshot(cmd["tag"])
        print(json.dumps({"ok": True, "data": res}))
    else:
        print(json.dumps({"ok": False, "code": "UNKNOWN_OP", "message": f"Unknown operation {op}"}))
except Exception as e:
    print(json.dumps({"ok": False, "code": "EXEC_ERROR", "message": str(e)}))
`;

  const res = spawnSync('python3', ['-c', pyCode], {
    cwd: ROOT_DIR,
    encoding: 'utf8'
  });

  if (res.error) {
    printError('PYTHON_SPAWN_ERROR', res.error.message);
  }

  const out = res.stdout.trim();
  try {
    return JSON.parse(out);
  } catch (err) {
    printError('PARSE_ERROR', `Invalid output from backend engine: ${out || res.stderr}`);
  }
}

// ----------------- Command Router -----------------

function showHelp() {
  console.log(`
Skillyar CLI — Professional Local-First AI Skills Companion
Usage: skillyar <command> [subcommand] [options]

Commands:
  status                     Show central library and backup health status
  skills list                List all managed skills in central library
  skills show <name>         Display metadata and deployments for a skill
  skills install <source>    Install from Git repo, local directory, or archive
  skills adopt <dir-path>    Adopt an external skill folder into central library
  skills deploy <name>       Deploy skill to agent(s) (--agent <agent>, --mode copy|symlink)
  skills undeploy <name>     Undeploy skill from agent(s) (--agent <agent>)
  skills remove <name>       Remove skill from central library (--yes required)
  agents list                List supported and detected AI coding agents
  workspaces list            List registered project & linked workspaces
  workspaces scan <path>     Scan a project directory for agent skill folders
  workspaces add <path>      Register a project or linked workspace
  presets list               List all named skill presets
  presets apply <preset>     Deploy all skills in a preset to an agent (--agent <agent>)
  presets remove <preset>    Undeploy preset skills from an agent (--agent <agent>)
  backup snapshot [message]  Create a versioned Git snapshot tag
  backup list                List all saved snapshots
  backup restore <tag>       Restore library to a snapshot tag (--yes required)
  features                   List features and which plan unlocks them (needs the app running)
  safety [name]              Static safety scan of one skill, or of every skill
  usage [--days 90]          Which skills were used (Claude Code logs) and which are unused
  convert <skill> <target>   Convert a skill (cursor-mdc, agents-md, gemini-md, claude-md, copilot, windsurf, skill-md)
                             add --project <dir> to write it into a project
  profile suggest <dir>      Suggest skills for a project from its detected stack

Options:
  --json                     Output structured machine-readable JSON (ideal for AI agents)
  --dry-run                  Preview filesystem changes without executing
  --help, -h                 Show this help screen
`);
  process.exit(0);
}

if (cleanArgs.length === 0 || cleanArgs.includes('--help') || cleanArgs.includes('-h')) {
  showHelp();
}

const group = cleanArgs[0];
const sub = cleanArgs[1];

// ----------------- Commands that talk to the running app (feature layer) -----------------
function appRequest(method, apiPath, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(BACKEND_URL + apiPath, { method, headers: data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {} }, (res) => {
      let buf = '';
      res.on('data', (c) => (buf += c));
      res.on('end', () => { try { resolve({ status: res.statusCode, json: JSON.parse(buf) }); } catch (e) { reject(new Error('Invalid response from the app')); } });
    });
    req.on('error', () => reject(new Error('Skillyar is not running. Open the app or run: python3 app.py')));
    if (data) req.write(data);
    req.end();
  });
}
const flag = (name) => { const i = cleanArgs.indexOf(name); return i >= 0 ? cleanArgs[i + 1] : null; };
const positional = () => cleanArgs.slice(1).filter((a, i, arr) => !a.startsWith('--') && !(i > 0 && arr[i - 1].startsWith('--')));
async function featureCall(method, apiPath, body) {
  const r = await appRequest(method, apiPath, body);
  if (r.status === 402) printError('FEATURE_LOCKED', `This feature needs the ${r.json.required_tier} plan.`);
  if (r.status >= 400) printError('REQUEST_FAILED', r.json.message || `HTTP ${r.status}`);
  return r.json;
}
const LEVEL_ICON = { safe: 'OK  ', caution: 'WARN', danger: 'BAD ' };

async function featureCommands() {
  if (group === 'features') {
    const d = await featureCall('GET', '/api/entitlements');
    printResult(d, (x) => {
      console.log(`\nPlan: ${x.tier}${x.all_free ? ' (every feature is free)' : ''}\n`);
      x.features.forEach((f) => console.log(`  ${f.unlocked ? '[x]' : '[ ]'} ${f.id.padEnd(22)} needs ${f.required_tier.padEnd(5)} ${f.title_en}`));
      console.log();
    });
    return true;
  }
  if (group === 'safety') {
    const name = positional()[0];
    if (name) {
      const d = await featureCall('GET', `/api/safety/scan?skill_id=${encodeURIComponent(name)}`);
      printResult(d, (x) => {
        console.log(`\n${x.skill}: ${x.result.level} (${x.result.score}/100), ${x.result.files_scanned} files`);
        x.result.findings.filter((f) => f.severity !== 'low').forEach((f) => console.log(`  [${f.severity}] ${f.title_en}  ${f.file}:${f.line}`));
        console.log();
      });
    } else {
      const d = await featureCall('POST', '/api/safety/scan-all', {});
      const skills = (await appRequest('GET', '/api/skills')).json.skills;
      printResult(d, (x) => {
        console.log(`\nScanned ${x.count} skills: ${x.totals.safe} safe, ${x.totals.caution} caution, ${x.totals.danger} danger\n`);
        skills.filter((s) => x.summary[s.id] && x.summary[s.id].level !== 'safe').forEach((s) => console.log(`  ${LEVEL_ICON[x.summary[s.id].level]} ${s.name.padEnd(34)} ${x.summary[s.id].score}/100`));
        console.log();
      });
    }
    return true;
  }
  if (group === 'usage') {
    const d = await featureCall('GET', `/api/usage?days=${flag('--days') || 90}`);
    printResult(d, (x) => {
      console.log(`\nLast ${x.days} days: ${x.total_invocations} skill calls across ${x.log_files} log files`);
      x.used.slice(0, 15).forEach((u) => console.log(`  ${String(u.count).padStart(4)}  ${u.name}${u.installed ? '' : '  (not installed)'}`));
      console.log(`\n${x.unused.length} installed skills were never used.\n`);
    });
    return true;
  }
  if (group === 'convert') {
    const [skill, target] = positional();
    if (!skill || !target) printError('MISSING_ARG', 'Usage: skillyar convert <skill> <target> [--project <dir>]');
    const project = flag('--project');
    const d = await featureCall('POST', '/api/convert', { skill_id: skill, target, ...(project ? { project_path: project } : {}) });
    printResult(d, (x) => { if (x.written_to) console.log(`Written to ${x.written_to}`); else console.log(x.content); });
    return true;
  }
  if (group === 'profile' && sub === 'suggest') {
    const dir = cleanArgs[2];
    if (!dir) printError('MISSING_ARG', 'Usage: skillyar profile suggest <project-dir>');
    const d = await featureCall('POST', '/api/profiles/suggest', { project_path: dir });
    printResult(d, (x) => {
      console.log(`\n${x.project_name}: ${x.stack.map((s) => s.name).join(', ') || 'no stack detected'}`);
      x.recommendations.forEach((r) => console.log(`  ${r.is_installed ? '[installed]' : '[missing]  '} ${r.skill_name}  ${r.reason}`));
      console.log(`\nA profile with these skills is about ${x.estimate.saved_percent}% lighter than installing everything.\n`);
    });
    return true;
  }
  return false;
}

async function main() {
  if (await featureCommands()) return;

  // 1. Status
  if (group === 'status') {
    const res = runPythonCommand({ op: 'status' });
    if (!res.ok) printError(res.code, res.message);
    printResult(res.data, (d) => {
      console.log(`\n📦 Skillyar Central Library: ${d.library_dir}`);
      console.log(`   Git Snapshots: ${d.snapshots_count}`);
      console.log(`   Uncommitted Changes: ${d.uncommitted_changes}`);
      console.log(`   Remote Backup: ${d.remote_url || 'Local only (no remote)'}\n`);
    });
    return;
  }

  // 2. Skills
  if (group === 'skills') {
    if (sub === 'list') {
      const res = runPythonCommand({ op: 'skills_list' });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (skills) => {
        console.log(`\nFound ${skills.length} skills in central library:\n`);
        skills.forEach((s) => {
          const deps = Object.keys(s.deployments || {}).join(', ') || 'None';
          console.log(`  • ${s.name.padEnd(30)} [${s.source_type}] -> Deployed: ${deps}`);
        });
        console.log();
      });
      return;
    }

    if (sub === 'show') {
      const name = cleanArgs[2];
      if (!name) printError('MISSING_ARG', 'Please specify skill name.');
      const res = runPythonCommand({ op: 'skills_show', name });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (s) => {
        console.log(`\nSkill: ${s.name} (${s.id})`);
        console.log(`Source: ${s.source_type} (${s.source_ref || 'local'})`);
        console.log(`Path: ${s.path}`);
        console.log(`Hash: ${s.content_hash.slice(0, 16)}...`);
        console.log(`Description: ${s.description}\n`);
      });
      return;
    }

    if (sub === 'adopt') {
      const dirPath = cleanArgs[2];
      if (!dirPath) printError('MISSING_ARG', 'Please provide source directory path to adopt.');
      const res = runPythonCommand({ op: 'skills_adopt', path: path.resolve(dirPath) });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Adopted '${d.skill_id}' into central library.`));
      return;
    }

    if (sub === 'install') {
      const source = cleanArgs[2];
      if (!source) printError('MISSING_ARG', 'Please provide source (Git URL, directory, or .zip/.skill archive).');
      const res = runPythonCommand({ op: 'skills_install', source });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Successfully installed '${d.skill_id}' to ${d.path}`));
      return;
    }

    if (sub === 'deploy') {
      const name = cleanArgs[2];
      const agentIdx = cleanArgs.indexOf('--agent');
      const modeIdx = cleanArgs.indexOf('--mode');
      const overwrite = cleanArgs.includes('--overwrite');

      if (!name) printError('MISSING_ARG', 'Specify skill name to deploy.');
      if (agentIdx === -1 || !cleanArgs[agentIdx + 1]) printError('MISSING_ARG', 'Specify target agent with --agent <agent_id>.');

      const agent = cleanArgs[agentIdx + 1];
      const mode = modeIdx !== -1 ? cleanArgs[modeIdx + 1] : 'copy';

      if (isDryRun) {
        printResult({ ok: true, dry_run: true, would_deploy: name, to_agent: agent, mode }, (d) => {
          console.log(`🔍 [DRY-RUN] Would deploy '${d.would_deploy}' to agent '${d.to_agent}' using ${d.mode} mode.`);
        });
        return;
      }

      const res = runPythonCommand({ op: 'skills_deploy', name, agents: [agent], mode, overwrite });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => {
        const item = d.results[0];
        if (item.success) {
          console.log(`✅ Deployed '${name}' to '${agent}' (${item.mode} mode).`);
        } else {
          console.error(`❌ Failed deploying to '${agent}': ${item.error || 'Conflict'}`);
        }
      });
      return;
    }

    if (sub === 'undeploy') {
      const name = cleanArgs[2];
      const agentIdx = cleanArgs.indexOf('--agent');
      if (!name) printError('MISSING_ARG', 'Specify skill name to undeploy.');
      if (agentIdx === -1 || !cleanArgs[agentIdx + 1]) printError('MISSING_ARG', 'Specify target agent with --agent <agent_id>.');

      const agent = cleanArgs[agentIdx + 1];
      if (isDryRun) {
        printResult({ ok: true, dry_run: true, would_undeploy: name, from_agent: agent }, (d) => {
          console.log(`🔍 [DRY-RUN] Would undeploy '${d.would_undeploy}' from agent '${d.from_agent}'.`);
        });
        return;
      }

      const res = runPythonCommand({ op: 'skills_undeploy', name, agents: [agent] });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, () => console.log(`✅ Undeployed '${name}' from '${agent}'.`));
      return;
    }

    if (sub === 'remove') {
      const name = cleanArgs[2];
      if (!name) printError('MISSING_ARG', 'Specify skill name to remove.');
      if (!cleanArgs.includes('--yes') && !isJson) {
        printError('CONFIRMATION_REQUIRED', `Removal is permanent. Pass '--yes' to confirm deleting '${name}' from central library.`);
      }
      const res = runPythonCommand({ op: 'skills_remove', name });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, () => console.log(`✅ Removed '${name}' from central library.`));
      return;
    }
  }

  // 3. Agents
  if (group === 'agents' && sub === 'list') {
    const agents = [
      { id: 'antigravity', name: 'Google Antigravity', default_path: '~/.gemini/config/skills' },
      { id: 'claude-code', name: 'Claude Code', default_path: '~/.claude/skills' },
      { id: 'cursor', name: 'Cursor AI', default_path: '~/.cursor/skills' },
      { id: 'codex', name: 'OpenAI Codex', default_path: '~/.codex/skills' },
      { id: 'gemini-cli', name: 'Gemini CLI & Global', default_path: '~/.agents/skills' }
    ];
    printResult(agents, (list) => {
      console.log('\nSupported AI Coding Agents:');
      list.forEach((ag) => console.log(`  • ${ag.name.padEnd(25)} (id: ${ag.id}) -> ${ag.default_path}`));
      console.log();
    });
    return;
  }

  // 4. Workspaces
  if (group === 'workspaces') {
    if (sub === 'list') {
      const res = runPythonCommand({ op: 'workspaces_list' });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (list) => {
        console.log(`\nRegistered Workspaces (${list.length}):`);
        list.forEach((w) => console.log(`  • [${w.type}] ${w.name}: ${w.path}`));
        console.log();
      });
      return;
    }

    if (sub === 'scan') {
      const targetPath = cleanArgs[2] || process.cwd();
      const res = runPythonCommand({ op: 'workspaces_scan', path: path.resolve(targetPath) });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => {
        console.log(`\nProject: ${d.project_path}`);
        console.log(`Found ${d.skills_count} project-local skills:`);
        d.skills.forEach((s) => {
          const centerBadge = s.in_center ? '✓ In Library' : '○ Local only';
          console.log(`  • ${s.name.padEnd(25)} [${s.agent}] (${centerBadge})`);
        });
        console.log();
      });
      return;
    }

    if (sub === 'add') {
      const targetPath = cleanArgs[2];
      if (!targetPath) printError('MISSING_ARG', 'Specify path to add as workspace.');
      const res = runPythonCommand({ op: 'workspaces_add', path: path.resolve(targetPath) });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Added workspace '${d.workspace.name}': ${d.workspace.path}`));
      return;
    }
  }

  // 5. Presets
  if (group === 'presets') {
    if (sub === 'list') {
      const res = runPythonCommand({ op: 'presets_list' });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (presets) => {
        console.log(`\nNamed Presets (${presets.length}):`);
        presets.forEach((p) => {
          console.log(`  • ${p.name} (id: ${p.id})`);
          console.log(`    Skills: ${(p.skills || []).join(', ')}`);
        });
        console.log();
      });
      return;
    }

    if (sub === 'apply') {
      const preset = cleanArgs[2];
      const agentIdx = cleanArgs.indexOf('--agent');
      if (!preset) printError('MISSING_ARG', 'Specify preset ID or name.');
      if (agentIdx === -1 || !cleanArgs[agentIdx + 1]) printError('MISSING_ARG', 'Specify target agent with --agent <agent_id>.');
      const agent = cleanArgs[agentIdx + 1];

      const res = runPythonCommand({ op: 'presets_apply', preset, agent });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Applied preset '${preset}' to agent '${agent}'.`));
      return;
    }

    if (sub === 'remove') {
      const preset = cleanArgs[2];
      const agentIdx = cleanArgs.indexOf('--agent');
      if (!preset) printError('MISSING_ARG', 'Specify preset ID or name.');
      if (agentIdx === -1 || !cleanArgs[agentIdx + 1]) printError('MISSING_ARG', 'Specify target agent with --agent <agent_id>.');
      const agent = cleanArgs[agentIdx + 1];

      const res = runPythonCommand({ op: 'presets_remove', preset, agent });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Removed preset '${preset}' skills from agent '${agent}'.`));
      return;
    }
  }

  // 6. Backup & Snapshots
  if (group === 'backup') {
    if (sub === 'snapshot') {
      const message = cleanArgs.slice(2).join(' ') || 'Manual snapshot from CLI';
      const res = runPythonCommand({ op: 'backup_snapshot', message });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Created snapshot tag '${d.tag}' (commit: ${d.commit})`));
      return;
    }

    if (sub === 'list') {
      const res = runPythonCommand({ op: 'backup_list' });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (list) => {
        console.log(`\nSaved Library Snapshots (${list.length}):`);
        list.forEach((s) => console.log(`  • ${s.tag.padEnd(30)} ${s.date} - ${s.message}`));
        console.log();
      });
      return;
    }

    if (sub === 'restore') {
      const tag = cleanArgs[2];
      if (!tag) printError('MISSING_ARG', 'Specify snapshot tag to restore.');
      if (!cleanArgs.includes('--yes') && !isJson) {
        printError('CONFIRMATION_REQUIRED', `Restoring will reset central library to '${tag}'. Pass '--yes' to confirm.`);
      }
      const res = runPythonCommand({ op: 'backup_restore', tag });
      if (!res.ok) printError(res.code, res.message);
      printResult(res.data, (d) => console.log(`✅ Library restored successfully to '${d.restored_tag}'.`));
      return;
    }
  }

  printError('UNKNOWN_COMMAND', `Unknown command '${cleanArgs.join(' ')}'. Run 'skillyar --help' for usage.`);
}

main().catch((err) => {
  printError('UNHANDLED_EXCEPTION', err.message);
});

