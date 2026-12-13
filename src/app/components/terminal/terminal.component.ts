import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, signal } from '@angular/core';
import { injectIsBrowser, prefersReducedMotion } from '../../core/platform';
import { UiService } from '../../core/ui.service';
import {
  ACHIEVEMENTS,
  CODING_PROFILES,
  CONTACTS,
  EDUCATION,
  INTERESTS,
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  ROLES,
  TECH_STACK,
  TYPED_LINES,
} from '../../data/portfolio.data';

interface Line {
  kind: 'cmd' | 'out' | 'err' | 'accent';
  text: string;
}

const SECTIONS = ['journey', ...NAV_LINKS.map((link) => link.id)];

/** The hero's working shell: type `help` to explore the portfolio from the keyboard. */
@Component({
  selector: 'app-terminal',
  standalone: true,
  templateUrl: './terminal.component.html',
  styleUrls: ['./terminal.component.scss'],
})
export class TerminalComponent implements AfterViewInit, OnDestroy {
  @ViewChild('typed') private typed?: ElementRef<HTMLElement>;
  @ViewChild('input') private input!: ElementRef<HTMLInputElement>;
  @ViewChild('body') private body!: ElementRef<HTMLElement>;

  readonly lines = signal<Line[]>([]);
  readonly showIntro = signal(true);
  /** Prerendered into the HTML; the typewriter takes over from this line in the browser. */
  readonly firstLine = TYPED_LINES[0];
  private readonly isBrowser = injectIsBrowser();

  private history: string[] = [];
  private historyIndex = 0;
  private timer?: ReturnType<typeof setTimeout>;

  private readonly commands: Record<string, { help: string; run: (args: string[]) => Line[] | void }> = {
    help: {
      help: 'list available commands',
      run: () => [
        { kind: 'accent', text: 'Available commands:' },
        ...Object.entries(this.commands)
          .filter(([, command]) => command.help)
          .map(([name, command]): Line => ({ kind: 'out', text: `  ${name.padEnd(13)}${command.help}` })),
        { kind: 'out', text: 'Tip: Tab completes, ↑/↓ recalls history.' },
      ],
    },
    whoami: {
      help: 'who is this?',
      run: () => [{ kind: 'out', text: `${PROFILE.firstName} ${PROFILE.lastName} — ${PROFILE.role}` }],
    },
    about: { help: 'short bio', run: () => [{ kind: 'out', text: PROFILE.bio }] },
    skills: { help: 'tech stack', run: () => [{ kind: 'out', text: TECH_STACK.join(' · ') }] },
    career: {
      help: 'roles so far',
      run: () => ROLES.map((role): Line => ({ kind: 'out', text: `${role.date.padEnd(17)}${role.title}` })),
    },
    achievements: {
      help: 'highlights',
      run: () => ACHIEVEMENTS.map((item): Line => ({ kind: 'out', text: `★ ${item.title}` })),
    },
    projects: {
      help: 'things I built',
      run: () => PROJECTS.map((project): Line => ({ kind: 'out', text: `${project.title} → ${project.url}` })),
    },
    profiles: {
      help: 'coding profiles',
      run: () => CODING_PROFILES.map((profile): Line => ({ kind: 'out', text: `${profile.name.padEnd(15)}${profile.description}` })),
    },
    education: {
      help: 'academics',
      run: () => EDUCATION.map((item): Line => ({ kind: 'out', text: `${item.years}  ${item.degree}, ${item.school} — ${item.score}` })),
    },
    interests: {
      help: 'what I like',
      run: () => INTERESTS.map((item): Line => ({ kind: 'out', text: `• ${item.title}` })),
    },
    contact: {
      help: 'how to reach me',
      run: () => CONTACTS.map((contact): Line => ({ kind: 'out', text: `${contact.label.padEnd(11)}${contact.url.replace('mailto:', '')}` })),
    },
    ls: {
      help: 'list sections',
      run: () => [{ kind: 'out', text: SECTIONS.join('  ') }],
    },
    cd: {
      help: 'jump to a section, e.g. cd career',
      run: ([target]) => {
        const id = (target ?? '').replace(/^[~./]+|\/+$/g, '') || 'home';
        if (!SECTIONS.includes(id)) return [{ kind: 'err', text: `cd: no such section: ${target}. Try: ${SECTIONS.join(', ')}` }];
        this.ui.scrollTo(id);
        return [{ kind: 'out', text: `→ ${id}` }];
      },
    },
    open: {
      help: 'open github | linkedin',
      run: ([target]) => {
        const url = target === 'github' ? PROFILE.github : target === 'linkedin' ? PROFILE.linkedin : null;
        if (!url) return [{ kind: 'err', text: 'usage: open github | linkedin' }];
        window.open(url, '_blank', 'noopener');
        return [{ kind: 'out', text: `opening ${url}` }];
      },
    },
    resume: {
      help: 'download my resume',
      run: () => {
        const link = document.createElement('a');
        link.href = PROFILE.resume;
        link.download = '';
        link.click();
        return [{ kind: 'out', text: 'downloading resume…' }];
      },
    },
    email: {
      help: 'copy my email address',
      run: () => {
        void this.ui.copyEmail();
        return [{ kind: 'out', text: PROFILE.email }];
      },
    },
    theme: {
      help: 'toggle light / dark',
      run: () => {
        this.ui.toggleTheme();
        return [{ kind: 'out', text: `theme: ${this.ui.theme()}` }];
      },
    },
    clear: {
      help: 'clear the screen',
      run: () => {
        this.showIntro.set(false);
        this.lines.set([]);
      },
    },
    // Unlisted extras.
    echo: { help: '', run: (args) => [{ kind: 'out', text: args.join(' ') }] },
    date: { help: '', run: () => [{ kind: 'out', text: new Date().toString() }] },
    pwd: { help: '', run: () => [{ kind: 'out', text: `/home/vishal/${this.ui.activeSection()}` }] },
    sudo: { help: '', run: () => [{ kind: 'err', text: 'vishal is not in the sudoers file. This incident will be reported. 😄' }] },
  };

  constructor(
    readonly ui: UiService,
    private readonly zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    const el = this.typed?.nativeElement;
    if (!el || !this.isBrowser || prefersReducedMotion()) return;

    // Typewriter loop for the intro line, kept outside Angular so it never triggers change detection.
    // The first line is already on screen, so begin by holding it, then deleting.
    let line = 0;
    let chars = TYPED_LINES[0].length;
    let deleting = true;
    const tick = () => {
      const full = TYPED_LINES[line];
      let delay = deleting ? 26 : 55;
      if (!deleting) {
        chars++;
        if (chars === full.length) {
          deleting = true;
          delay = 1900;
        }
      } else {
        chars--;
        if (chars === 0) {
          deleting = false;
          line = (line + 1) % TYPED_LINES.length;
          delay = 380;
        }
      }
      el.textContent = full.slice(0, chars);
      this.timer = setTimeout(tick, delay);
    };
    this.zone.runOutsideAngular(() => (this.timer = setTimeout(tick, 2400)));
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  focus(): void {
    // Don't steal a text selection the visitor is making inside the output.
    if (!window.getSelection()?.toString()) this.input.nativeElement.focus({ preventScroll: true });
  }

  onKey(event: KeyboardEvent): void {
    const field = this.input.nativeElement;
    if (event.key === 'Enter') {
      this.execute(field.value);
      field.value = '';
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      if (!this.history.length) return;
      const delta = event.key === 'ArrowUp' ? -1 : 1;
      this.historyIndex = Math.min(Math.max(this.historyIndex + delta, 0), this.history.length);
      field.value = this.history[this.historyIndex] ?? '';
    } else if (event.key === 'Tab' && field.value.trim()) {
      event.preventDefault();
      const [name, ...rest] = field.value.trimStart().split(/\s+/);
      if (!rest.length) {
        const match = Object.keys(this.commands).filter((c) => c.startsWith(name.toLowerCase()));
        if (match.length === 1) field.value = match[0] + ' ';
      } else if (name === 'cd' && rest.length === 1) {
        const match = SECTIONS.filter((s) => s.startsWith(rest[0]));
        if (match.length === 1) field.value = `cd ${match[0]}`;
      }
    } else if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
      event.preventDefault();
      this.commands['clear'].run([]);
    }
  }

  private execute(raw: string): void {
    const text = raw.trim();
    const output: Line[] = [{ kind: 'cmd', text }];
    if (text) {
      this.history.push(text);
      const [name, ...args] = text.split(/\s+/);
      const command = this.commands[name.toLowerCase()];
      if (!command) {
        output.push({ kind: 'err', text: `${name}: command not found. Type 'help' to see what works.` });
      } else {
        const result = command.run(args);
        if (!result) {
          this.historyIndex = this.history.length;
          return; // clear
        }
        output.push(...result);
      }
    }
    this.historyIndex = this.history.length;
    // Keep the scrollback bounded.
    this.lines.update((lines) => [...lines, ...output].slice(-120));
    setTimeout(() => {
      const body = this.body.nativeElement;
      body.scrollTop = body.scrollHeight;
    });
  }
}
