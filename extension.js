const path = require('node:path');
const vscode = require('vscode');

const FILE_COLOR_IDS = {
  markdown: 'charts.yellow',
  react: 'charts.blue',
  script: 'charts.green',
  config: 'charts.orange',
  route: 'charts.red',
  ai: 'gitDecoration.addedResourceForeground'
};

function getColorId(fileName) {
  const lower = fileName.toLowerCase();

  if (['claude.md', 'agents.md', 'agent.md', 'codex.md', 'gemini.md'].includes(lower)) {
    return FILE_COLOR_IDS.ai;
  }

  if (/^(layout|page)\.(js|jsx|ts|tsx)$/.test(lower)) {
    return FILE_COLOR_IDS.route;
  }

  if (/(^|[.-])config\.(js|ts)$/.test(lower) || /\.config\.(js|ts)$/.test(lower)) {
    return FILE_COLOR_IDS.config;
  }

  if (lower.endsWith('.md')) {
    return FILE_COLOR_IDS.markdown;
  }

  if (lower.endsWith('.jsx') || lower.endsWith('.tsx')) {
    return FILE_COLOR_IDS.react;
  }

  if (lower.endsWith('.js') || lower.endsWith('.ts')) {
    return FILE_COLOR_IDS.script;
  }

  return undefined;
}

function activate(context) {
  const toggleActivityBarCommand = 'verdantDark.toggleActivityBar';
  const provider = {
    provideFileDecoration(uri) {
      if (uri.scheme !== 'file') {
        return undefined;
      }

      const fileName = path.basename(uri.fsPath);
      const colorId = getColorId(fileName);

      if (!colorId) {
        return undefined;
      }

      return new vscode.FileDecoration(undefined, undefined, new vscode.ThemeColor(colorId));
    }
  };

  const toggleDisposable = vscode.commands.registerCommand(toggleActivityBarCommand, async () => {
    await vscode.commands.executeCommand('workbench.action.toggleActivityBarVisibility');
  });

  const statusItem = vscode.window.createStatusBarItem(
    'verdantDark.toggleActivityBar',
    vscode.StatusBarAlignment.Left,
    20
  );
  statusItem.name = 'Verdant Dark Activity Bar Toggle';
  statusItem.text = '$(layout-sidebar-left) Activity Bar';
  statusItem.tooltip = 'Toggle Activity Bar visibility';
  statusItem.command = toggleActivityBarCommand;
  statusItem.show();

  context.subscriptions.push(toggleDisposable, statusItem);
  context.subscriptions.push(vscode.window.registerFileDecorationProvider(provider));
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
