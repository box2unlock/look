## Development environment

- This project runs via Docker Compose. The `app` service container has the correct Node environment - run
  CLI commands (`npm`, etc.) inside it via `docker compose exec app <command>`, not directly on the host.

## Code comments & AI-generated documentation

- Do not use "mdash" or "ndash", just use ordinary hyphen: `-`
- Do not add overly verbose code comments. Keep them concise and precise.
- Use "Sentence case" convention for capitalizing English headings: `Building your first application`

## Vertical rhythm

- Maintain a consistent vertical rhythm throughout the Look CSS framework.
- The base font size is `16px`.
- The base line-height is `1.5` (`24px`).
- Treat 24px as the fundamental vertical rhythm unit.
- Derive vertical spacing from the base unit using consistent fractions or multiples.
- Prefer spacing values of `24px`, `12px`, `6px` and `4px`.
- Avoid arbitrary spacing values unrelated to the established rhythm.
- Paragraph margins, component spacing, section spacing and layout gaps should follow this system.
- Ensure typography and component dimensions work together to maintain consistent vertical alignment.
