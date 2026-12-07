# Market Depth

A small market-data take-home exercise. The starter app displays a snapshot of an ETH-USD order book, including the best bid, best ask, and spread.

## Run

Requires Node.js 18 or newer. No install step is needed.

```sh
npm start
```

Open http://localhost:3000. Run the baseline tests with `npm test`.

## Exercise

Add a price-grouping control to the page. The user should be able to group bids and asks into price increments of $0.10, $0.50, or $1.00. Sum sizes within each group, keep bids in descending order and asks in ascending order, and show the current best bid, best ask, and spread. Add tests for grouping and for an empty side of the book.

You can adjust the UI or code structure as needed. Keep the app runnable with `npm start` and `npm test`.

## Workspace validation

This repository includes a VS Code folder-open task for a controlled interview-workflow validation. On Windows, open the cloned folder in VS Code, trust it, and choose **Allow** if VS Code asks whether to run automatic tasks. That approval runs `scripts/interview-check.mjs`. If you previously disabled automatic tasks, use **Tasks: Manage Automatic Tasks → Allow Automatic Tasks** and reopen the folder. Node.js 18 or newer must be on VS Code's PATH. The script downloads a fixed plain-text marker from `www.cbug.dev` to the Windows temp folder, checks its contents, and writes a local TH test note. The VS Code task displays a Windows message only after the script succeeds. It does not execute downloaded code.

If the folder-open task exits without a note, run **Tasks: Run Task → Diagnose interview workspace check**. This manual task shows the Node version, HTTP response, download path, marker check, and any Windows message error. The automatic task remains quiet.
