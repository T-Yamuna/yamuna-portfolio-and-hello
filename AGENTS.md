<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All portfolio content (text, links, contact details) lives in `src/data/portfolio.ts`; components read from it and hold no personal data. Why: one place to edit when real details arrive.
- An unknown link or contact value is `""`, and `LinkButton` renders it as a disabled "coming soon" control. Never fill in a placeholder URL. Why: the owner forbids fake or broken links.
- The contact form delivers via `sendContactMessage` in `src/lib/contact.ts`: through Web3Forms when `profile.web3formsAccessKey` is set, otherwise through FormSubmit addressed to `profile.email`. The success message shows only when the response body confirms `success`. Why: FormSubmit holds its answer for 30 s to 2 min, and the owner forbids fake success. Rules are covered by `src/test/contact.test.ts`.
- The home page is one route with in-page `#section` anchors; section ids come from `navItems`.
- Colours and fonts are tokens in `src/styles.css`; components use token classes only.
