# First-Time Contributor Greeter

Make your community feel welcome! This GitHub Action detects first-time contributors and posts a custom welcome message on their first Issue or Pull Request.

## Features

-   **Automatic Detection**: Identifies first-time contributors instantly.
-   **Custom Messages**: Differentiate between Issues and PRs.
-   **Friendly**: Helping build a positive open-source environment.

## Usage

Create a workflow file (e.g., `.github/workflows/greeter.yml`):

```yaml
name: Greeter
on: [issues, pull_request]

jobs:
  greet:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: First-Time Greeter
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          pr_message: 'Thanks for your first Pull Request! We will review it shortly.'
          issue_message: 'Thanks for opening your first Issue! Welcome to the community.'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `pr_message` | Message for new PRs | `Welcome! Thanks for your first PR.` |
| `issue_message` | Message for new Issues | `Welcome! Thanks for your first Issue.` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
