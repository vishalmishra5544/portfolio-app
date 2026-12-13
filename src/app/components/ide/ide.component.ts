import { Component } from '@angular/core';
import { UiService } from '../../core/ui.service';
import { COMPANY, PROFILE, ROLES } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

interface Token {
  kind: string;
  text: string;
}

const SOURCE = `// vishal.ts — the short version
const vishal: Engineer = {
  name: '${PROFILE.firstName} ${PROFILE.lastName}',
  role: '${ROLES[0].title}',
  company: '${COMPANY.name}',
  focus: ['AI/ML', 'Computer Vision', 'System Design', 'DSA'],
  stack: {
    backend: ['Java', 'Spring Boot', '.NET Core', 'Python', 'Flask'],
    frontend: ['Angular', 'TypeScript'],
    devops: ['Docker', 'Kubernetes', 'Azure AKS'],
  },
  gate: { exam: 'GATE-CS 2022', air: 3112 },
  gpa: 9.6,
};

export default vishal;`;

const TOKEN_PATTERN = /(\/\/.*$)|('[^']*')|\b(const|export|default)\b|\b(Engineer)\b|\b(\d+(?:\.\d+)?)\b|\b([a-zA-Z]+)(?=:)/g;
const KINDS = ['comment', 'string', 'keyword', 'type', 'number', 'prop'];

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  let cursor = 0;
  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0;
    if (index > cursor) tokens.push({ kind: 'plain', text: line.slice(cursor, index) });
    const group = match.slice(1).findIndex((g) => g !== undefined);
    tokens.push({ kind: KINDS[group], text: match[0] });
    cursor = index + match[0].length;
  }
  if (cursor < line.length) tokens.push({ kind: 'plain', text: line.slice(cursor) });
  return tokens;
}

/** A mock code-editor window: clickable file explorer, highlighted source, integrated terminal. */
@Component({
  selector: 'app-ide',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './ide.component.html',
  styleUrls: ['./ide.component.scss'],
})
export class IdeComponent {
  readonly lines = SOURCE.split('\n').map(tokenize);

  readonly files = [
    { id: 'journey', name: 'journey.log' },
    { id: 'career', name: 'career.md' },
    { id: 'achievements', name: 'achievements.json' },
    { id: 'projects', name: 'projects.ts' },
    { id: 'coding-profile', name: 'coding-profile.yml' },
    { id: 'education', name: 'education.md' },
    { id: 'interests', name: 'interests.json' },
    { id: 'contact', name: 'contact.sh' },
  ];

  /** Career history rendered as a `git log`. Hashes are decorative. */
  readonly commits = ROLES.map((role, i) => ({
    hash: ['a1f3c06', '9be2d41', '5c7e8a2', '1d0f9b3'][i] ?? '0000000',
    head: role.current,
    title: role.title,
    date: role.date,
  }));

  constructor(readonly ui: UiService) {}
}
