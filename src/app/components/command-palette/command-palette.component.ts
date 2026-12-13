import { Component, ElementRef, HostListener, ViewChild, computed, effect, signal } from '@angular/core';
import { UiService } from '../../core/ui.service';
import { NAV_LINKS, PROFILE } from '../../data/portfolio.data';

interface Command {
  id: string;
  label: string;
  group: 'Go to' | 'Action' | 'Link';
  run: () => void;
}

/** Ctrl/⌘+K launcher: jump to any section, grab the resume, copy the email, switch theme. */
@Component({
  selector: 'app-command-palette',
  standalone: true,
  templateUrl: './command-palette.component.html',
  styleUrls: ['./command-palette.component.scss'],
})
export class CommandPaletteComponent {
  @ViewChild('input') private input?: ElementRef<HTMLInputElement>;

  readonly query = signal('');
  readonly index = signal(0);

  private readonly commands: Command[] = [
    ...NAV_LINKS.map(
      (link): Command => ({
        id: link.id,
        label: link.label,
        group: 'Go to',
        run: () => this.ui.scrollTo(link.id),
      })
    ),
    { id: 'journey', label: 'My Journey', group: 'Go to', run: () => this.ui.scrollTo('journey') },
    { id: 'resume', label: 'Download Resume', group: 'Action', run: () => this.downloadResume() },
    { id: 'copy-email', label: 'Copy email address', group: 'Action', run: () => this.ui.copyEmail() },
    { id: 'theme', label: 'Toggle light / dark theme', group: 'Action', run: () => this.ui.toggleTheme() },
    { id: 'github', label: 'Open GitHub', group: 'Link', run: () => this.open(PROFILE.github) },
    { id: 'linkedin', label: 'Open LinkedIn', group: 'Link', run: () => this.open(PROFILE.linkedin) },
  ];

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.commands;
    return this.commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q));
  });

  constructor(readonly ui: UiService) {
    effect(
      () => {
        if (this.ui.paletteOpen()) {
          this.query.set('');
          this.index.set(0);
          setTimeout(() => this.input?.nativeElement.focus());
        }
      },
      { allowSignalWrites: true }
    );
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKey(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.ui.paletteOpen.update((open) => !open);
    } else if (event.key === 'Escape' && this.ui.paletteOpen()) {
      this.close();
    }
  }

  onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.index.set(0);
  }

  onKey(event: KeyboardEvent): void {
    const count = this.filtered().length;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!count) return;
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      this.index.update((i) => (i + delta + count) % count);
      setTimeout(() => document.querySelector('.palette li.selected')?.scrollIntoView({ block: 'nearest' }));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = this.filtered()[this.index()];
      if (command) this.run(command);
    }
  }

  run(command: Command): void {
    this.close();
    command.run();
  }

  close(): void {
    this.ui.paletteOpen.set(false);
  }

  private open(url: string): void {
    window.open(url, '_blank', 'noopener');
  }

  private downloadResume(): void {
    const link = document.createElement('a');
    link.href = PROFILE.resume;
    link.download = '';
    link.click();
  }
}
