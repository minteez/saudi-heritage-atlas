<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Article sections accept either one paragraph or a paragraph list so long-form entries remain readable without embedding markup in data.
- Collection reading pages use a shared dynamic route and a separate typed content catalog; publish a collection only when that catalog contains its sourced reading page, keeping directory and search links consistent.
- Resolve existing catalog prose through the centralized Arabic content dictionary via pick/L, and bilingual records directly; audit every reader-visible field for coverage so untranslated content cannot silently ship.
- Search indexes both languages with Arabic normalization and aliases, independently of the current display language, so switching language preserves results and queries.
