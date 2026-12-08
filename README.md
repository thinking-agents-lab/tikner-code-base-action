# Tikner Code Base Action

This GitHub Action runs [Tikner Code](https://github.com/thinking-agents-lab/tikner-code) (the `tikner` CLI) on a prompt in your workflows: `tikner -p --output-format stream-json`. Use it to build your own workflow on top of Tikner.

For `@tikner` in issues and pull requests out of the box (progress comment, branch, pull request, review), use [tikner-code-action](https://github.com/thinking-agents-lab/tikner-code-action) instead.

This repository is a mirror of the `base-action` directory of tikner-code-action ([MIRROR_DISCLAIMER.md](./MIRROR_DISCLAIMER.md)).

## Usage

```yaml
- uses: thinking-agents-lab/tikner-code-base-action@main
  with:
    prompt: "A private storage account on Azure for invoices, in West Europe, for dev"
    permission_mode: acceptEdits # write the files
    thinking_agents_lab_api_key: ${{ secrets.THINKING_AGENTS_LAB_API_KEY }}
```

`thinking_agents_lab_api_key` is your Tikner key, the one `tikner login` takes. tikner sends its model calls to Tikner's proxy (`https://api.thinkingagentslab.com`), whose address is built into the binary: there is nothing else to set. A provider's own key (OpenAI, Gemini...) is refused, and Bedrock and Vertex AI are not supported.

## Inputs

| Input                         | Default       | Description                                                                                                |
| ----------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------- |
| `thinking_agents_lab_api_key` |               | **Required.** Your Tikner key                                                                              |
| `prompt`                      |               | The request (or `prompt_file`)                                                                             |
| `prompt_file`                 |               | A file holding the request (or `prompt`)                                                                   |
| `permission_mode`             | `acceptEdits` | `acceptEdits`, `auto` or `bypassPermissions` write the files; `default`, `dontAsk` or `plan` write nothing |
| `sarif_file`                  |               | Write the validation's findings to this file as SARIF, for GitHub code scanning                            |
| `allowed_tools`               |               | Tools Tikner may use, e.g. `mcp__github__update_issue`                                                     |
| `disallowed_tools`            |               | Tools Tikner must not use                                                                                  |
| `max_turns`                   |               | Maximum number of turns                                                                                    |
| `mcp_config`                  |               | MCP servers, as JSON or a JSON file's path                                                                 |
| `tikner_model`                |               | Put every agent on this model of Tikner's proxy. Empty: Tikner's own choice                                |
| `tikner_version`              | `beta`        | The version or npm tag of `@thinking-agents-lab-ai/tikner-code` to install                                 |
| `timeout_minutes`             | `10`          | Timeout for Tikner's run                                                                                   |
| `use_node_cache`              | `false`       | Cache Node.js dependencies (only for Node.js projects with lock files)                                     |

## Outputs

| Output           | Description                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------- |
| `conclusion`     | `success`, `needs_input` (Tikner asks questions before writing: exit code 2) or `failure` |
| `execution_file` | The run's messages as a JSON array                                                        |

## Examples

- [`examples/infra-issue-to-pr.yml`](./examples/infra-issue-to-pr.yml): an issue labeled `tikner:infra` becomes a pull request with the Terraform and the CI pipeline Tikner wrote, its findings in code scanning.
- [`examples/issue-triage.yml`](./examples/issue-triage.yml): labels new issues with the GitHub MCP server. Its first step runs `gh label list`, which needs Bash in tikner (coming): until then Tikner labels without the list.

## What tikner 0.0.2 does not do yet

- `Bash(…)` in `allowed_tools`: commands are not run.
- Application code: Tikner writes and reviews infrastructure (Terraform, CI pipelines).

## License

This project is licensed under the MIT License—see the LICENSE file for details.
