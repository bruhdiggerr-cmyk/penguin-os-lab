(() => {
      const BUILTINS = {
        "job_spec": "Refer to a job by job spec; append & to run in the background.",
        "((": "Evaluate an arithmetic expression.",
        ".": "Execute commands from a file in the current shell.",
        ":": "Null command; returns exit status 0.",
        "[": "Evaluate conditional expression (synonym for test).",
        "[[": "Evaluate extended conditional expression.",
        "alias": "Define or display command aliases.",
        "bg": "Resume suspended jobs in the background.",
        "bind": "Set or display Readline key bindings.",
        "break": "Exit from a for, while, until, or select loop.",
        "builtin": "Execute a shell builtin directly.",
        "caller": "Return context of an active subroutine call.",
        "case": "Execute commands based on pattern matching.",
        "cd": "Change the current working directory.",
        "command": "Run a command or show how it is resolved.",
        "compgen": "Generate programmable completion matches.",
        "complete": "Specify how command arguments are completed.",
        "compopt": "Modify completion options.",
        "continue": "Resume next iteration of a loop.",
        "coproc": "Create an asynchronous coprocess.",
        "declare": "Set variables and attributes.",
        "dirs": "Display the directory stack.",
        "disown": "Remove jobs from the active job table.",
        "echo": "Write arguments to standard output.",
        "enable": "Enable or disable shell builtins.",
        "eval": "Evaluate arguments as a shell command.",
        "exec": "Replace the shell with the given command.",
        "exit": "Exit the shell.",
        "export": "Mark variables for export to child processes.",
        "false": "Return exit status 1.",
        "fc": "Display or re-execute commands from history.",
        "fg": "Move a job to the foreground.",
        "for": "Execute commands for each item in a list.",
        "function": "Define a shell function.",
        "getopts": "Parse positional option arguments.",
        "hash": "Remember or display command path locations.",
        "help": "Display information about builtin commands.",
        "history": "Display or manipulate command history.",
        "if": "Conditional execution.",
        "jobs": "List active jobs.",
        "kill": "Send a signal to a PID or job.",
        "let": "Evaluate arithmetic expressions.",
        "local": "Create a function-local variable.",
        "logout": "Exit a login shell.",
        "mapfile": "Read lines from stdin into an indexed array.",
        "popd": "Remove entries from the directory stack.",
        "printf": "Format and print data.",
        "pushd": "Push a directory onto the stack and cd to it.",
        "pwd": "Print current working directory.",
        "read": "Read a line from stdin into variables.",
        "readarray": "Read lines from stdin into an indexed array.",
        "readonly": "Mark variables as read-only.",
        "return": "Return from a function or sourced script.",
        "select": "Display a numbered menu and execute commands.",
        "set": "Set or unset shell options and parameters.",
        "shift": "Shift positional parameters left.",
        "shopt": "Set or unset optional shell behavior.",
        "source": "Execute commands from a file in the current shell.",
        "suspend": "Suspend shell execution until SIGCONT.",
        "test": "Evaluate conditional expression.",
        "time": "Report execution time of a pipeline.",
        "times": "Print accumulated user and system CPU times.",
        "trap": "Catch signals and run commands.",
        "true": "Return exit status 0.",
        "type": "Describe how a command name is interpreted.",
        "typeset": "Set variable values and attributes.",
        "ulimit": "Get or set shell resource limits.",
        "umask": "Get or set file creation mask.",
        "unalias": "Remove defined aliases.",
        "unset": "Unset variables or functions.",
        "until": "Loop while condition is false.",
        "variables": "Names and meanings of shell variables.",
        "wait": "Wait for jobs to finish.",
        "while": "Loop while condition is true.",
        "{": "Group commands in the current shell."
      };

      const EXTERNALS = {
        "arch": "Print machine hardware architecture.",
        "awk": "Pattern scanning and text processing language.",
        "b2sum": "Compute or check BLAKE2 digests.",
        "base32": "Encode or decode Base32.",
        "base64": "Encode or decode Base64.",
        "basename": "Strip directory and suffix from a filename.",
        "basenc": "Encode or decode with various base encodings.",
        "cat": "Concatenate and print files.",
        "chcon": "Change SELinux security context.",
        "chgrp": "Change group ownership.",
        "chmod": "Change file permissions.",
        "chown": "Change file owner and group.",
        "chroot": "Run command with a different root directory.",
        "cksum": "CRC checksum and byte count.",
        "clear": "Clear the terminal screen.",
        "comm": "Compare two sorted files line by line.",
        "cp": "Copy files and directories.",
        "csplit": "Split a file into context-determined sections.",
        "curl": "Transfer data over URLs.",
        "cut": "Extract fields or columns from lines.",
        "date": "Print or set system date and time.",
        "dd": "Convert and copy files at block level.",
        "df": "Report filesystem disk space usage.",
        "diff": "Compare files line by line.",
        "dir": "List directory contents.",
        "dircolors": "Color setup for ls.",
        "dirname": "Strip last component from a path.",
        "dmesg": "Print or control kernel ring buffer.",
        "du": "Estimate file space usage.",
        "env": "Print environment or run with modified env.",
        "expand": "Convert tabs to spaces.",
        "expr": "Evaluate expressions.",
        "factor": "Print prime factors of integers.",
        "find": "Search for files in a directory hierarchy.",
        "fmt": "Simple optimal text formatter.",
        "fold": "Wrap lines to specified width.",
        "free": "Display free and used memory.",
        "grep": "Search text using patterns.",
        "groups": "Print group memberships.",
        "gzip": "Compress or decompress files.",
        "head": "Output the first part of files.",
        "hostid": "Print numeric host identifier.",
        "hostname": "Show or set system host name.",
        "id": "Print user and group IDs.",
        "install": "Copy files and set attributes.",
        "ip": "Show or manipulate network interfaces and routes.",
        "join": "Join lines of two sorted files on a field.",
        "killall": "Kill processes by name.",
        "less": "View file contents interactively.",
        "link": "Create a hard link.",
        "ln": "Create hard or symbolic links.",
        "logname": "Print login name.",
        "ls": "List directory contents.",
        "lsblk": "List block devices.",
        "lscpu": "Display CPU architecture info.",
        "lsusb": "List USB devices.",
        "md5sum": "Compute or check MD5 digests.",
        "mkdir": "Create directories.",
        "mkfifo": "Create named pipes (FIFOs).",
        "mknod": "Create special device files.",
        "mktemp": "Create a temporary file or directory.",
        "more": "File perusal filter.",
        "mount": "Mount a filesystem.",
        "mv": "Move or rename files.",
        "nano": "Command-line text editor.",
        "nc": "Netcat TCP/UDP utility.",
        "netcat": "Netcat TCP/UDP utility.",
        "netstat": "Display network connections.",
        "nice": "Run command with modified scheduling priority.",
        "nl": "Number lines of files.",
        "nohup": "Run command immune to hangups.",
        "nproc": "Print number of processing units.",
        "numfmt": "Convert numbers to/from human-readable units.",
        "od": "Dump files in octal or other formats.",
        "paste": "Merge lines of files horizontally.",
        "pathchk": "Check filename validity/portability.",
        "ping": "Send ICMP echo requests.",
        "pinky": "Lightweight finger utility.",
        "pr": "Paginate text files.",
        "printenv": "Print environment variables.",
        "ps": "Report snapshot of current processes.",
        "ptx": "Produce a permuted index.",
        "realpath": "Print resolved absolute path.",
        "rm": "Remove files or directories.",
        "rmdir": "Remove empty directories.",
        "rsync": "Remote/local file copy and sync.",
        "runcon": "Run command with security context.",
        "scp": "Secure copy over SSH.",
        "screen": "Terminal multiplexer.",
        "sed": "Stream text editor.",
        "seq": "Print a sequence of numbers.",
        "sftp": "Secure file transfer over SSH.",
        "shred": "Overwrite a file to hide contents.",
        "shuf": "Generate random permutations.",
        "sleep": "Delay for a specified time.",
        "sort": "Sort lines of text.",
        "split": "Split a file into pieces.",
        "ssh": "OpenSSH remote login client.",
        "stat": "Display file or filesystem status.",
        "stdbuf": "Run command with modified buffering.",
        "stty": "Change or print terminal settings.",
        "su": "Run shell as another user.",
        "sudo": "Execute command as another user.",
        "sum": "Checksum and block count.",
        "sync": "Flush filesystem buffers.",
        "tac": "Concatenate and print files in reverse.",
        "tail": "Output the last part of files.",
        "tar": "Archive utility.",
        "tee": "Read stdin and write to stdout and files.",
        "tmux": "Terminal multiplexer.",
        "top": "Display processes and resource usage.",
        "touch": "Create empty files or update timestamps.",
        "tr": "Translate or delete characters.",
        "tree": "List directory contents as a tree.",
        "truncate": "Shrink or extend file size.",
        "tsort": "Topological sort.",
        "tty": "Print terminal file name.",
        "uname": "Print system information.",
        "unexpand": "Convert spaces to tabs.",
        "uniq": "Report or omit repeated lines.",
        "unlink": "Remove a single file.",
        "uptime": "Show uptime and load average.",
        "users": "Print logged-in usernames.",
        "vdir": "List directory contents in long format.",
        "vim": "Vi IMproved text editor.",
        "wc": "Count lines, words, and bytes.",
        "wget": "Non-interactive network downloader.",
        "who": "Show who is logged on.",
        "whoami": "Print effective user name.",
        "xargs": "Build and execute command lines from stdin.",
        "yes": "Output a string repeatedly.",
        "zip": "Package and compress ZIP archive.",
        "unzip": "Extract ZIP archive."
      };

      const ALL_CMDS = [...new Set([...Object.keys(BUILTINS), ...Object.keys(EXTERNALS)])].sort();

      const fs = {
        "/": { type: "dir" },
        "/home": { type: "dir" },
        "/home/user": { type: "dir" },
        "/home/user/README.txt": { type: "file", content: "hello\n" },
        "/etc": { type: "dir" },
        "/tmp": { type: "dir" }
      };

      const state = {
        cwd: "/home/user",
        home: "/home/user",
        history: [],
        histIdx: -1,
        env: { USER: "user", HOME: "/home/user", PWD: "/home/user", PATH: "/usr/bin:/bin", "?": "0" },
        aliases: { ll: "ls -la" },
        jobs: [],
        stack: ["/home/user"]
      };

      const term = document.getElementById("term");
      const out = document.getElementById("out");
      const promptEl = document.getElementById("prompt");
      const input = document.getElementById("input");

      function print(text) {
        if (text === "" || text == null) return;
        const div = document.createElement("div");
        div.className = "line";
        div.textContent = text;
        out.appendChild(div);
        term.scrollTop = term.scrollHeight;
      }

      function printHelp(entries) {
        for (const section of entries) {
          const wrap = document.createElement("div");
          wrap.className = "help-section";

          const heading = document.createElement("div");
          heading.className = "help-heading";
          heading.textContent = section.title;
          wrap.appendChild(heading);

          const table = document.createElement("div");
          table.className = "help-table";

          for (const [cmd, desc] of section.rows) {
            const cmdCell = document.createElement("div");
            cmdCell.className = "help-cmd";
            cmdCell.textContent = cmd;

            const descCell = document.createElement("div");
            descCell.className = "help-desc";
            descCell.textContent = desc;

            table.appendChild(cmdCell);
            table.appendChild(descCell);
          }

          wrap.appendChild(table);
          out.appendChild(wrap);
        }
        term.scrollTop = term.scrollHeight;
      }

      function normPath(p) {
        if (!p) return state.cwd;
        if (p === "~") return state.home;
        if (p.startsWith("~/")) p = state.home + p.slice(1);
        const parts = (p.startsWith("/") ? p : state.cwd + "/" + p).split("/").filter(Boolean);
        const res = [];
        for (const x of parts) {
          if (x === ".") continue;
          if (x === "..") res.pop();
          else res.push(x);
        }
        return "/" + res.join("/");
      }

      function parentOf(p) {
        const i = p.lastIndexOf("/");
        return i <= 0 ? "/" : p.slice(0, i);
      }

      function baseOf(p) {
        if (p === "/") return "/";
        return p.slice(p.lastIndexOf("/") + 1);
      }

      function childrenOf(dir) {
        const d = normPath(dir);
        if (!fs[d] || fs[d].type !== "dir") return null;
        const prefix = d === "/" ? "/" : d + "/";
        return Object.keys(fs)
          .filter(k => k !== d && k.startsWith(prefix) && !k.slice(prefix.length).includes("/"))
          .map(baseOf)
          .sort();
      }

      function tokenize(s) {
        const tokens = [];
        let cur = "", q = null;
        for (let i = 0; i < s.length; i++) {
          const c = s[i];
          if (q) {
            if (c === q) q = null;
            else cur += c;
          } else if (c === "'" || c === '"') {
            q = c;
          } else if (/\s/.test(c)) {
            if (cur) { tokens.push(cur); cur = ""; }
          } else cur += c;
        }
        if (cur) tokens.push(cur);
        return tokens;
      }

      function expand(s) {
        return s.replace(/\$([A-Za-z_?][A-Za-z0-9_]*)/g, (_, k) => state.env[k] ?? "");
      }

      function hashHex(s, len = 32) {
        let h = 2166136261;
        for (let i = 0; i < s.length; i++) {
          h ^= s.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        let r = (h >>> 0).toString(16).padStart(8, "0");
        while (r.length < len) r += r;
        return r.slice(0, len);
      }

      function execSegment(seg, stdin) {
        seg = expand(seg.trim());
        if (!seg) return "";
        if (seg.startsWith("((") && seg.endsWith("))")) {
          try {
            const v = Function('"use strict"; return (' + seg.slice(2, -2) + ')')();
            state.env["?"] = v ? "0" : "1";
          } catch { state.env["?"] = "1"; }
          return "";
        }
        let tokens = tokenize(seg);
        if (!tokens.length) return "";
        if (state.aliases[tokens[0]]) {
          tokens = [...tokenize(state.aliases[tokens[0]]), ...tokens.slice(1)];
        }
        const cmd = tokens[0];
        const args = tokens.slice(1);

        if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(cmd) && !args.length) {
          const i = cmd.indexOf("=");
          state.env[cmd.slice(0, i)] = cmd.slice(i + 1);
          return "";
        }

        const readAll = (files) => {
          if (!files.length) return stdin;
          return files.map(f => {
            const p = normPath(f);
            if (!fs[p]) throw new Error(`${cmd}: ${f}: No such file or directory`);
            if (fs[p].type === "dir") throw new Error(`${cmd}: ${f}: Is a directory`);
            return fs[p].content || "";
          }).join("");
        };

        try {
          switch (cmd) {
            case ":":
            case "true": state.env["?"] = "0"; return "";
            case "false": state.env["?"] = "1"; return "";
            case "clear": out.innerHTML = ""; return null;
            case "pwd": return state.cwd + "\n";
            case "echo": {
              const noNl = args[0] === "-n";
              const list = noNl ? args.slice(1) : args;
              const txt = list.join(" ").replace(/\\n/g, "\n").replace(/\\t/g, "\t");
              return noNl ? txt : txt + "\n";
            }
            case "printf": {
              let i = 1;
              return (args[0] || "").replace(/\\n/g, "\n").replace(/%[sd]/g, () => args[i++] ?? "");
            }
            case "cd": {
              const target = args[0] === "-" ? state.env.OLDPWD : (args[0] || state.home);
              const p = normPath(target);
              if (!fs[p] || fs[p].type !== "dir") return `bash: cd: ${target}: No such file or directory\n`;
              state.env.OLDPWD = state.cwd;
              state.cwd = p;
              state.env.PWD = p;
              return "";
            }
            case "pushd": {
              const p = args[0] ? normPath(args[0]) : state.cwd;
              if (!fs[p] || fs[p].type !== "dir") return `bash: pushd: ${args[0]}: No such directory\n`;
              state.stack.unshift(p);
              state.cwd = p;
              return state.stack.join(" ") + "\n";
            }
            case "popd": {
              if (state.stack.length <= 1) return "bash: popd: directory stack empty\n";
              state.stack.shift();
              state.cwd = state.stack[0];
              return state.stack.join(" ") + "\n";
            }
            case "dirs": return state.stack.join(" ") + "\n";
            case "help": {
              if (args[0]) {
                const t = args[0];
                const desc = BUILTINS[t] || EXTERNALS[t];
                if (!desc) return `bash: help: no help topics match '${t}'\n`;
                return { __help: [{ title: t, rows: [[t, desc]] }] };
              }
              const builtinRows = Object.keys(BUILTINS).sort().map(k => [k, BUILTINS[k]]);
              const externalRows = Object.keys(EXTERNALS).sort().map(k => [k, EXTERNALS[k]]);
              return {
                __help: [
                  { title: "Builtins (Command | What it does)", rows: builtinRows },
                  { title: "External (Command | What it does)", rows: externalRows }
                ]
              };
            }
            case "man": {
              const t = args[0];
              if (!t) return "What manual page do you want?\n";
              const desc = BUILTINS[t] || EXTERNALS[t];
              return desc ? { __help: [[t, desc]].map(r => ({ title: `MAN ${t}`, rows: [r] })) } : `No manual entry for ${t}\n`;
            }
            case "history":
              if (args[0] === "-c") { state.history = []; return ""; }
              return state.history.map((h, i) => `  ${i + 1}  ${h}`).join("\n") + "\n";
            case "alias":
              if (!args.length || args[0] === "-p") return Object.entries(state.aliases).map(([k, v]) => `alias ${k}='${v}'`).join("\n") + "\n";
              for (const a of args) { const i = a.indexOf("="); if (i > 0) state.aliases[a.slice(0, i)] = a.slice(i + 1); }
              return "";
            case "unalias":
              if (args[0] === "-a") state.aliases = {};
              else args.forEach(a => delete state.aliases[a]);
              return "";
            case "export":
            case "declare":
            case "typeset":
            case "local":
            case "readonly":
              if (!args.length || args[0] === "-p") return Object.entries(state.env).map(([k, v]) => `${k}=${v}`).join("\n") + "\n";
              for (const a of args) { const i = a.indexOf("="); if (i > 0) state.env[a.slice(0, i)] = a.slice(i + 1); }
              return "";
            case "unset":
              args.forEach(a => delete state.env[a]);
              return "";
            case "env":
            case "printenv":
            case "set":
              return Object.entries(state.env).map(([k, v]) => `${k}=${v}`).join("\n") + "\n";
            case "type": {
              const t = args[0];
              if (!t) return "";
              if (state.aliases[t]) return `${t} is aliased to '${state.aliases[t]}'\n`;
              if (BUILTINS[t]) return `${t} is a shell builtin\n`;
              if (EXTERNALS[t]) return `${t} is /usr/bin/${t}\n`;
              return `bash: type: ${t}: not found\n`;
            }
            case "ls":
            case "dir":
            case "vdir": {
              const flags = args.filter(a => a.startsWith("-")).join("");
              const target = args.filter(a => !a.startsWith("-"))[0] || ".";
              const p = normPath(target);
              if (!fs[p]) return `${cmd}: cannot access '${target}': No such file or directory\n`;
              if (fs[p].type === "file") return baseOf(p) + "\n";
              let items = childrenOf(p) || [];
              if (!flags.includes("a") && !flags.includes("A")) items = items.filter(x => !x.startsWith("."));
              return items.join(flags.includes("l") || cmd === "vdir" ? "\n" : "  ") + (items.length ? "\n" : "");
            }
            case "tree": {
              const root = normPath(args[0] || ".");
              if (!fs[root] || fs[root].type !== "dir") return `${args[0] || "."} [error]\n`;
              const lines = [baseOf(root)];
              const walk = (d, pre) => {
                const kids = childrenOf(d) || [];
                kids.forEach((k, i) => {
                  const last = i === kids.length - 1;
                  lines.push(pre + (last ? "└── " : "├── ") + k);
                  const fp = (d === "/" ? "" : d) + "/" + k;
                  if (fs[fp]?.type === "dir") walk(fp, pre + (last ? "    " : "│   "));
                });
              };
              walk(root, "");
              return lines.join("\n") + "\n";
            }
            case "cat": return readAll(args.filter(a => !a.startsWith("-")));
            case "tac": return readAll(args).replace(/\n$/, "").split("\n").reverse().join("\n") + "\n";
            case "nl": return readAll(args).split("\n").map((l, i) => `${i + 1}\t${l}`).join("\n");
            case "head": {
              const n = args[0] === "-n" ? Number(args[1] || 10) : 10;
              const files = args[0] === "-n" ? args.slice(2) : args;
              return readAll(files).split("\n").slice(0, n).join("\n") + "\n";
            }
            case "tail": {
              const n = args[0] === "-n" ? Number(args[1] || 10) : 10;
              const files = args[0] === "-n" ? args.slice(2) : args;
              const lines = readAll(files).replace(/\n$/, "").split("\n");
              return lines.slice(-n).join("\n") + "\n";
            }
            case "wc": {
              const files = args.filter(a => !a.startsWith("-"));
              const txt = readAll(files);
              const l = txt ? (txt.match(/\n/g) || []).length : 0;
              const w = txt.trim() ? txt.trim().split(/\s+/).length : 0;
              const c = txt.length;
              if (args.includes("-l")) return l + "\n";
              if (args.includes("-w")) return w + "\n";
              if (args.includes("-c")) return c + "\n";
              return `${l} ${w} ${c}\n`;
            }
            case "grep": {
              const ic = args.includes("-i");
              const pos = args.filter(a => !a.startsWith("-"));
              const pat = pos[0];
              if (!pat) return "";
              const re = new RegExp(pat, ic ? "i" : "");
              const lines = readAll(pos.slice(1)).replace(/\n$/, "").split("\n").filter(l => re.test(l));
              return lines.length ? lines.join("\n") + "\n" : "";
            }
            case "sort": {
              const rev = args.includes("-r");
              const lines = readAll(args.filter(a => !a.startsWith("-"))).replace(/\n$/, "").split("\n").sort();
              if (rev) lines.reverse();
              return lines.join("\n") + "\n";
            }
            case "uniq": {
              const lines = readAll(args.filter(a => !a.startsWith("-"))).replace(/\n$/, "").split("\n");
              return [...new Set(lines)].join("\n") + "\n";
            }
            case "sed": {
              const m = (args[0] || "").match(/^s\/([^/]*)\/([^/]*)\/(g?i?)$/);
              const txt = readAll(args.slice(1));
              return m ? txt.replace(new RegExp(m[1], m[3]), m[2]) : txt;
            }
            case "cut": {
              let d = "\t", f = 1;
              for (let i = 0; i < args.length; i++) {
                if (args[i] === "-d") d = args[++i];
                else if (args[i] === "-f") f = Number(args[++i]);
              }
              return stdin.replace(/\n$/, "").split("\n").map(l => l.split(d)[f - 1] ?? "").join("\n") + "\n";
            }
            case "tr": return args.length >= 2 ? stdin.split(args[0]).join(args[1]) : stdin;
            case "mkdir":
              args.filter(a => !a.startsWith("-")).forEach(d => { fs[normPath(d)] = { type: "dir" }; });
              return "";
            case "touch":
              args.filter(a => !a.startsWith("-")).forEach(f => {
                const p = normPath(f);
                if (!fs[p]) fs[p] = { type: "file", content: "" };
              });
              return "";
            case "rm":
            case "unlink": {
              const rec = args.some(a => a.includes("r"));
              args.filter(a => !a.startsWith("-")).forEach(f => {
                const p = normPath(f);
                for (const k of Object.keys(fs)) {
                  if (k === p || (rec && k.startsWith(p + "/"))) delete fs[k];
                }
              });
              return "";
            }
            case "rmdir":
              args.forEach(f => { const p = normPath(f); if (!(childrenOf(p) || []).length) delete fs[p]; });
              return "";
            case "cp":
            case "install": {
              const pos = args.filter(a => !a.startsWith("-"));
              const s = normPath(pos[0] || ""), d = normPath(pos[1] || "");
              if (fs[s]) fs[fs[d]?.type === "dir" ? d + "/" + baseOf(s) : d] = { ...fs[s] };
              return "";
            }
            case "mv": {
              const pos = args.filter(a => !a.startsWith("-"));
              const s = normPath(pos[0] || ""), d = normPath(pos[1] || "");
              if (fs[s]) { fs[fs[d]?.type === "dir" ? d + "/" + baseOf(s) : d] = { ...fs[s] }; delete fs[s]; }
              return "";
            }
            case "find": {
              const root = normPath(args[0] && !args[0].startsWith("-") ? args[0] : ".");
              return Object.keys(fs).filter(k => k === root || k.startsWith(root + "/")).sort().join("\n") + "\n";
            }
            case "basename": return baseOf(args[0] || "") + "\n";
            case "dirname": return parentOf(args[0] || ".") + "\n";
            case "realpath": return normPath(args[0] || ".") + "\n";
            case "seq": {
              const end = Number(args[args.length - 1] || 1);
              const start = args.length >= 2 ? Number(args[0]) : 1;
              const arr = [];
              for (let i = start; i <= end && arr.length < 500; i++) arr.push(i);
              return arr.join("\n") + "\n";
            }
            case "base64": return (args.includes("-d") ? atob(readAll(args.filter(a => !a.startsWith("-"))).trim()) : btoa(readAll(args))) + "\n";
            case "md5sum":
            case "b2sum": return hashHex(readAll(args), cmd === "b2sum" ? 64 : 32) + "\n";
            case "whoami":
            case "logname": return state.env.USER + "\n";
            case "hostname": return "linux\n";
            case "arch": return "x86_64\n";
            case "uname": return (args.includes("-a") ? "Linux linux 6.8.0 x86_64 GNU/Linux" : "Linux") + "\n";
            case "date": return new Date().toString() + "\n";
            case "uptime": return "up 1 user, load average: 0.00, 0.00, 0.00\n";
            case "free": return "              total        used        free\nMem:          16384        2048       14336\n";
            case "df": return "Filesystem     1K-blocks      Used Available Use% Mounted on\n/dev/root      268435456  44040192 224395264  17% /\n";
            case "ps": return "  PID TTY          TIME CMD\n    1 pts/0    00:00:00 bash\n";
            case "jobs": return state.jobs.map((j, i) => `[${i + 1}] ${j}`).join("\n") + (state.jobs.length ? "\n" : "");
            case "kill":
            case "killall": state.jobs = []; return "";
            case "sleep": return "";
            case "yes": return Array(10).fill(args.join(" ") || "y").join("\n") + "\n";
            case "exit":
            case "logout": return "logout\n";
            default:
              if (BUILTINS[cmd] || EXTERNALS[cmd]) return `${cmd}: ${BUILTINS[cmd] || EXTERNALS[cmd]}\n`;
              return `bash: ${cmd}: command not found\n`;
          }
        } catch (err) {
          return err.message + "\n";
        }
      }

      function runLine(raw) {
        print(`$ ${raw}`);
        const trimmed = raw.trim();
        if (!trimmed) return;
        if (state.history[state.history.length - 1] !== raw) state.history.push(raw);
        state.histIdx = state.history.length;

        if (trimmed.endsWith("&") && !trimmed.endsWith("&&")) {
          const cmd = trimmed.slice(0, -1).trim();
          state.jobs.push(cmd);
          print(`[${state.jobs.length}] ${cmd}`);
          return;
        }

        let redirPath = null, append = false;
        let line = trimmed;
        const rm = line.match(/^(.*?)\s*(>>|>)\s*([^\s]+)$/);
        if (rm) {
          line = rm[1].trim();
          append = rm[2] === ">>";
          redirPath = normPath(expand(rm[3]));
        }

        const parts = line.split("|");
        let pipe = "";
        for (const p of parts) {
          const res = execSegment(p, pipe);
          if (res === null) return;
          if (res && typeof res === "object" && res.__help) {
            printHelp(res.__help);
            return;
          }
          pipe = res;
        }

        if (redirPath) {
          const prev = append && fs[redirPath] ? fs[redirPath].content : "";
          fs[redirPath] = { type: "file", content: prev + pipe };
        } else if (pipe) {
          print(pipe.replace(/\n$/, ""));
        }
      }

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const v = input.value;
          input.value = "";
          runLine(v);
          window.dispatchEvent(new Event('shellfschange'));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (state.histIdx > 0) { state.histIdx--; input.value = state.history[state.histIdx]; }
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (state.histIdx < state.history.length - 1) { state.histIdx++; input.value = state.history[state.histIdx]; }
          else { state.histIdx = state.history.length; input.value = ""; }
        } else if (e.key === "l" && e.ctrlKey) {
          e.preventDefault();
          out.innerHTML = "";
        } else if (e.key === "c" && e.ctrlKey) {
          e.preventDefault();
          print(`$ ${input.value}^C`);
          input.value = "";
        } else if (e.key === "Tab") {
          e.preventDefault();
          const parts = input.value.split(/\s+/);
          const last = parts[parts.length - 1] || "";
          const pool = parts.length <= 1 ? ALL_CMDS : (childrenOf(state.cwd) || []);
          const matches = pool.filter(x => x.startsWith(last));
          if (matches.length === 1) {
            parts[parts.length - 1] = matches[0];
            input.value = parts.join(" ") + (parts.length === 1 ? " " : "");
          } else if (matches.length > 1) {
            print(matches.join("  "));
          }
        }
      });

      term.addEventListener("click", () => input.focus());

      print('type "help" for commands');
      window.shellFS = fs;
      window.shellState = state;

      input.focus();
    })();
